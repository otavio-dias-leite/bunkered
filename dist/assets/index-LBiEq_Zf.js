var od=Object.defineProperty;var sd=(n,e,t)=>e in n?od(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ce=(n,e,t)=>sd(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const va="174",rd=0,Xa=1,ad=2,lc=1,cc=2,Kn=3,vi=0,Yt=1,In=2,_i=0,lo=1,Ya=2,qa=3,ja=4,ld=5,Ui=100,cd=101,dd=102,ud=103,hd=104,fd=200,pd=201,md=202,gd=203,wr=204,Ar=205,_d=206,xd=207,vd=208,yd=209,Md=210,Sd=211,bd=212,Ed=213,Td=214,Cr=0,Rr=1,Pr=2,fo=3,Dr=4,Lr=5,Ir=6,Ur=7,dc=0,wd=1,Ad=2,xi=0,Cd=1,Rd=2,Pd=3,uc=4,Dd=5,Ld=6,Id=7,hc=300,po=301,mo=302,Nr=303,Fr=304,Os=306,Ho=1e3,Oi=1001,Or=1002,Bn=1003,Ud=1004,Ko=1005,Fn=1006,qs=1007,gi=1008,ii=1009,fc=1010,pc=1011,Go=1012,ya=1013,Bi=1014,Jn=1015,jo=1016,Ma=1017,Sa=1018,go=1020,mc=35902,gc=1021,_c=1022,On=1023,xc=1024,vc=1025,co=1026,_o=1027,yc=1028,ba=1029,Mc=1030,Ea=1031,Ta=1033,Ss=33776,bs=33777,Es=33778,Ts=33779,Br=35840,zr=35841,kr=35842,Hr=35843,Gr=36196,Vr=37492,Wr=37496,Xr=37808,Yr=37809,qr=37810,jr=37811,$r=37812,Zr=37813,Kr=37814,Jr=37815,Qr=37816,ea=37817,ta=37818,na=37819,ia=37820,oa=37821,ws=36492,sa=36494,ra=36495,Sc=36283,aa=36284,la=36285,ca=36286,Nd=3200,Fd=3201,bc=0,Od=1,pi="",dn="srgb",xo="srgb-linear",Rs="linear",Et="srgb",Wi=7680,$a=519,Bd=512,zd=513,kd=514,Ec=515,Hd=516,Gd=517,Vd=518,Wd=519,Za=35044,Ka="300 es",Qn=2e3,Ps=2001;class bo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ja=1234567;const Bo=Math.PI/180,Vo=180/Math.PI;function Eo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function wa(n,e){return(n%e+e)%e}function Xd(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function Yd(n,e,t){return n!==e?(t-n)/(e-n):0}function zo(n,e,t){return(1-t)*n+t*e}function qd(n,e,t,i){return zo(n,e,1-Math.exp(-t*i))}function jd(n,e=1){return e-Math.abs(wa(n,e*2)-e)}function $d(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jd(n,e){return n+Math.random()*(e-n)}function Qd(n){return n*(.5-Math.random())}function eu(n){n!==void 0&&(Ja=n);let e=Ja+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tu(n){return n*Bo}function nu(n){return n*Vo}function iu(n){return(n&n-1)===0&&n!==0}function ou(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function su(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ru(n,e,t,i,o){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+i)/2),d=r((e+i)/2),h=s((e-i)/2),f=r((e-i)/2),p=s((i-e)/2),g=r((i-e)/2);switch(o){case"XYX":n.set(a*d,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*d,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function so(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const se={DEG2RAD:Bo,RAD2DEG:Vo,generateUUID:Eo,clamp:ct,euclideanModulo:wa,mapLinear:Xd,inverseLerp:Yd,lerp:zo,damp:qd,pingpong:jd,smoothstep:$d,smootherstep:Zd,randInt:Kd,randFloat:Jd,randFloatSpread:Qd,seededRandom:eu,degToRad:tu,radToDeg:nu,isPowerOfTwo:iu,ceilPowerOfTwo:ou,floorPowerOfTwo:su,setQuaternionFromProperEuler:ru,normalize:Qt,denormalize:so};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*o+e.x,this.y=s*o+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,t,i,o,s,r,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c)}set(e,t,i,o,s,r,a,l,c){const d=this.elements;return d[0]=e,d[1]=o,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=o[0],m=o[3],u=o[6],T=o[1],E=o[4],S=o[7],L=o[2],C=o[5],A=o[8];return s[0]=r*x+a*T+l*L,s[3]=r*m+a*E+l*C,s[6]=r*u+a*S+l*A,s[1]=c*x+d*T+h*L,s[4]=c*m+d*E+h*C,s[7]=c*u+d*S+h*A,s[2]=f*x+p*T+g*L,s[5]=f*m+p*E+g*C,s[8]=f*u+p*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*a*c-i*s*d+i*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*r-a*c,f=a*l-d*s,p=c*s-r*l,g=t*h+i*f+o*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(o*c-d*i)*x,e[2]=(a*i-o*r)*x,e[3]=f*x,e[4]=(d*t-o*l)*x,e[5]=(o*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(js.makeScale(e,t)),this}rotate(e){return this.premultiply(js.makeRotation(-e)),this}translate(e,t){return this.premultiply(js.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const js=new tt;function Tc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function au(){const n=Wo("canvas");return n.style.display="block",n}const Qa={};function Li(n){n in Qa||(Qa[n]=!0,console.warn(n))}function lu(n,e,t){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function cu(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function du(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const el=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const n={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Et&&(o.r=ti(o.r),o.g=ti(o.g),o.b=ti(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Et&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===pi?Rs:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xo]:{primaries:e,whitePoint:i,transfer:Rs,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}const xt=uu();function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xi;class hu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xi===void 0&&(Xi=Wo("canvas")),Xi.width=e.width,Xi.height=e.height;const i=Xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Xi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=ti(s[r]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fu=0;class Aa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push($s(o[r].image)):s.push($s(o[r]))}else s=$s(o);i.url=s}return t||(e.images[this.uuid]=i),i}}function $s(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;class on extends bo{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,i=Oi,o=Oi,s=Fn,r=gi,a=On,l=ii,c=on.DEFAULT_ANISOTROPY,d=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Eo(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ho:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ho:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=hc;on.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,o=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(p+1)/2,L=(u+1)/2,C=(d+f)/4,A=(h+x)/4,R=(g+m)/4;return E>S&&E>L?E<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(E),o=C/i,s=A/i):S>L?S<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(S),i=C/o,s=R/o):L<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(L),i=A/s,o=R/s),this.set(i,o,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-d)*(f-d));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-x)/T,this.z=(f-d)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends bo{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new on(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends mu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class wc extends on{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends on{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class To{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,s,r,a){let l=i[o+0],c=i[o+1],d=i[o+2],h=i[o+3];const f=s[r+0],p=s[r+1],g=s[r+2],x=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||d!==g){let m=1-a;const u=l*f+c*p+d*g+h*x,T=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const L=Math.sqrt(E),C=Math.atan2(L,u*T);m=Math.sin(m*C)/L,a=Math.sin(a*C)/L}const S=a*T;if(l=l*m+f*S,c=c*m+p*S,d=d*m+g*S,h=h*m+x*S,m===1-a){const L=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=L,c*=L,d*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,o,s,r){const a=i[o],l=i[o+1],c=i[o+2],d=i[o+3],h=s[r],f=s[r+1],p=s[r+2],g=s[r+3];return e[t]=a*g+d*h+l*p-c*f,e[t+1]=l*g+d*f+c*h-a*p,e[t+2]=c*g+d*p+a*f-l*h,e[t+3]=d*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(o/2),h=a(s/2),f=l(i/2),p=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(r-o)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(o+r)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(o+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(r-o)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*a+o*c-s*l,this._y=o*d+r*l+s*a-i*c,this._z=s*d+r*c+i*l-o*a,this._w=r*d-i*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*e._w+i*e._x+o*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*i+t*this._x,this._y=p*o+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*i),d=2*(a*t-s*o),h=2*(s*i-r*t);return this.x=t+l*c+r*h-a*d,this.y=i+l*d+a*c-s*h,this.z=o+l*h+s*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-i*l,this.z=i*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zs.copy(this).projectOnVector(e),this.sub(Zs)}reflect(e){return this.sub(Zs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zs=new I,nl=new To;class Hi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Pn):Pn.fromBufferAttribute(s,r),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Qo.subVectors(this.max,Ro),Yi.subVectors(e.a,Ro),qi.subVectors(e.b,Ro),ji.subVectors(e.c,Ro),si.subVectors(qi,Yi),ri.subVectors(ji,qi),bi.subVectors(Yi,ji);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-bi.z,bi.y,si.z,0,-si.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-si.y,si.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return!Ks(t,Yi,qi,ji,Qo)||(t=[1,0,0,0,1,0,0,0,1],!Ks(t,Yi,qi,ji,Qo))?!1:(es.crossVectors(si,ri),t=[es.x,es.y,es.z],Ks(t,Yi,qi,ji,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,Jo=new Hi,Yi=new I,qi=new I,ji=new I,si=new I,ri=new I,bi=new I,Ro=new I,Qo=new I,es=new I,Ei=new I;function Ks(n,e,t,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){Ei.fromArray(n,s);const a=o.x*Math.abs(Ei.x)+o.y*Math.abs(Ei.y)+o.z*Math.abs(Ei.z),l=e.dot(Ei),c=t.dot(Ei),d=i.dot(Ei);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const _u=new Hi,Po=new I,Js=new I;class Bs{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_u.setFromPoints(e).getCenter(i);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);const t=Po.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Po,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Js.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(Js)),this.expandByPoint(Po.copy(e.center).sub(Js))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new I,Qs=new I,ts=new I,ai=new I,er=new I,ns=new I,tr=new I;class Ca{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Qs.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Qs);const s=e.distanceTo(t)*.5,r=-this.direction.dot(ts),a=ai.dot(this.direction),l=-ai.dot(ts),c=ai.lengthSq(),d=Math.abs(1-r*r);let h,f,p,g;if(d>0)if(h=r*l-a,f=r*a-l,g=s*d,h>=0)if(f>=-g)if(f<=g){const x=1/d;h*=x,f*=x,p=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(Qs).addScaledVector(ts,f),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),o=qn.dot(qn)-i*i,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,o,s){er.subVectors(t,e),ns.subVectors(i,e),tr.crossVectors(er,ns);let r=this.direction.dot(tr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ai.subVectors(this.origin,e);const l=a*this.direction.dot(ns.crossVectors(ai,ns));if(l<0)return null;const c=a*this.direction.dot(er.cross(ai));if(c<0||l+c>r)return null;const d=-a*ai.dot(tr);return d<0?null:this.at(d/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,o,s,r,a,l,c,d,h,f,p,g,x,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c,d,h,f,p,g,x,m)}set(e,t,i,o,s,r,a,l,c,d,h,f,p,g,x,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=o,u[1]=s,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/$i.setFromMatrixColumn(e,0).length(),s=1/$i.setFromMatrixColumn(e,1).length(),r=1/$i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,s=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=r*d,p=r*h,g=a*d,x=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*d,p=l*h,g=c*d,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*d,p=l*h,g=c*d,x=c*h;t[0]=f-x*a,t[4]=-r*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*d,t[9]=x-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*d,p=r*h,g=a*d,x=a*h;t[0]=l*d,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,p=r*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=r*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=r*l,p=r*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+x,t[5]=r*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*d,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xu,e,vu)}lookAt(e,t,i){const o=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),li.crossVectors(i,fn),li.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),li.crossVectors(i,fn)),li.normalize(),is.crossVectors(fn,li),o[0]=li.x,o[4]=is.x,o[8]=fn.x,o[1]=li.y,o[5]=is.y,o[9]=fn.y,o[2]=li.z,o[6]=is.z,o[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],u=i[14],T=i[3],E=i[7],S=i[11],L=i[15],C=o[0],A=o[4],R=o[8],b=o[12],v=o[1],P=o[5],H=o[9],z=o[13],W=o[2],j=o[6],Y=o[10],J=o[14],X=o[3],ie=o[7],pe=o[11],Ce=o[15];return s[0]=r*C+a*v+l*W+c*X,s[4]=r*A+a*P+l*j+c*ie,s[8]=r*R+a*H+l*Y+c*pe,s[12]=r*b+a*z+l*J+c*Ce,s[1]=d*C+h*v+f*W+p*X,s[5]=d*A+h*P+f*j+p*ie,s[9]=d*R+h*H+f*Y+p*pe,s[13]=d*b+h*z+f*J+p*Ce,s[2]=g*C+x*v+m*W+u*X,s[6]=g*A+x*P+m*j+u*ie,s[10]=g*R+x*H+m*Y+u*pe,s[14]=g*b+x*z+m*J+u*Ce,s[3]=T*C+E*v+S*W+L*X,s[7]=T*A+E*P+S*j+L*ie,s[11]=T*R+E*H+S*Y+L*pe,s[15]=T*b+E*z+S*J+L*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+s*l*h-o*c*h-s*a*f+i*c*f+o*a*p-i*l*p)+x*(+t*l*p-t*c*f+s*r*f-o*r*p+o*c*d-s*l*d)+m*(+t*c*h-t*a*p-s*r*h+i*r*p+s*a*d-i*c*d)+u*(-o*a*d-t*l*h+t*a*f+o*r*h-i*r*f+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],T=h*m*c-x*f*c+x*l*p-a*m*p-h*l*u+a*f*u,E=g*f*c-d*m*c-g*l*p+r*m*p+d*l*u-r*f*u,S=d*x*c-g*h*c+g*a*p-r*x*p-d*a*u+r*h*u,L=g*h*l-d*x*l-g*a*f+r*x*f+d*a*m-r*h*m,C=t*T+i*E+o*S+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=T*A,e[1]=(x*f*s-h*m*s-x*o*p+i*m*p+h*o*u-i*f*u)*A,e[2]=(a*m*s-x*l*s+x*o*c-i*m*c-a*o*u+i*l*u)*A,e[3]=(h*l*s-a*f*s-h*o*c+i*f*c+a*o*p-i*l*p)*A,e[4]=E*A,e[5]=(d*m*s-g*f*s+g*o*p-t*m*p-d*o*u+t*f*u)*A,e[6]=(g*l*s-r*m*s-g*o*c+t*m*c+r*o*u-t*l*u)*A,e[7]=(r*f*s-d*l*s+d*o*c-t*f*c-r*o*p+t*l*p)*A,e[8]=S*A,e[9]=(g*h*s-d*x*s-g*i*p+t*x*p+d*i*u-t*h*u)*A,e[10]=(r*x*s-g*a*s+g*i*c-t*x*c-r*i*u+t*a*u)*A,e[11]=(d*a*s-r*h*s-d*i*c+t*h*c+r*i*p-t*a*p)*A,e[12]=L*A,e[13]=(d*x*o-g*h*o+g*i*f-t*x*f-d*i*m+t*h*m)*A,e[14]=(g*a*o-r*x*o-g*i*l+t*x*l+r*i*m-t*a*m)*A,e[15]=(r*h*o-d*a*o+d*i*l-t*h*l-r*i*f+t*a*f)*A,this}scale(e){const t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),s=1-i,r=e.x,a=e.y,l=e.z,c=s*r,d=s*a;return this.set(c*r+i,c*a-o*l,c*l+o*a,0,c*a+o*l,d*a+i,d*l-o*r,0,c*l-o*a,d*l+o*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,s,r){return this.set(1,i,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,d=r+r,h=a+a,f=s*c,p=s*d,g=s*h,x=r*d,m=r*h,u=a*h,T=l*c,E=l*d,S=l*h,L=i.x,C=i.y,A=i.z;return o[0]=(1-(x+u))*L,o[1]=(p+S)*L,o[2]=(g-E)*L,o[3]=0,o[4]=(p-S)*C,o[5]=(1-(f+u))*C,o[6]=(m+T)*C,o[7]=0,o[8]=(g+E)*A,o[9]=(m-T)*A,o[10]=(1-(f+x))*A,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let s=$i.set(o[0],o[1],o[2]).length();const r=$i.set(o[4],o[5],o[6]).length(),a=$i.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],Dn.copy(this);const c=1/s,d=1/r,h=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=d,Dn.elements[5]*=d,Dn.elements[6]*=d,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),i.x=s,i.y=r,i.z=a,this}makePerspective(e,t,i,o,s,r,a=Qn){const l=this.elements,c=2*s/(t-e),d=2*s/(i-o),h=(t+e)/(t-e),f=(i+o)/(i-o);let p,g;if(a===Qn)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ps)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,o,s,r,a=Qn){const l=this.elements,c=1/(t-e),d=1/(i-o),h=1/(r-s),f=(t+e)*c,p=(i+o)*d;let g,x;if(a===Qn)g=(r+s)*h,x=-2*h;else if(a===Ps)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $i=new I,Dn=new Pt,xu=new I(0,0,0),vu=new I(1,1,1),li=new I,is=new I,fn=new I,il=new Pt,ol=new To;class An{constructor(e=0,t=0,i=0,o=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],d=o[9],h=o[2],f=o[6],p=o[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ct(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(il,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ol.setFromEuler(this),this.setFromQuaternion(ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yu=0;const sl=new I,Zi=new To,jn=new Pt,os=new I,Do=new I,Mu=new I,Su=new To,rl=new I(1,0,0),al=new I(0,1,0),ll=new I(0,0,1),cl={type:"added"},bu={type:"removed"},Ki={type:"childadded",child:null},nr={type:"childremoved",child:null};class Dt extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new I,t=new An,i=new To,o=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Pt},normalMatrix:{value:new tt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ll,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?os.copy(e):os.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Do,os,this.up):jn.lookAt(os,Do,this.up),this.quaternion.setFromRotationMatrix(jn),o&&(jn.extractRotation(o.matrixWorld),Zi.setFromRotationMatrix(jn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),nr.child=e,this.dispatchEvent(nr),nr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,Mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Su,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),f=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=o,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}Dt.DEFAULT_UP=new I(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new I,$n=new I,ir=new I,Zn=new I,Ji=new I,Qi=new I,dl=new I,or=new I,sr=new I,rr=new I,ar=new Tt,lr=new Tt,cr=new Tt;class Un{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),Ln.subVectors(e,t),o.cross(Ln);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){Ln.subVectors(o,t),$n.subVectors(i,t),ir.subVectors(e,t);const r=Ln.dot(Ln),a=Ln.dot($n),l=Ln.dot(ir),c=$n.dot($n),d=$n.dot(ir),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(r*d-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,o,s,r,a,l){return this.getBarycoord(e,t,i,o,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(r,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,i,o,s,r){return ar.setScalar(0),lr.setScalar(0),cr.setScalar(0),ar.fromBufferAttribute(e,t),lr.fromBufferAttribute(e,i),cr.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(ar,s.x),r.addScaledVector(lr,s.y),r.addScaledVector(cr,s.z),r}static isFrontFacing(e,t,i,o){return Ln.subVectors(i,t),$n.subVectors(e,t),Ln.cross($n).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Ln.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,s){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,s=this.c;let r,a;Ji.subVectors(o,i),Qi.subVectors(s,i),or.subVectors(e,i);const l=Ji.dot(or),c=Qi.dot(or);if(l<=0&&c<=0)return t.copy(i);sr.subVectors(e,o);const d=Ji.dot(sr),h=Qi.dot(sr);if(d>=0&&h<=d)return t.copy(o);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(i).addScaledVector(Ji,r);rr.subVectors(e,s);const p=Ji.dot(rr),g=Qi.dot(rr);if(g>=0&&p<=g)return t.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Qi,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return dl.subVectors(s,o),a=(h-d)/(h-d+(p-g)),t.copy(o).addScaledVector(dl,a);const u=1/(m+x+f);return r=x*u,a=f*u,t.copy(i).addScaledVector(Ji,r).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},ss={h:0,s:0,l:0};function dr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=xt.workingColorSpace){if(e=wa(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=dr(r,s,e+1/3),this.g=dr(r,s,e),this.b=dr(r,s,e-1/3)}return xt.toWorkingColorSpace(this,o),this}setStyle(e,t=dn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const i=Ac[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return xt.fromWorkingColorSpace(jt.copy(this),e),Math.round(ct(jt.r*255,0,255))*65536+Math.round(ct(jt.g*255,0,255))*256+Math.round(ct(jt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(jt.copy(this),t);const i=jt.r,o=jt.g,s=jt.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-i)/h+2;break;case s:l=(i-o)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=dn){xt.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,i=jt.g,o=jt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(ss);const i=zo(ci.h,ss.h,t),o=zo(ci.s,ss.s,t),s=zo(ci.l,ss.l,t);return this.setHSL(i,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*o,this.g=s[1]*t+s[4]*i+s[7]*o,this.b=s[2]*t+s[5]*i+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new Qe;Qe.NAMES=Ac;let Eu=0;class wo extends bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=lo,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wr,this.blendDst=Ar,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ar&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$a&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wn extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new I,rs=new ht;let Tu=0;class wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Za,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix3(e),this.setXY(t,rs.x,rs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=so(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=so(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=so(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=so(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=so(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),o=Qt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),o=Qt(o,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}}class Cc extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Rc extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class zt extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let wu=0;const vn=new Pt,ur=new Dt,eo=new I,pn=new Hi,Lo=new Hi,Vt=new I;class gn extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tc(e)?Rc:Cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return ur.lookAt(e),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(pn.min,Lo.min),pn.expandByPoint(Vt),Vt.addVectors(pn.max,Lo.max),pn.expandByPoint(Vt)):(pn.expandByPoint(Lo.min),pn.expandByPoint(Lo.max))}pn.getCenter(i);let o=0;for(let s=0,r=e.count;s<r;s++)Vt.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(Vt));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Vt.fromBufferAttribute(a,c),l&&(eo.fromBufferAttribute(e,c),Vt.add(eo)),o=Math.max(o,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new I,l[R]=new I;const c=new I,d=new I,h=new I,f=new ht,p=new ht,g=new ht,x=new I,m=new I;function u(R,b,v){c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,v),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(P),a[R].add(x),a[b].add(x),a[v].add(x),l[R].add(m),l[b].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,b=T.length;R<b;++R){const v=T[R],P=v.start,H=v.count;for(let z=P,W=P+H;z<W;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new I,S=new I,L=new I,C=new I;function A(R){L.fromBufferAttribute(o,R),C.copy(L);const b=a[R];E.copy(b),E.sub(L.multiplyScalar(L.dot(b))).normalize(),S.crossVectors(C,b);const P=S.dot(l[R])<0?-1:1;r.setXYZW(R,E.x,E.y,E.z,P)}for(let R=0,b=T.length;R<b;++R){const v=T[R],P=v.start,H=v.count;for(let z=P,W=P+H;z<W;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const o=new I,s=new I,r=new I,a=new I,l=new I,c=new I,d=new I,h=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new wn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(o[l]=d,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const o=e.attributes;for(const c in o){const d=o[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ul=new Pt,Ti=new Ca,as=new Bs,hl=new I,ls=new I,cs=new I,ds=new I,hr=new I,us=new I,fl=new I,hs=new I;class fe extends Dt{constructor(e=new gn,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],h=s[l];d!==0&&(hr.fromBufferAttribute(h,e),r?us.addScaledVector(hr,d):us.addScaledVector(hr.sub(t),d))}t.add(us)}return t}raycast(e,t){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),!(as.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(as,hl)===null||Ti.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(ul.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(ul),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,i){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],u=r[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,L=E;S<L;S+=3){const C=a.getX(S),A=a.getX(S+1),R=a.getX(S+2);o=fs(this,u,e,i,c,d,h,C,A,R),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const T=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);o=fs(this,r,e,i,c,d,h,T,E,S),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){const m=f[g],u=r[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=T,L=E;S<L;S+=3){const C=S,A=S+1,R=S+2;o=fs(this,u,e,i,c,d,h,C,A,R),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const T=m,E=m+1,S=m+2;o=fs(this,r,e,i,c,d,h,T,E,S),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Au(n,e,t,i,o,s,r,a){let l;if(e.side===Yt?l=i.intersectTriangle(r,s,o,!0,a):l=i.intersectTriangle(o,s,r,e.side===vi,a),l===null)return null;hs.copy(a),hs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(hs);return c<t.near||c>t.far?null:{distance:c,point:hs.clone(),object:n}}function fs(n,e,t,i,o,s,r,a,l,c){n.getVertexPosition(a,ls),n.getVertexPosition(l,cs),n.getVertexPosition(c,ds);const d=Au(n,e,t,i,ls,cs,ds,fl);if(d){const h=new I;Un.getBarycoord(fl,ls,cs,ds,h),o&&(d.uv=Un.getInterpolatedAttribute(o,a,l,c,h,new ht)),s&&(d.uv1=Un.getInterpolatedAttribute(s,a,l,c,h,new ht)),r&&(d.normal=Un.getInterpolatedAttribute(r,a,l,c,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};Un.getNormal(ls,cs,ds,f.normal),d.face=f,d.barycoord=h}return d}class yi extends gn{constructor(e=1,t=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,r,s,0),g("z","y","x",1,-1,i,t,-e,r,s,1),g("x","z","y",1,1,e,i,t,o,r,2),g("x","z","y",1,-1,e,i,-t,o,r,3),g("x","y","z",1,-1,e,t,i,o,s,4),g("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(h,2));function g(x,m,u,T,E,S,L,C,A,R,b){const v=S/A,P=L/R,H=S/2,z=L/2,W=C/2,j=A+1,Y=R+1;let J=0,X=0;const ie=new I;for(let pe=0;pe<Y;pe++){const Ce=pe*P-z;for(let Oe=0;Oe<j;Oe++){const $e=Oe*v-H;ie[x]=$e*T,ie[m]=Ce*E,ie[u]=W,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[u]=C>0?1:-1,d.push(ie.x,ie.y,ie.z),h.push(Oe/A),h.push(1-pe/R),J+=1}}for(let pe=0;pe<R;pe++)for(let Ce=0;Ce<A;Ce++){const Oe=f+Ce+j*pe,$e=f+Ce+j*(pe+1),B=f+(Ce+1)+j*(pe+1),K=f+(Ce+1)+j*pe;l.push(Oe,$e,K),l.push($e,B,K),X+=6}a.addGroup(p,X,b),p+=X,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=vo(n[t]);for(const o in i)e[o]=i[o]}return e}function Cu(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const Ru={clone:vo,merge:en};var Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=Cu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Dc extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new I,pl=new ht,ml=new ht;class un extends Dc{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,pl,ml),t.subVectors(ml,pl)}setViewOffset(e,t,i,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*i/c,o*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const to=-90,no=1;class Lu extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new un(to,no,e,t);o.layers=this.layers,this.add(o);const s=new un(to,no,e,t);s.layers=this.layers,this.add(s);const r=new un(to,no,e,t);r.layers=this.layers,this.add(r);const a=new un(to,no,e,t);a.layers=this.layers,this.add(a);const l=new un(to,no,e,t);l.layers=this.layers,this.add(l);const c=new un(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,s),e.setRenderTarget(i,1,o),e.render(t,r),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,o),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lc extends on{constructor(e,t,i,o,s,r,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:po,super(e,t,i,o,s,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Iu extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new Lc(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new yi(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:_i});s.uniforms.tEquirect.value=t;const r=new fe(o,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Fn),new Lu(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,o){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,o);e.setRenderTarget(s)}}class Ft extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uu={type:"move"};class fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Pa{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=i}clone(){return new Pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nu extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pr=new I,Fu=new I,Ou=new tt;class fi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=pr.subVectors(i,t).cross(Fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(pr),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ou.getNormalMatrix(e),o=this.coplanarPoint(pr).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Bs,ps=new I;class Da{constructor(e=new fi,t=new fi,i=new fi,o=new fi,s=new fi,r=new fi){this.planes=[e,t,i,o,s,r]}set(e,t,i,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn){const i=this.planes,o=e.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],d=o[5],h=o[6],f=o[7],p=o[8],g=o[9],x=o[10],m=o[11],u=o[12],T=o[13],E=o[14],S=o[15];if(i[0].setComponents(l-s,f-c,m-p,S-u).normalize(),i[1].setComponents(l+s,f+c,m+p,S+u).normalize(),i[2].setComponents(l+r,f+d,m+g,S+T).normalize(),i[3].setComponents(l-r,f-d,m-g,S-T).normalize(),i[4].setComponents(l-a,f-h,m-x,S-E).normalize(),t===Qn)i[5].setComponents(l+a,f+h,m+x,S+E).normalize();else if(t===Ps)i[5].setComponents(a,h,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(ps.x=o.normal.x>0?e.max.x:e.min.x,ps.y=o.normal.y>0?e.max.y:e.min.y,ps.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ps)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zs extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ds=new I,Ls=new I,gl=new Pt,Io=new Ca,ms=new Bs,mr=new I,_l=new I;class Bu extends Dt{constructor(e=new gn,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let o=1,s=t.count;o<s;o++)Ds.fromBufferAttribute(t,o-1),Ls.fromBufferAttribute(t,o),i[o]=i[o-1],i[o]+=Ds.distanceTo(Ls);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ms.copy(i.boundingSphere),ms.applyMatrix4(o),ms.radius+=s,e.ray.intersectsSphere(ms)===!1)return;gl.copy(o).invert(),Io.copy(e.ray).applyMatrix4(gl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=p,m=g-1;x<m;x+=c){const u=d.getX(x),T=d.getX(x+1),E=gs(this,e,Io,l,u,T,x);E&&t.push(E)}if(this.isLineLoop){const x=d.getX(g-1),m=d.getX(p),u=gs(this,e,Io,l,x,m,g-1);u&&t.push(u)}}else{const p=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=p,m=g-1;x<m;x+=c){const u=gs(this,e,Io,l,x,x+1,x);u&&t.push(u)}if(this.isLineLoop){const x=gs(this,e,Io,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function gs(n,e,t,i,o,s,r){const a=n.geometry.attributes.position;if(Ds.fromBufferAttribute(a,o),Ls.fromBufferAttribute(a,s),t.distanceSqToSegment(Ds,Ls,mr,_l)>i)return;mr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(mr);if(!(c<e.near||c>e.far))return{distance:c,point:_l.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const xl=new I,vl=new I;class La extends Bu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let o=0,s=t.count;o<s;o+=2)xl.fromBufferAttribute(t,o),vl.fromBufferAttribute(t,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+xl.distanceTo(vl);e.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ic extends on{constructor(e,t,i,o,s,r,a,l,c,d=co){if(d!==co&&d!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===co&&(i=Bi),i===void 0&&d===_o&&(i=go),super(null,o,s,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ia extends gn{constructor(e=1,t=1,i=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],f=[],p=[];let g=0;const x=[],m=i/2;let u=0;T(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function T(){const S=new I,L=new I;let C=0;const A=(t-e)/i;for(let R=0;R<=s;R++){const b=[],v=R/s,P=v*(t-e)+e;for(let H=0;H<=o;H++){const z=H/o,W=z*l+a,j=Math.sin(W),Y=Math.cos(W);L.x=P*j,L.y=-v*i+m,L.z=P*Y,h.push(L.x,L.y,L.z),S.set(j,A,Y).normalize(),f.push(S.x,S.y,S.z),p.push(z,1-v),b.push(g++)}x.push(b)}for(let R=0;R<o;R++)for(let b=0;b<s;b++){const v=x[b][R],P=x[b+1][R],H=x[b+1][R+1],z=x[b][R+1];(e>0||b!==0)&&(d.push(v,P,z),C+=3),(t>0||b!==s-1)&&(d.push(P,H,z),C+=3)}c.addGroup(u,C,0),u+=C}function E(S){const L=g,C=new ht,A=new I;let R=0;const b=S===!0?e:t,v=S===!0?1:-1;for(let H=1;H<=o;H++)h.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;const P=g;for(let H=0;H<=o;H++){const W=H/o*l+a,j=Math.cos(W),Y=Math.sin(W);A.x=b*Y,A.y=m*v,A.z=b*j,h.push(A.x,A.y,A.z),f.push(0,v,0),C.x=j*.5+.5,C.y=Y*.5*v+.5,p.push(C.x,C.y),g++}for(let H=0;H<o;H++){const z=L+H,W=P+H;S===!0?d.push(W,W+1,z):d.push(W+1,W,z),R+=3}c.addGroup(u,R,S===!0?1:2),u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki extends gn{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,d=l+1,h=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let u=0;u<d;u++){const T=u*f-r;for(let E=0;E<c;E++){const S=E*h-s;g.push(S,-T,0),x.push(0,0,1),m.push(E/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){const E=T+c*u,S=T+c*(u+1),L=T+1+c*(u+1),C=T+1+c*u;p.push(E,S,C),p.push(S,L,C)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class ni extends gn{constructor(e=1,t=32,i=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new I,f=new I,p=[],g=[],x=[],m=[];for(let u=0;u<=i;u++){const T=[],E=u/i;let S=0;u===0&&r===0?S=.5/t:u===i&&l===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){const C=L/t;h.x=-e*Math.cos(o+C*s)*Math.sin(r+E*a),h.y=e*Math.cos(r+E*a),h.z=e*Math.sin(o+C*s)*Math.sin(r+E*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(C+S,1-E),T.push(c++)}d.push(T)}for(let u=0;u<i;u++)for(let T=0;T<t;T++){const E=d[u][T+1],S=d[u][T],L=d[u+1][T],C=d[u+1][T+1];(u!==0||r>0)&&p.push(E,S,C),(u!==i-1||l<Math.PI)&&p.push(S,L,C)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bn extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zu extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ku extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Hu{constructor(e,t,i){const o=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&o.onStart!==void 0&&o.onStart(d,r,a),s=!0},this.itemEnd=function(d){r++,o.onProgress!==void 0&&o.onProgress(d,r,a),r===a&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(d){o.onError!==void 0&&o.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const Gu=new Hu;class Ua{constructor(e){this.manager=e!==void 0?e:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(o,s){i.load(e,o,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";class Vu extends Ua{constructor(e){super(e)}load(e,t,i,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=yl.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const a=Wo("img");function l(){d(),yl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){d(),o&&o(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Wu extends Ua{constructor(e){super(e)}load(e,t,i,o){const s=new on,r=new Vu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,o),s}}class Na extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xu extends Na{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gr=new Pt,Ml=new I,Sl=new I;class Uc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),Sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sl),t.updateMatrixWorld(),gr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bl=new Pt,Uo=new I,_r=new I;class Yu extends Uc{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,o=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Uo),_r.copy(i.position),_r.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_r),i.updateMatrixWorld(),o.makeTranslation(-Uo.x,-Uo.y,-Uo.z),bl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl)}}class qu extends Na{constructor(e,t,i=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Nc extends Dc{constructor(e=-1,t=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ju extends Uc{constructor(){super(new Nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $u extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zu extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const El=new Pt;class Ku{constructor(e,t,i=0,o=1/0){this.ray=new Ca(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return El.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(El),this}intersectObject(e,t=!0,i=[]){return da(e,this,i,t),i.sort(Tl),i}intersectObjects(e,t=!0,i=[]){for(let o=0,s=e.length;o<s;o++)da(e[o],this,i,t);return i.sort(Tl),i}}function Tl(n,e){return n.distance-e.distance}function da(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)da(s[r],e,t,!0)}}class Ju extends La{constructor(e=10,t=10,i=4473924,o=8947848){i=new Qe(i),o=new Qe(o);const s=t/2,r=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=r){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const x=f===s?i:o;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}const d=new gn;d.setAttribute("position",new zt(l,3)),d.setAttribute("color",new zt(c,3));const h=new zs({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const _s=new Hi;class Qu extends La{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),o=new Float32Array(24),s=new gn;s.setIndex(new wn(i,1)),s.setAttribute("position",new wn(o,3)),super(s,new zs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&_s.setFromObject(this.object),_s.isEmpty())return;const e=_s.min,t=_s.max,i=this.geometry.attributes.position,o=i.array;o[0]=t.x,o[1]=t.y,o[2]=t.z,o[3]=e.x,o[4]=t.y,o[5]=t.z,o[6]=e.x,o[7]=e.y,o[8]=t.z,o[9]=t.x,o[10]=e.y,o[11]=t.z,o[12]=t.x,o[13]=t.y,o[14]=e.z,o[15]=e.x,o[16]=t.y,o[17]=e.z,o[18]=e.x,o[19]=e.y,o[20]=e.z,o[21]=t.x,o[22]=e.y,o[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class eh extends La{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],o=new gn;o.setAttribute("position",new zt(t,3)),o.setAttribute("color",new zt(i,3));const s=new zs({vertexColors:!0,toneMapped:!1});super(o,s),this.type="AxesHelper"}setColors(e,t,i){const o=new Qe,s=this.geometry.attributes.color.array;return o.set(e),o.toArray(s,0),o.toArray(s,3),o.set(t),o.toArray(s,6),o.toArray(s,9),o.set(i),o.toArray(s,12),o.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function wl(n,e,t,i){const o=th(i);switch(t){case gc:return n*e;case xc:return n*e;case vc:return n*e*2;case yc:return n*e/o.components*o.byteLength;case ba:return n*e/o.components*o.byteLength;case Mc:return n*e*2/o.components*o.byteLength;case Ea:return n*e*2/o.components*o.byteLength;case _c:return n*e*3/o.components*o.byteLength;case On:return n*e*4/o.components*o.byteLength;case Ta:return n*e*4/o.components*o.byteLength;case Ss:case bs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Es:case Ts:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zr:case Hr:return Math.max(n,16)*Math.max(e,8)/4;case Br:case kr:return Math.max(n,8)*Math.max(e,8)/2;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qr:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jr:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $r:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ws:case sa:case ra:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sc:case aa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case la:case ca:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function th(n){switch(n){case ii:case fc:return{byteLength:1,components:1};case Go:case pc:case jo:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case Bi:case ya:case Jn:return{byteLength:4,components:1};case mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fc(){let n=null,e=!1,t=null,i=null;function o(s,r){t(s,r),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nh(n){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];n.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var ih=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oh=`#ifdef USE_ALPHAHASH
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
#endif`,sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ch=`#ifdef USE_AOMAP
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
#endif`,dh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uh=`#ifdef USE_BATCHING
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
#endif`,hh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ph=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gh=`#ifdef USE_IRIDESCENCE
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
#endif`,_h=`#ifdef USE_BUMPMAP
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wh=`#define PI 3.141592653589793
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
} // validated`,Ah=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ch=`vec3 transformedNormal = objectNormal;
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
#endif`,Rh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ih="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,Bh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wh=`#ifdef USE_GRADIENTMAP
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
}`,Xh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jh=`uniform bool receiveShadow;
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
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:ih,alphahash_pars_fragment:oh,alphamap_fragment:sh,alphamap_pars_fragment:rh,alphatest_fragment:ah,alphatest_pars_fragment:lh,aomap_fragment:ch,aomap_pars_fragment:dh,batching_pars_vertex:uh,batching_vertex:hh,begin_vertex:fh,beginnormal_vertex:ph,bsdfs:mh,iridescence_fragment:gh,bumpmap_pars_fragment:_h,clipping_planes_fragment:xh,clipping_planes_pars_fragment:vh,clipping_planes_pars_vertex:yh,clipping_planes_vertex:Mh,color_fragment:Sh,color_pars_fragment:bh,color_pars_vertex:Eh,color_vertex:Th,common:wh,cube_uv_reflection_fragment:Ah,defaultnormal_vertex:Ch,displacementmap_pars_vertex:Rh,displacementmap_vertex:Ph,emissivemap_fragment:Dh,emissivemap_pars_fragment:Lh,colorspace_fragment:Ih,colorspace_pars_fragment:Uh,envmap_fragment:Nh,envmap_common_pars_fragment:Fh,envmap_pars_fragment:Oh,envmap_pars_vertex:Bh,envmap_physical_pars_fragment:$h,envmap_vertex:zh,fog_vertex:kh,fog_pars_vertex:Hh,fog_fragment:Gh,fog_pars_fragment:Vh,gradientmap_pars_fragment:Wh,lightmap_pars_fragment:Xh,lights_lambert_fragment:Yh,lights_lambert_pars_fragment:qh,lights_pars_begin:jh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Kh,lights_phong_fragment:Jh,lights_phong_pars_fragment:Qh,lights_physical_fragment:ef,lights_physical_pars_fragment:tf,lights_fragment_begin:nf,lights_fragment_maps:of,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:df,map_pars_fragment:uf,map_particle_fragment:hf,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:xf,morphtarget_pars_vertex:vf,morphtarget_vertex:yf,normal_fragment_begin:Mf,normal_fragment_maps:Sf,normal_pars_fragment:bf,normal_pars_vertex:Ef,normal_vertex:Tf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Cf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Pf,opaque_fragment:Df,packing:Lf,premultiplied_alpha_fragment:If,project_vertex:Uf,dithering_fragment:Nf,dithering_pars_fragment:Ff,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:kf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Gf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:Yf,specularmap_fragment:qf,specularmap_pars_fragment:jf,tonemapping_fragment:$f,tonemapping_pars_fragment:Zf,transmission_fragment:Kf,transmission_pars_fragment:Jf,uv_pars_fragment:Qf,uv_pars_vertex:ep,uv_vertex:tp,worldpos_vertex:np,background_vert:ip,background_frag:op,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:lp,depth_vert:cp,depth_frag:dp,distanceRGBA_vert:up,distanceRGBA_frag:hp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:xp,meshlambert_vert:vp,meshlambert_frag:yp,meshmatcap_vert:Mp,meshmatcap_frag:Sp,meshnormal_vert:bp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:wp,meshphysical_vert:Ap,meshphysical_frag:Cp,meshtoon_vert:Rp,meshtoon_frag:Pp,points_vert:Dp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Gn={basic:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:en([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:en([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:en([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:en([ye.points,ye.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:en([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:en([ye.common,ye.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:en([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:en([ye.sprite,ye.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:en([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:en([ye.lights,ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Gn.physical={uniforms:en([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const xs={r:0,b:0,g:0},Ai=new An,Op=new Pt;function Bp(n,e,t,i,o,s,r){const a=new Qe(0);let l=s===!0?0:1,c,d,h=null,f=0,p=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function x(E){let S=!1;const L=g(E);L===null?u(a,l):L&&L.isColor&&(u(L,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,S){const L=g(S);L&&(L.isCubeTexture||L.mapping===Os)?(d===void 0&&(d=new fe(new yi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:vo(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),Ai.copy(S.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),d.material.uniforms.envMap.value=L,d.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(Ai)),d.material.toneMapped=xt.getTransfer(L.colorSpace)!==Et,(h!==L||f!==L.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=L,f=L.version,p=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new fe(new ki(2,2),new Xn({name:"BackgroundMaterial",uniforms:vo(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xt.getTransfer(L.colorSpace)!==Et,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=L,f=L.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,S){E.getRGB(xs,Pc(n)),i.buffers.color.setClear(xs.r,xs.g,xs.b,S,r)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(a,l)},render:x,addToRenderList:m,dispose:T}}function zp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let s=o,r=!1;function a(v,P,H,z,W){let j=!1;const Y=h(z,H,P);s!==Y&&(s=Y,c(s.object)),j=p(v,z,H,W),j&&g(v,z,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,S(v,P,H,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function d(v){return n.deleteVertexArray(v)}function h(v,P,H){const z=H.wireframe===!0;let W=i[v.id];W===void 0&&(W={},i[v.id]=W);let j=W[P.id];j===void 0&&(j={},W[P.id]=j);let Y=j[z];return Y===void 0&&(Y=f(l()),j[z]=Y),Y}function f(v){const P=[],H=[],z=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:z,object:v,attributes:{},index:null}}function p(v,P,H,z){const W=s.attributes,j=P.attributes;let Y=0;const J=H.getAttributes();for(const X in J)if(J[X].location>=0){const pe=W[X];let Ce=j[X];if(Ce===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Ce=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Ce=v.instanceColor)),pe===void 0||pe.attribute!==Ce||Ce&&pe.data!==Ce.data)return!0;Y++}return s.attributesNum!==Y||s.index!==z}function g(v,P,H,z){const W={},j=P.attributes;let Y=0;const J=H.getAttributes();for(const X in J)if(J[X].location>=0){let pe=j[X];pe===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor));const Ce={};Ce.attribute=pe,pe&&pe.data&&(Ce.data=pe.data),W[X]=Ce,Y++}s.attributes=W,s.attributesNum=Y,s.index=z}function x(){const v=s.newAttributes;for(let P=0,H=v.length;P<H;P++)v[P]=0}function m(v){u(v,0)}function u(v,P){const H=s.newAttributes,z=s.enabledAttributes,W=s.attributeDivisors;H[v]=1,z[v]===0&&(n.enableVertexAttribArray(v),z[v]=1),W[v]!==P&&(n.vertexAttribDivisor(v,P),W[v]=P)}function T(){const v=s.newAttributes,P=s.enabledAttributes;for(let H=0,z=P.length;H<z;H++)P[H]!==v[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function E(v,P,H,z,W,j,Y){Y===!0?n.vertexAttribIPointer(v,P,H,W,j):n.vertexAttribPointer(v,P,H,z,W,j)}function S(v,P,H,z){x();const W=z.attributes,j=H.getAttributes(),Y=P.defaultAttributeValues;for(const J in j){const X=j[J];if(X.location>=0){let ie=W[J];if(ie===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){const pe=ie.normalized,Ce=ie.itemSize,Oe=e.get(ie);if(Oe===void 0)continue;const $e=Oe.buffer,B=Oe.type,K=Oe.bytesPerElement,ne=B===n.INT||B===n.UNSIGNED_INT||ie.gpuType===ya;if(ie.isInterleavedBufferAttribute){const oe=ie.data,_e=oe.stride,Be=ie.offset;if(oe.isInstancedInterleavedBuffer){for(let be=0;be<X.locationSize;be++)u(X.location+be,oe.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let be=0;be<X.locationSize;be++)m(X.location+be);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let be=0;be<X.locationSize;be++)E(X.location+be,Ce/X.locationSize,B,pe,_e*K,(Be+Ce/X.locationSize*be)*K,ne)}else{if(ie.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)u(X.location+oe,ie.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let oe=0;oe<X.locationSize;oe++)m(X.location+oe);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let oe=0;oe<X.locationSize;oe++)E(X.location+oe,Ce/X.locationSize,B,pe,Ce*K,Ce/X.locationSize*oe*K,ne)}}else if(Y!==void 0){const pe=Y[J];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(X.location,pe);break;case 3:n.vertexAttrib3fv(X.location,pe);break;case 4:n.vertexAttrib4fv(X.location,pe);break;default:n.vertexAttrib1fv(X.location,pe)}}}}T()}function L(){R();for(const v in i){const P=i[v];for(const H in P){const z=P[H];for(const W in z)d(z[W].object),delete z[W];delete P[H]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const P=i[v.id];for(const H in P){const z=P[H];for(const W in z)d(z[W].object),delete z[W];delete P[H]}delete i[v.id]}function A(v){for(const P in i){const H=i[P];if(H[v.id]===void 0)continue;const z=H[v.id];for(const W in z)d(z[W].object),delete z[W];delete H[v.id]}}function R(){b(),r=!0,s!==o&&(s=o,c(s.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function kp(n,e,t){let i;function o(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];t.update(p,i,1)}function l(c,d,h,f){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*f[x];t.update(g,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hp(n,e,t,i){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(A){return!(A!==On&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ii&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:C}}function Gp(n){const e=this;let t=null,i=0,o=!1,s=!1;const r=new fi,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||o;return o=f,i=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!o||g===null||g.length===0||s&&!m)s?d(null):c();else{const T=s?0:i,E=T*4;let S=u.clippingState||null;l.value=S,S=d(g,f,E,p);for(let L=0;L!==E;++L)S[L]=t[L];u.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,p,g){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const u=p+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,S=p;E!==x;++E,S+=4)r.copy(h[E]).applyMatrix4(T,a),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Vp(n){let e=new WeakMap;function t(r,a){return a===Nr?r.mapping=po:a===Fr&&(r.mapping=mo),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Nr||a===Fr)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Iu(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",o),t(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const ao=4,Al=[.125,.215,.35,.446,.526,.582],Ni=20,xr=new Nc,Cl=new Qe;let vr=null,yr=0,Mr=0,Sr=!1;const Ii=(1+Math.sqrt(5))/2,io=1/Ii,Rl=[new I(-Ii,io,0),new I(Ii,io,0),new I(-io,0,Ii),new I(io,0,Ii),new I(0,Ii,-io),new I(0,Ii,io),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Wp=new I;class Pl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,s={}){const{size:r=256,position:a=Wp}=s;vr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),Sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,o,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vr,yr,Mr),this._renderer.xr.enabled=Sr,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),Sr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:jo,format:On,colorSpace:xo,depthBuffer:!1},o=Dl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(s)),this._blurMaterial=Yp(s,e,t)}return o}_compileMaterial(e){const t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,xr)}_sceneToCubeUV(e,t,i,o,s){const l=new un(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Cl),h.toneMapping=xi,h.autoClear=!1;const g=new Wn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),x=new fe(new yi,g);let m=!1;const u=e.background;u?u.isColor&&(g.color.copy(u),e.background=null,m=!0):(g.color.copy(Cl),m=!0);for(let T=0;T<6;T++){const E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[T],s.y,s.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[T]));const S=this._cubeSize;vs(o,E*S,T>2?S:0,S,S),h.setRenderTarget(o),m&&h.render(x,l),h.render(e,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=u}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===po||e.mapping===mo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new fe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;vs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,xr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rl[(o-s-1)%Rl.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,o,"latitudinal",s),this._halfBlur(r,e,i,i,o,"longitudinal",s)}_halfBlur(e,t,i,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new fe(this._lodPlanes[o],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ni-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):Ni;m>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const u=[];let T=0;for(let A=0;A<Ni;++A){const R=A/x,b=Math.exp(-R*R/2);u.push(b),A===0?T+=b:A<m&&(T+=2*b)}for(let A=0;A<u.length;A++)u[A]=u[A]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-i;const S=this._sizeLods[o],L=3*S*(o>E-ao?o-E+ao:0),C=4*(this._cubeSize-S);vs(t,L,C,3*S,2*S),l.setRenderTarget(t),l.render(h,xr)}}function Xp(n){const e=[],t=[],i=[];let o=n;const s=n-ao+1+Al.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);t.push(a);let l=1/a;r>n-ao?l=Al[r-n+ao-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,x=3,m=2,u=1,T=new Float32Array(x*g*p),E=new Float32Array(m*g*p),S=new Float32Array(u*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,R=C>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];T.set(b,x*g*C),E.set(f,m*g*C);const v=[C,C,C,C,C,C];S.set(v,u*g*C)}const L=new gn;L.setAttribute("position",new wn(T,x)),L.setAttribute("uv",new wn(E,m)),L.setAttribute("faceIndex",new wn(S,u)),e.push(L),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Dl(n,e,t){const i=new zi(n,e,t);return i.texture.mapping=Os,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vs(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function Yp(n,e,t){const i=new Float32Array(Ni),o=new I(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ll(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Il(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Fa(){return`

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
	`}function qp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Nr||l===Fr,d=l===po||l===mo;if(c||d){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pl(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&o(p)?(t===null&&(t=new Pl(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function jp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&Li("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function $p(n,e,t,i){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete o[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const T=p.array;x=p.version;for(let E=0,S=T.length;E<S;E+=3){const L=T[E+0],C=T[E+1],A=T[E+2];f.push(L,C,C,A,A,L)}}else if(g!==void 0){const T=g.array;x=g.version;for(let E=0,S=T.length/3-1;E<S;E+=3){const L=E+0,C=E+1,A=E+2;f.push(L,C,C,A,A,L)}}else return;const m=new(Tc(f)?Rc:Cc)(f,1);m.version=x;const u=s.get(h);u&&e.remove(u),s.set(h,m)}function d(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Zp(n,e,t){let i;function o(f){i=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*r),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*r,g),t.update(p,i,g))}function d(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,i,1)}function h(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let u=0;for(let T=0;T<g;T++)u+=p[T]*x[T];t.update(u,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Kp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Jp(n,e,t){const i=new WeakMap,o=new Tt;function s(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let v=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var p=v;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let L=a.attributes.position.count*S,C=1;L>e.maxTextureSize&&(C=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const A=new Float32Array(L*C*4*h),R=new wc(A,L,C,h);R.type=Jn,R.needsUpdate=!0;const b=S*4;for(let P=0;P<h;P++){const H=u[P],z=T[P],W=E[P],j=L*C*4*P;for(let Y=0;Y<H.count;Y++){const J=Y*b;g===!0&&(o.fromBufferAttribute(H,Y),A[j+J+0]=o.x,A[j+J+1]=o.y,A[j+J+2]=o.z,A[j+J+3]=0),x===!0&&(o.fromBufferAttribute(z,Y),A[j+J+4]=o.x,A[j+J+5]=o.y,A[j+J+6]=o.z,A[j+J+7]=0),m===!0&&(o.fromBufferAttribute(W,Y),A[j+J+8]=o.x,A[j+J+9]=o.y,A[j+J+10]=o.z,A[j+J+11]=W.itemSize===4?o.w:1)}}f={count:h,texture:R,size:new ht(L,C)},i.set(a,f),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Qp(n,e,t,i){let o=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(o.get(h)!==c&&(e.update(h),o.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return h}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const Oc=new on,Ul=new Ic(1,1),Bc=new wc,zc=new gu,kc=new Lc,Nl=[],Fl=[],Ol=new Float32Array(16),Bl=new Float32Array(9),zl=new Float32Array(4);function Ao(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let s=Nl[o];if(s===void 0&&(s=new Float32Array(o),Nl[o]=s),e!==0){i.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ks(n,e){let t=Fl[e];t===void 0&&(t=new Int32Array(e),Fl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function em(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;zl.set(i),n.uniformMatrix2fv(this.addr,!1,zl),Ht(t,i)}}function sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;Bl.set(i),n.uniformMatrix3fv(this.addr,!1,Bl),Ht(t,i)}}function rm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(kt(t,i))return;Ol.set(i),n.uniformMatrix4fv(this.addr,!1,Ol),Ht(t,i)}}function am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function um(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function mm(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Ul.compareFunction=Ec,s=Ul):s=Oc,t.setTexture2D(e||s,o)}function gm(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||zc,o)}function _m(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||kc,o)}function xm(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Bc,o)}function vm(n){switch(n){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return om;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return dm;case 5125:return um;case 36294:return hm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function ym(n,e){n.uniform1fv(this.addr,e)}function Mm(n,e){const t=Ao(e,this.size,2);n.uniform2fv(this.addr,t)}function Sm(n,e){const t=Ao(e,this.size,3);n.uniform3fv(this.addr,t)}function bm(n,e){const t=Ao(e,this.size,4);n.uniform4fv(this.addr,t)}function Em(n,e){const t=Ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tm(n,e){const t=Ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wm(n,e){const t=Ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Am(n,e){n.uniform1iv(this.addr,e)}function Cm(n,e){n.uniform2iv(this.addr,e)}function Rm(n,e){n.uniform3iv(this.addr,e)}function Pm(n,e){n.uniform4iv(this.addr,e)}function Dm(n,e){n.uniform1uiv(this.addr,e)}function Lm(n,e){n.uniform2uiv(this.addr,e)}function Im(n,e){n.uniform3uiv(this.addr,e)}function Um(n,e){n.uniform4uiv(this.addr,e)}function Nm(n,e,t){const i=this.cache,o=e.length,s=ks(t,o);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==o;++r)t.setTexture2D(e[r]||Oc,s[r])}function Fm(n,e,t){const i=this.cache,o=e.length,s=ks(t,o);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||zc,s[r])}function Om(n,e,t){const i=this.cache,o=e.length,s=ks(t,o);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==o;++r)t.setTextureCube(e[r]||kc,s[r])}function Bm(n,e,t){const i=this.cache,o=e.length,s=ks(t,o);kt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||Bc,s[r])}function zm(n){switch(n){case 5126:return ym;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return Em;case 35675:return Tm;case 35676:return wm;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Im;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class km{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class Hm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}}class Gm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],i)}}}const br=/(\w+)(\])?(\[|\.)?/g;function kl(n,e){n.seq.push(e),n.map[e.id]=e}function Vm(n,e,t){const i=n.name,o=i.length;for(br.lastIndex=0;;){const s=br.exec(i),r=br.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){kl(t,c===void 0?new km(a,n,e):new Hm(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Gm(a),kl(t,h)),t=h}}}class As{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),r=e.getUniformLocation(t,s.name);Vm(s,r,this)}}setValue(e,t,i,o){const s=this.map[t];s!==void 0&&s.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&i.push(r)}return i}}function Hl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wm=37297;let Xm=0;function Ym(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const Gl=new tt;function qm(n){xt._getMatrix(Gl,xt.workingColorSpace,n);const e=`mat3( ${Gl.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Rs:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Ym(n.getShaderSource(e),r)}else return o}function jm(n,e){const t=qm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $m(n,e){let t;switch(e){case Cd:t="Linear";break;case Rd:t="Reinhard";break;case Pd:t="Cineon";break;case uc:t="ACESFilmic";break;case Ld:t="AgX";break;case Id:t="Neutral";break;case Dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new I;function Zm(){xt.getLuminanceCoefficients(ys);const n=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Jm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(e,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Fo(n){return n!==""}function Wl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(n){return n.replace(eg,ng)}const tg=new Map;function ng(n,e){let t=it[e];if(t===void 0){const i=tg.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ua(t)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yl(n){return n.replace(ig,og)}function og(n,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function ql(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function rg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case Os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ag(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mo:e="ENVMAP_MODE_REFRACTION";break}return e}function lg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dc:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function cg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function dg(n,e,t,i){const o=n.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=sg(t),c=rg(t),d=ag(t),h=lg(t),f=cg(t),p=Km(t),g=Jm(s),x=o.createProgram();let m,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fo).join(`
`),u.length>0&&(u+=`
`)):(m=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),u=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?it.tonemapping_pars_fragment:"",t.toneMapping!==xi?$m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,jm("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),r=ua(r),r=Wl(r,t),r=Xl(r,t),a=ua(a),a=Wl(a,t),a=Xl(a,t),r=Yl(r),a=Yl(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=T+m+r,S=T+u+a,L=Hl(o,o.VERTEX_SHADER,E),C=Hl(o,o.FRAGMENT_SHADER,S);o.attachShader(x,L),o.attachShader(x,C),t.index0AttributeName!==void 0?o.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){const H=o.getProgramInfoLog(x).trim(),z=o.getShaderInfoLog(L).trim(),W=o.getShaderInfoLog(C).trim();let j=!0,Y=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,L,C);else{const J=Vl(o,L,"vertex"),X=Vl(o,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+J+`
`+X)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||W==="")&&(Y=!1);Y&&(P.diagnostics={runnable:j,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:u}})}o.deleteShader(L),o.deleteShader(C),R=new As(o,x),b=Qm(o,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=o.getProgramParameter(x,Wm)),v},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=C,this}let ug=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fg(e),t.set(e,i)),i}}class fg{constructor(e){this.id=ug++,this.code=e,this.usedTimes=0}}function pg(n,e,t,i,o,s,r){const a=new Ra,l=new hg,c=new Set,d=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let p=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,P,H,z){const W=H.fog,j=z.geometry,Y=b.isMeshStandardMaterial?H.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),X=J&&J.mapping===Os?J.image.height:null,ie=g[b.type];b.precision!==null&&(p=o.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ce=pe!==void 0?pe.length:0;let Oe=0;j.morphAttributes.position!==void 0&&(Oe=1),j.morphAttributes.normal!==void 0&&(Oe=2),j.morphAttributes.color!==void 0&&(Oe=3);let $e,B,K,ne;if(ie){const et=Gn[ie];$e=et.vertexShader,B=et.fragmentShader}else $e=b.vertexShader,B=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),ne=l.getFragmentShaderID(b);const oe=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Be=z.isInstancedMesh===!0,be=z.isBatchedMesh===!0,qe=!!b.map,ot=!!b.matcap,he=!!J,w=!!b.aoMap,nt=!!b.lightMap,ke=!!b.bumpMap,Ye=!!b.normalMap,Re=!!b.displacementMap,dt=!!b.emissiveMap,Pe=!!b.metalnessMap,M=!!b.roughnessMap,_=b.anisotropy>0,D=b.clearcoat>0,V=b.dispersion>0,$=b.iridescence>0,q=b.sheen>0,Ee=b.transmission>0,de=_&&!!b.anisotropyMap,Te=D&&!!b.clearcoatMap,Ke=D&&!!b.clearcoatNormalMap,re=D&&!!b.clearcoatRoughnessMap,Me=$&&!!b.iridescenceMap,Ne=$&&!!b.iridescenceThicknessMap,Ge=q&&!!b.sheenColorMap,we=q&&!!b.sheenRoughnessMap,st=!!b.specularMap,Q=!!b.specularColorMap,De=!!b.specularIntensityMap,N=Ee&&!!b.transmissionMap,ae=Ee&&!!b.thicknessMap,F=!!b.gradientMap,Z=!!b.alphaMap,me=b.alphaTest>0,le=!!b.alphaHash,Fe=!!b.extensions;let rt=xi;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(rt=n.toneMapping);const St={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:B,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:be,batchingColor:be&&z._colorsTexture!==null,instancing:Be,instancingColor:Be&&z.instanceColor!==null,instancingMorph:Be&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:xo,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:ot,envMap:he,envMapMode:he&&J.mapping,envMapCubeUVHeight:X,aoMap:w,lightMap:nt,bumpMap:ke,normalMap:Ye,displacementMap:f&&Re,emissiveMap:dt,normalMapObjectSpace:Ye&&b.normalMapType===Od,normalMapTangentSpace:Ye&&b.normalMapType===bc,metalnessMap:Pe,roughnessMap:M,anisotropy:_,anisotropyMap:de,clearcoat:D,clearcoatMap:Te,clearcoatNormalMap:Ke,clearcoatRoughnessMap:re,dispersion:V,iridescence:$,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:q,sheenColorMap:Ge,sheenRoughnessMap:we,specularMap:st,specularColorMap:Q,specularIntensityMap:De,transmission:Ee,transmissionMap:N,thicknessMap:ae,gradientMap:F,opaque:b.transparent===!1&&b.blending===lo&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:me,alphaHash:le,combine:b.combine,mapUv:qe&&x(b.map.channel),aoMapUv:w&&x(b.aoMap.channel),lightMapUv:nt&&x(b.lightMap.channel),bumpMapUv:ke&&x(b.bumpMap.channel),normalMapUv:Ye&&x(b.normalMap.channel),displacementMapUv:Re&&x(b.displacementMap.channel),emissiveMapUv:dt&&x(b.emissiveMap.channel),metalnessMapUv:Pe&&x(b.metalnessMap.channel),roughnessMapUv:M&&x(b.roughnessMap.channel),anisotropyMapUv:de&&x(b.anisotropyMap.channel),clearcoatMapUv:Te&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(b.sheenRoughnessMap.channel),specularMapUv:st&&x(b.specularMap.channel),specularColorMapUv:Q&&x(b.specularColorMap.channel),specularIntensityMapUv:De&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:ae&&x(b.thicknessMap.channel),alphaMapUv:Z&&x(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ye||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(qe||Z),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:_e,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:dt&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===In,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Fe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&b.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function u(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)v.push(P),v.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(T(v,b),E(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function T(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function E(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function S(b){const v=g[b.type];let P;if(v){const H=Gn[v];P=Ru.clone(H.uniforms)}else P=b.uniforms;return P}function L(b,v){let P;for(let H=0,z=d.length;H<z;H++){const W=d[H];if(W.cacheKey===v){P=W,++P.usedTimes;break}}return P===void 0&&(P=new dg(n,v,b,s),d.push(P)),P}function C(b){if(--b.usedTimes===0){const v=d.indexOf(b);d[v]=d[d.length-1],d.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:S,acquireProgram:L,releaseProgram:C,releaseShaderCache:A,programs:d,dispose:R}}function mg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:s}}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function jl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $l(){const n=[];let e=0;const t=[],i=[],o=[];function s(){e=0,t.length=0,i.length=0,o.length=0}function r(h,f,p,g,x,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=x,u.group=m),e++,u}function a(h,f,p,g,x,m){const u=r(h,f,p,g,x,m);p.transmission>0?i.push(u):p.transparent===!0?o.push(u):t.push(u)}function l(h,f,p,g,x,m){const u=r(h,f,p,g,x,m);p.transmission>0?i.unshift(u):p.transparent===!0?o.unshift(u):t.unshift(u)}function c(h,f){t.length>1&&t.sort(h||gg),i.length>1&&i.sort(f||jl),o.length>1&&o.sort(f||jl)}function d(){for(let h=e,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:o,init:s,push:a,unshift:l,finish:d,sort:c}}function _g(){let n=new WeakMap;function e(i,o){const s=n.get(i);let r;return s===void 0?(r=new $l,n.set(i,[r])):o>=s.length?(r=new $l,s.push(r)):r=s[o],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function xg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Qe};break;case"SpotLight":t={position:new I,direction:new I,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function vg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let yg=0;function Mg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sg(n){const e=new xg,t=vg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const o=new I,s=new Pt,r=new Pt;function a(c){let d=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,T=0,E=0,S=0,L=0,C=0,A=0;c.sort(Mg);for(let b=0,v=c.length;b<v;b++){const P=c[b],H=P.color,z=P.intensity,W=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=H.r*z,h+=H.g*z,f+=H.b*z;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],z);A++}else if(P.isDirectionalLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=Y,p++}else if(P.isSpotLight){const Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(H).multiplyScalar(z),Y.distance=W,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[x]=Y;const J=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,J.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=j,S++}x++}else if(P.isRectAreaLight){const Y=e.get(P);Y.color.copy(H).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Y,m++}else if(P.isPointLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(z),Y.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[u]=Y,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==S||R.numSpotMaps!==L||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+L-C,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=S,R.numSpotMaps=L,R.numLightProbes=A,i.version=yg++)}function l(c,d){let h=0,f=0,p=0,g=0,x=0;const m=d.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){const E=c[u];if(E.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(m),h++}else if(E.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),o.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(o),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),r.identity(),s.copy(E.matrixWorld),s.premultiply(m),r.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),g++}else if(E.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Zl(n){const e=new Sg(n),t=[],i=[];function o(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function r(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function bg(n){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new Zl(n),e.set(o,[a])):s>=r.length?(a=new Zl(n),r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function wg(n,e,t){let i=new Da;const o=new ht,s=new ht,r=new Tt,a=new zu({depthPacking:Fd}),l=new ku,c={},d=t.maxTextureSize,h={[vi]:Yt,[Yt]:vi,[In]:In},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Eg,fragmentShader:Tg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let u=this.type;this.render=function(C,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(_i),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=u!==Kn&&this.type===Kn,W=u===Kn&&this.type!==Kn;for(let j=0,Y=C.length;j<Y;j++){const J=C[j],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const ie=X.getFrameExtents();if(o.multiply(ie),s.copy(X.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/ie.x),o.x=s.x*ie.x,X.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/ie.y),o.y=s.y*ie.y,X.mapSize.y=s.y)),X.map===null||z===!0||W===!0){const Ce=this.type!==Kn?{minFilter:Bn,magFilter:Bn}:{};X.map!==null&&X.map.dispose(),X.map=new zi(o.x,o.y,Ce),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const pe=X.getViewportCount();for(let Ce=0;Ce<pe;Ce++){const Oe=X.getViewport(Ce);r.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),H.viewport(r),X.updateMatrices(J,Ce),i=X.getFrustum(),S(A,R,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Kn&&T(X,R),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,v,P)};function T(C,A){const R=e.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zi(o.x,o.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,R,p,x,null)}function E(C,A,R,b){let v=null;const P=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)v=P;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=v.uuid,z=A.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let j=W[z];j===void 0&&(j=v.clone(),W[z]=j,A.addEventListener("dispose",L)),v=j}if(v.visible=A.visible,v.wireframe=A.wireframe,b===Kn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=n.properties.get(v);H.light=R}return v}function S(C,A,R,b,v){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Kn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const z=e.update(C),W=C.material;if(Array.isArray(W)){const j=z.groups;for(let Y=0,J=j.length;Y<J;Y++){const X=j[Y],ie=W[X.materialIndex];if(ie&&ie.visible){const pe=E(C,ie,b,v);C.onBeforeShadow(n,C,A,R,z,pe,X),n.renderBufferDirect(R,null,z,pe,C,X),C.onAfterShadow(n,C,A,R,z,pe,X)}}}else if(W.visible){const j=E(C,W,b,v);C.onBeforeShadow(n,C,A,R,z,j,null),n.renderBufferDirect(R,null,z,j,C,null),C.onAfterShadow(n,C,A,R,z,j,null)}}const H=C.children;for(let z=0,W=H.length;z<W;z++)S(H[z],A,R,b,v)}function L(C){C.target.removeEventListener("dispose",L);for(const R in c){const b=c[R],v=C.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}const Ag={[Cr]:Rr,[Pr]:Ir,[Dr]:Ur,[fo]:Lr,[Rr]:Cr,[Ir]:Pr,[Ur]:Dr,[Lr]:fo};function Cg(n,e){function t(){let N=!1;const ae=new Tt;let F=null;const Z=new Tt(0,0,0,0);return{setMask:function(me){F!==me&&!N&&(n.colorMask(me,me,me,me),F=me)},setLocked:function(me){N=me},setClear:function(me,le,Fe,rt,St){St===!0&&(me*=rt,le*=rt,Fe*=rt),ae.set(me,le,Fe,rt),Z.equals(ae)===!1&&(n.clearColor(me,le,Fe,rt),Z.copy(ae))},reset:function(){N=!1,F=null,Z.set(-1,0,0,0)}}}function i(){let N=!1,ae=!1,F=null,Z=null,me=null;return{setReversed:function(le){if(ae!==le){const Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);const rt=me;me=null,this.setClear(rt)}ae=le},getReversed:function(){return ae},setTest:function(le){le?oe(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(le){F!==le&&!N&&(n.depthMask(le),F=le)},setFunc:function(le){if(ae&&(le=Ag[le]),Z!==le){switch(le){case Cr:n.depthFunc(n.NEVER);break;case Rr:n.depthFunc(n.ALWAYS);break;case Pr:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Dr:n.depthFunc(n.EQUAL);break;case Lr:n.depthFunc(n.GEQUAL);break;case Ir:n.depthFunc(n.GREATER);break;case Ur:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=le}},setLocked:function(le){N=le},setClear:function(le){me!==le&&(ae&&(le=1-le),n.clearDepth(le),me=le)},reset:function(){N=!1,F=null,Z=null,me=null,ae=!1}}}function o(){let N=!1,ae=null,F=null,Z=null,me=null,le=null,Fe=null,rt=null,St=null;return{setTest:function(et){N||(et?oe(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(et){ae!==et&&!N&&(n.stencilMask(et),ae=et)},setFunc:function(et,Gt,sn){(F!==et||Z!==Gt||me!==sn)&&(n.stencilFunc(et,Gt,sn),F=et,Z=Gt,me=sn)},setOp:function(et,Gt,sn){(le!==et||Fe!==Gt||rt!==sn)&&(n.stencilOp(et,Gt,sn),le=et,Fe=Gt,rt=sn)},setLocked:function(et){N=et},setClear:function(et){St!==et&&(n.clearStencil(et),St=et)},reset:function(){N=!1,ae=null,F=null,Z=null,me=null,le=null,Fe=null,rt=null,St=null}}}const s=new t,r=new i,a=new o,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,T=null,E=null,S=null,L=null,C=null,A=new Qe(0,0,0),R=0,b=!1,v=null,P=null,H=null,z=null,W=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,J=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=J>=2);let ie=null,pe={};const Ce=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),$e=new Tt().fromArray(Ce),B=new Tt().fromArray(Oe);function K(N,ae,F,Z){const me=new Uint8Array(4),le=n.createTexture();n.bindTexture(N,le),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<F;Fe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ae+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return le}const ne={};ne[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),r.setFunc(fo),ke(!1),Ye(Xa),oe(n.CULL_FACE),w(_i);function oe(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function _e(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function Be(N,ae){return h[N]!==ae?(n.bindFramebuffer(N,ae),h[N]=ae,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function be(N,ae){let F=p,Z=!1;if(N){F=f.get(ae),F===void 0&&(F=[],f.set(ae,F));const me=N.textures;if(F.length!==me.length||F[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Fe=me.length;le<Fe;le++)F[le]=n.COLOR_ATTACHMENT0+le;F.length=me.length,Z=!0}}else F[0]!==n.BACK&&(F[0]=n.BACK,Z=!0);Z&&n.drawBuffers(F)}function qe(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const ot={[Ui]:n.FUNC_ADD,[cd]:n.FUNC_SUBTRACT,[dd]:n.FUNC_REVERSE_SUBTRACT};ot[ud]=n.MIN,ot[hd]=n.MAX;const he={[fd]:n.ZERO,[pd]:n.ONE,[md]:n.SRC_COLOR,[wr]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[_d]:n.DST_ALPHA,[gd]:n.ONE_MINUS_SRC_COLOR,[Ar]:n.ONE_MINUS_SRC_ALPHA,[yd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Ed]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function w(N,ae,F,Z,me,le,Fe,rt,St,et){if(N===_i){x===!0&&(_e(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),N!==ld){if(N!==m||et!==b){if((u!==Ui||S!==Ui)&&(n.blendEquation(n.FUNC_ADD),u=Ui,S=Ui),et)switch(N){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case qa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ja:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case qa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ja:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,E=null,L=null,C=null,A.set(0,0,0),R=0,m=N,b=et}return}me=me||ae,le=le||F,Fe=Fe||Z,(ae!==u||me!==S)&&(n.blendEquationSeparate(ot[ae],ot[me]),u=ae,S=me),(F!==T||Z!==E||le!==L||Fe!==C)&&(n.blendFuncSeparate(he[F],he[Z],he[le],he[Fe]),T=F,E=Z,L=le,C=Fe),(rt.equals(A)===!1||St!==R)&&(n.blendColor(rt.r,rt.g,rt.b,St),A.copy(rt),R=St),m=N,b=!1}function nt(N,ae){N.side===In?_e(n.CULL_FACE):oe(n.CULL_FACE);let F=N.side===Yt;ae&&(F=!F),ke(F),N.blending===lo&&N.transparent===!1?w(_i):w(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const Z=N.stencilWrite;a.setTest(Z),Z&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function Ye(N){N!==rd?(oe(n.CULL_FACE),N!==P&&(N===Xa?n.cullFace(n.BACK):N===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),P=N}function Re(N){N!==H&&(Y&&n.lineWidth(N),H=N)}function dt(N,ae,F){N?(oe(n.POLYGON_OFFSET_FILL),(z!==ae||W!==F)&&(n.polygonOffset(ae,F),z=ae,W=F)):_e(n.POLYGON_OFFSET_FILL)}function Pe(N){N?oe(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function M(N){N===void 0&&(N=n.TEXTURE0+j-1),ie!==N&&(n.activeTexture(N),ie=N)}function _(N,ae,F){F===void 0&&(ie===null?F=n.TEXTURE0+j-1:F=ie);let Z=pe[F];Z===void 0&&(Z={type:void 0,texture:void 0},pe[F]=Z),(Z.type!==N||Z.texture!==ae)&&(ie!==F&&(n.activeTexture(F),ie=F),n.bindTexture(N,ae||ne[N]),Z.type=N,Z.texture=ae)}function D(){const N=pe[ie];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function V(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(N){$e.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),$e.copy(N))}function we(N){B.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),B.copy(N))}function st(N,ae){let F=c.get(ae);F===void 0&&(F=new WeakMap,c.set(ae,F));let Z=F.get(N);Z===void 0&&(Z=n.getUniformBlockIndex(ae,N.name),F.set(N,Z))}function Q(N,ae){const Z=c.get(ae).get(N);l.get(ae)!==Z&&(n.uniformBlockBinding(ae,Z,N.__bindingPointIndex),l.set(ae,Z))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ie=null,pe={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,T=null,E=null,S=null,L=null,C=null,A=new Qe(0,0,0),R=0,b=!1,v=null,P=null,H=null,z=null,W=null,$e.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:oe,disable:_e,bindFramebuffer:Be,drawBuffers:be,useProgram:qe,setBlending:w,setMaterial:nt,setFlipSided:ke,setCullFace:Ye,setLineWidth:Re,setPolygonOffset:dt,setScissorTest:Pe,activeTexture:M,bindTexture:_,unbindTexture:D,compressedTexImage2D:V,compressedTexImage3D:$,texImage2D:Me,texImage3D:Ne,updateUBOMapping:st,uniformBlockBinding:Q,texStorage2D:Ke,texStorage3D:re,texSubImage2D:q,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:Te,scissor:Ge,viewport:we,reset:De}}function Rg(n,e,t,i,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return p?new OffscreenCanvas(M,_):Wo("canvas")}function x(M,_,D){let V=1;const $=Pe(M);if(($.width>D||$.height>D)&&(V=D/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const q=Math.floor(V*$.width),Ee=Math.floor(V*$.height);h===void 0&&(h=g(q,Ee));const de=_?g(q,Ee):h;return de.width=q,de.height=Ee,de.getContext("2d").drawImage(M,0,0,q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+Ee+")."),de}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),M;return M}function m(M){return M.generateMipmaps}function u(M){n.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(M,_,D,V,$=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q=_;if(_===n.RED&&(D===n.FLOAT&&(q=n.R32F),D===n.HALF_FLOAT&&(q=n.R16F),D===n.UNSIGNED_BYTE&&(q=n.R8)),_===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(q=n.R8UI),D===n.UNSIGNED_SHORT&&(q=n.R16UI),D===n.UNSIGNED_INT&&(q=n.R32UI),D===n.BYTE&&(q=n.R8I),D===n.SHORT&&(q=n.R16I),D===n.INT&&(q=n.R32I)),_===n.RG&&(D===n.FLOAT&&(q=n.RG32F),D===n.HALF_FLOAT&&(q=n.RG16F),D===n.UNSIGNED_BYTE&&(q=n.RG8)),_===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(q=n.RG8UI),D===n.UNSIGNED_SHORT&&(q=n.RG16UI),D===n.UNSIGNED_INT&&(q=n.RG32UI),D===n.BYTE&&(q=n.RG8I),D===n.SHORT&&(q=n.RG16I),D===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(q=n.RGB8UI),D===n.UNSIGNED_SHORT&&(q=n.RGB16UI),D===n.UNSIGNED_INT&&(q=n.RGB32UI),D===n.BYTE&&(q=n.RGB8I),D===n.SHORT&&(q=n.RGB16I),D===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),D===n.UNSIGNED_INT&&(q=n.RGBA32UI),D===n.BYTE&&(q=n.RGBA8I),D===n.SHORT&&(q=n.RGBA16I),D===n.INT&&(q=n.RGBA32I)),_===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),_===n.RGBA){const Ee=$?Rs:xt.getTransfer(V);D===n.FLOAT&&(q=n.RGBA32F),D===n.HALF_FLOAT&&(q=n.RGBA16F),D===n.UNSIGNED_BYTE&&(q=Ee===Et?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(M,_){let D;return M?_===null||_===Bi||_===go?D=n.DEPTH24_STENCIL8:_===Jn?D=n.DEPTH32F_STENCIL8:_===Go&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Bi||_===go?D=n.DEPTH_COMPONENT24:_===Jn?D=n.DEPTH_COMPONENT32F:_===Go&&(D=n.DEPTH_COMPONENT16),D}function L(M,_){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bn&&M.minFilter!==Fn?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function C(M){const _=M.target;_.removeEventListener("dispose",C),R(_),_.isVideoTexture&&d.delete(_)}function A(M){const _=M.target;_.removeEventListener("dispose",A),v(_)}function R(M){const _=i.get(M);if(_.__webglInit===void 0)return;const D=M.source,V=f.get(D);if(V){const $=V[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(M),Object.keys(V).length===0&&f.delete(D)}i.remove(M)}function b(M){const _=i.get(M);n.deleteTexture(_.__webglTexture);const D=M.source,V=f.get(D);delete V[_.__cacheKey],r.memory.textures--}function v(M){const _=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let $=0;$<_.__webglFramebuffer[V].length;$++)n.deleteFramebuffer(_.__webglFramebuffer[V][$]);else n.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)n.deleteFramebuffer(_.__webglFramebuffer[V]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const D=M.textures;for(let V=0,$=D.length;V<$;V++){const q=i.get(D[V]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(D[V])}i.remove(M)}let P=0;function H(){P=0}function z(){const M=P;return M>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+o.maxTextures),P+=1,M}function W(M){const _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function j(M,_){const D=i.get(M);if(M.isVideoTexture&&Re(M),M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){const V=M.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(D,M,_);return}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+_)}function Y(M,_){const D=i.get(M);if(M.version>0&&D.__version!==M.version){B(D,M,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+_)}function J(M,_){const D=i.get(M);if(M.version>0&&D.__version!==M.version){B(D,M,_);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+_)}function X(M,_){const D=i.get(M);if(M.version>0&&D.__version!==M.version){K(D,M,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+_)}const ie={[Ho]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[Or]:n.MIRRORED_REPEAT},pe={[Bn]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[qs]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},Ce={[Bd]:n.NEVER,[Wd]:n.ALWAYS,[zd]:n.LESS,[Ec]:n.LEQUAL,[kd]:n.EQUAL,[Vd]:n.GEQUAL,[Hd]:n.GREATER,[Gd]:n.NOTEQUAL};function Oe(M,_){if(_.type===Jn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Fn||_.magFilter===qs||_.magFilter===Ko||_.magFilter===gi||_.minFilter===Fn||_.minFilter===qs||_.minFilter===Ko||_.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,ie[_.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,ie[_.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,ie[_.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,pe[_.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ce[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bn||_.minFilter!==Ko&&_.minFilter!==gi||_.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,o.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function $e(M,_){let D=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",C));const V=_.source;let $=f.get(V);$===void 0&&($={},f.set(V,$));const q=W(_);if(q!==M.__cacheKey){$[q]===void 0&&($[q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,D=!0),$[q].usedTimes++;const Ee=$[M.__cacheKey];Ee!==void 0&&($[M.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(_)),M.__cacheKey=q,M.__webglTexture=$[q].texture}return D}function B(M,_,D){let V=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=n.TEXTURE_3D);const $=$e(M,_),q=_.source;t.bindTexture(V,M.__webglTexture,n.TEXTURE0+D);const Ee=i.get(q);if(q.version!==Ee.__version||$===!0){t.activeTexture(n.TEXTURE0+D);const de=xt.getPrimaries(xt.workingColorSpace),Te=_.colorSpace===pi?null:xt.getPrimaries(_.colorSpace),Ke=_.colorSpace===pi||de===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let re=x(_.image,!1,o.maxTextureSize);re=dt(_,re);const Me=s.convert(_.format,_.colorSpace),Ne=s.convert(_.type);let Ge=E(_.internalFormat,Me,Ne,_.colorSpace,_.isVideoTexture);Oe(V,_);let we;const st=_.mipmaps,Q=_.isVideoTexture!==!0,De=Ee.__version===void 0||$===!0,N=q.dataReady,ae=L(_,re);if(_.isDepthTexture)Ge=S(_.format===_o,_.type),De&&(Q?t.texStorage2D(n.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Me,Ne,null));else if(_.isDataTexture)if(st.length>0){Q&&De&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,st[0].width,st[0].height);for(let F=0,Z=st.length;F<Z;F++)we=st[F],Q?N&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,we.width,we.height,Me,Ne,we.data):t.texImage2D(n.TEXTURE_2D,F,Ge,we.width,we.height,0,Me,Ne,we.data);_.generateMipmaps=!1}else Q?(De&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,re.width,re.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Me,Ne,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Me,Ne,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Q&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ge,st[0].width,st[0].height,re.depth);for(let F=0,Z=st.length;F<Z;F++)if(we=st[F],_.format!==On)if(Me!==null)if(Q){if(N)if(_.layerUpdates.size>0){const me=wl(we.width,we.height,_.format,_.type);for(const le of _.layerUpdates){const Fe=we.data.subarray(le*me/we.data.BYTES_PER_ELEMENT,(le+1)*me/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,le,we.width,we.height,1,Me,Fe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,we.width,we.height,re.depth,Me,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,F,Ge,we.width,we.height,re.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,F,0,0,0,we.width,we.height,re.depth,Me,Ne,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,F,Ge,we.width,we.height,re.depth,0,Me,Ne,we.data)}else{Q&&De&&t.texStorage2D(n.TEXTURE_2D,ae,Ge,st[0].width,st[0].height);for(let F=0,Z=st.length;F<Z;F++)we=st[F],_.format!==On?Me!==null?Q?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,F,0,0,we.width,we.height,Me,we.data):t.compressedTexImage2D(n.TEXTURE_2D,F,Ge,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?N&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,we.width,we.height,Me,Ne,we.data):t.texImage2D(n.TEXTURE_2D,F,Ge,we.width,we.height,0,Me,Ne,we.data)}else if(_.isDataArrayTexture)if(Q){if(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ge,re.width,re.height,re.depth),N)if(_.layerUpdates.size>0){const F=wl(re.width,re.height,_.format,_.type);for(const Z of _.layerUpdates){const me=re.data.subarray(Z*F/re.data.BYTES_PER_ELEMENT,(Z+1)*F/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,Me,Ne,me)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Ne,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,Me,Ne,re.data);else if(_.isData3DTexture)Q?(De&&t.texStorage3D(n.TEXTURE_3D,ae,Ge,re.width,re.height,re.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Ne,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,Me,Ne,re.data);else if(_.isFramebufferTexture){if(De)if(Q)t.texStorage2D(n.TEXTURE_2D,ae,Ge,re.width,re.height);else{let F=re.width,Z=re.height;for(let me=0;me<ae;me++)t.texImage2D(n.TEXTURE_2D,me,Ge,F,Z,0,Me,Ne,null),F>>=1,Z>>=1}}else if(st.length>0){if(Q&&De){const F=Pe(st[0]);t.texStorage2D(n.TEXTURE_2D,ae,Ge,F.width,F.height)}for(let F=0,Z=st.length;F<Z;F++)we=st[F],Q?N&&t.texSubImage2D(n.TEXTURE_2D,F,0,0,Me,Ne,we):t.texImage2D(n.TEXTURE_2D,F,Ge,Me,Ne,we);_.generateMipmaps=!1}else if(Q){if(De){const F=Pe(re);t.texStorage2D(n.TEXTURE_2D,ae,Ge,F.width,F.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ne,re)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Me,Ne,re);m(_)&&u(V),Ee.__version=q.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function K(M,_,D){if(_.image.length!==6)return;const V=$e(M,_),$=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+D);const q=i.get($);if($.version!==q.__version||V===!0){t.activeTexture(n.TEXTURE0+D);const Ee=xt.getPrimaries(xt.workingColorSpace),de=_.colorSpace===pi?null:xt.getPrimaries(_.colorSpace),Te=_.colorSpace===pi||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ke=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,Me=[];for(let Z=0;Z<6;Z++)!Ke&&!re?Me[Z]=x(_.image[Z],!0,o.maxCubemapSize):Me[Z]=re?_.image[Z].image:_.image[Z],Me[Z]=dt(_,Me[Z]);const Ne=Me[0],Ge=s.convert(_.format,_.colorSpace),we=s.convert(_.type),st=E(_.internalFormat,Ge,we,_.colorSpace),Q=_.isVideoTexture!==!0,De=q.__version===void 0||V===!0,N=$.dataReady;let ae=L(_,Ne);Oe(n.TEXTURE_CUBE_MAP,_);let F;if(Ke){Q&&De&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,st,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){F=Me[Z].mipmaps;for(let me=0;me<F.length;me++){const le=F[me];_.format!==On?Ge!==null?Q?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,le.width,le.height,Ge,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,st,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,le.width,le.height,Ge,we,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,st,le.width,le.height,0,Ge,we,le.data)}}}else{if(F=_.mipmaps,Q&&De){F.length>0&&ae++;const Z=Pe(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,st,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){Q?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Me[Z].width,Me[Z].height,Ge,we,Me[Z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,Me[Z].width,Me[Z].height,0,Ge,we,Me[Z].data);for(let me=0;me<F.length;me++){const Fe=F[me].image[Z].image;Q?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,Fe.width,Fe.height,Ge,we,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,st,Fe.width,Fe.height,0,Ge,we,Fe.data)}}else{Q?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ge,we,Me[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,Ge,we,Me[Z]);for(let me=0;me<F.length;me++){const le=F[me];Q?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,Ge,we,le.image[Z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,st,Ge,we,le.image[Z])}}}m(_)&&u(n.TEXTURE_CUBE_MAP),q.__version=$.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ne(M,_,D,V,$,q){const Ee=s.convert(D.format,D.colorSpace),de=s.convert(D.type),Te=E(D.internalFormat,Ee,de,D.colorSpace),Ke=i.get(_),re=i.get(D);if(re.__renderTarget=_,!Ke.__hasExternalTextures){const Me=Math.max(1,_.width>>q),Ne=Math.max(1,_.height>>q);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,q,Te,Me,Ne,_.depth,0,Ee,de,null):t.texImage2D($,q,Te,Me,Ne,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,$,re.__webglTexture,0,ke(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,$,re.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(M,_,D){if(n.bindRenderbuffer(n.RENDERBUFFER,M),_.depthBuffer){const V=_.depthTexture,$=V&&V.isDepthTexture?V.type:null,q=S(_.stencilBuffer,$),Ee=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=ke(_);Ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,q,_.width,_.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,M)}else{const V=_.textures;for(let $=0;$<V.length;$++){const q=V[$],Ee=s.convert(q.format,q.colorSpace),de=s.convert(q.type),Te=E(q.internalFormat,Ee,de,q.colorSpace),Ke=ke(_);D&&Ye(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Te,_.width,_.height):Ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,Te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=i.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);const $=V.__webglTexture,q=ke(_);if(_.depthTexture.format===co)Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(_.depthTexture.format===_o)Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Be(M){const _=i.get(M),D=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){const V=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){const $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=V}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");_e(_.__webglFramebuffer,M)}else if(D){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=n.createRenderbuffer(),oe(_.__webglDepthbuffer[V],M,!1);else{const $=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),oe(_.__webglDepthbuffer,M,!1);else{const V=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,$)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(M,_,D){const V=i.get(M);_!==void 0&&ne(V.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Be(M)}function qe(M){const _=M.texture,D=i.get(M),V=i.get(_);M.addEventListener("dispose",A);const $=M.textures,q=M.isWebGLCubeRenderTarget===!0,Ee=$.length>1;if(Ee||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=_.version,r.memory.textures++),q){D.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[de]=[];for(let Te=0;Te<_.mipmaps.length;Te++)D.__webglFramebuffer[de][Te]=n.createFramebuffer()}else D.__webglFramebuffer[de]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)D.__webglFramebuffer[de]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,Te=$.length;de<Te;de++){const Ke=i.get($[de]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),r.memory.textures++)}if(M.samples>0&&Ye(M)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let de=0;de<$.length;de++){const Te=$[de];D.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[de]);const Ke=s.convert(Te.format,Te.colorSpace),re=s.convert(Te.type),Me=E(Te.internalFormat,Ke,re,Te.colorSpace,M.isXRRenderTarget===!0),Ne=ke(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,D.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(D.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)ne(D.__webglFramebuffer[de][Te],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Te);else ne(D.__webglFramebuffer[de],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,Te=$.length;de<Te;de++){const Ke=$[de],re=i.get(Ke);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Oe(n.TEXTURE_2D,Ke),ne(D.__webglFramebuffer,M,Ke,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(Ke)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(de=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,V.__webglTexture),Oe(de,_),_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)ne(D.__webglFramebuffer[Te],M,_,n.COLOR_ATTACHMENT0,de,Te);else ne(D.__webglFramebuffer,M,_,n.COLOR_ATTACHMENT0,de,0);m(_)&&u(de),t.unbindTexture()}M.depthBuffer&&Be(M)}function ot(M){const _=M.textures;for(let D=0,V=_.length;D<V;D++){const $=_[D];if(m($)){const q=T(M),Ee=i.get($).__webglTexture;t.bindTexture(q,Ee),u(q),t.unbindTexture()}}}const he=[],w=[];function nt(M){if(M.samples>0){if(Ye(M)===!1){const _=M.textures,D=M.width,V=M.height;let $=n.COLOR_BUFFER_BIT;const q=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(M),de=_.length>1;if(de)for(let Te=0;Te<_.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(M.resolveDepthBuffer&&(M.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);const Ke=i.get(_[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,D,V,0,0,D,V,$,n.NEAREST),l===!0&&(he.length=0,w.length=0,he.push(n.COLOR_ATTACHMENT0+Te),M.depthBuffer&&M.resolveDepthBuffer===!1&&(he.push(q),w.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,w)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Te=0;Te<_.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);const Ke=i.get(_[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){const _=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ke(M){return Math.min(o.maxSamples,M.samples)}function Ye(M){const _=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Re(M){const _=r.render.frame;d.get(M)!==_&&(d.set(M,_),M.update())}function dt(M,_){const D=M.colorSpace,V=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||D!==xo&&D!==pi&&(xt.getTransfer(D)===Et?(V!==On||$!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function Pe(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=j,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=be,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ye}function Pg(n,e){function t(i,o=pi){let s;const r=xt.getTransfer(o);if(i===ii)return n.UNSIGNED_BYTE;if(i===Ma)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fc)return n.BYTE;if(i===pc)return n.SHORT;if(i===Go)return n.UNSIGNED_SHORT;if(i===ya)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===jo)return n.HALF_FLOAT;if(i===gc)return n.ALPHA;if(i===_c)return n.RGB;if(i===On)return n.RGBA;if(i===xc)return n.LUMINANCE;if(i===vc)return n.LUMINANCE_ALPHA;if(i===co)return n.DEPTH_COMPONENT;if(i===_o)return n.DEPTH_STENCIL;if(i===yc)return n.RED;if(i===ba)return n.RED_INTEGER;if(i===Mc)return n.RG;if(i===Ea)return n.RG_INTEGER;if(i===Ta)return n.RGBA_INTEGER;if(i===Ss||i===bs||i===Es||i===Ts)if(r===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ss)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ss)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Es)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Br||i===zr||i===kr||i===Hr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Br)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gr||i===Vr||i===Wr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gr||i===Vr)return r===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xr||i===Yr||i===qr||i===jr||i===$r||i===Zr||i===Kr||i===Jr||i===Qr||i===ea||i===ta||i===na||i===ia||i===oa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$r)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qr)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ea)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ta)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===na)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ia)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oa)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ws||i===sa||i===ra)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ws)return r===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ra)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===aa||i===la||i===ca)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ws)return s.COMPRESSED_RED_RGTC1_EXT;if(i===aa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new on,s=e.properties.get(o);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xn({vertexShader:Dg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends bo{constructor(e,t){super();const i=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const x=new Ig,m=t.getContextAttributes();let u=null,T=null;const E=[],S=[],L=new ht;let C=null;const A=new un;A.viewport=new Tt;const R=new un;R.viewport=new Tt;const b=[A,R],v=new Zu;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=E[B];return K===void 0&&(K=new fr,E[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=E[B];return K===void 0&&(K=new fr,E[B]=K),K.getGripSpace()},this.getHand=function(B){let K=E[B];return K===void 0&&(K=new fr,E[B]=K),K.getHandSpace()};function z(B){const K=S.indexOf(B.inputSource);if(K===-1)return;const ne=E[K];ne!==void 0&&(ne.update(B.inputSource,B.frame,c||r),ne.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",j);for(let B=0;B<E.length;B++){const K=S[B];K!==null&&(S[B]=null,E[B].disconnect(K))}P=null,H=null,x.reset(),e.setRenderTarget(u),p=null,f=null,h=null,o=null,T=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(B){if(o=B,o!==null){if(u=e.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",W),o.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,oe=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?_o:co,oe=m.stencil?go:Bi);const Be={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=new XRWebGLBinding(o,t),f=h.createProjectionLayer(Be),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new zi(f.textureWidth,f.textureHeight,{format:On,type:ii,depthTexture:new Ic(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(o,t,ne),o.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new zi(p.framebufferWidth,p.framebufferHeight,{format:On,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),$e.setContext(o),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(B){for(let K=0;K<B.removed.length;K++){const ne=B.removed[K],oe=S.indexOf(ne);oe>=0&&(S[oe]=null,E[oe].disconnect(ne))}for(let K=0;K<B.added.length;K++){const ne=B.added[K];let oe=S.indexOf(ne);if(oe===-1){for(let Be=0;Be<E.length;Be++)if(Be>=S.length){S.push(ne),oe=Be;break}else if(S[Be]===null){S[Be]=ne,oe=Be;break}if(oe===-1)break}const _e=E[oe];_e&&_e.connect(ne)}}const Y=new I,J=new I;function X(B,K,ne){Y.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(ne.matrixWorld);const oe=Y.distanceTo(J),_e=K.projectionMatrix.elements,Be=ne.projectionMatrix.elements,be=_e[14]/(_e[10]-1),qe=_e[14]/(_e[10]+1),ot=(_e[9]+1)/_e[5],he=(_e[9]-1)/_e[5],w=(_e[8]-1)/_e[0],nt=(Be[8]+1)/Be[0],ke=be*w,Ye=be*nt,Re=oe/(-w+nt),dt=Re*-w;if(K.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(dt),B.translateZ(Re),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),_e[10]===-1)B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Pe=be+Re,M=qe+Re,_=ke-dt,D=Ye+(oe-dt),V=ot*qe/M*Pe,$=he*qe/M*Pe;B.projectionMatrix.makePerspective(_,D,V,$,Pe,M),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function ie(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(o===null)return;let K=B.near,ne=B.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),v.near=R.near=A.near=K,v.far=R.far=A.far=ne,(P!==v.near||H!==v.far)&&(o.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,H=v.far),A.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,v.layers.mask=A.layers.mask|R.layers.mask;const oe=B.parent,_e=v.cameras;ie(v,oe);for(let Be=0;Be<_e.length;Be++)ie(_e[Be],oe);_e.length===2?X(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),pe(B,v,oe)};function pe(B,K,ne){ne===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(ne.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Vo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Ce=null;function Oe(B,K){if(d=K.getViewerPose(c||r),g=K,d!==null){const ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let oe=!1;ne.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let be=0;be<ne.length;be++){const qe=ne[be];let ot=null;if(p!==null)ot=p.getViewport(qe);else{const w=h.getViewSubImage(f,qe);ot=w.viewport,be===0&&(e.setRenderTargetTextures(T,w.colorTexture,f.ignoreDepthValues?void 0:w.depthStencilTexture),e.setRenderTarget(T))}let he=b[be];he===void 0&&(he=new un,he.layers.enable(be),he.viewport=new Tt,b[be]=he),he.matrix.fromArray(qe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(qe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ot.x,ot.y,ot.width,ot.height),be===0&&(v.matrix.copy(he.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(he)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&h){const be=h.getDepthInformation(ne[0]);be&&be.isValid&&be.texture&&x.init(e,be,o.renderState)}}for(let ne=0;ne<E.length;ne++){const oe=S[ne],_e=E[ne];oe!==null&&_e!==void 0&&_e.update(oe,K,c||r)}Ce&&Ce(B,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const $e=new Fc;$e.setAnimationLoop(Oe),this.setAnimationLoop=function(B){Ce=B},this.dispose=function(){}}}const Ci=new An,Ng=new Pt;function Fg(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Pc(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function o(m,u,T,E,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),d(m,u)):u.isMeshStandardMaterial?(s(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,S)):u.isMeshMatcapMaterial?(s(m,u),g(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),x(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Yt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Yt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const T=e.get(u),E=T.envMap,S=T.envMapRotation;E&&(m.envMap.value=E,Ci.copy(S),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ci)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=E*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){const T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Og(n,e,t,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const S=E.program;i.uniformBlockBinding(T,S)}function c(T,E){let S=o[T.id];S===void 0&&(g(T),S=d(T),o[T.id]=S,T.addEventListener("dispose",m));const L=E.program;i.updateUBOMapping(T,L);const C=e.render.frame;s[T.id]!==C&&(f(T),s[T.id]=C)}function d(T){const E=h();T.__bindingPointIndex=E;const S=n.createBuffer(),L=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function h(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const E=o[T.id],S=T.uniforms,L=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,A=S.length;C<A;C++){const R=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,v=R.length;b<v;b++){const P=R[b];if(p(P,C,b,L)===!0){const H=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let j=0;j<z.length;j++){const Y=z[j],J=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,H+W,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,E,S,L){const C=T.value,A=E+"_"+S;if(L[A]===void 0)return typeof C=="number"||typeof C=="boolean"?L[A]=C:L[A]=C.clone(),!0;{const R=L[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return L[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(T){const E=T.uniforms;let S=0;const L=16;for(let A=0,R=E.length;A<R;A++){const b=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,P=b.length;v<P;v++){const H=b[v],z=Array.isArray(H.value)?H.value:[H.value];for(let W=0,j=z.length;W<j;W++){const Y=z[W],J=x(Y),X=S%L,ie=X%J.boundary,pe=X+ie;S+=ie,pe!==0&&L-pe<J.storage&&(S+=L-pe),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=J.storage}}}const C=S%L;return C>0&&(S+=L-C),T.__size=S,T.__cache={},this}function x(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const S=r.indexOf(E.__bindingPointIndex);r.splice(S,1),n.deleteBuffer(o[E.id]),delete o[E.id],delete s[E.id]}function u(){for(const T in o)n.deleteBuffer(o[T]);r=[],o={},s={}}return{bind:l,update:c,dispose:u}}class Bg{constructor(e={}){const{canvas:t=au(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,u=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=xi,this.toneMappingExposure=1;const S=this;let L=!1,C=0,A=0,R=null,b=-1,v=null;const P=new Tt,H=new Tt;let z=null;const W=new Qe(0);let j=0,Y=t.width,J=t.height,X=1,ie=null,pe=null;const Ce=new Tt(0,0,Y,J),Oe=new Tt(0,0,Y,J);let $e=!1;const B=new Da;let K=!1,ne=!1;this.transmissionResolutionScale=1;const oe=new Pt,_e=new Pt,Be=new I,be=new Tt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function he(){return R===null?X:1}let w=i;function nt(y,U){return t.getContext(y,U)}try{const y={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",le,!1),w===null){const U="webgl2";if(w=nt(U,y),w===null)throw nt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let ke,Ye,Re,dt,Pe,M,_,D,V,$,q,Ee,de,Te,Ke,re,Me,Ne,Ge,we,st,Q,De,N;function ae(){ke=new jp(w),ke.init(),Q=new Pg(w,ke),Ye=new Hp(w,ke,e,Q),Re=new Cg(w,ke),Ye.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),dt=new Kp(w),Pe=new mg,M=new Rg(w,ke,Re,Pe,Ye,Q,dt),_=new Vp(S),D=new qp(S),V=new nh(w),De=new zp(w,V),$=new $p(w,V,dt,De),q=new Qp(w,$,V,dt),Ge=new Jp(w,Ye,M),re=new Gp(Pe),Ee=new pg(S,_,D,ke,Ye,De,re),de=new Fg(S,Pe),Te=new _g,Ke=new bg(ke),Ne=new Bp(S,_,D,Re,q,p,l),Me=new wg(S,q,Ye),N=new Og(w,dt,Ye,Re),we=new kp(w,ke,dt),st=new Zp(w,ke,dt),dt.programs=Ee.programs,S.capabilities=Ye,S.extensions=ke,S.properties=Pe,S.renderLists=Te,S.shadowMap=Me,S.state=Re,S.info=dt}ae();const F=new Ug(S,w);this.xr=F,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const y=ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(Y,J,!1))},this.getSize=function(y){return y.set(Y,J)},this.setSize=function(y,U,k=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,J=U,t.width=Math.floor(y*X),t.height=Math.floor(U*X),k===!0&&(t.style.width=y+"px",t.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Y*X,J*X).floor()},this.setDrawingBufferSize=function(y,U,k){Y=y,J=U,X=k,t.width=Math.floor(y*k),t.height=Math.floor(U*k),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(Ce)},this.setViewport=function(y,U,k,G){y.isVector4?Ce.set(y.x,y.y,y.z,y.w):Ce.set(y,U,k,G),Re.viewport(P.copy(Ce).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,U,k,G){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,U,k,G),Re.scissor(H.copy(Oe).multiplyScalar(X).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(y){Re.setScissorTest($e=y)},this.setOpaqueSort=function(y){ie=y},this.setTransparentSort=function(y){pe=y},this.getClearColor=function(y){return y.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,k=!0){let G=0;if(y){let O=!1;if(R!==null){const te=R.texture.format;O=te===Ta||te===Ea||te===ba}if(O){const te=R.texture.type,xe=te===ii||te===Bi||te===Go||te===go||te===Ma||te===Sa,Se=Ne.getClearColor(),Le=Ne.getClearAlpha(),je=Se.r,Ze=Se.g,Ve=Se.b;xe?(g[0]=je,g[1]=Ze,g[2]=Ve,g[3]=Le,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=je,x[1]=Ze,x[2]=Ve,x[3]=Le,w.clearBufferiv(w.COLOR,0,x))}else G|=w.COLOR_BUFFER_BIT}U&&(G|=w.DEPTH_BUFFER_BIT),k&&(G|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),Te.dispose(),Ke.dispose(),Pe.dispose(),_.dispose(),D.dispose(),q.dispose(),De.dispose(),N.dispose(),Ee.dispose(),F.dispose(),F.removeEventListener("sessionstart",rn),F.removeEventListener("sessionend",Hn),an.stop()};function Z(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const y=dt.autoReset,U=Me.enabled,k=Me.autoUpdate,G=Me.needsUpdate,O=Me.type;ae(),dt.autoReset=y,Me.enabled=U,Me.autoUpdate=k,Me.needsUpdate=G,Me.type=O}function le(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Fe(y){const U=y.target;U.removeEventListener("dispose",Fe),rt(U)}function rt(y){St(y),Pe.remove(y)}function St(y){const U=Pe.get(y).programs;U!==void 0&&(U.forEach(function(k){Ee.releaseProgram(k)}),y.isShaderMaterial&&Ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,k,G,O,te){U===null&&(U=qe);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Se=wt(y,U,k,G,O);Re.setMaterial(G,xe);let Le=k.index,je=1;if(G.wireframe===!0){if(Le=$.getWireframeAttribute(k),Le===void 0)return;je=2}const Ze=k.drawRange,Ve=k.attributes.position;let ft=Ze.start*je,vt=(Ze.start+Ze.count)*je;te!==null&&(ft=Math.max(ft,te.start*je),vt=Math.min(vt,(te.start+te.count)*je)),Le!==null?(ft=Math.max(ft,0),vt=Math.min(vt,Le.count)):Ve!=null&&(ft=Math.max(ft,0),vt=Math.min(vt,Ve.count));const Ot=vt-ft;if(Ot<0||Ot===1/0)return;De.setup(O,G,Se,k,Le);let Ut,_t=we;if(Le!==null&&(Ut=V.get(Le),_t=st,_t.setIndex(Ut)),O.isMesh)G.wireframe===!0?(Re.setLineWidth(G.wireframeLinewidth*he()),_t.setMode(w.LINES)):_t.setMode(w.TRIANGLES);else if(O.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),Re.setLineWidth(Xe*he()),O.isLineSegments?_t.setMode(w.LINES):O.isLineLoop?_t.setMode(w.LINE_LOOP):_t.setMode(w.LINE_STRIP)}else O.isPoints?_t.setMode(w.POINTS):O.isSprite&&_t.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Li("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))_t.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Xe=O._multiDrawStarts,Xt=O._multiDrawCounts,yt=O._multiDrawCount,Rn=Le?V.get(Le).bytesPerElement:1,Vi=Pe.get(G).currentProgram.getUniforms();for(let hn=0;hn<yt;hn++)Vi.setValue(w,"_gl_DrawID",hn),_t.render(Xe[hn]/Rn,Xt[hn])}else if(O.isInstancedMesh)_t.renderInstances(ft,Ot,O.count);else if(k.isInstancedBufferGeometry){const Xe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Xt=Math.min(k.instanceCount,Xe);_t.renderInstances(ft,Ot,Xt)}else _t.render(ft,Ot)};function et(y,U,k){y.transparent===!0&&y.side===In&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,Ie(y,U,k),y.side=vi,y.needsUpdate=!0,Ie(y,U,k),y.side=In):Ie(y,U,k)}this.compile=function(y,U,k=null){k===null&&(k=y),u=Ke.get(k),u.init(U),E.push(u),k.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),y!==k&&y.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();const G=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const te=O.material;if(te)if(Array.isArray(te))for(let xe=0;xe<te.length;xe++){const Se=te[xe];et(Se,k,O),G.add(Se)}else et(te,k,O),G.add(te)}),u=E.pop(),G},this.compileAsync=function(y,U,k=null){const G=this.compile(y,U,k);return new Promise(O=>{function te(){if(G.forEach(function(xe){Pe.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){O(y);return}setTimeout(te,10)}ke.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Gt=null;function sn(y){Gt&&Gt(y)}function rn(){an.stop()}function Hn(){an.start()}const an=new Fc;an.setAnimationLoop(sn),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(y){Gt=y,F.setAnimationLoop(y),y===null?an.stop():an.start()},F.addEventListener("sessionstart",rn),F.addEventListener("sessionend",Hn),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(U),U=F.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,U,R),u=Ke.get(y,E.length),u.init(U),E.push(u),_e.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),B.setFromProjectionMatrix(_e),ne=this.localClippingEnabled,K=re.init(this.clippingPlanes,ne),m=Te.get(y,T.length),m.init(),T.push(m),F.enabled===!0&&F.isPresenting===!0){const te=S.xr.getDepthSensingMesh();te!==null&&oi(te,U,-1/0,S.sortObjects)}oi(y,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ie,pe),ot=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,ot&&Ne.addToRenderList(m,y),this.info.render.frame++,K===!0&&re.beginShadows();const k=u.state.shadowsArray;Me.render(k,y,U),K===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(u.setupLights(),U.isArrayCamera){const te=U.cameras;if(O.length>0)for(let xe=0,Se=te.length;xe<Se;xe++){const Le=te[xe];ge(G,O,y,Le)}ot&&Ne.render(y);for(let xe=0,Se=te.length;xe<Se;xe++){const Le=te[xe];ee(m,y,Le,Le.viewport)}}else O.length>0&&ge(G,O,y,U),ot&&Ne.render(y),ee(m,y,U);R!==null&&A===0&&(M.updateMultisampleRenderTarget(R),M.updateRenderTargetMipmap(R)),y.isScene===!0&&y.onAfterRender(S,y,U),De.resetDefaultState(),b=-1,v=null,E.pop(),E.length>0?(u=E[E.length-1],K===!0&&re.setGlobalState(S.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function oi(y,U,k,G){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||B.intersectsSprite(y)){G&&be.setFromMatrixPosition(y.matrixWorld).applyMatrix4(_e);const xe=q.update(y),Se=y.material;Se.visible&&m.push(y,xe,Se,k,be.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||B.intersectsObject(y))){const xe=q.update(y),Se=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),be.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),be.copy(xe.boundingSphere.center)),be.applyMatrix4(y.matrixWorld).applyMatrix4(_e)),Array.isArray(Se)){const Le=xe.groups;for(let je=0,Ze=Le.length;je<Ze;je++){const Ve=Le[je],ft=Se[Ve.materialIndex];ft&&ft.visible&&m.push(y,xe,ft,k,be.z,Ve)}}else Se.visible&&m.push(y,xe,Se,k,be.z,null)}}const te=y.children;for(let xe=0,Se=te.length;xe<Se;xe++)oi(te[xe],U,k,G)}function ee(y,U,k,G){const O=y.opaque,te=y.transmissive,xe=y.transparent;u.setupLightsView(k),K===!0&&re.setGlobalState(S.clippingPlanes,k),G&&Re.viewport(P.copy(G)),O.length>0&&ue(O,U,k),te.length>0&&ue(te,U,k),xe.length>0&&ue(xe,U,k),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ge(y,U,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new zi(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?jo:ii,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const te=u.state.transmissionRenderTarget[G.id],xe=G.viewport||P;te.setSize(xe.z*S.transmissionResolutionScale,xe.w*S.transmissionResolutionScale);const Se=S.getRenderTarget();S.setRenderTarget(te),S.getClearColor(W),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),ot&&Ne.render(k);const Le=S.toneMapping;S.toneMapping=xi;const je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),K===!0&&re.setGlobalState(S.clippingPlanes,G),ue(y,k,G),M.updateMultisampleRenderTarget(te),M.updateRenderTargetMipmap(te),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ve=0,ft=U.length;Ve<ft;Ve++){const vt=U[Ve],Ot=vt.object,Ut=vt.geometry,_t=vt.material,Xe=vt.group;if(_t.side===In&&Ot.layers.test(G.layers)){const Xt=_t.side;_t.side=Yt,_t.needsUpdate=!0,Ae(Ot,k,G,Ut,_t,Xe),_t.side=Xt,_t.needsUpdate=!0,Ze=!0}}Ze===!0&&(M.updateMultisampleRenderTarget(te),M.updateRenderTargetMipmap(te))}S.setRenderTarget(Se),S.setClearColor(W,j),je!==void 0&&(G.viewport=je),S.toneMapping=Le}function ue(y,U,k){const G=U.isScene===!0?U.overrideMaterial:null;for(let O=0,te=y.length;O<te;O++){const xe=y[O],Se=xe.object,Le=xe.geometry,je=G===null?xe.material:G,Ze=xe.group;Se.layers.test(k.layers)&&Ae(Se,U,k,Le,je,Ze)}}function Ae(y,U,k,G,O,te){y.onBeforeRender(S,U,k,G,O,te),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(S,U,k,G,y,te),O.transparent===!0&&O.side===In&&O.forceSinglePass===!1?(O.side=Yt,O.needsUpdate=!0,S.renderBufferDirect(k,U,G,O,y,te),O.side=vi,O.needsUpdate=!0,S.renderBufferDirect(k,U,G,O,y,te),O.side=In):S.renderBufferDirect(k,U,G,O,y,te),y.onAfterRender(S,U,k,G,O,te)}function Ie(y,U,k){U.isScene!==!0&&(U=qe);const G=Pe.get(y),O=u.state.lights,te=u.state.shadowsArray,xe=O.state.version,Se=Ee.getParameters(y,O.state,te,U,k),Le=Ee.getProgramCacheKey(Se);let je=G.programs;G.environment=y.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(y.isMeshStandardMaterial?D:_).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,je===void 0&&(y.addEventListener("dispose",Fe),je=new Map,G.programs=je);let Ze=je.get(Le);if(Ze!==void 0){if(G.currentProgram===Ze&&G.lightsStateVersion===xe)return Mt(y,Se),Ze}else Se.uniforms=Ee.getUniforms(y),y.onBeforeCompile(Se,S),Ze=Ee.acquireProgram(Se,Le),je.set(Le,Ze),G.uniforms=Se.uniforms;const Ve=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=re.uniform),Mt(y,Se),G.needsLights=lt(y),G.lightsStateVersion=xe,G.needsLights&&(Ve.ambientLightColor.value=O.state.ambient,Ve.lightProbe.value=O.state.probe,Ve.directionalLights.value=O.state.directional,Ve.directionalLightShadows.value=O.state.directionalShadow,Ve.spotLights.value=O.state.spot,Ve.spotLightShadows.value=O.state.spotShadow,Ve.rectAreaLights.value=O.state.rectArea,Ve.ltc_1.value=O.state.rectAreaLTC1,Ve.ltc_2.value=O.state.rectAreaLTC2,Ve.pointLights.value=O.state.point,Ve.pointLightShadows.value=O.state.pointShadow,Ve.hemisphereLights.value=O.state.hemi,Ve.directionalShadowMap.value=O.state.directionalShadowMap,Ve.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ve.spotShadowMap.value=O.state.spotShadowMap,Ve.spotLightMatrix.value=O.state.spotLightMatrix,Ve.spotLightMap.value=O.state.spotLightMap,Ve.pointShadowMap.value=O.state.pointShadowMap,Ve.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ze,G.uniformsList=null,Ze}function Je(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=As.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Mt(y,U){const k=Pe.get(y);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function wt(y,U,k,G,O){U.isScene!==!0&&(U=qe),M.resetTextureUnits();const te=U.fog,xe=G.isMeshStandardMaterial?U.environment:null,Se=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xo,Le=(G.isMeshStandardMaterial?D:_).get(G.envMap||xe),je=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ze=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ve=!!k.morphAttributes.position,ft=!!k.morphAttributes.normal,vt=!!k.morphAttributes.color;let Ot=xi;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ot=S.toneMapping);const Ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=Ut!==void 0?Ut.length:0,Xe=Pe.get(G),Xt=u.state.lights;if(K===!0&&(ne===!0||y!==v)){const Jt=y===v&&G.id===b;re.setState(G,y,Jt)}let yt=!1;G.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Xt.state.version||Xe.outputColorSpace!==Se||O.isBatchedMesh&&Xe.batching===!1||!O.isBatchedMesh&&Xe.batching===!0||O.isBatchedMesh&&Xe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Xe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Xe.instancing===!1||!O.isInstancedMesh&&Xe.instancing===!0||O.isSkinnedMesh&&Xe.skinning===!1||!O.isSkinnedMesh&&Xe.skinning===!0||O.isInstancedMesh&&Xe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Xe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Xe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Xe.instancingMorph===!1&&O.morphTexture!==null||Xe.envMap!==Le||G.fog===!0&&Xe.fog!==te||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==re.numPlanes||Xe.numIntersection!==re.numIntersection)||Xe.vertexAlphas!==je||Xe.vertexTangents!==Ze||Xe.morphTargets!==Ve||Xe.morphNormals!==ft||Xe.morphColors!==vt||Xe.toneMapping!==Ot||Xe.morphTargetsCount!==_t)&&(yt=!0):(yt=!0,Xe.__version=G.version);let Rn=Xe.currentProgram;yt===!0&&(Rn=Ie(G,U,O));let Vi=!1,hn=!1,Co=!1;const Lt=Rn.getUniforms(),_n=Xe.uniforms;if(Re.useProgram(Rn.program)&&(Vi=!0,hn=!0,Co=!0),G.id!==b&&(b=G.id,hn=!0),Vi||v!==y){Re.buffers.depth.getReversed()?(oe.copy(y.projectionMatrix),cu(oe),du(oe),Lt.setValue(w,"projectionMatrix",oe)):Lt.setValue(w,"projectionMatrix",y.projectionMatrix),Lt.setValue(w,"viewMatrix",y.matrixWorldInverse);const ln=Lt.map.cameraPosition;ln!==void 0&&ln.setValue(w,Be.setFromMatrixPosition(y.matrixWorld)),Ye.logarithmicDepthBuffer&&Lt.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Lt.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,hn=!0,Co=!0)}if(O.isSkinnedMesh){Lt.setOptional(w,O,"bindMatrix"),Lt.setOptional(w,O,"bindMatrixInverse");const Jt=O.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Lt.setValue(w,"boneTexture",Jt.boneTexture,M))}O.isBatchedMesh&&(Lt.setOptional(w,O,"batchingTexture"),Lt.setValue(w,"batchingTexture",O._matricesTexture,M),Lt.setOptional(w,O,"batchingIdTexture"),Lt.setValue(w,"batchingIdTexture",O._indirectTexture,M),Lt.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&Lt.setValue(w,"batchingColorTexture",O._colorsTexture,M));const xn=k.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ge.update(O,k,Rn),(hn||Xe.receiveShadow!==O.receiveShadow)&&(Xe.receiveShadow=O.receiveShadow,Lt.setValue(w,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(_n.envMap.value=Le,_n.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),hn&&(Lt.setValue(w,"toneMappingExposure",S.toneMappingExposure),Xe.needsLights&&At(_n,Co),te&&G.fog===!0&&de.refreshFogUniforms(_n,te),de.refreshMaterialUniforms(_n,G,X,J,u.state.transmissionRenderTarget[y.id]),As.upload(w,Je(Xe),_n,M)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(As.upload(w,Je(Xe),_n,M),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Lt.setValue(w,"center",O.center),Lt.setValue(w,"modelViewMatrix",O.modelViewMatrix),Lt.setValue(w,"normalMatrix",O.normalMatrix),Lt.setValue(w,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Jt=G.uniformsGroups;for(let ln=0,Ys=Jt.length;ln<Ys;ln++){const Si=Jt[ln];N.update(Si,Rn),N.bind(Si,Rn)}}return Rn}function At(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function lt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(y,U,k){Pe.get(y.texture).__webglTexture=U,Pe.get(y.depthTexture).__webglTexture=k;const G=Pe.get(y);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){const k=Pe.get(y);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};const ze=w.createFramebuffer();this.setRenderTarget=function(y,U=0,k=0){R=y,C=U,A=k;let G=!0,O=null,te=!1,xe=!1;if(y){const Le=Pe.get(y);if(Le.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(w.FRAMEBUFFER,null),G=!1;else if(Le.__webglFramebuffer===void 0)M.setupRenderTarget(y);else if(Le.__hasExternalTextures)M.rebindTextures(y,Pe.get(y.texture).__webglTexture,Pe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ve=y.depthTexture;if(Le.__boundDepthTexture!==Ve){if(Ve!==null&&Pe.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(y)}}const je=y.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(xe=!0);const Ze=Pe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ze[U])?O=Ze[U][k]:O=Ze[U],te=!0):y.samples>0&&M.useMultisampledRTT(y)===!1?O=Pe.get(y).__webglMultisampledFramebuffer:Array.isArray(Ze)?O=Ze[k]:O=Ze,P.copy(y.viewport),H.copy(y.scissor),z=y.scissorTest}else P.copy(Ce).multiplyScalar(X).floor(),H.copy(Oe).multiplyScalar(X).floor(),z=$e;if(k!==0&&(O=ze),Re.bindFramebuffer(w.FRAMEBUFFER,O)&&G&&Re.drawBuffers(y,O),Re.viewport(P),Re.scissor(H),Re.setScissorTest(z),te){const Le=Pe.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,Le.__webglTexture,k)}else if(xe){const Le=Pe.get(y.texture),je=U;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Le.__webglTexture,k,je)}else if(y!==null&&k!==0){const Le=Pe.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Le.__webglTexture,k)}b=-1},this.readRenderTargetPixels=function(y,U,k,G,O,te,xe){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Re.bindFramebuffer(w.FRAMEBUFFER,Se);try{const Le=y.texture,je=Le.format,Ze=Le.type;if(!Ye.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-G&&k>=0&&k<=y.height-O&&w.readPixels(U,k,G,O,Q.convert(je),Q.convert(Ze),te)}finally{const Le=R!==null?Pe.get(R).__webglFramebuffer:null;Re.bindFramebuffer(w.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(y,U,k,G,O,te,xe){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Pe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){const Le=y.texture,je=Le.format,Ze=Le.type;if(!Ye.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-G&&k>=0&&k<=y.height-O){Re.bindFramebuffer(w.FRAMEBUFFER,Se);const Ve=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ve),w.bufferData(w.PIXEL_PACK_BUFFER,te.byteLength,w.STREAM_READ),w.readPixels(U,k,G,O,Q.convert(je),Q.convert(Ze),0);const ft=R!==null?Pe.get(R).__webglFramebuffer:null;Re.bindFramebuffer(w.FRAMEBUFFER,ft);const vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await lu(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ve),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,te),w.deleteBuffer(Ve),w.deleteSync(vt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,k=0){y.isTexture!==!0&&(Li("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);const G=Math.pow(2,-k),O=Math.floor(y.image.width*G),te=Math.floor(y.image.height*G),xe=U!==null?U.x:0,Se=U!==null?U.y:0;M.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,k,0,0,xe,Se,O,te),Re.unbindTexture()};const at=w.createFramebuffer(),It=w.createFramebuffer();this.copyTextureToTexture=function(y,U,k=null,G=null,O=0,te=null){y.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,y=arguments[1],U=arguments[2],te=arguments[3]||0,k=null),te===null&&(O!==0?(Li("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let xe,Se,Le,je,Ze,Ve,ft,vt,Ot;const Ut=y.isCompressedTexture?y.mipmaps[te]:y.image;if(k!==null)xe=k.max.x-k.min.x,Se=k.max.y-k.min.y,Le=k.isBox3?k.max.z-k.min.z:1,je=k.min.x,Ze=k.min.y,Ve=k.isBox3?k.min.z:0;else{const xn=Math.pow(2,-O);xe=Math.floor(Ut.width*xn),Se=Math.floor(Ut.height*xn),y.isDataArrayTexture?Le=Ut.depth:y.isData3DTexture?Le=Math.floor(Ut.depth*xn):Le=1,je=0,Ze=0,Ve=0}G!==null?(ft=G.x,vt=G.y,Ot=G.z):(ft=0,vt=0,Ot=0);const _t=Q.convert(U.format),Xe=Q.convert(U.type);let Xt;U.isData3DTexture?(M.setTexture3D(U,0),Xt=w.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(M.setTexture2DArray(U,0),Xt=w.TEXTURE_2D_ARRAY):(M.setTexture2D(U,0),Xt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,U.unpackAlignment);const yt=w.getParameter(w.UNPACK_ROW_LENGTH),Rn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Vi=w.getParameter(w.UNPACK_SKIP_PIXELS),hn=w.getParameter(w.UNPACK_SKIP_ROWS),Co=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ut.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ut.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,je),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ze),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ve);const Lt=y.isDataArrayTexture||y.isData3DTexture,_n=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const xn=Pe.get(y),Jt=Pe.get(U),ln=Pe.get(xn.__renderTarget),Ys=Pe.get(Jt.__renderTarget);Re.bindFramebuffer(w.READ_FRAMEBUFFER,ln.__webglFramebuffer),Re.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ys.__webglFramebuffer);for(let Si=0;Si<Le;Si++)Lt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pe.get(y).__webglTexture,O,Ve+Si),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,te,Ot+Si)),w.blitFramebuffer(je,Ze,xe,Se,ft,vt,xe,Se,w.DEPTH_BUFFER_BIT,w.NEAREST);Re.bindFramebuffer(w.READ_FRAMEBUFFER,null),Re.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||y.isRenderTargetTexture||Pe.has(y)){const xn=Pe.get(y),Jt=Pe.get(U);Re.bindFramebuffer(w.READ_FRAMEBUFFER,at),Re.bindFramebuffer(w.DRAW_FRAMEBUFFER,It);for(let ln=0;ln<Le;ln++)Lt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,xn.__webglTexture,O,Ve+ln):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xn.__webglTexture,O),_n?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Jt.__webglTexture,te,Ot+ln):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Jt.__webglTexture,te),O!==0?w.blitFramebuffer(je,Ze,xe,Se,ft,vt,xe,Se,w.COLOR_BUFFER_BIT,w.NEAREST):_n?w.copyTexSubImage3D(Xt,te,ft,vt,Ot+ln,je,Ze,xe,Se):w.copyTexSubImage2D(Xt,te,ft,vt,je,Ze,xe,Se);Re.bindFramebuffer(w.READ_FRAMEBUFFER,null),Re.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else _n?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(Xt,te,ft,vt,Ot,xe,Se,Le,_t,Xe,Ut.data):U.isCompressedArrayTexture?w.compressedTexSubImage3D(Xt,te,ft,vt,Ot,xe,Se,Le,_t,Ut.data):w.texSubImage3D(Xt,te,ft,vt,Ot,xe,Se,Le,_t,Xe,Ut):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,te,ft,vt,xe,Se,_t,Xe,Ut.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,te,ft,vt,Ut.width,Ut.height,_t,Ut.data):w.texSubImage2D(w.TEXTURE_2D,te,ft,vt,xe,Se,_t,Xe,Ut);w.pixelStorei(w.UNPACK_ROW_LENGTH,yt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Rn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Vi),w.pixelStorei(w.UNPACK_SKIP_ROWS,hn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Co),te===0&&U.generateMipmaps&&w.generateMipmap(Xt),Re.unbindTexture()},this.copyTextureToTexture3D=function(y,U,k=null,G=null,O=0){return y.isTexture!==!0&&(Li("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,y=arguments[2],U=arguments[3],O=arguments[4]||0),Li('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,k,G,O)},this.initRenderTarget=function(y){Pe.get(y).__webglFramebuffer===void 0&&M.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?M.setTextureCube(y,0):y.isData3DTexture?M.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?M.setTexture2DArray(y,0):M.setTexture2D(y,0),Re.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,Re.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}class zg{constructor(e=56,t="emp_carbine"){ce(this,"camera");ce(this,"mode","third_person");ce(this,"yaw",0);ce(this,"pitch",.14);ce(this,"distance",3.1);ce(this,"smoothPos",new I(.68,1.8,7.1));ce(this,"smoothLook",new I(.68,1.35,-14));ce(this,"recoilZ",0);ce(this,"isAiming",!1);ce(this,"snapNextFrame",!0);this.camera=new un(e,window.innerWidth/Math.max(1,window.innerHeight),.08,180),this.camera.layers.enable(0),this.camera.layers.enable(1)}setAiming(e){this.isAiming=e}shiftBy(e,t){this.smoothPos.x+=e,this.smoothPos.z+=t,this.smoothLook.x+=e,this.smoothLook.z+=t}setWeapon(e){}triggerRecoil(e){this.recoilZ=Math.min(.14,this.recoilZ+e*.4)}getFirstPersonMuzzleWorldPosition(e){return this.camera.updateMatrixWorld(!0),this.camera.getWorldPosition(e)}toggleMode(){return this.mode==="third_person"?this.distance<8?(this.distance=14,this.snapNextFrame=!0,this.mode):this.setMode("first_person"):(this.distance=2.05,this.setMode("third_person"))}setMode(e){return this.mode===e?this.mode:(this.mode=e,this.snapNextFrame=!0,this.mode==="first_person"?(this.pitch=se.clamp(this.pitch,-1.2,1.2),this.camera.fov=68,this.camera.layers.disable(1)):(this.pitch=se.clamp(this.pitch,-1.52,1.52),this.distance=Math.max(2.2,this.distance),this.camera.fov=56,this.camera.layers.enable(1)),this.camera.updateProjectionMatrix(),this.mode)}addLookDelta(e,t,i=.0026){this.yaw-=e*i;const o=(this.mode==="first_person",-1.52),s=(this.mode==="first_person",1.52);this.pitch=se.clamp(this.pitch-t*i,o,s)}addZoomDelta(e){if(this.mode==="first_person")return e>0?(this.distance=2.4,this.setMode("third_person"),{modeChanged:!0,mode:this.mode}):{modeChanged:!1,mode:this.mode};const t=this.distance+e*.0045;return t<2&&e<0?(this.distance=2.05,this.setMode("first_person"),{modeChanged:!0,mode:this.mode}):(this.distance=se.clamp(t,2.05,14),{modeChanged:!1,mode:this.mode})}update(e,t,i,o){const s=1-Math.exp(-14*t);this.recoilZ=se.lerp(this.recoilZ,0,1-Math.exp(-18*t));const r=this.mode==="first_person"?this.isAiming?50:68:this.isAiming?42:56;if(Math.abs(this.camera.fov-r)>.05&&(this.camera.fov=se.lerp(this.camera.fov,r,1-Math.exp(-14*t)),this.camera.updateProjectionMatrix()),this.mode==="first_person"){const L=o?Math.sin(i*11)*.035:Math.sin(i*2.2)*.006,C=new I(e.x,e.y+1.44+L,e.z);this.snapNextFrame?(this.smoothPos.copy(C),this.snapNextFrame=!1):this.smoothPos.lerp(C,1-Math.exp(-26*t)),this.camera.position.copy(this.smoothPos);const A=new An(this.pitch,this.yaw,0,"YXZ");this.camera.quaternion.setFromEuler(A);return}const a=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),d=-Math.sin(this.yaw),h=Math.cos(this.pitch),f=Math.sin(this.pitch),p=new I(a*h,f,l*h).normalize(),g=new I(e.x,e.y+1.44,e.z),x=g.clone().addScaledVector(p,28),m=se.clamp((this.distance-2.3)/(14-2.3),0,1),u=m*m*(3-2*m),T=se.lerp(.68,0,u),E=se.lerp(.12,1.76,u),S=new I(g.x-p.x*this.distance+c*T,Math.max(.45,g.y-p.y*this.distance+E),g.z-p.z*this.distance+d*T);this.snapNextFrame?(this.smoothPos.copy(S),this.smoothLook.copy(x),this.snapNextFrame=!1):(this.smoothPos.lerp(S,s),this.smoothLook.lerp(x,1-Math.exp(-28*t))),this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLook)}}class kg{constructor(e){ce(this,"renderer");this.renderer=new Bg({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=dn,this.renderer.toneMapping=uc,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=cc,this.resize()}resize(){const e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1)}render(e,t){const i=window.innerWidth/Math.max(1,window.innerHeight);Math.abs(t.aspect-i)>.001&&(t.aspect=i,t.updateProjectionMatrix()),this.renderer.render(e,t)}dispose(){this.renderer.dispose()}}const No=new I;function yn(n,e,t,i,o,s){const r=2*Math.PI*o/4,a=Math.max(s-2*o,0),l=Math.PI/4;No.copy(e),No[i]=0,No.normalize();const c=.5*r/(r+a),d=1-No.angleTo(n)/l;return Math.sign(No[t])===1?d*c:a/(r+a)+c+c*(1-d)}class Hg extends yi{constructor(e=1,t=1,i=1,o=2,s=.1){if(o=o*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),o===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new I,l=new I,c=new I(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,g=new I,x=.5/o;for(let m=0,u=0;m<d.length;m+=3,u+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*s,d[m+1]=c.y*Math.sign(a.y)+l.y*s,d[m+2]=c.z*Math.sign(a.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[u+0]=yn(g,l,"z","y",s,i),f[u+1]=1-yn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[u+0]=1-yn(g,l,"z","y",s,i),f[u+1]=1-yn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[u+0]=1-yn(g,l,"x","z",s,e),f[u+1]=yn(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),f[u+0]=1-yn(g,l,"x","z",s,e),f[u+1]=1-yn(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),f[u+0]=1-yn(g,l,"x","y",s,e),f[u+1]=1-yn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[u+0]=yn(g,l,"x","y",s,e),f[u+1]=1-yn(g,l,"y","x",s,t);break}}}const yo={uPlanetOrigin:{value:new I(0,0,0)},uCurvature:{value:.0055}};function Is(n){n.onBeforeCompile=e=>{e.uniforms.uPlanetOrigin=yo.uPlanetOrigin,e.uniforms.uCurvature=yo.uCurvature,e.vertexShader=`uniform vec3 uPlanetOrigin;
uniform float uCurvature;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 worldPosCurv = modelMatrix * mvPosition;
      float cdx = worldPosCurv.x - uPlanetOrigin.x;
      float cdz = worldPosCurv.z - uPlanetOrigin.z;
      worldPosCurv.y -= uCurvature * (cdx * cdx + cdz * cdz);
      mvPosition = viewMatrix * worldPosCurv;
      gl_Position = projectionMatrix * mvPosition;
      `)}}const Gg=new Wu;function Hs(n,e){const t=Gg.load(n);return t.magFilter=Fn,t.minFilter=gi,t.generateMipmaps=!0,t.anisotropy=(e==null?void 0:e.maxAnisotropy)??16,t.colorSpace=dn,(e!=null&&e.repeatX||e!=null&&e.repeatY)&&(t.wrapS=Ho,t.wrapT=Ho,t.repeat.set(e.repeatX??1,e.repeatY??1)),t}function Kl(n){return n<0?0:n>1?1:n}function We(n,e,t,i,o,s,r,a=3){const l=new Hg(n,e,t,a,i),c=l.attributes.position,d=l.attributes.uv,h=[r.px,r.nx,r.py,r.ny,r.pz,r.nz],f=d.count/6,p=Math.min(8,Math.max(2,o*.008));for(let g=0;g<6;g++){const x=h[g],m=(x.x+p)/o,u=(x.x+x.w-p)/o,T=1-(x.y+x.h-p)/s,E=1-(x.y+p)/s,S=g*f;for(let L=0;L<f;L++){const C=S+L,A=c.getX(C),R=c.getY(C),b=c.getZ(C);let v=.5,P=.5;switch(g){case 0:v=b/t+.5,P=R/e+.5;break;case 1:v=-b/t+.5,P=R/e+.5;break;case 2:v=A/n+.5,P=-b/t+.5;break;case 3:v=A/n+.5,P=b/t+.5;break;case 4:v=A/n+.5,P=R/e+.5;break;case 5:v=-A/n+.5,P=R/e+.5;break}v=Kl(v),P=Kl(P),d.setXY(C,m+v*(u-m),T+P*(E-T))}}return d.needsUpdate=!0,l}function He(n,e=.022,t="#171b24"){const i=new Xn({side:Yt,uniforms:{uThickness:{value:e},uColor:{value:new Qe(t)},uPlanetOrigin:yo.uPlanetOrigin,uCurvature:yo.uCurvature},vertexShader:`
      uniform float uThickness;
      uniform vec3 uPlanetOrigin;
      uniform float uCurvature;
      void main() {
        vec3 extruded = position + normalize(normal) * uThickness;
        vec4 worldPosCurv = modelMatrix * vec4(extruded, 1.0);
        float cdx = worldPosCurv.x - uPlanetOrigin.x;
        float cdz = worldPosCurv.z - uPlanetOrigin.z;
        worldPosCurv.y -= uCurvature * (cdx * cdx + cdz * cdz);
        gl_Position = projectionMatrix * viewMatrix * worldPosCurv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `}),o=new fe(n.geometry,i);return o.castShadow=!1,o.receiveShadow=!1,n.add(o),o}const Vg={pistol:{id:"pistol",key:"1",label:"PISTOLA TÁTICA",cooldown:.22,pellets:1,spread:.012,projectileSpeed:46,projectileColor:"#ffd45c",recoilKick:.14},emp_carbine:{id:"emp_carbine",key:"2",label:"CARABINA EMP",cooldown:.34,pellets:1,spread:.006,projectileSpeed:42,projectileColor:"#48eaff",recoilKick:.18},pulse_shotgun:{id:"pulse_shotgun",key:"3",label:"ESCOPETA PULSO",cooldown:.64,pellets:5,spread:.085,projectileSpeed:36,projectileColor:"#ff8a3d",recoilKick:.32}};function mn(n){return{px:n,nx:n,py:n,ny:n,pz:n,nz:n}}let Er=null;function Wg(){return Er||(Er=Hs("/textures/emp_tool.png")),Er}function Xg(n){const e=new Ft,t=new Dt,i=Wg(),o=new bn({map:i,roughness:.48,metalness:.22});if(n==="pistol"){const s=new fe(We(.085,.09,.28,.02,512,512,mn({x:256,y:384,w:128,h:128})),o);s.position.set(0,.02,.11),He(s,.009);const r=new fe(We(.05,.05,.12,.014,512,512,mn({x:256,y:0,w:256,h:256})),o);r.position.set(0,.025,.27),He(r,.008);const a=new fe(We(.072,.14,.085,.018,512,512,mn({x:256,y:256,w:128,h:128})),o);a.position.set(0,-.07,.01),a.rotation.x=.25,He(a,.008),t.position.set(0,.025,.34),e.add(s,r,a,t)}else if(n==="emp_carbine"){const s=new fe(We(.115,.135,.38,.025,512,512,mn({x:0,y:0,w:256,h:256})),o);s.position.set(0,0,.12),He(s,.011);const r=new fe(We(.07,.07,.22,.02,512,512,mn({x:256,y:0,w:256,h:256})),o);r.position.set(0,.02,.38),He(r,.009);const a=new fe(We(.125,.095,.095,.02,512,512,mn({x:0,y:256,w:256,h:256})),o);a.position.set(0,.015,.26),He(a,.008);const l=new bn({map:i,emissive:"#27cde3",emissiveIntensity:1.3,roughness:.2}),c=new fe(We(.12,.068,.11,.018,512,512,mn({x:384,y:256,w:128,h:256})),l);c.position.set(0,.03,.11);const d=new fe(We(.082,.135,.09,.02,512,512,mn({x:256,y:256,w:128,h:128})),o);d.position.set(0,-.09,-.01),d.rotation.x=.25,He(d,.009),t.position.set(0,.02,.5),e.add(s,r,a,c,d,t)}else{const s=new fe(We(.13,.14,.36,.026,512,512,mn({x:384,y:384,w:128,h:128})),o);s.position.set(0,0,.12),He(s,.011);const r=new fe(We(.085,.065,.32,.02,512,512,mn({x:256,y:0,w:256,h:256})),o);r.position.set(0,.04,.4),He(r,.009);const a=new fe(We(.075,.055,.26,.02,512,512,mn({x:256,y:384,w:128,h:128})),o);a.position.set(0,-.025,.36),He(a,.008);const l=new bn({color:"#ff9642",emissive:"#ff6a1a",emissiveIntensity:1.35,roughness:.25}),c=new fe(We(.135,.06,.12,.016,512,512,mn({x:384,y:384,w:128,h:128})),l);c.position.set(0,.02,.16);const d=new fe(We(.088,.145,.095,.02,512,512,mn({x:256,y:256,w:128,h:128})),o);d.position.set(0,-.09,-.01),d.rotation.x=.28,He(d,.009),t.position.set(0,.03,.57),e.add(s,r,a,c,d,t)}return e.traverse(s=>{s instanceof fe&&s.material instanceof bn&&(s.castShadow=!0,s.receiveShadow=!0)}),{group:e,muzzleAnchor:t}}const Ue=1024;function ut(n,e){return{x:n*128,y:e*128,w:128,h:128}}function ui(n){return{pz:ut(0,n),nz:ut(1,n),px:ut(2,n),nx:ut(3,n),py:ut(4,n),ny:ut(5,n)}}function Nt(n){return{px:n,nx:n,py:n,ny:n,pz:n,nz:n}}function Yg(n){n.traverse(e=>{e instanceof fe&&e.material instanceof bn&&(e.castShadow=!0,e.receiveShadow=!0)})}const Jl=1.35;function Hc(n){const e=n.variant==="npc",t=n.variant==="civilian",i=new Ft,s=Hs(e?"/textures/npc_police.png":t?"/textures/npc_man.png":"/textures/player_skin.png"),r=new bn({map:s,roughness:.72,metalness:.05});Is(r);const a=new Ft;a.position.y=.54,i.add(a);const l=new Ft;l.position.y=Jl-.54;const c=new fe(We(.62,.54,.58,.065,Ue,Ue,{pz:ut(0,0),px:ut(1,0),nx:ut(2,0),nz:ut(3,0),py:ut(4,0),ny:ut(5,0)}),r);He(c,.021),l.add(c);const d=new fe(We(.08,.16,.11,.03,Ue,Ue,Nt(ut(6,0))),r);d.position.set(.32,-.04,.01),He(d,.013);const h=new fe(We(.08,.16,.11,.03,Ue,Ue,Nt(ut(7,0))),r);h.position.set(-.32,-.04,.01),He(h,.013),l.add(d,h);const f=new Ft,p=new Ft;l.add(f,p);const g=new fe(We(.66,.14,.62,.05,Ue,Ue,Nt(ut(0,7))),r);g.position.set(0,.26,-.01),He(g,.018);const x=new fe(We(.65,.34,.14,.045,Ue,Ue,Nt(ut(1,7))),r);x.position.set(0,.08,-.27),He(x,.016);const m=We(.24,.13,.24,.045,Ue,Ue,Nt(ut(0,7))),u=new fe(m,r);u.position.set(-.12,.34,.06),u.rotation.z=.18,He(u,.014);const T=new fe(m,r);T.scale.set(.85,.85,.85),T.position.set(.14,.33,-.04),T.rotation.z=-.16,He(T,.014),f.add(g,x,u,T);const E=new fe(We(.68,.19,.64,.05,Ue,Ue,ui(6)),r);E.position.set(0,.27,-.01),He(E,.018);const S=new fe(We(.58,.065,.22,.026,Ue,Ue,Nt(ut(2,7))),r);S.position.set(0,.19,.34),He(S,.014);const L=new fe(We(.13,.13,.05,.018,Ue,Ue,Nt(ut(3,7))),r);L.position.set(0,.29,.33),He(L,.01),p.add(E,S,L),f.visible=!e,p.visible=e,a.add(l);const C=new fe(We(.46,.5,.27,.05,Ue,Ue,ui(1)),r);C.position.y=.8-.54,He(C,.018),a.add(C);const A=[];if(e){const Q=new fe(We(.51,.36,.32,.04,Ue,Ue,Nt(ut(5,7))),r);Q.position.set(0,.82-.54,0),He(Q,.016);const De=new fe(We(.5,.09,.31,.025,Ue,Ue,Nt(ut(5,1))),r);De.position.set(0,.59-.54,0),He(De,.013);const N=new fe(We(.08,.09,.04,.015,Ue,Ue,Nt(ut(3,7))),r);N.position.set(.13,.88-.54,.16),a.add(Q,De,N)}else if(!t){const Q=new fe(We(.19,.52,.085,.03,Ue,Ue,Nt(ut(5,7))),r);Q.position.set(.17,.8-.54,.135),He(Q,.014);const De=new fe(We(.19,.52,.085,.03,Ue,Ue,Nt(ut(5,7))),r);De.position.set(-.17,.8-.54,.135),He(De,.014);const N=new fe(We(.54,.52,.08,.03,Ue,Ue,Nt(ut(5,7))),r);N.position.set(0,.8-.54,-.14),He(N,.014);const ae=new fe(We(.065,.52,.29,.025,Ue,Ue,Nt(ut(5,7))),r);ae.position.set(.24,.8-.54,0),He(ae,.014);const F=new fe(We(.065,.52,.29,.025,Ue,Ue,Nt(ut(5,7))),r);F.position.set(-.24,.8-.54,0),He(F,.014),A.push(Q,De,N,ae,F);const Z=new fe(We(.5,.09,.31,.025,Ue,Ue,Nt(ut(4,7))),r);Z.position.set(0,.59-.54,0),He(Z,.013);const me=new fe(We(.1,.08,.04,.015,Ue,Ue,Nt(ut(3,7))),r);me.position.set(0,.59-.54,.16);const le=new fe(We(.4,.44,.19,.045,Ue,Ue,ui(6)),r);le.position.set(0,.83-.54,-.23),He(le,.018);const Fe=new fe(We(.31,.22,.07,.03,Ue,Ue,ui(6)),r);Fe.position.set(0,.74-.54,-.34),He(Fe,.014);const rt=We(.11,.14,.13,.03,Ue,Ue,Nt(ut(4,7))),St=new fe(rt,r);St.position.set(.26,.6-.54,.04),He(St,.013);const et=new fe(rt,r);et.position.set(-.26,.6-.54,.04),He(et,.013),a.add(Q,De,N,ae,F,Z,me,le,Fe,St,et)}const R=new Ft;if(R.position.set(.34,.99-.54,0),!t){const Q=new fe(We(.215,.27,.215,.045,Ue,Ue,Nt(ut(5,7))),r);if(Q.position.y=-.11,He(Q,.014),R.add(Q),!e){const De=new fe(We(.185,.06,.185,.02,Ue,Ue,Nt(ut(5,1))),r);De.position.y=-.25,He(De,.012),R.add(De),A.push(Q,De)}}const b=new fe(We(.16,.44,.16,.045,Ue,Ue,ui(3)),r);b.position.y=-.2,He(b,.014),R.add(b),a.add(R);const v=new Ft;if(v.position.set(-.34,.99-.54,0),!t){const Q=new fe(We(.215,.27,.215,.045,Ue,Ue,Nt(ut(5,7))),r);if(Q.position.y=-.11,He(Q,.014),v.add(Q),!e){const De=new fe(We(.185,.06,.185,.02,Ue,Ue,Nt(ut(5,1))),r);De.position.y=-.25,He(De,.012),v.add(De),A.push(Q,De)}}const P=new fe(We(.16,.44,.16,.045,Ue,Ue,ui(2)),r);P.position.y=-.2,He(P,.014),v.add(P);const H=new Ft;H.position.set(0,-.39,.08),H.rotation.x=Math.PI/2-.15,v.add(H);let z=null,W=0,j=!1,Y=0,J=0,X=0,ie=!1,pe=!1,Ce=!1,Oe=!0,$e=0,B=0,K=0,ne=0,oe=0,_e=0,Be=0,be=0;const qe=Q=>{j=Q},ot=Q=>{J=Q},he=Q=>{X=Q},w=Q=>{Q&&!ie&&(_e=(_e+1+Math.floor(Math.random()*4))%5),ie=Q},nt=Q=>{Q&&!pe&&(oe=(oe+1+Math.floor(Math.random()*4))%5),pe=Q,H.visible=!Q},ke=Q=>{Q&&!Ce&&(Be=(Be+1+Math.floor(Math.random()*4))%5),Ce=Q},Ye=Q=>{if(H.clear(),z=null,!Q||Q==="none"){v.rotation.x=0;return}z=Xg(Q),H.add(z.group),v.rotation.x=-1.25},Re=()=>!!z;n.initialWeapon&&n.initialWeapon!=="none"&&Ye(n.initialWeapon),a.add(v);const dt=We(.2,.34,.22,.042,Ue,Ue,ui(4)),Pe=We(.215,.21,.28,.045,Ue,Ue,ui(5)),M=new Ft;M.position.set(.125,.54,0);const _=new fe(dt,r);_.position.y=-.17,He(_,.015);const D=new fe(Pe,r);D.position.set(0,-.435,.025),He(D,.015),M.add(_,D),i.add(M);const V=new Ft;V.position.set(-.125,.54,0);const $=new fe(dt,r);$.position.y=-.17,He($,.015);const q=new fe(Pe,r);q.position.set(0,-.435,.025),He(q,.015),V.add($,q),i.add(V),Yg(i);const Ee=Q=>{l.visible=Q,l.traverse(De=>{Q?De.layers.enable(0):De.layers.set(1)})},de=Q=>{for(const De of A)De.visible=Q},Te=Q=>{f.visible=Q,Q&&(p.visible=!1)},Ke=Q=>{p.visible=Q,f.visible=!Q},re=Q=>{W=Math.min(.65,W+Q*2.2),B=Math.floor(Math.random()*10)};let Me=0;return{root:i,leftArm:R,rightArm:v,leftLeg:M,rightLeg:V,headGroup:l,setBodyVisible:Ee,setWeapon:Ye,hasWeapon:Re,setJacketEquipped:de,setHairEquipped:Te,setHatEquipped:Ke,setAiming:qe,setAimPitch:ot,setLookTwist:he,setClimbing:w,setCarrying:nt,setCrouching:ke,triggerRecoil:re,triggerPunch:()=>{Me=.24,B=(B+1)%10,ne=(ne+1+Math.floor(Math.random()*4))%5},getMuzzleWorldPosition:Q=>(i.updateWorldMatrix(!0,!0),z?z.muzzleAnchor.getWorldPosition(Q):v.getWorldPosition(Q)),getMuzzleWorldDirection:Q=>(i.updateWorldMatrix(!0,!0),z?z.muzzleAnchor.getWorldDirection(Q).normalize():i.getWorldDirection(Q).normalize()),updateAnimation:(Q,De,N,ae)=>{W=se.lerp(W,0,1-Math.exp(-16*ae)),Y=se.lerp(Y,j?1:0,1-Math.exp(-14*ae));const F=1-Math.exp(-14*ae),Z=z!==null;Oe&&!N&&($e=Math.floor(Math.random()*10)),Oe=N,be+=ae,be>3.5&&(be=0,K=Math.floor(Math.random()*10));const me=W*((B%2===0?1:-1)*(.12+B%5*.03)),le=W*(.08+B%3*.04),Fe=De>1.2?.12:De>.05?.04:0,rt=se.clamp(-J*.8,-.58,.68);a.rotation.x=se.lerp(a.rotation.x,(Z?rt+Fe*(1-Y):Fe)-le,F);const St=J+rt,et=se.lerp(-1.25-St*.5,-1.57-St*.35,Y);l.rotation.x=se.lerp(l.rotation.x,Z?-St*.35:0,.22);const Gt=Jl-.54,rn=Math.abs(X)>.35?se.clamp(X,-1.6,1.6):0,Hn=se.clamp(rn*.28,-.42,.42),an=se.clamp(rn*.38,-.55,.55);if(a.rotation.y=se.lerp(a.rotation.y,Hn,.14),l.rotation.y=se.lerp(l.rotation.y,an,.18),pe){const Ae=[0,-.06,.05,-.04,.08][oe],Ie=[0,.05,-.05,.03,-.03][oe],Je=De>.05?Math.abs(Math.sin(Q*10))*.03:0;if(a.position.y=se.lerp(a.position.y,.54+Je,F),a.rotation.x=se.lerp(a.rotation.x,Ae,F),a.rotation.z=se.lerp(a.rotation.z,Ie,F),R.rotation.x=se.lerp(R.rotation.x,-Math.PI,F),v.rotation.x=se.lerp(v.rotation.x,-Math.PI,F),R.rotation.z=se.lerp(R.rotation.z,0,F),v.rotation.z=se.lerp(v.rotation.z,0,F),De>.05&&N){const Mt=Math.sin(Q*10);M.rotation.x=se.lerp(M.rotation.x,Mt*.55,F),V.rotation.x=se.lerp(V.rotation.x,-Mt*.55,F)}else M.rotation.x=se.lerp(M.rotation.x,0,F),V.rotation.x=se.lerp(V.rotation.x,0,F);return}if(ie){const Ae=[18,15,21,16,20][_e],Ie=[.55,.72,.48,.65,.8][_e],Je=Math.sin(Q*Ae);a.rotation.x=se.lerp(a.rotation.x,.22+_e*.03,F),R.rotation.x=se.lerp(R.rotation.x,-1.7+Je*Ie,F),v.rotation.x=se.lerp(v.rotation.x,Z?et-W:-1.7-Je*Ie,F),M.rotation.x=se.lerp(M.rotation.x,.65-Je*.45,F),V.rotation.x=se.lerp(V.rotation.x,.65+Je*.45,F);return}if(!N){const Ae=[.48,.78,-.25,.35,.55,.62,.22,.7,-.4,.5][$e],Ie=[-.35,-.22,.78,.35,-.45,.18,.22,-.5,.65,-.4][$e],Je=[-.48,-.85,-.3,-1.1,-.6,-.4,-.75,-1.25,-.5,-.35][$e],Mt=[0,.08,-.08,0,.14,-.12,0,.06,-.06,0][$e];a.position.y=se.lerp(a.position.y,.54,F),a.rotation.z=se.lerp(a.rotation.z,Mt+me,F),l.position.y=se.lerp(l.position.y,Gt+.02,F),M.rotation.x=se.lerp(M.rotation.x,Ae,F),V.rotation.x=se.lerp(V.rotation.x,Ie,F),R.rotation.x=se.lerp(R.rotation.x,j?-.85:Je,F),R.rotation.y=se.lerp(R.rotation.y,j?-.42:0,F),Z?v.rotation.x=se.lerp(v.rotation.x,et-W,F):v.rotation.x=se.lerp(v.rotation.x,Je,F);return}if(De<.05){const Ae=2.1+K%5*.25,Ie=Math.sin(Q*Ae)*.012,Mt=Ce?[.36,.32,.39,.34,.37][Be]:.54+Ie*.6;a.position.y=se.lerp(a.position.y,Mt,F),a.rotation.z=se.lerp(a.rotation.z,me,F),l.position.y=se.lerp(l.position.y,Gt+Ie,F);const wt=[-.55,-.7,-.4,-.65,-.5][Be],At=[.55,.45,.65,.35,.6][Be];M.rotation.x=se.lerp(M.rotation.x,Ce?wt:0,F),V.rotation.x=se.lerp(V.rotation.x,Ce?At:0,F),R.rotation.x=se.lerp(R.rotation.x,-.85*Y,F),R.rotation.y=se.lerp(R.rotation.y,-.42*Y,F),Z?v.rotation.x=se.lerp(v.rotation.x,et+Ie*(1-Y*.7)-W,F):v.rotation.x=se.lerp(v.rotation.x,0,F);return}const oi=.88+K%5*.06,ee=De>1.2?15:11,ge=Math.sin(Q*ee)*Math.min(.86,.58*De*oi),ue=Math.cos(Q*ee)*(.028+K%3*.008)*Math.min(1.2,De);if(a.position.y=se.lerp(a.position.y,.54,F),a.rotation.z=se.lerp(a.rotation.z,ue*(1-Y*.7)+me,F),l.position.y=se.lerp(l.position.y,Gt,F),M.rotation.x=se.lerp(M.rotation.x,ge,F),V.rotation.x=se.lerp(V.rotation.x,-ge,F),R.rotation.x=se.lerp(R.rotation.x,se.lerp(-ge*.78,-.85,Y),F),R.rotation.y=se.lerp(R.rotation.y,j?-.42:0,F),Z)v.rotation.x=se.lerp(v.rotation.x,et+ge*.12*(1-Y*.6)-W,F);else{const Ae=Me>0?Math.sin(Me/.24*Math.PI):0;Me>0&&(Me=Math.max(0,Me-ae));const Ie=[-1.65,-2.05,-1.45,-1.85,-2.35][ne],Je=[-.35,.45,-.5,.3,-.2][ne];if(De<.05){v.rotation.x=se.lerp(v.rotation.x,Ie*Ae,F),a.rotation.y=se.lerp(a.rotation.y,Hn+Je*Ae,.25);return}v.rotation.x=se.lerp(v.rotation.x,Ae>0?Ie*Ae:ge*.78,F),Ae>0&&(a.rotation.y=se.lerp(a.rotation.y,Hn+Je*Ae,.25))}}}}class qg{constructor(e){ce(this,"projectiles",[]);ce(this,"particles",[]);ce(this,"flashMesh");ce(this,"flashTimer",0);ce(this,"projGeo",new ni(.065,10,8));ce(this,"partGeo",new ni(.045,8,6));this.scene=e,this.flashMesh=new fe(new ni(.14,10,8),new Wn({color:"#fff3b8"})),this.flashMesh.visible=!1,this.scene.add(this.flashMesh)}spawnShot(e,t,i,o,s,r,a=18,l){this.flashMesh.position.copy(e),this.flashMesh.material.color.set(r),this.flashMesh.visible=!0,this.flashTimer=.055;const c=new Wn({color:r}),d=new I().crossVectors(t,new I(0,1,0)).normalize(),h=new I().crossVectors(d,t).normalize();for(let f=0;f<i;f++){const p=new fe(this.projGeo,c);p.position.copy(e),p.scale.set(1,1,2.4);const g=t.clone();if(o>0){const x=(Math.random()-.5)*2*o,m=(Math.random()-.5)*2*o;g.addScaledVector(d,x).addScaledVector(h,m).normalize()}p.lookAt(e.clone().add(g)),this.scene.add(p),this.projectiles.push({mesh:p,vel:g.multiplyScalar(s),damage:a,life:1.6,ignoreTarget:l})}}spawnImpact(e,t){const i=new Wn({color:t});for(let o=0;o<6;o++){const s=new fe(this.partGeo,i);s.position.copy(e),this.scene.add(s);const r=new I((Math.random()-.5)*4.5,1.2+Math.random()*3.5,(Math.random()-.5)*4.5);this.particles.push({mesh:s,vel:r,life:.35,maxLife:.35})}}update(e,t){this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0&&(this.flashMesh.visible=!1));for(let i=this.projectiles.length-1;i>=0;i--){const o=this.projectiles[i];o.life-=e,o.mesh.position.addScaledVector(o.vel,e);const s=o.mesh.position.y<=.03;let r=null;for(const a of t)if(a!==o.ignoreTarget&&o.mesh.position.distanceTo(a.center)<=a.radius){r=a;break}if(s||r||o.life<=0){if(s||r){const a=o.mesh.material.color.getStyle();this.spawnImpact(o.mesh.position,a),r&&r.onHit(o.damage)}this.scene.remove(o.mesh),o.mesh.material.dispose(),this.projectiles.splice(i,1)}}for(let i=this.particles.length-1;i>=0;i--){const o=this.particles[i];o.life-=e,o.vel.y-=12*e,o.mesh.position.addScaledVector(o.vel,e);const s=Math.max(.01,o.life/o.maxLife);o.mesh.scale.setScalar(s),o.life<=0&&(this.scene.remove(o.mesh),o.mesh.material.dispose(),this.particles.splice(i,1))}}}class jg{constructor(e,t,i,o,s,r,a,l,c){ce(this,"state",{moveX:0,moveZ:0,isFiring:!1,isAiming:!1});ce(this,"joyTouchId",null);ce(this,"lookTouchId",null);ce(this,"lastLookX",0);ce(this,"lastLookY",0);ce(this,"pinchDist",null);const d="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches;e.classList.toggle("touch-enabled",d);const h=42,f=(x,m)=>{const u=t.getBoundingClientRect(),T=u.left+u.width/2,E=u.top+u.height/2;let S=x-T,L=m-E;const C=Math.hypot(S,L);C>h&&(S=S/C*h,L=L/C*h),i.style.transform=`translate(${S}px, ${L}px)`,this.state.moveX=S/h,this.state.moveZ=L/h},p=()=>{this.joyTouchId=null,i.style.transform="translate(0px, 0px)",this.state.moveX=0,this.state.moveZ=0};t.addEventListener("touchstart",x=>{x.preventDefault();const m=x.changedTouches[0];m&&(this.joyTouchId=m.identifier,f(m.clientX,m.clientY))},{passive:!1}),t.addEventListener("touchmove",x=>{x.preventDefault();for(const m of Array.from(x.changedTouches))m.identifier===this.joyTouchId&&f(m.clientX,m.clientY)},{passive:!1}),t.addEventListener("touchend",p),t.addEventListener("touchcancel",p),o.addEventListener("touchstart",x=>{if(x.preventDefault(),x.touches.length===2){const u=x.touches[0],T=x.touches[1];this.pinchDist=Math.hypot(u.clientX-T.clientX,u.clientY-T.clientY),this.lookTouchId=null;return}const m=x.changedTouches[0];m&&(this.lookTouchId=m.identifier,this.lastLookX=m.clientX,this.lastLookY=m.clientY)},{passive:!1}),o.addEventListener("touchmove",x=>{if(x.preventDefault(),x.touches.length===2&&this.pinchDist!==null){const m=x.touches[0],u=x.touches[1],T=Math.hypot(m.clientX-u.clientX,m.clientY-u.clientY),E=this.pinchDist-T;this.pinchDist=T,c.onZoomDelta(E*4.5);return}for(const m of Array.from(x.changedTouches))if(m.identifier===this.lookTouchId){const u=m.clientX-this.lastLookX,T=m.clientY-this.lastLookY;this.lastLookX=m.clientX,this.lastLookY=m.clientY,c.onLookDelta(u*1.4,T*1.4)}},{passive:!1});const g=x=>{x.touches.length<2&&(this.pinchDist=null);for(const m of Array.from(x.changedTouches))m.identifier===this.lookTouchId&&(this.lookTouchId=null)};o.addEventListener("touchend",g),o.addEventListener("touchcancel",g),s.addEventListener("touchstart",x=>{x.preventDefault(),this.state.isFiring=!0},{passive:!1}),s.addEventListener("touchend",()=>{this.state.isFiring=!1}),s.addEventListener("touchcancel",()=>{this.state.isFiring=!1}),r.addEventListener("touchstart",x=>{x.preventDefault(),this.state.isAiming=!this.state.isAiming,r.classList.toggle("active",this.state.isAiming)},{passive:!1}),a.addEventListener("touchstart",x=>{x.preventDefault(),c.onJump()},{passive:!1}),l.addEventListener("touchstart",x=>{x.preventDefault(),c.onCycleCamera()},{passive:!1})}}class $g{constructor(e){ce(this,"ws",null);ce(this,"myId",null);ce(this,"peers",new Set);ce(this,"sendTimer",0);this.callbacks=e}connect(){if(this.ws)return;const t=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws`;try{const i=new WebSocket(t);this.ws=i,i.addEventListener("message",o=>{try{const s=JSON.parse(String(o.data)),r=s.type;if(r==="welcome"){this.myId=String(s.id);const a=Array.isArray(s.peers)?s.peers:[];for(const l of a)this.peers.add(l),this.callbacks.onPeerJoin(l);this.callbacks.onCountChange(1+this.peers.size)}else if(r==="peer_join"){const a=String(s.id);a!==this.myId&&!this.peers.has(a)&&(this.peers.add(a),this.callbacks.onPeerJoin(a),this.callbacks.onCountChange(1+this.peers.size))}else if(r==="peer_leave"){const a=String(s.id);this.peers.delete(a)&&(this.callbacks.onPeerLeave(a),this.callbacks.onCountChange(1+this.peers.size))}else if(r==="state"){const a=String(s.id);a!==this.myId&&this.callbacks.onPeerState(a,s.state)}else if(r==="shot"){const a=String(s.id);a!==this.myId&&this.callbacks.onPeerShot(a,s.shot)}else r==="spider"&&String(s.id)!==this.myId&&this.callbacks.onSpiderSync(s.spider)}catch{}}),i.addEventListener("close",()=>{this.ws=null;for(const o of this.peers)this.callbacks.onPeerLeave(o);this.peers.clear(),this.callbacks.onCountChange(1)})}catch{}}isHost(){if(!this.myId||this.peers.size===0)return!0;const e=Number.parseInt(this.myId.replace("p",""),10);for(const t of this.peers)if(Number.parseInt(t.replace("p",""),10)<e)return!1;return!0}tick(e,t,i){!this.ws||this.ws.readyState!==WebSocket.OPEN||(this.sendTimer+=e,!(this.sendTimer<.05)&&(this.sendTimer=0,this.ws.send(JSON.stringify({type:"state",state:t})),i&&this.isHost()&&this.ws.send(JSON.stringify({type:"spider",spider:i}))))}sendShot(e){!this.ws||this.ws.readyState!==WebSocket.OPEN||this.ws.send(JSON.stringify({type:"shot",shot:e}))}}const Oa=.54,Gc=3;function Zg(n,e,t,i,o,s,r=.18){let a=0,l=null;const c=new Hi;for(const d of o){let h=d.blocks*Oa,f=d.position.x-d.radius,p=d.position.x+d.radius,g=d.position.z-d.radius,x=d.position.z+d.radius;d.mesh&&(c.setFromObject(d.mesh),c.isEmpty()||(f=c.min.x,p=c.max.x,g=c.min.z,x=c.max.z,h=c.max.y));const m=se.clamp(n.x,f,p),u=se.clamp(n.z,g,x),T=n.x-m,E=n.z-u,S=Math.hypot(T,E);if(d.climbable!==!1&&i&&n.y>.08&&d.blocks<=Gc&&S<e+.15&&n.y<h){(l===null||h>l)&&(l=h);continue}if(S<e){if(n.y>=h-.22&&t<=0){h>a&&(a=h);continue}const L=e-S;if(S>1e-4)n.x+=T/S*L,n.z+=E/S*L;else{const C=Math.abs(n.x-f),A=Math.abs(p-n.x),R=Math.abs(n.z-g),b=Math.abs(x-n.z),v=Math.min(C,A,R,b);v===C?n.x=f-e:v===A?n.x=p+e:v===R?n.z=g-e:n.z=x+e}}if(s&&n.y<h-.22){const L=se.clamp(s.x,f,p),C=se.clamp(s.z,g,x),A=s.x-L,R=s.z-C,b=Math.hypot(A,R);if(b<r&&b>1e-4){const v=r-b;n.x+=A/b*v,n.z+=R/b*v}}}return{supportY:a,climbToY:l}}function Kg(n){const e=new ni(145,48,32),t=new Xn({side:Yt,depthWrite:!1,fog:!1,uniforms:{uZenithColor:{value:new Qe("#2165c7")},uMidSkyColor:{value:new Qe("#58abfa")},uHorizonColor:{value:new Qe("#d6f0ff")},uGroundColor:{value:new Qe("#b6dec7")},uSunDir:{value:n.clone().normalize()},uSunColor:{value:new Qe("#fff6cc")}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uGroundColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = dir.y;

        vec3 sky;
        if (h >= 0.0) {
          float midT = smoothstep(0.0, 0.24, h);
          float zenT = smoothstep(0.18, 0.78, h);
          sky = mix(uHorizonColor, uMidSkyColor, midT);
          sky = mix(sky, uZenithColor, zenT);
        } else {
          float lowT = smoothstep(0.0, -0.25, h);
          sky = mix(uHorizonColor, uGroundColor, lowT);
        }

        float sunDot = max(dot(dir, uSunDir), 0.0);
        float sunHalo = pow(sunDot, 12.0) * 0.35;
        float sunCore = smoothstep(0.9965, 0.9988, sunDot);
        sky += uSunColor * sunHalo;
        sky = mix(sky, vec3(1.0, 0.98, 0.9), sunCore);

        gl_FragColor = vec4(sky, 1.0);
      }
    `});return new fe(e,t)}function Jg(n){const e=new Ft,t=new bn({color:"#ffffff",emissive:"#dbeeff",emissiveIntensity:.35,roughness:.95,metalness:0}),i=[[0,.2,0,2.3],[-1.8,-.2,.3,1.6],[1.9,-.15,-.2,1.75],[-.7,.9,-.3,1.45],[.9,.75,.4,1.4]];for(const[o,s,r,a]of i){const l=new fe(new ni(a,16,12),t);l.position.set(o,s,r),l.scale.set(1.25,.75,1),e.add(l)}return e.scale.setScalar(n),e}function Qg(n){const e=new I(26,36,-24),t=Kg(e);t.frustumCulled=!1,n.add(t),n.fog=new Pa("#d6f0ff",55,145);const i=new Xu("#e3f4ff","#4b7d39",1.05);n.add(i);const o=new $u("#fff6de",1.55);o.position.copy(e),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=1,o.shadow.camera.far=110;const s=28;o.shadow.camera.left=-s,o.shadow.camera.right=s,o.shadow.camera.top=s,o.shadow.camera.bottom=-s,o.shadow.bias=-5e-4,n.add(o);const r=new ki(140,140,64,64),a=new bn({map:Hs("/textures/grass_ground.png",{repeatX:28,repeatY:28}),roughness:.92,metalness:0});Is(a);const l=new fe(r,a);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,n.add(l);const c=[],d=[[-32,28,-55,1.8,.3],[18,32,-62,2.2,.22],[48,25,-18,1.6,.36],[-44,30,24,1.9,.28],[10,29,52,1.7,.24]];for(const[h,f,p,g,x]of d){const m=Jg(g);m.position.set(h,f,p),n.add(m),c.push({mesh:m,baseX:h,speed:x})}return{update(h,f){t.position.copy(f),l.position.x=Math.round(f.x/5)*5,l.position.z=Math.round(f.z/5)*5;for(const p of c)p.mesh.position.x=p.baseX+Math.sin(h*p.speed*.12)*5}}}const Xo=48,Us=Xo*2;function Ql(n){let e=n;for(;e>Xo;)e-=Us;for(;e<-Xo;)e+=Us;return e}function ec(n,e){let t=n-e;for(;t>Xo;)t-=Us;for(;t<-Xo;)t+=Us;return e+t}const $t=512;function bt(n,e){return{x:n*128,y:e*128,w:128,h:128}}function Ms(n){return{px:n,nx:n,py:n,ny:n,pz:n,nz:n}}function e0(){const n=new Ft,e=Hs("/textures/spider_robot.png"),t=new bn({map:e,roughness:.55,metalness:.25});Is(t);const i=new bn({map:e,emissive:"#ff2b24",emissiveIntensity:1.5,roughness:.2});Is(i);const o=new Ft;o.position.y=.54,n.add(o);const s=new fe(We(.84,.52,.88,.085,$t,$t,{pz:bt(0,0),nz:bt(1,0),px:bt(2,0),nx:bt(3,0),py:bt(0,1),ny:bt(1,1)}),t);He(s,.024),o.add(s);const r=new fe(We(.24,.24,.08,.05,$t,$t,Ms(bt(3,3))),i);r.position.set(0,.04,.43),He(r,.014),o.add(r);const a=new fe(We(.52,.18,.52,.05,$t,$t,{px:bt(3,1),nx:bt(3,1),pz:bt(3,1),nz:bt(3,1),py:bt(2,1),ny:bt(1,1)}),t);a.position.set(0,.31,-.04),He(a,.018),o.add(a);const l=new fe(We(.06,.28,.06,.025,$t,$t,Ms(bt(3,2))),t);l.position.set(-.18,.5,-.18),He(l,.012);const c=new fe(We(.09,.09,.09,.035,$t,$t,Ms(bt(3,3))),i);c.position.set(-.18,.65,-.18),o.add(l,c);const d=[{x:-.36,z:.36,yaw:-Math.PI*.25,phase:0},{x:.36,z:.36,yaw:Math.PI*.25,phase:Math.PI},{x:-.36,z:-.36,yaw:-Math.PI*.75,phase:Math.PI},{x:.36,z:-.36,yaw:Math.PI*.75,phase:0}],h=We(.16,.16,.52,.045,$t,$t,{pz:bt(0,2),nz:bt(0,2),px:bt(1,2),nx:bt(2,2),py:bt(1,2),ny:bt(3,2)}),f=We(.14,.62,.14,.045,$t,$t,{pz:bt(0,3),nz:bt(0,3),px:bt(1,3),nx:bt(1,3),py:bt(2,3),ny:bt(2,3)}),p=We(.19,.19,.19,.06,$t,$t,Ms(bt(3,2))),g=[];for(const B of d){const K=new Ft;K.position.set(B.x,-.06,B.z),K.rotation.y=B.yaw;const ne=new fe(p,t);He(ne,.015),K.add(ne);const oe=new fe(h,t);oe.position.set(0,.1,.26),oe.rotation.x=-.38,He(oe,.016),K.add(oe);const _e=new Ft;_e.position.set(0,.2,.5),K.add(_e);const Be=new fe(p,t);Be.scale.setScalar(.88),He(Be,.014),_e.add(Be);const be=new fe(f,t);be.position.set(0,-.3,.08),be.rotation.x=-.22,He(be,.015),_e.add(be),o.add(K),g.push({hipPivot:K,kneePivot:_e,baseYaw:B.yaw,phaseOffset:B.phase})}const x=new Ft;x.position.set(0,1.45,0);const m=new fe(new ki(.9,.1),new Wn({color:"#14181f",side:In})),u=new Wn({color:"#ff4b3e",side:In}),T=new fe(new ki(.84,.06),u);T.position.z=.005,x.add(m,T),n.add(x),n.traverse(B=>{B instanceof fe&&B.material instanceof bn&&(B.castShadow=!0,B.receiveShadow=!0)});const E={root:n,hp:100,maxHp:100,isAlive:!0,hasCollision:!0,syncHpBar:()=>{},takeDamage:()=>{},update:()=>{}};let S=0,L=0,C=1.6,A=0,R=0,b=0,v=0,P=0,H=0,z=0,W=0,j=0;const Y=(B,K)=>{const ne=Math.floor(Math.random()*(K-1));return ne>=B?ne+1:ne};let J=0;const X=[[6.5,-6.5],[-8.5,-7.5],[8,5.5]],ie=[],pe=new yi(.14,.14,.14),Ce=["#ff5522","#ffaa22","#ffdd44","#444b57","#ff2200"];let Oe=!1;const $e=B=>{for(let K=0;K<28;K++){const ne=Ce[K%Ce.length],oe=new Wn({color:ne,transparent:!0,opacity:1}),_e=new fe(pe,oe);_e.position.copy(B),_e.scale.setScalar(.6+Math.random()*1.1),n.add(_e);const Be=Math.random()*Math.PI*2,be=Math.random()*Math.PI*.65,qe=3.2+Math.random()*5.8,ot=new I(Math.sin(be)*Math.cos(Be)*qe,Math.cos(be)*qe+2.2,Math.sin(be)*Math.sin(Be)*qe),he=.55+Math.random()*.5;ie.push({mesh:_e,vel:ot,life:he,maxLife:he})}};return E.syncHpBar=()=>{const B=Math.max(.001,E.hp/E.maxHp);T.scale.x=B,T.position.x=-(1-B)*.42,x.visible=E.isAlive},E.takeDamage=B=>{if(E.isAlive&&(E.hp=Math.max(0,E.hp-B),S=.11,E.syncHpBar(),E.hp<=0)){E.isAlive=!1,Oe=!1,P=Y(P,5),H=2.6;const K=Math.random()*Math.PI*2;z=Math.cos(K)*1.8,W=Math.sin(K)*1.8,A=0,j=3.5,x.visible=!1}},E.update=(B,K,ne,oe,_e)=>{L=Math.max(0,L-B),C=Math.max(0,C-B);for(let he=ie.length-1;he>=0;he--){const w=ie[he];if(w.life-=B,w.life<=0){n.remove(w.mesh),w.mesh.material.dispose(),ie.splice(he,1);continue}w.vel.y-=16*B,w.mesh.position.addScaledVector(w.vel,B),w.mesh.rotation.x+=6*B,w.mesh.rotation.y+=5*B;const nt=Math.max(0,w.life/w.maxLife);w.mesh.material.opacity=nt,w.mesh.scale.setScalar(.4+nt*.9)}if(S>0?(S-=B,t.emissive.set("#ff6a33"),t.emissiveIntensity=.65):(t.emissive.set("#000000"),t.emissiveIntensity=0),!E.isAlive){j-=B,H-=19.5*B,o.position.y+=H*B,n.position.x+=z*B,n.position.z+=W*B,z*=Math.exp(-5*B),W*=Math.exp(-5*B),o.position.y<=.22&&(o.position.y=.22,H=Math.abs(H)>.8?-H*.28:0);const he=[.42,-.42,.12,-.12,.35][P],w=[.1,-.1,.45,-.45,.22][P];o.rotation.z=se.lerp(o.rotation.z,he,1-Math.exp(-7*B)),o.rotation.x=se.lerp(o.rotation.x,w,1-Math.exp(-7*B));for(const nt of g)nt.hipPivot.rotation.x=se.lerp(nt.hipPivot.rotation.x,.55,1-Math.exp(-6*B)),nt.kneePivot.rotation.x=se.lerp(nt.kneePivot.rotation.x,.65,1-Math.exp(-6*B));if(!Oe&&j<=1.7&&(Oe=!0,o.visible=!1,E.hasCollision=!1,$e(new I(0,.08,0))),j<=0){J=(J+1)%X.length;const[nt,ke]=X[J];n.position.set(nt,0,ke),E.hp=E.maxHp,E.isAlive=!0,E.hasCollision=!0,Oe=!1,o.visible=!0,T.scale.x=1,T.position.x=0,x.visible=!0,o.position.y=.54,o.rotation.set(0,0,0)}return}x.lookAt(ne.x,x.getWorldPosition(new I).y,ne.z);const Be=ne.x-n.position.x,be=ne.z-n.position.z,qe=Math.hypot(Be,be);let ot=!1;if(qe>.01){let w=(Math.atan2(Be,be)-n.rotation.y+Math.PI)%(Math.PI*2)-Math.PI;w<-Math.PI&&(w+=Math.PI*2),n.rotation.y+=w*(1-Math.exp(-6*B))}if(qe>1.05&&qe<24){ot=!0;const he=2.65;n.position.x+=Be/qe*he*B,n.position.z+=be/qe*he*B;const w=n.position.x-ne.x,nt=n.position.z-ne.z,ke=Math.hypot(w,nt),Ye=1.04;ke<Ye&&ke>.001&&ne.y<.5&&(n.position.x=ne.x+w/ke*Ye,n.position.z=ne.z+nt/ke*Ye),qe>2.4&&qe<14&&C<=0&&A<=0&&(C=2.8,A=1.05)}else if(qe<=1.65&&L<=0){const he=ne.y>.35;L=1.2,b=.44,v=he?v===4?5:4:Y(v%4,4),oe(he?18:10)}if(A>0){A-=B,R-=B;const he=new I;r.getWorldPosition(he);const w=new I(ne.x,ne.y+.85,ne.z);if(i.emissiveIntensity=3.2,R<=0&&qe<14.5&&(R=.22,oe(3),_e)){const nt=w.clone().sub(he).normalize();_e(he,nt)}}if(b>0){b=Math.max(0,b-B);const he=1-b/.44;if(v===4||v===5){const w=v===4;o.rotation.x=se.lerp(o.rotation.x,-.4,.4),g[0].hipPivot.rotation.x=-1.42,g[0].kneePivot.rotation.x=-.82,w&&(g[1].hipPivot.rotation.x=-1.42,g[1].kneePivot.rotation.x=-.82)}else he<.45?(o.rotation.x=se.lerp(o.rotation.x,-.32,.35),o.rotation.z=se.lerp(o.rotation.z,v===1?.25:v===2?-.25:0,.35),g[0].hipPivot.rotation.x=v===2?0:-.7,g[1].hipPivot.rotation.x=v===1?0:-.7):(o.rotation.x=se.lerp(o.rotation.x,.4,.45),o.position.z=se.lerp(o.position.z,.24,.45),g[0].hipPivot.rotation.x=.35,g[1].hipPivot.rotation.x=.35);i.emissiveIntensity=3;return}if(o.rotation.x=se.lerp(o.rotation.x,0,.18),o.rotation.z=se.lerp(o.rotation.z,0,.18),o.position.z=se.lerp(o.position.z,0,.18),A<=0&&(i.emissiveIntensity=1.5),ot){o.position.y=.54+Math.abs(Math.sin(K*9))*.035;for(const he of g){const w=Math.sin(K*9+he.phaseOffset),nt=Math.max(0,Math.cos(K*9+he.phaseOffset));he.hipPivot.rotation.y=he.baseYaw+w*.26,he.hipPivot.rotation.x=nt*.16,he.kneePivot.rotation.x=-nt*.22}}else{o.position.y=.54+Math.sin(K*2.5)*.015;for(const he of g)he.hipPivot.rotation.y=se.lerp(he.hipPivot.rotation.y,he.baseYaw,.15),he.hipPivot.rotation.x=se.lerp(he.hipPivot.rotation.x,0,.15),he.kneePivot.rotation.x=se.lerp(he.kneePivot.rotation.x,0,.15)}},E}class Gi{constructor(e,t,i,o){ce(this,"id");ce(this,"name");ce(this,"nodeType");ce(this,"root");ce(this,"parent",null);ce(this,"children",[]);ce(this,"state","idle");ce(this,"collider",{enabled:!1,radius:.45,blocks:2,climbable:!0,isStatic:!0});ce(this,"physics",{enabled:!1,gravity:24.5,vy:0,isGrounded:!0});ce(this,"outlineEnabled",!0);ce(this,"blocks",[]);ce(this,"hp",100);ce(this,"maxHp",100);ce(this,"isAlive",!0);ce(this,"removable",!1);ce(this,"colorHex","#3b82f6");ce(this,"onColorChange");this.id=e,this.name=t,this.nodeType=i,this.root=o}getClassChain(){return"Objeto"}addChild(e){e.parent!==this&&(e.parent=this,this.children.push(e))}removeChild(e){const t=this.children.indexOf(e);t!==-1&&(this.children.splice(t,1),e.parent=null)}setOutline(e){this.outlineEnabled=e,this.root.traverse(t=>{t instanceof fe&&t.material instanceof Wn&&t.material.side===Yt&&(t.visible=e)})}setHp(e){this.hp=se.clamp(e,0,this.maxHp),this.isAlive=this.hp>0,this.isAlive?this.state==="dead"&&(this.state="idle"):this.state="dead"}takeDamage(e){this.isAlive&&this.setHp(this.hp-e)}}class ha extends Gi{constructor(e,t,i,o,s=2,r=!0){super(e,t,i,o),this.removable=!0,this.collider={enabled:r,radius:.6,blocks:s,climbable:!0,isStatic:!0},this.physics={enabled:r,gravity:24.5,vy:0,isGrounded:!0}}getClassChain(){return`Objeto -> ${this.nodeType}`}}class Tr extends Gi{constructor(e,t,i=new Dt){super(e,t,"Folder",i),this.collider.enabled=!1}getClassChain(){return"Objeto -> Pasta"}}class t0 extends Gi{constructor(t,i,o){super(t,i,"UI",new Dt);ce(this,"element");this.element=o,this.collider.enabled=!1}getClassChain(){return"Objeto -> UI"}}class hi extends Gi{constructor(e,t,i,o){super(e,t,i,o),this.collider.enabled=!1}getClassChain(){return`Objeto -> ${this.nodeType}`}}class En extends Gi{constructor(t,i,o,s,r){super(t,i,o,s);ce(this,"aiMode","none");ce(this,"vy",0);ce(this,"isGrounded",!0);ce(this,"pickable",!0);ce(this,"carrying",null);ce(this,"attachedTo",null);this.aiMode=r,this.collider={enabled:!0,radius:.42,blocks:3,climbable:!0,isStatic:!1},this.physics={enabled:!0,gravity:24.5,vy:0,isGrounded:!0}}getClassChain(){return"Objeto -> Personagem"}}class zn extends En{constructor(t,i,o,s,r,a="emp_carbine"){const l=Hc({variant:s,initialWeapon:a});super(t,i,o,l.root,r);ce(this,"rig");ce(this,"hasJacket");ce(this,"hasHat");ce(this,"weapon");ce(this,"stamina",100);ce(this,"flinchTimer",0);ce(this,"fireCooldown",0);ce(this,"punchCooldown",0);ce(this,"aimAlignTimer",0);ce(this,"targetYaw",Math.PI);ce(this,"homePos",new I);this.rig=l,this.weapon=a,this.hasJacket=s==="player"||s==="npc",this.hasHat=!1;const c=new Tr(`${t}_body`,"Corpo",l.root),d=new Tr(`${t}_members`,"Membros",l.root);d.addChild(new hi(`${t}_arm_r`,"BracoDireito","Part3D",l.rightArm)),d.addChild(new hi(`${t}_arm_l`,"BracoEsquerdo","Part3D",l.leftArm)),d.addChild(new hi(`${t}_leg_l`,"PernaEsquerda","Part3D",l.leftLeg)),d.addChild(new hi(`${t}_leg_r`,"PernaDireita","Part3D",l.rightLeg)),c.addChild(new hi(`${t}_head`,"Cabeca","Part3D",l.headGroup)),c.addChild(d);const h=new Tr(`${t}_inventory`,"Inventario",l.root);h.addChild(new hi(`${t}_weapon`,"Arma","Weapon3D",new Dt)),h.addChild(new hi(`${t}_jacket`,"Jaqueta","Accessory3D",new Dt)),h.addChild(new hi(`${t}_hat`,"Chapeu","Accessory3D",new Dt)),this.addChild(c),this.addChild(h)}getClassChain(){return this.nodeType==="Person"?"Objeto -> Personagem -> Pessoa":this.nodeType==="Player"?"Objeto -> Personagem -> Pessoa -> Player":this.nodeType==="Police"?"Objeto -> Personagem -> Pessoa -> Policial":"Objeto -> Personagem -> Pessoa -> Civil"}hasEquippedWeapon(){return this.weapon!=="none"&&this.rig.hasWeapon()}setJacket(t){this.hasJacket=t,this.rig.setJacketEquipped(t)}setHat(t){this.hasHat=t,this.rig.setHatEquipped(t)}setWeapon(t){this.weapon=t,this.rig.setWeapon(t)}}class n0 extends zn{constructor(e="player",t="Player",i="emp_carbine"){super(e,t,"Player","player","player",i),this.collider.climbable=!1}}class fa extends zn{constructor(e="police",t="Policial",i="pistol"){super(e,t,"Police","npc","police",i)}}class Vc extends zn{constructor(e="civilian",t="Civil",i="none"){super(e,t,"Civilian","civilian","civilian",i)}}class i0 extends En{constructor(e,t,i,o,s){super(e,t,i,o,s)}getClassChain(){return"Objeto -> Personagem -> Bot"}}class Tn extends i0{constructor(t="spider_robot",i="SpiderBot"){const o=e0();super(t,i,"SpiderBot",o.root,"spider_bot");ce(this,"robot");this.robot=o,this.hp=o.hp,this.maxHp=o.maxHp,this.collider={enabled:!0,radius:.62,blocks:1,climbable:!0,isStatic:!1}}getClassChain(){return"Objeto -> Personagem -> Bot -> Spider Bot"}setHp(t){const i=se.clamp(t,0,this.maxHp);this.robot.hp=i,this.robot.isAlive=i>0,this.robot.hasCollision=i>0,this.robot.syncHpBar(),this.hp=this.robot.hp,this.isAlive=this.robot.isAlive,this.collider.enabled=this.robot.hasCollision}takeDamage(t){this.robot.takeDamage(t),this.hp=this.robot.hp,this.isAlive=this.robot.isAlive,this.collider.enabled=this.robot.hasCollision}syncFromRobot(){this.hp=this.robot.hp,this.isAlive=this.robot.isAlive,this.collider.enabled=this.robot.hasCollision,this.state=this.robot.isAlive?"idle":"dead"}}const Wc={"pt-BR":"Português (BR)",en:"English","zh-CN":"中文 (简体)"},pa={"pt-BR":{engineTitle:"OTV IA GAME ENGINE",pmSubtitle:"Gerenciador de Projetos • Godot-Inspired 3D Engine",pmTabLocal:"Projetos Locais",pmTabTemplates:"Modelos (Templates)",pmSearchPlaceholder:"Filtrar projetos por nome ou caminho...",pmNewProject:"+ Novo Projeto",pmImportFolder:"Procurar Pasta Local...",pmEdit:"Editar na Engine",pmRun:"Executar Projeto",pmRemove:"Remover",pmOpenHint:"Clique duplo ou selecione um projeto para abrir o Editor Godot 3D",pmModalCreateTitle:"Criar Novo Projeto",pmProjectName:"Nome do Projeto:",pmProjectPath:"Pasta / Caminho Local:",pmBrowseFolder:"Procurar Pasta...",pmTemplateLabel:"Modelo Inicial:",pmTemplateArena:"Arena 3D Chibi & Robô Aranha (Completo)",pmTemplateSandbox:"Mundo Plano Sandbox (Vazio)",pmTemplateCombat:"Arena Combate Policial vs Robô",pmRendererLabel:"Renderizador:",pmCancel:"Cancelar",pmCreateAndEdit:"Criar & Abrir Engine",pmNoMatch:"Nenhum projeto encontrado.",pmFolderImported:"Pasta local carregada na lista de projetos!",pmFilesCount:"arquivos",options:"Opções",language:"Idioma",menuScene:"Cena",menuProject:"Projeto",menuDebug:"Depurar",menuEditor:"Editor",backToPM:"Gerenciador de Projetos",ws3d:"3D",wsVisualScript:"Blocos (VisualScript)",wsSource:"Código-Fonte",runProject:"Executar (F5)",pauseScene:"Pausar",stopProject:"Parar (F8)",resetScene:"Resetar Cena",applyToSource:"Salvar & Aplicar Código-Fonte",toolSelect:"Selecionar (Q)",toolMove:"Mover (W)",toolRotate:"Rotacionar (E)",toolScale:"Escala (R)",toolSnap:"Grade",addNodeBtn:"+ Adicionar Nó 3D",flyHint:"Botão Direito + WASD: Voar | Clique Esq: Selecionar Nó | Scroll: Zoom",sceneTree:"Cena (Scene Tree)",fileSystem:"Sistema de Arquivos (FileSystem)",inspector:"Inspetor",blocksTitle:"Programação em Blocos (VisualScript)",outputConsole:"Saída (Output)",addBlock:"+ Adicionar Bloco",saveFileDisk:"Salvar Arquivo no Disco",reloadFile:"Recarregar",selectFileHint:"Selecione um arquivo no Sistema de Arquivos à esquerda para editar o código-fonte real do projeto.",propNode:"Nó",propTransform:"Transform (Node3D)",propPosition:"Posição (m)",propRotation:"Rotação (°)",propScale:"Escala",propCollision:"Colisão & Física",propCollisionEnabled:"Colisão Ativa",propClimbable:"Escalável (X / Pulo)",propHeightBlocks:"Altura (Blocos)",propCharacter:"Personagem / Acessórios / IA",propJacket:"Jaqueta 3D",propHat:"Chapéu / Cabelo",propWeapon:"Arma Equipada",propAiBehavior:"IA Equipável",propHp:"Vida (HP)",propColor:"Cor do Material",propVisible:"Visível",deleteNode:"Remover Nó",modalAddNodeTitle:"Criar Novo Nó 3D (Instantiate)",appliedNotice:"Código-fonte atualizado em src/engine/generatedSceneData.ts e projeto aplicado!",savedDiskNotice:"Arquivo salvo no projeto:",hudMenu:"MENU [ESC]"},en:{engineTitle:"OTV IA GAME ENGINE",pmSubtitle:"Project Manager • Godot-Inspired 3D Engine",pmTabLocal:"Local Projects",pmTabTemplates:"Asset Templates",pmSearchPlaceholder:"Filter projects by name or path...",pmNewProject:"+ New Project",pmImportFolder:"Browse Local Folder...",pmEdit:"Edit in Engine",pmRun:"Run Project",pmRemove:"Remove",pmOpenHint:"Double-click or select a project to enter the Godot-style 3D Editor",pmModalCreateTitle:"Create New Project",pmProjectName:"Project Name:",pmProjectPath:"Local Folder / Path:",pmBrowseFolder:"Browse...",pmTemplateLabel:"Template:",pmTemplateArena:"3D Chibi & Spider Robot Arena (Full)",pmTemplateSandbox:"Flat Sandbox World (Blank)",pmTemplateCombat:"Police vs Robot Combat Arena",pmRendererLabel:"Renderer:",pmCancel:"Cancel",pmCreateAndEdit:"Create & Edit",pmNoMatch:"No matching projects found.",pmFolderImported:"Local folder loaded into project list!",pmFilesCount:"files",options:"Options",language:"Language",menuScene:"Scene",menuProject:"Project",menuDebug:"Debug",menuEditor:"Editor",backToPM:"Project Manager",ws3d:"3D",wsVisualScript:"Blocks (VisualScript)",wsSource:"Source Code",runProject:"Run (F5)",pauseScene:"Pause",stopProject:"Stop (F8)",resetScene:"Reset Scene",applyToSource:"Save & Apply Source Code",toolSelect:"Select (Q)",toolMove:"Move (W)",toolRotate:"Rotate (E)",toolScale:"Scale (R)",toolSnap:"Grid",addNodeBtn:"+ Add 3D Node",flyHint:"Right Mouse + WASD: Fly | Left Click: Select Node | Scroll: Zoom",sceneTree:"Scene Tree",fileSystem:"FileSystem",inspector:"Inspector",blocksTitle:"Block Programming (VisualScript)",outputConsole:"Output",addBlock:"+ Add Block",saveFileDisk:"Save File to Disk",reloadFile:"Reload",selectFileHint:"Select a file in the FileSystem dock on the left to inspect and edit the real project source code.",propNode:"Node",propTransform:"Transform (Node3D)",propPosition:"Position (m)",propRotation:"Rotation (°)",propScale:"Scale",propCollision:"Physics & Collision",propCollisionEnabled:"Collision Enabled",propClimbable:"Climbable (X / Jump)",propHeightBlocks:"Height (Blocks)",propCharacter:"Character / Accessories / AI",propJacket:"3D Jacket",propHat:"Hat / Hair",propWeapon:"Equipped Weapon",propAiBehavior:"Equipped AI",propHp:"Health (HP)",propColor:"Material Color",propVisible:"Visible",deleteNode:"Delete Node",modalAddNodeTitle:"Create New 3D Node (Instantiate)",appliedNotice:"Source code saved to src/engine/generatedSceneData.ts and applied!",savedDiskNotice:"Saved file to disk:",hudMenu:"MENU [ESC]"},"zh-CN":{engineTitle:"OTV IA 游戏引擎",pmSubtitle:"项目管理器 • 类 Godot 3D 引擎",pmTabLocal:"本地项目",pmTabTemplates:"模板库",pmSearchPlaceholder:"按名称或路径筛选项目...",pmNewProject:"+ 新建项目",pmImportFolder:"浏览本地文件夹...",pmEdit:"在引擎中编辑",pmRun:"运行项目",pmRemove:"移除",pmOpenHint:"双击或选择项目以进入类 Godot 3D 编辑器",pmModalCreateTitle:"创建新项目",pmProjectName:"项目名称：",pmProjectPath:"本地文件夹 / 路径：",pmBrowseFolder:"浏览...",pmTemplateLabel:"初始模板：",pmTemplateArena:"3D Q版角色与蜘蛛机器人竞技场（完整）",pmTemplateSandbox:"平面沙盒世界（空白）",pmTemplateCombat:"警察与机器人战斗竞技场",pmRendererLabel:"渲染器：",pmCancel:"取消",pmCreateAndEdit:"创建并编辑",pmNoMatch:"未找到匹配的项目。",pmFolderImported:"本地文件夹已加载到项目列表！",pmFilesCount:"个文件",options:"选项",language:"语言",menuScene:"场景",menuProject:"项目",menuDebug:"调试",menuEditor:"编辑器",backToPM:"返回项目管理器",ws3d:"3D 视口",wsVisualScript:"积木编程 (VisualScript)",wsSource:"源代码",runProject:"运行 (F5)",pauseScene:"暂停",stopProject:"停止 (F8)",resetScene:"重置场景",applyToSource:"保存并应用源代码",toolSelect:"选择 (Q)",toolMove:"移动 (W)",toolRotate:"旋转 (E)",toolScale:"缩放 (R)",toolSnap:"网格",addNodeBtn:"+ 添加 3D 节点",flyHint:"右键 + WASD: 飞行 | 左键点击: 选择节点 | 滚轮: 缩放",sceneTree:"场景树 (Scene Tree)",fileSystem:"文件系统 (FileSystem)",inspector:"属性检查器",blocksTitle:"积木编程 (VisualScript)",outputConsole:"输出 (Output)",addBlock:"+ 添加积木",saveFileDisk:"保存到磁盘",reloadFile:"重新加载",selectFileHint:"在左侧文件系统中选择一个文件以查看和修改项目源代码。",propNode:"节点",propTransform:"变换 (Node3D)",propPosition:"位置 (m)",propRotation:"旋转 (°)",propScale:"缩放",propCollision:"物理与碰撞",propCollisionEnabled:"启用碰撞",propClimbable:"可攀爬 (X / 跳跃)",propHeightBlocks:"高度（方块数）",propCharacter:"角色 / 配件 / AI",propJacket:"3D 外套",propHat:"帽子 / 发型",propWeapon:"装备武器",propAiBehavior:"装配 AI",propHp:"生命值 (HP)",propColor:"材质颜色",propVisible:"可见",deleteNode:"删除节点",modalAddNodeTitle:"创建新 3D 节点",appliedNotice:"源代码已更新到 src/engine/generatedSceneData.ts 并应用！",savedDiskNotice:"已保存文件到磁盘：",hudMenu:"菜单 [ESC]"}};let Yo=localStorage.getItem("otv_lang")||"pt-BR";pa[Yo]||(Yo="pt-BR");const ma=new Set;function Ns(){return Yo}function Xc(n){Yo=n,localStorage.setItem("otv_lang",n);for(const e of ma)e(n)}function Ba(n){return ma.add(n),()=>ma.delete(n)}function ve(n){return pa[Yo][n]??pa["pt-BR"][n]??n}const o0={events:{"pt-BR":"Eventos",en:"Events","zh-CN":"事件"},motion:{"pt-BR":"Movimento",en:"Motion","zh-CN":"运动"},combat:{"pt-BR":"Combate",en:"Combat","zh-CN":"战斗"},logic:{"pt-BR":"Condições",en:"Logic","zh-CN":"条件逻辑"},props:{"pt-BR":"Propriedades & IA",en:"Props & AI","zh-CN":"属性与 AI"}},ko=[{type:"on_ready",category:"events",labels:{"pt-BR":"Quando Iniciar (_ready)",en:"On Ready (_ready)","zh-CN":"初始化时 (_ready)"},color:"#15803d",defaultA:"scene",defaultB:"",paramASpec:{label:"Escopo",kind:"select",options:["scene","node","children"]}},{type:"on_process",category:"events",labels:{"pt-BR":"A Cada Frame (_process)",en:"Every Frame (_process)","zh-CN":"每帧执行 (_process)"},color:"#15803d",defaultA:"dt",defaultB:"",paramASpec:{label:"Ciclo",kind:"select",options:["dt","fixed_physics"]}},{type:"move_toward",category:"motion",labels:{"pt-BR":"Mover Para",en:"Move Toward","zh-CN":"向目标移动"},color:"#2563eb",defaultA:"player",defaultB:"2.5",paramASpec:{label:"Alvo",kind:"target"},paramBSpec:{label:"Velocidade",kind:"select",options:["1.5","2.5","3.5","5.0","7.5"]}},{type:"patrol_orbit",category:"motion",labels:{"pt-BR":"Patrulhar em Círculo",en:"Patrol Orbit","zh-CN":"环形巡逻"},color:"#1d4ed8",defaultA:"3.0",defaultB:"1.8",paramASpec:{label:"Raio (m)",kind:"select",options:["2.0","3.0","5.0","8.0","12.0"]},paramBSpec:{label:"Velocidade",kind:"select",options:["1.2","1.8","2.6","4.0"]}},{type:"look_at",category:"motion",labels:{"pt-BR":"Olhar Para",en:"Look At","zh-CN":"朝向目标"},color:"#2563eb",defaultA:"spider_robot",defaultB:"",paramASpec:{label:"Alvo",kind:"target"}},{type:"rotate_y",category:"motion",labels:{"pt-BR":"Girar no Eixo Y",en:"Rotate Y","zh-CN":"绕 Y 轴旋转"},color:"#0284c7",defaultA:"60",defaultB:"",paramASpec:{label:"Graus/s",kind:"select",options:["15","30","60","120","180","-60"]}},{type:"shoot",category:"combat",labels:{"pt-BR":"Atirar Em",en:"Fire At","zh-CN":"向目标射击"},color:"#dc2626",defaultA:"spider_robot",defaultB:"8",paramASpec:{label:"Alvo",kind:"target"},paramBSpec:{label:"Dano",kind:"select",options:["3","7","12","20","35"]}},{type:"if_distance",category:"logic",labels:{"pt-BR":"Se Distância <",en:"If Distance <","zh-CN":"如果距离 <"},color:"#d97706",defaultA:"player",defaultB:"15",paramASpec:{label:"Alvo",kind:"target"},paramBSpec:{label:"Metros",kind:"select",options:["3","6","10","15","18","25"]}},{type:"set_visible",category:"props",labels:{"pt-BR":"Definir Visível",en:"Set Visible","zh-CN":"设置可见性"},color:"#7c3aed",defaultA:"true",defaultB:"",paramASpec:{label:"Estado",kind:"select",options:["true","false"]}},{type:"set_scale",category:"props",labels:{"pt-BR":"Definir Escala",en:"Set Scale","zh-CN":"设置缩放"},color:"#7c3aed",defaultA:"1.0",defaultB:"",paramASpec:{label:"Escala",kind:"select",options:["0.5","0.75","1.0","1.25","1.5","2.0","3.0"]}},{type:"set_ai",category:"props",labels:{"pt-BR":"Definir IA do Personagem",en:"Set Character AI","zh-CN":"设置角色 AI"},color:"#9333ea",defaultA:"police",defaultB:"",paramASpec:{label:"Modo IA",kind:"select",options:["player","police","civilian","spider_bot","custom_blocks","none"]}},{type:"set_weapon",category:"combat",labels:{"pt-BR":"Equipar Arma",en:"Equip Weapon","zh-CN":"装备武器"},color:"#b91c1c",defaultA:"pistol",defaultB:"",paramASpec:{label:"Arma",kind:"select",options:["none","pistol","emp_carbine","pulse_shotgun"]}},{type:"log_message",category:"props",labels:{"pt-BR":"Imprimir no Console",en:"Print to Output","zh-CN":"输出到控制台"},color:"#475569",defaultA:"Olá da Otv Engine!",defaultB:"",paramASpec:{label:"Mensagem",kind:"text"}}];let s0=1;function tc(n){const e=Ns();return n.labels[e]??n.labels["pt-BR"]}function Zt(n,e,t){const i=ko.find(o=>o.type===n)??ko[0];return{id:`blk_${s0++}`,type:n,paramA:e??i.defaultA,paramB:t??i.defaultB}}function Cs(n,e){const i=["// VisualScript gerado pela Otv IA Game Engine (Godot-style Block Compiler)",`export function _process_${n.replace(/\W+/g,"_")}(node: any, ctx: any, dt: number): void {`];let o="  ";for(const s of e)switch(s.type){case"on_ready":i.push(`${o}// [_ready] Inicialização (${s.paramA||"scene"}) de ${n}`);break;case"on_process":i.push(`${o}// [_process] Loop contínuo (${s.paramA||"dt"})`);break;case"move_toward":i.push(`${o}ctx.moveToward(node, '${s.paramA}', ${Number(s.paramB)||2.5}, dt);`);break;case"patrol_orbit":i.push(`${o}ctx.patrolOrbit(node, ${Number(s.paramA)||3}, ${Number(s.paramB)||1.8}, dt);`);break;case"look_at":i.push(`${o}ctx.lookAt(node, '${s.paramA}');`);break;case"rotate_y":i.push(`${o}node.rotation.y += (((${Number(s.paramA)||60}) * Math.PI) / 180) * dt;`);break;case"shoot":i.push(`${o}ctx.shootAt(node, '${s.paramA}', ${Number(s.paramB)||8});`);break;case"if_distance":i.push(`${o}if (ctx.distanceTo(node, '${s.paramA}') < ${Number(s.paramB)||15}) {`),o="    ";break;case"set_visible":i.push(`${o}node.visible = ${s.paramA!=="false"};`);break;case"set_scale":i.push(`${o}node.scale.setScalar(${Number(s.paramA)||1});`);break;case"set_ai":i.push(`${o}ctx.setAI(node, '${s.paramA}');`);break;case"set_weapon":i.push(`${o}ctx.setWeapon(node, '${s.paramA}');`);break;case"log_message":i.push(`${o}ctx.log(${JSON.stringify(s.paramA)});`);break}return o==="    "&&i.push("  }"),i.push("}"),i.join(`
`)}function r0(n,e){const t=["// Arquivo gerado automaticamente pela Otv IA Game Engine",`// Projeto: ${n} | Atualizado em: ${new Date().toISOString()}`,"import type { LogicBlock } from './blockProgramming';","","export interface GeneratedNodeState {","  id: string;","  name: string;","  position: [number, number, number];","  scale: [number, number, number];","  blocks: LogicBlock[];","}","",`export const GENERATED_PROJECT_NAME = ${JSON.stringify(n)};`,`export const GENERATED_SCENE_NODES: GeneratedNodeState[] = ${JSON.stringify(e,null,2)};`,""],i=e.map(o=>Cs(o.name,o.blocks));return[...t,...i].join(`

`)}const nc=new WeakMap,oo=new Set;function a0(n,e,t,i){var r,a;let o=Math.max(0,(nc.get(e)??0)-i.dt),s=!0;for(const l of t)if(!(!s&&l.type!=="if_distance"))switch(l.type){case"on_ready":case"on_process":break;case"if_distance":{const c=i.findTarget(l.paramA),d=Number(l.paramB)||15;s=c?e.position.distanceTo(c.position)<d:!1;break}case"move_toward":{const c=i.findTarget(l.paramA);if(!c||c===e)break;const d=Number(l.paramB)||2.5,h=c.position.x-e.position.x,f=c.position.z-e.position.z,p=Math.hypot(h,f);p>1.45&&(e.position.x+=h/p*d*i.dt,e.position.z+=f/p*d*i.dt,e.rotation.y=Math.atan2(h,f));break}case"patrol_orbit":{const c=Number(l.paramA)||3,d=Number(l.paramB)||1.8,h=i.elapsed*.55,f=Math.cos(h)*c,p=Math.sin(h)*c,g=f-e.position.x,x=p-e.position.z,m=Math.hypot(g,x);m>.15&&(e.position.x+=g/m*d*i.dt,e.position.z+=x/m*d*i.dt,e.rotation.y=Math.atan2(g,x));break}case"look_at":{const c=i.findTarget(l.paramA);if(!c||c===e)break;const d=c.position.x-e.position.x,h=c.position.z-e.position.z;Math.hypot(d,h)>.05&&(e.rotation.y=Math.atan2(d,h));break}case"rotate_y":{const c=Number(l.paramA)||60;e.rotation.y+=se.degToRad(c)*i.dt;break}case"shoot":{if(o>0)break;const c=i.findTarget(l.paramA);if(!c||c===e)break;o=.55,i.shootAt(e,c,Number(l.paramB)||8);break}case"set_visible":{e.visible=l.paramA!=="false";break}case"set_scale":{const c=Number(l.paramA);c>.05&&e.scale.setScalar(c);break}case"set_ai":{const c=`ai_${n}_${l.id}`;oo.has(c)||(oo.add(c),(r=i.setAI)==null||r.call(i,l.paramA));break}case"set_weapon":{const c=`wpn_${n}_${l.id}`;oo.has(c)||(oo.add(c),(a=i.setWeapon)==null||a.call(i,l.paramA));break}case"log_message":{const c=`log_${n}_${l.id}`;oo.has(c)||(oo.add(c),i.log(`[${n}] ${l.paramA}`));break}}nc.set(e,o)}function l0(n,e){let t=null,i=n[1]??n[0],o="3d",s="move",r=!0,a="src/engine/generatedSceneData.ts",l=[],c=!1,d="blocks";const h=new Set,f=document.createElement("div");f.id="godot-engine-editor",f.style.cssText=`
    position: fixed; inset: 0; z-index: 40; display: none;
    pointer-events: none; font-family: 'Segoe UI', system-ui, sans-serif;
    color: #e2e8f0;
  `;const p=(ee="#272c37",ge="#3e4759")=>{const ue=document.createElement("button");return ue.type="button",ue.style.cssText=`
      background:${ee};color:#f1f5f9;border:1px solid ${ge};border-radius:4px;
      padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;
    `,ue},g=document.createElement("div");g.style.cssText=`
    position:absolute;top:0;left:0;right:0;height:44px;background:#1d222b;
    border-bottom:2px solid #0b0e14;display:flex;align-items:center;
    justify-content:space-between;padding:0 12px;gap:10px;pointer-events:auto;
    box-sizing:border-box;
  `;const x=document.createElement("div");x.style.cssText="display:flex;align-items:center;gap:6px;";const m=p("#2a3140","#414c61"),u=document.createElement("span");u.style.cssText="font-size:12px;font-weight:700;color:#60a5fa;padding:0 6px;",x.append(m,u);const T=document.createElement("div");T.style.cssText="display:flex;gap:4px;background:#13171e;padding:3px;border-radius:5px;border:1px solid #2d3544;";const E=p(),S=p(),L=p();T.append(E,S,L);const C=document.createElement("div");C.style.cssText="display:flex;align-items:center;gap:6px;";const A=p("#1f6f43","#2ea05f"),R=p("#854d0e","#ca8a04"),b=p("#7f1d1d","#b91c1c"),v=p("#2e3646","#465269"),P=p("#1d4ed8","#3b82f6"),H=document.createElement("select");H.style.cssText="background:#13171e;color:#f1f5f9;border:1px solid #3c4659;border-radius:4px;padding:4px 6px;font-size:11px;",["pt-BR","en","zh-CN"].forEach(ee=>{const ge=document.createElement("option");ge.value=ee,ge.textContent=Wc[ee],H.appendChild(ge)}),H.value=Ns(),H.onchange=()=>Xc(H.value),C.append(A,R,b,v,P,H),g.append(x,T,C);const z=document.createElement("div");z.style.cssText=`
    position:absolute;top:44px;left:300px;right:300px;height:40px;
    background:rgba(28,33,43,0.94);border-bottom:2px solid #0b0e14;
    display:flex;align-items:center;justify-content:space-between;
    padding:0 12px;gap:8px;pointer-events:auto;box-sizing:border-box;
  `;const W=document.createElement("div");W.style.cssText="display:flex;align-items:center;gap:4px;";const j=p(),Y=p(),J=p(),X=p(),ie=p(),pe=p("#2d6da3","#478cbf");W.append(j,Y,J,X,ie,pe);const Ce=document.createElement("span");Ce.style.cssText="font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;",z.append(W,Ce);const Oe=document.createElement("div");Oe.style.cssText=`
    position:absolute;top:44px;left:0;bottom:200px;width:300px;
    background:rgba(24,28,36,0.96);border-right:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;const $e=document.createElement("div");$e.style.cssText="flex:1;min-height:140px;display:flex;flex-direction:column;border-bottom:2px solid #0b0e14;";const B=document.createElement("div");B.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;";const K=document.createElement("span");K.style.cssText="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;";const ne=p("#2d6da3","#478cbf");ne.textContent="+",ne.style.padding="2px 8px",B.append(K,ne);const oe=document.createElement("div");oe.style.cssText="flex:1;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px;",$e.append(B,oe);const _e=document.createElement("div");_e.style.cssText="flex:1.25;min-height:180px;display:flex;flex-direction:column;";const Be=document.createElement("div");Be.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;";const be=document.createElement("span");be.style.cssText="font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;";const qe=p();qe.textContent="↻",qe.style.padding="2px 7px",Be.append(be,qe);const ot=document.createElement("div");ot.style.cssText="flex:1;overflow-y:auto;padding:8px;display:flex;flex-direction:column;gap:4px;font-size:12px;",_e.append(Be,ot),Oe.append($e,_e);const he=document.createElement("div");he.style.cssText=`
    position:absolute;top:44px;right:0;bottom:200px;width:300px;
    background:rgba(24,28,36,0.96);border-left:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;const w=document.createElement("div");w.style.cssText="padding:8px 12px;background:#1f242e;border-bottom:1px solid #2b3240;font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;";const nt=document.createElement("div");nt.style.cssText="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;font-size:12px;",he.append(w,nt);const ke=document.createElement("div");ke.style.cssText=`
    position:absolute;left:0;right:0;bottom:0;height:200px;
    background:rgba(19,23,30,0.97);border-top:2px solid #0b0e14;
    display:flex;flex-direction:column;pointer-events:auto;box-sizing:border-box;
  `;const Ye=document.createElement("div");Ye.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:4px 10px;background:#1a1f28;border-bottom:1px solid #2b3240;";const Re=document.createElement("div");Re.style.cssText="display:flex;gap:6px;";const dt=p(),Pe=p();Re.append(dt,Pe),Ye.appendChild(Re);const M=document.createElement("div");M.style.cssText="flex:1;min-height:0;display:flex;padding:8px 10px;gap:10px;";const _=document.createElement("div");_.style.cssText="flex:1;display:flex;gap:10px;min-height:0;";const D=document.createElement("div");D.style.cssText="width:230px;overflow-y:auto;background:#141820;border:1px solid #2c3445;border-radius:5px;padding:6px;display:flex;flex-direction:column;gap:4px;";const V=document.createElement("div");V.style.cssText="flex:1.4;overflow-y:auto;background:#141820;border:1px solid #2c3445;border-radius:5px;padding:8px;display:flex;flex-direction:column;gap:6px;";const $=document.createElement("pre");$.style.cssText=`
    flex:1;margin:0;background:#0b111c;border:1px solid #2c3445;border-radius:5px;
    padding:8px 10px;font-size:11px;color:#93c5fd;overflow:auto;
    font-family:Consolas,'Courier New',monospace;line-height:1.45;
  `,_.append(D,V,$);const q=document.createElement("div");q.style.cssText=`
    flex:1;display:none;overflow-y:auto;background:#0b111c;border:1px solid #2c3445;
    border-radius:5px;padding:8px 10px;font-family:Consolas,monospace;font-size:12px;
    color:#a7f3d0;flex-direction:column;gap:3px;
  `,M.append(_,q),ke.append(Ye,M);const Ee=document.createElement("div");Ee.style.cssText=`
    position:absolute;top:44px;left:300px;right:300px;bottom:200px;
    background:#131720;display:none;flex-direction:column;padding:12px;gap:10px;
    pointer-events:auto;box-sizing:border-box;
  `;const de=document.createElement("div");de.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";const Te=document.createElement("div");Te.style.cssText="font-size:12px;font-weight:700;color:#93c5fd;font-family:Consolas,monospace;";const Ke=document.createElement("div");Ke.style.cssText="display:flex;gap:6px;";const re=p(),Me=p("#1d4ed8","#3b82f6");Ke.append(re,Me),de.append(Te,Ke);const Ne=document.createElement("textarea");Ne.spellcheck=!1,Ne.style.cssText=`
    flex:1;background:#0b1019;color:#e2e8f0;border:1px solid #30394a;border-radius:5px;
    padding:10px 12px;font-family:Consolas,'Courier New',monospace;font-size:12.5px;
    line-height:1.5;resize:none;outline:none;
  `;const Ge=document.createElement("div");Ge.style.cssText="flex:1;display:none;min-height:0;",Ee.append(de,Ne,Ge);const we=document.createElement("div");we.style.cssText=`
    position:fixed;inset:0;background:rgba(6,9,14,0.7);display:none;
    align-items:center;justify-content:center;z-index:80;pointer-events:auto;
  `;const st=document.createElement("div");st.style.cssText="width:min(92vw,420px);background:#1e242f;border:1px solid #478cbf;border-radius:7px;padding:16px;display:flex;flex-direction:column;gap:8px;";const Q=document.createElement("div");Q.style.cssText="font-size:14px;font-weight:700;color:#fff;margin-bottom:4px;";const De=document.createElement("div");De.style.cssText="display:flex;flex-direction:column;gap:6px;";const N=[{tpl:"box",label:"Objeto -> Prop3D (Bloco / Parede)"},{tpl:"sphere",label:"Objeto -> Prop3D (Esfera)"},{tpl:"cylinder",label:"Objeto -> Prop3D (Pilar / Cilindro)"},{tpl:"light",label:"Objeto -> PointLight3D (Luz Pontual)"},{tpl:"npc",label:"Objeto -> Personagem -> Pessoa (Chibi NPC)"},{tpl:"spider",label:"Objeto -> Personagem -> Bot -> Spider Bot"}];for(const ee of N){const ge=p("#262e3d","#3e4a61");ge.style.textAlign="left",ge.style.padding="8px 10px",ge.textContent=ee.label,ge.onclick=()=>{const ue=e.onSpawnNode(ee.tpl);we.style.display="none",ue&&(i=ue,Fe(),rt(),le(),e.onSelectNode(ue),F(`+ Nó instanciado: ${ue.name} (${ue.getClassChain()})`))},De.appendChild(ge)}const ae=p("#3b2226","#7f353d");ae.onclick=()=>{we.style.display="none"},st.append(Q,De,ae),we.appendChild(st),f.append(g,z,Oe,he,ke,Ee,we);function F(ee){const ge=document.createElement("div");ge.textContent=`[${new Date().toLocaleTimeString()}] ${ee}`,q.appendChild(ge),q.scrollTop=q.scrollHeight}function Z(ee,ge,ue){if(ee.kind==="target"){const Ie=document.createElement("select");Ie.title=ee.label,Ie.style.cssText="max-width:165px;background:rgba(0,0,0,0.34);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 5px;font-size:11px;cursor:pointer;";const Je=n.filter(wt=>wt.nodeType!=="World");for(const wt of Je){const At=document.createElement("option");At.value=wt.id,At.textContent=`${wt.name} (${wt.nodeType})`,Ie.appendChild(At)}const Mt=Je.find(wt=>wt.id===ge||wt.name.toLowerCase()===ge.toLowerCase());return Mt?Ie.value=Mt.id:Je.length>0&&(Ie.value=Je[0].id,ue(Je[0].id)),Ie.onchange=()=>ue(Ie.value),Ie}if(ee.kind==="select"){const Ie=document.createElement("select");Ie.title=ee.label,Ie.style.cssText="background:rgba(0,0,0,0.34);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 5px;font-size:11px;cursor:pointer;";const Je=ee.options?[...ee.options]:[];ge&&!Je.includes(ge)&&Je.unshift(ge);for(const Mt of Je){const wt=document.createElement("option");wt.value=Mt,wt.textContent=Mt,Ie.appendChild(wt)}return Ie.value=ge,Ie.onchange=()=>ue(Ie.value),Ie}const Ae=document.createElement("input");return Ae.value=ge,Ae.title=ee.label,Ae.placeholder=ee.label,Ae.style.cssText="width:120px;background:rgba(0,0,0,0.32);color:#fff;border:1px solid rgba(255,255,255,0.38);border-radius:4px;padding:2px 6px;font-size:11px;",Ae.oninput=()=>ue(Ae.value),Ae}function me(){D.innerHTML="";const ee=["events","motion","combat","logic","props"];for(const ge of ee){const ue=document.createElement("div");ue.style.cssText="font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;margin-top:4px;",ue.textContent=o0[ge][Ns()]??ge,D.appendChild(ue);for(const Ae of ko.filter(Ie=>Ie.category===ge)){const Ie=document.createElement("button");Ie.type="button",Ie.textContent=`+ ${tc(Ae)}`,Ie.style.cssText=`
          background:${Ae.color};color:#fff;border:none;border-radius:4px;
          padding:5px 7px;font-size:11px;font-weight:600;text-align:left;cursor:pointer;
        `,Ie.onclick=()=>{i.blocks.push(Zt(Ae.type)),le()},D.appendChild(Ie)}}}function le(){if(V.innerHTML="",i.blocks.length===0){const ee=document.createElement("div");ee.style.cssText="color:#64748b;font-size:12px;padding:12px;text-align:center;",ee.textContent=`${i.name} (${i.getClassChain()}): clique nos blocos à esquerda`,V.appendChild(ee)}i.blocks.forEach((ee,ge)=>{const ue=ko.find(At=>At.type===ee.type)??ko[0],Ae=document.createElement("div");Ae.style.cssText=`
        background:${ue.color};color:#fff;border-radius:5px;padding:6px 8px;
        display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;font-weight:600;
        ${ee.type==="if_distance"?"border-left:4px solid #fef08a;":""}
      `;const Ie=document.createElement("span");Ie.textContent=`${ge+1}. ${tc(ue)}`,Ae.appendChild(Ie),ue.paramASpec&&Ae.appendChild(Z(ue.paramASpec,ee.paramA,At=>{ee.paramA=At,$.textContent=Cs(i.name,i.blocks)})),ue.paramBSpec&&Ae.appendChild(Z(ue.paramBSpec,ee.paramB,At=>{ee.paramB=At,$.textContent=Cs(i.name,i.blocks)}));const Je=document.createElement("div");Je.style.cssText="margin-left:auto;display:flex;gap:3px;";const Mt=p("rgba(0,0,0,0.25)","transparent");Mt.textContent="↑",Mt.style.padding="1px 5px",Mt.onclick=()=>{if(ge===0)return;const[At]=i.blocks.splice(ge,1);i.blocks.splice(ge-1,0,At),le()};const wt=p("rgba(0,0,0,0.25)","transparent");wt.textContent="×",wt.style.padding="1px 6px",wt.onclick=()=>{i.blocks.splice(ge,1),le()},Je.append(Mt,wt),Ae.appendChild(Je),V.appendChild(Ae)}),$.textContent=Cs(i.name,i.blocks)}function Fe(){oe.innerHTML="";const ee=ue=>{let Ae=0,Ie=ue.parent;for(;Ie;)Ae++,Ie=Ie.parent;return Ae},ge=ue=>{let Ae=ue.parent;for(;Ae;){if(h.has(Ae.id))return!0;Ae=Ae.parent}return!1};for(const ue of n){if(ge(ue))continue;const Ae=ee(ue),Ie=ue.id===i.id,Je=document.createElement("div");if(Je.style.cssText=`
        display:flex;align-items:center;justify-content:space-between;gap:4px;
        padding:4px 6px 4px ${6+Ae*12}px;border-radius:4px;cursor:pointer;
        background:${Ie?"#2d6da3":"transparent"};
        color:${Ie?"#ffffff":"#cbd5e1"};font-size:12px;
      `,ue.children.length>0){const ze=document.createElement("button");ze.type="button";const at=h.has(ue.id);ze.textContent=at?"+":"-",ze.style.cssText="width:16px;height:16px;padding:0;font-size:11px;font-weight:700;background:#1e293b;color:#cbd5e1;border:none;border-radius:3px;cursor:pointer;flex-shrink:0;",ze.onclick=It=>{It.stopPropagation(),at?h.delete(ue.id):h.add(ue.id),Fe()},Je.appendChild(ze)}const Mt=document.createElement("span");Mt.style.cssText="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;";const wt=ue instanceof En&&ue.aiMode==="player"?" [Player]":"";Mt.textContent=`${ue.name}${wt}`,Mt.title=ue.getClassChain(),Je.appendChild(Mt);const At=document.createElement("div");if(At.style.cssText="display:flex;gap:4px;align-items:center;",ue.blocks.length>0){const ze=document.createElement("span");ze.textContent="VS",ze.title="VisualScript",ze.style.cssText="font-size:10px;font-weight:700;opacity:0.85;",ze.onclick=at=>{at.stopPropagation(),sn(ue.id),rn("blocks")},At.appendChild(ze)}const lt=document.createElement("button");lt.type="button",lt.textContent=ue.root.visible?"ON":"OFF",lt.style.cssText="background:transparent;border:none;color:inherit;cursor:pointer;font-size:10px;font-weight:700;",lt.onclick=ze=>{ze.stopPropagation(),ue.root.visible=!ue.root.visible,Fe(),i.id===ue.id&&rt()},At.appendChild(lt),Je.appendChild(At),Je.onclick=()=>sn(ue.id),oe.appendChild(Je)}}function rt(){nt.innerHTML="";const ee=i.root,ge=lt=>{const ze=document.createElement("div");ze.style.cssText="background:#161a23;border:1px solid #2b3343;border-radius:5px;padding:8px;display:flex;flex-direction:column;gap:7px;";const at=document.createElement("div");return at.style.cssText="font-size:11px;font-weight:700;color:#60a5fa;border-bottom:1px solid #273041;padding-bottom:4px;",at.textContent=lt,ze.appendChild(at),nt.appendChild(ze),ze},ue=ge(`${ve("propNode")}: ${i.name}`),Ae=document.createElement("div");Ae.style.cssText="font-size:11px;color:#93c5fd;font-family:Consolas,monospace;background:#0e1219;padding:4px 6px;border-radius:4px;border:1px solid #263147;",Ae.textContent=i.getClassChain();const Ie=document.createElement("div");if(Ie.style.cssText="font-size:11px;color:#cbd5e1;",Ie.textContent=`Estado: ${i.state}`,ue.append(Ae,Ie),i.removable){const lt=p("#7f1d1d","#b91c1c");lt.textContent=ve("deleteNode"),lt.onclick=()=>{e.onDeleteNode(i),i=n[1]??n[0],Fe(),rt(),le()},ue.appendChild(lt)}const Je=ge(ve("propTransform")),Mt=(lt,ze,at,It=.2)=>{const y=document.createElement("div");y.style.cssText="font-size:11px;color:#94a3b8;",y.textContent=lt;const U=document.createElement("div");U.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;";const k=ze();["X","Y","Z"].forEach((G,O)=>{const te=document.createElement("div");te.style.cssText="display:flex;align-items:center;background:#0e1219;border:1px solid #354054;border-radius:3px;padding:0 3px;";const xe=document.createElement("span");xe.textContent=G,xe.style.cssText=`font-size:10px;font-weight:700;margin-right:3px;color:${O===0?"#f87171":O===1?"#4ade80":"#60a5fa"};`;const Se=document.createElement("input");Se.type="number",Se.step=String(It),Se.value=k[O].toFixed(2),Se.style.cssText="width:100%;background:transparent;border:none;color:#f8fafc;font-size:11px;padding:3px 0;outline:none;",Se.onchange=()=>at(O,Number(Se.value)||0),te.append(xe,Se),U.appendChild(te)}),Je.append(y,U)};Mt(ve("propPosition"),()=>[ee.position.x,ee.position.y,ee.position.z],(lt,ze)=>{lt===0&&(ee.position.x=ze),lt===1&&(ee.position.y=ze),lt===2&&(ee.position.z=ze)},.25),Mt(ve("propRotation"),()=>[se.radToDeg(ee.rotation.x),se.radToDeg(ee.rotation.y),se.radToDeg(ee.rotation.z)],(lt,ze)=>{const at=se.degToRad(ze);lt===0&&(ee.rotation.x=at),lt===1&&(ee.rotation.y=at),lt===2&&(ee.rotation.z=at)},5),Mt(ve("propScale"),()=>[ee.scale.x,ee.scale.y,ee.scale.z],(lt,ze)=>{const at=Math.max(.05,ze);lt===0&&(ee.scale.x=at),lt===1&&(ee.scale.y=at),lt===2&&(ee.scale.z=at)},.1);const wt=document.createElement("label");wt.style.cssText="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;";const At=document.createElement("input");if(At.type="checkbox",At.checked=ee.visible,At.onchange=()=>{ee.visible=At.checked,Fe()},wt.append(At,document.createTextNode(ve("propVisible"))),Je.appendChild(wt),i.nodeType!=="World"&&i.nodeType!=="Camera3D"){const lt=ge(ve("propCollision")),ze=i.collider,at=(U,k,G)=>{const O=document.createElement("label");O.style.cssText="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;";const te=document.createElement("input");te.type="checkbox",te.checked=k,te.onchange=()=>G(te.checked),O.append(te,document.createTextNode(U)),lt.appendChild(O)};at(ve("propCollisionEnabled"),ze.enabled,U=>{ze.enabled=U}),at(ve("propClimbable"),ze.climbable,U=>{ze.climbable=U});const It=document.createElement("div");It.style.cssText="display:flex;align-items:center;justify-content:space-between;font-size:11px;";const y=document.createElement("input");y.type="number",y.min="1",y.max="6",y.value=String(ze.blocks),y.style.cssText="width:60px;background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:2px 4px;",y.onchange=()=>{ze.blocks=Math.max(1,Number(y.value)||1)},It.append(document.createTextNode(ve("propHeightBlocks")),y),lt.appendChild(It)}if(i instanceof En||i.onColorChange){const lt=ge(ve("propCharacter"));if(i instanceof zn){const ze=i,at=(U,k,G)=>{const O=document.createElement("label");O.style.cssText="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:11px;";const te=document.createElement("input");te.type="checkbox",te.checked=k,te.onchange=()=>G(te.checked),O.append(te,document.createTextNode(U)),lt.appendChild(O)};at(ve("propJacket"),ze.hasJacket,U=>ze.setJacket(U)),at(ve("propHat"),ze.hasHat,U=>ze.setHat(U));const It=document.createElement("div");It.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;";const y=document.createElement("select");y.style.cssText="background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;",["none","pistol","emp_carbine","pulse_shotgun"].forEach(U=>{const k=document.createElement("option");k.value=U,k.textContent=U==="none"?"Sem Arma (Soco)":U,y.appendChild(k)}),y.value=ze.weapon,y.onchange=()=>ze.setWeapon(y.value),It.append(document.createTextNode(ve("propWeapon")),y),lt.appendChild(It)}if(i instanceof En){const ze=i,at=document.createElement("div");at.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;";const It=document.createElement("select");It.style.cssText="background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:3px 5px;font-size:11px;",["player","police","civilian","spider_bot","custom_blocks","none"].forEach(k=>{const G=document.createElement("option");G.value=k,G.textContent=k,It.appendChild(G)}),It.value=ze.aiMode,It.onchange=()=>{const k=It.value;k==="player"&&e.onAssignPlayerAI?e.onAssignPlayerAI(ze):ze.aiMode=k,Fe(),rt()},at.append(document.createTextNode(ve("propAiBehavior")),It),lt.appendChild(at);const y=document.createElement("div");y.style.cssText="display:flex;align-items:center;justify-content:space-between;font-size:11px;";const U=document.createElement("input");U.type="number",U.value=String(Math.round(ze.hp)),U.style.cssText="width:68px;background:#0e1219;color:#fff;border:1px solid #354054;border-radius:3px;padding:2px 5px;",U.onchange=()=>ze.setHp(Number(U.value)||0),y.append(document.createTextNode(ve("propHp")),U),lt.appendChild(y)}if(i.onColorChange){const ze=document.createElement("div");ze.style.cssText="display:flex;align-items:center;justify-content:space-between;font-size:11px;";const at=document.createElement("input");at.type="color",at.value=i.colorHex,at.oninput=()=>{var It;i.colorHex=at.value,(It=i.onColorChange)==null||It.call(i,at.value)},ze.append(document.createTextNode(ve("propColor")),at),lt.appendChild(ze)}}}async function St(){if(ot.innerHTML="",t!=null&&t.dirHandle){const ee=[];try{for await(const ge of t.dirHandle)ee.push(ge[0]);l=ee.sort()}catch{l=t.localFiles??[]}}else try{const ee=await fetch("/engine-api/files");ee.ok&&(l=(await ee.json()).files)}catch{l=["src/main.ts","src/core/GameObjects.ts","src/engine/generatedSceneData.ts"]}for(const ee of l){const ge=document.createElement("button");ge.type="button";const ue=ee===a,Ae=ee.split("/"),Ie=Ae.pop()||ee,Je=Ae.join("/");ge.innerHTML=`<div style="font-weight:700;font-size:12px;color:${ue?"#fff":"#e2e8f0"};">${Ie}</div>${Je?`<div style="font-size:10px;color:${ue?"#dbeafe":"#94a3b8"};margin-top:1px;">${Je}/</div>`:""}`,ge.style.cssText=`
        text-align:left;padding:6px 9px;border:none;border-radius:6px;cursor:pointer;
        background:${ue?"#2d6da3":"#1b202b"};
        width:100%;white-space:normal;word-break:break-word;line-height:1.3;
      `,ge.onclick=()=>{et(ee),rn("source")},ot.appendChild(ge)}}async function et(ee){if(a=ee,Te.textContent=ee,St(),t!=null&&t.dirHandle&&!ee.includes("/"))try{const ue=await(await t.dirHandle.getFileHandle(ee)).getFile();Ne.value=await ue.text();return}catch{}try{const ge=await fetch(`/engine-api/read?path=${encodeURIComponent(ee)}`);if(ge.ok){const ue=await ge.json();Ne.value=ue.content}else Ne.value=`// Não foi possível carregar: ${ee}`}catch{Ne.value="// Modo offline: abra via Vite dev server para ler arquivos reais."}}async function Gt(ee,ge){let ue=!1;if(t!=null&&t.dirHandle&&!ee.includes("/"))try{const Ie=await(await t.dirHandle.getFileHandle(ee,{create:!0})).createWritable();await Ie.write(ge),await Ie.close(),ue=!0}catch{ue=!1}ue||(ue=(await fetch("/engine-api/write",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:ee,content:ge})})).ok),F(ue?`${ve("savedDiskNotice")} ${ee}`:`Erro ao salvar ${ee} no disco.`)}function sn(ee){const ge=n.find(ue=>ue.id===ee);ge&&(i=ge,e.onSelectNode(ge),Fe(),rt(),le())}function rn(ee){o=ee;const ge=(ue,Ae)=>{ue.style.background=Ae?"#2d6da3":"transparent",ue.style.borderColor=Ae?"#478cbf":"transparent",ue.style.color=Ae?"#ffffff":"#94a3b8"};ge(E,ee==="3d"),ge(S,ee==="blocks"),ge(L,ee==="source"),ee==="3d"?(z.style.display="flex",Ee.style.display="none",M.insertBefore(_,q),_.style.display=d==="blocks"?"flex":"none"):ee==="blocks"?(z.style.display="none",Ee.style.display="flex",de.style.display="none",Ne.style.display="none",Ge.style.display="flex",Ge.appendChild(_),_.style.display="flex"):(z.style.display="none",Ee.style.display="flex",de.style.display="flex",Ne.style.display="block",Ge.style.display="none",et(a))}function Hn(){const ee=(ge,ue)=>{const Ae=s===ue;ge.style.background=Ae?"#2d6da3":"#232934",ge.style.borderColor=Ae?"#60a5fa":"#3a4354"};ee(j,"select"),ee(Y,"move"),ee(J,"rotate"),ee(X,"scale"),ie.style.background=r?"#1e40af":"#232934"}const an=ee=>{s=ee,Hn(),e.onToolChange(s,r)};j.onclick=()=>an("select"),Y.onclick=()=>an("move"),J.onclick=()=>an("rotate"),X.onclick=()=>an("scale"),ie.onclick=()=>{r=!r,Hn(),e.onToolChange(s,r)},pe.onclick=()=>{we.style.display="flex"},ne.onclick=()=>{we.style.display="flex"},qe.onclick=()=>{St()},E.onclick=()=>rn("3d"),S.onclick=()=>rn("blocks"),L.onclick=()=>rn("source"),dt.onclick=()=>{d="blocks",_.style.display="flex",q.style.display="none",o==="blocks"&&rn("3d")},Pe.onclick=()=>{d="output",_.style.display="none",q.style.display="flex"},m.onclick=()=>e.onBackToProjectManager(),A.onclick=()=>e.onPlayProject(),R.onclick=()=>e.onPausePlay(),b.onclick=()=>e.onStopPlay(),v.onclick=()=>{e.onResetScene(),rt(),F("Cena resetada para transformações iniciais.")},re.onclick=()=>{et(a)},Me.onclick=()=>{Gt(a,Ne.value)},P.onclick=async()=>{const ee=(t==null?void 0:t.name)??"Otv IA Arena 3D",ge=n.map(Ae=>({id:Ae.id,name:Ae.name,position:[Number(Ae.root.position.x.toFixed(3)),Number(Ae.root.position.y.toFixed(3)),Number(Ae.root.position.z.toFixed(3))],scale:[Number(Ae.root.scale.x.toFixed(3)),Number(Ae.root.scale.y.toFixed(3)),Number(Ae.root.scale.z.toFixed(3))],blocks:Ae.blocks})),ue=r0(ee,ge);localStorage.setItem(`otv_scene_backup_${(t==null?void 0:t.id)??"default"}`,JSON.stringify(ge)),await Gt("src/engine/generatedSceneData.ts",ue),o==="source"&&a==="src/engine/generatedSceneData.ts"&&(Ne.value=ue),F(ve("appliedNotice"))};function oi(){m.textContent=`← ${ve("backToPM")}`,E.textContent=ve("ws3d"),S.textContent=ve("wsVisualScript"),L.textContent=ve("wsSource"),A.textContent=ve("runProject"),R.textContent=ve("pauseScene"),b.textContent=ve("stopProject"),v.textContent=ve("resetScene"),P.textContent=ve("applyToSource"),j.textContent=ve("toolSelect"),Y.textContent=ve("toolMove"),J.textContent=ve("toolRotate"),X.textContent=ve("toolScale"),ie.textContent=`# ${ve("toolSnap")}`,pe.textContent=ve("addNodeBtn"),Ce.textContent="",K.textContent=ve("sceneTree"),be.textContent=ve("fileSystem"),w.textContent=ve("inspector"),dt.textContent=ve("blocksTitle"),Pe.textContent=ve("outputConsole"),Me.textContent=ve("saveFileDisk"),re.textContent=ve("reloadFile"),Q.textContent=ve("modalAddNodeTitle"),ae.textContent=ve("pmCancel"),me(),rt(),le()}return Ba(oi),oi(),Hn(),rn("3d"),{root:f,show:ee=>{t=ee,u.textContent=ee.name,f.style.display="block",Fe(),rt(),le(),St(),e.onSelectNode(i),F(`Projeto aberto na Engine: ${ee.name} (${ee.path})`)},hide:()=>{f.style.display="none"},refreshInspector:rt,selectNodeById:sn,setActiveWorkspace:rn,logOutput:F,setPlayState:ee=>{c=ee,A.style.opacity=c?"0.6":"1",b.style.opacity=c?"1":"0.6"}}}const ic="otv_ia_projects_v2";function c0(n){var Pe;let e="otv-ia-game-engine (Local Workspace)",t=r(),i=((Pe=t[0])==null?void 0:Pe.id)??"builtin_arena",o="local",s="";function r(){const M={id:"builtin_arena",name:"Otv IA Arena 3D (Chibi & SpiderBot)",path:e,template:"arena",renderer:"Forward+",updatedAt:new Date().toLocaleDateString(),isBuiltin:!0};try{const _=localStorage.getItem(ic);if(_){const V=JSON.parse(_).filter($=>$.id!=="builtin_arena");return[M,...V]}}catch{}return[M]}function a(M,_){const D=t.map(({dirHandle:V,...$})=>$);localStorage.setItem(ic,JSON.stringify(D)),fetch("/engine-api/projects",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({projects:D.filter(V=>!V.isBuiltin),createSlug:M,projectMeta:_?{..._,dirHandle:void 0}:void 0})}).catch(()=>{})}fetch("/engine-api/projects").then(M=>M.ok?M.json():null).then(M=>{if(M){if(M.rootPath){e=M.rootPath;const _=t.find(D=>D.isBuiltin);_&&(_.path=M.rootPath)}if(Array.isArray(M.projects))for(const _ of M.projects)t.some(D=>D.id===_.id)||t.push(_);Re()}}).catch(()=>{});const l=document.createElement("div");l.id="godot-project-manager",l.style.cssText=`
    position: fixed; inset: 0; z-index: 50;
    background: radial-gradient(circle at 20% 10%, #242a36 0%, #171b22 65%, #11141a 100%);
    color: #e2e8f0; display: flex; flex-direction: column;
    font-family: 'Segoe UI', system-ui, sans-serif;
  `;const c=document.createElement("div");c.style.cssText=`
    height: 54px; background: #1c2029; border-bottom: 1px solid #2e3442;
    display: flex; align-items: center; justify-content: space-between; padding: 0 20px;
    gap: 16px;
  `;const d=document.createElement("div");d.style.cssText="display:flex;align-items:center;gap:10px;",d.innerHTML=`
    <div style="width:28px;height:28px;border-radius:6px;background:linear-gradient(135deg,#478cbf,#2b5d87);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;color:#fff;box-shadow:0 2px 8px rgba(71,140,191,0.4);">O</div>
    <div>
      <div id="pm-title" style="font-size:14px;font-weight:700;letter-spacing:0.6px;color:#f8fafc;"></div>
      <div id="pm-sub" style="font-size:11px;color:#8fa1b8;"></div>
    </div>
  `;const h=document.createElement("div");h.style.cssText="display:flex;gap:6px;";const f=document.createElement("button"),p=document.createElement("button");h.append(f,p);const g=document.createElement("div");g.style.cssText="display:flex;align-items:center;gap:8px;";const x=document.createElement("span");x.style.cssText="font-size:12px;color:#94a3b8;font-weight:600;";const m=document.createElement("select");m.style.cssText=`
    background:#141820;color:#f1f5f9;border:1px solid #3b4456;border-radius:5px;
    padding:5px 8px;font-size:12px;cursor:pointer;
  `,["pt-BR","en","zh-CN"].forEach(M=>{const _=document.createElement("option");_.value=M,_.textContent=Wc[M],m.appendChild(_)}),m.value=Ns(),m.onchange=()=>Xc(m.value),g.append(x,m),c.append(d,h,g);const u=document.createElement("div");u.style.cssText=`
    flex: 1; display: flex; flex-direction: column; padding: 16px 24px 12px;
    max-width: 1180px; width: 100%; margin: 0 auto; min-height: 0; gap: 12px;
  `;const T=document.createElement("div");T.style.cssText="display:flex;gap:10px;align-items:center;flex-wrap:wrap;";const E=document.createElement("input");E.type="text",E.style.cssText=`
    flex:1;min-width:220px;background:#13161d;color:#f8fafc;border:1px solid #333b4d;
    border-radius:5px;padding:8px 12px;font-size:13px;outline:none;
  `,E.oninput=()=>{s=E.value.trim().toLowerCase(),Re()};const S=(M="#272c38",_="#3e4759")=>{const D=document.createElement("button");return D.type="button",D.style.cssText=`
      background:${M};color:#f8fafc;border:1px solid ${_};border-radius:5px;
      padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;
    `,D},L=S("#2d6da3","#478cbf"),C=S("#282e3b","#414b5e");T.append(E,L,C);const A=document.createElement("div");A.style.cssText="flex:1;display:flex;gap:14px;min-height:0;";const R=document.createElement("div");R.style.cssText=`
    flex:1;background:#14171f;border:1px solid #2b3240;border-radius:6px;
    padding:8px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;
  `;const b=document.createElement("div");b.style.cssText=`
    width: 195px; display:flex; flex-direction:column; gap:8px;
  `;const v=S("#2d6da3","#478cbf"),P=S("#1f6f43","#2ea05f"),H=S("#3b2226","#7f353d"),z=document.createElement("div");z.style.cssText="margin-top:auto;font-size:11px;color:#7d8ea6;line-height:1.45;background:#161a23;border:1px solid #283040;border-radius:5px;padding:10px;",b.append(v,P,H,z),A.append(R,b),u.append(T,A);const W=document.createElement("input");W.type="file",W.webkitdirectory=!0,W.multiple=!0,W.style.display="none",l.appendChild(W);const j=document.createElement("div");j.style.cssText=`
    position:fixed;inset:0;background:rgba(8,10,14,0.72);backdrop-filter:blur(3px);
    display:none;align-items:center;justify-content:center;z-index:70;
  `;const Y=document.createElement("div");Y.style.cssText=`
    width:min(92vw,470px);background:#1f242e;border:1px solid #478cbf;border-radius:8px;
    padding:18px 20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,0.65);
  `;const J=document.createElement("div");J.style.cssText="font-size:16px;font-weight:700;color:#f8fafc;border-bottom:1px solid #2e3646;padding-bottom:8px;";const X=document.createElement("label");X.style.cssText="font-size:12px;color:#9fb0c7;font-weight:600;";const ie=document.createElement("input");ie.value="Meu Jogo 3D",ie.style.cssText="width:100%;background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;";const pe=document.createElement("label");pe.style.cssText="font-size:12px;color:#9fb0c7;font-weight:600;";const Ce=document.createElement("div");Ce.style.cssText="display:flex;gap:6px;";const Oe=document.createElement("input");Oe.value="projects/meu_jogo_3d",Oe.style.cssText="flex:1;background:#12151c;color:#cbd5e1;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:12px;";const $e=S("#293140","#414c61");$e.style.padding="6px 10px",Ce.append(Oe,$e);const B=document.createElement("label");B.style.cssText="font-size:12px;color:#9fb0c7;font-weight:600;";const K=document.createElement("select");K.style.cssText="background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;";const ne=document.createElement("option");ne.value="sandbox";const oe=document.createElement("option");oe.value="arena";const _e=document.createElement("option");_e.value="combat",K.append(ne,oe,_e),K.value="sandbox";const Be=document.createElement("label");Be.style.cssText="font-size:12px;color:#9fb0c7;font-weight:600;";const be=document.createElement("select");be.style.cssText="background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;",["Forward+","Mobile","Compatibility"].forEach(M=>{const _=document.createElement("option");_.value=M,_.textContent=M,be.appendChild(_)});const qe=document.createElement("div");qe.style.cssText="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;";const ot=S("#272c38","#3e4759"),he=S("#2d6da3","#478cbf");qe.append(ot,he),Y.append(J,X,ie,pe,Ce,B,K,Be,be,qe),j.appendChild(Y);let w;async function nt(){const M=window;if(typeof M.showDirectoryPicker=="function")try{const _=await M.showDirectoryPicker(),D=[];for await(const V of _)if(D.push(V[0]),D.length>=120)break;return{name:_.name,pathLabel:`local://${_.name}`,files:D,dirHandle:_}}catch{return null}return new Promise(_=>{W.value="",W.onchange=()=>{const D=Array.from(W.files??[]);if(D.length===0){_(null);return}const $=(D[0].webkitRelativePath||D[0].name).split("/")[0]||"LocalProject",q=D.slice(0,120).map(Ee=>Ee.webkitRelativePath||Ee.name);_({name:$,pathLabel:`local://${$}`,files:q})},W.click()})}$e.onclick=async()=>{const M=await nt();M&&(Oe.value=M.pathLabel,w=M.dirHandle,(!ie.value.trim()||ie.value==="Meu Jogo 3D")&&(ie.value=M.name))},C.onclick=async()=>{const M=await nt();if(!M)return;const _={id:`local_${Date.now()}`,name:M.name,path:M.pathLabel,template:"arena",renderer:"Forward+",updatedAt:new Date().toLocaleDateString(),localFiles:M.files,dirHandle:M.dirHandle};t.unshift(_),i=_.id,a(_.name,_),Re()},L.onclick=()=>{w=void 0,j.style.display="flex"},ot.onclick=()=>{j.style.display="none"},ie.oninput=()=>{if(!w){const M=ie.value.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_")||"projeto";Oe.value=`projects/${M}`}},he.onclick=()=>{const M=ie.value.trim()||"Novo Projeto 3D",_=M.toLowerCase().replace(/[^a-z0-9]+/g,"_")||`proj_${Date.now()}`,D={id:`proj_${Date.now()}`,name:M,path:Oe.value.trim()||`projects/${_}`,template:K.value,renderer:be.value,updatedAt:new Date().toLocaleDateString(),dirHandle:w};t.unshift(D),i=D.id,a(_,D),j.style.display="none",Re(),n.onOpenProjectEngine(D)};function ke(){return t.find(M=>M.id===i)??t[0]}v.onclick=()=>n.onOpenProjectEngine(ke()),P.onclick=()=>n.onRunProject(ke()),H.onclick=()=>{var _;const M=ke();!M||M.isBuiltin||(t=t.filter(D=>D.id!==M.id),i=((_=t[0])==null?void 0:_.id)??"",a(),Re())};const Ye=()=>{const M=(_,D)=>{_.style.cssText=`
        background:${D?"#2b3342":"transparent"};
        color:${D?"#60a5fa":"#94a3b8"};
        border:1px solid ${D?"#478cbf":"transparent"};
        border-radius:5px;padding:6px 14px;font-size:13px;font-weight:600;cursor:pointer;
      `};M(f,o==="local"),M(p,o==="templates")};f.onclick=()=>{o="local",Ye(),Re()},p.onclick=()=>{o="templates",Ye(),Re()};function Re(){if(R.innerHTML="",o==="templates"){const D=[{template:"arena",title:ve("pmTemplateArena"),desc:"Player Chibi + Jaqueta/Chapéu + NPC Policial + NPC Civil + Robô Aranha 3D + Multiplayer LAN"},{template:"combat",title:ve("pmTemplateCombat"),desc:"Foco em combate 3D com IA do Policial vs Robô Aranha Quadrupede"},{template:"sandbox",title:ve("pmTemplateSandbox"),desc:"Mundo plano infinito estilo esfera pronto para adicionar novos nós 3D e blocos"}];for(const V of D){const $=document.createElement("div");$.style.cssText=`
          background:#1b202b;border:1px solid #2e3748;border-radius:6px;padding:12px 14px;
          display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;
        `,$.innerHTML=`
          <div>
            <div style="font-size:14px;font-weight:700;color:#f8fafc;">${V.title}</div>
            <div style="font-size:12px;color:#8ea1ba;margin-top:3px;">${V.desc}</div>
          </div>
          <span style="background:#2d6da3;color:#fff;padding:5px 10px;border-radius:4px;font-size:12px;font-weight:600;">${ve("pmNewProject")}</span>
        `,$.onclick=()=>{K.value=V.template,o="local",Ye(),j.style.display="flex"},R.appendChild($)}return}const M=t.filter(D=>!s||D.name.toLowerCase().includes(s)||D.path.toLowerCase().includes(s));if(M.length===0){const D=document.createElement("div");D.style.cssText="padding:28px;text-align:center;color:#7f90a8;font-size:13px;",D.textContent=ve("pmNoMatch"),R.appendChild(D);return}for(const D of M){const V=D.id===i,$=document.createElement("div");$.style.cssText=`
        background:${V?"#233147":"#1a1f29"};
        border:1px solid ${V?"#478cbf":"#2a3140"};
        border-radius:6px;padding:10px 14px;display:flex;align-items:center;
        justify-content:space-between;gap:12px;cursor:pointer;transition:background 0.12s;
      `;const q=document.createElement("div");q.style.cssText="display:flex;align-items:center;gap:12px;min-width:0;";const Ee=document.createElement("div");Ee.style.cssText=`
        width:42px;height:42px;border-radius:7px;flex-shrink:0;
        background:${D.isBuiltin?"linear-gradient(135deg,#478cbf,#22517a)":"linear-gradient(135deg,#3b82f6,#1d4ed8)"};
        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:#fff;
      `,Ee.textContent=D.template==="sandbox"?"3D":"AR";const de=document.createElement("div");de.style.cssText="min-width:0;";const Te=D.localFiles?` • ${D.localFiles.length} ${ve("pmFilesCount")}`:"";de.innerHTML=`
        <div style="font-size:14px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${D.name}</div>
        <div style="font-size:11px;color:#8fa3bd;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${D.path}${Te}</div>
      `,q.append(Ee,de);const Ke=document.createElement("div");Ke.style.cssText="display:flex;align-items:center;gap:8px;flex-shrink:0;font-size:11px;",Ke.innerHTML=`
        <span style="background:#0f172a;border:1px solid #334155;padding:3px 7px;border-radius:4px;color:#93c5fd;">${D.renderer}</span>
        <span style="color:#7d8ea6;">${D.updatedAt}</span>
      `,$.append(q,Ke),$.onclick=()=>{i=D.id,H.disabled=!!D.isBuiltin,H.style.opacity=D.isBuiltin?"0.45":"1",Re()},$.ondblclick=()=>{i=D.id,n.onOpenProjectEngine(D)},R.appendChild($)}const _=ke();H.disabled=!!(_!=null&&_.isBuiltin),H.style.opacity=_!=null&&_.isBuiltin?"0.45":"1"}function dt(){const M=l.querySelector("#pm-title"),_=l.querySelector("#pm-sub");M&&(M.textContent=ve("engineTitle")),_&&(_.textContent=ve("pmSubtitle")),f.textContent=ve("pmTabLocal"),p.textContent=ve("pmTabTemplates"),x.textContent=`${ve("options")} (${ve("language")}):`,E.placeholder=ve("pmSearchPlaceholder"),L.textContent=ve("pmNewProject"),C.textContent=ve("pmImportFolder"),v.textContent=ve("pmEdit"),P.textContent=ve("pmRun"),H.textContent=ve("pmRemove"),z.textContent=ve("pmOpenHint"),J.textContent=ve("pmModalCreateTitle"),X.textContent=ve("pmProjectName"),pe.textContent=ve("pmProjectPath"),$e.textContent=ve("pmBrowseFolder"),B.textContent=ve("pmTemplateLabel"),oe.textContent=ve("pmTemplateArena"),ne.textContent=ve("pmTemplateSandbox"),_e.textContent=ve("pmTemplateCombat"),Be.textContent=ve("pmRendererLabel"),ot.textContent=ve("pmCancel"),he.textContent=ve("pmCreateAndEdit"),Ye(),Re()}return l.append(c,u,j),Ba(dt),dt(),{root:l,show:()=>{l.style.display="flex",Re()},hide:()=>{l.style.display="none"},getSelectedProject:ke}}class d0{constructor(e){ce(this,"camera");ce(this,"selectionBox");ce(this,"gridHelper");ce(this,"axisGizmo");ce(this,"tool","move");ce(this,"snapEnabled",!0);ce(this,"snapStep",.25);ce(this,"yaw",0);ce(this,"pitch",-.35);ce(this,"flyPos",new I(0,5.2,11.5));ce(this,"flyKeys",new Set);ce(this,"isRightDragging",!1);ce(this,"isMiddleDragging",!1);ce(this,"isGizmoDragging",!1);ce(this,"dragStartX",0);ce(this,"dragStartY",0);ce(this,"selectedObj",null);ce(this,"dragPlane",new fi(new I(0,1,0),0));ce(this,"dragOffset",new I);ce(this,"raycaster",new Ku);this.camera=new un(58,window.innerWidth/Math.max(1,window.innerHeight),.1,200),this.camera.position.copy(this.flyPos),this.selectionBox=new Qu(new Dt,"#ff9f1c"),this.selectionBox.visible=!1,e.add(this.selectionBox),this.gridHelper=new Ju(64,64,"#478cbf","#2d3748"),this.gridHelper.position.y=.012,this.gridHelper.visible=!1,e.add(this.gridHelper),this.axisGizmo=new eh(1.25),this.axisGizmo.visible=!1,e.add(this.axisGizmo)}setVisible(e){this.gridHelper.visible=e,this.selectionBox.visible=e&&!!this.selectedObj,this.axisGizmo.visible=e&&!!this.selectedObj}setSelectedObject(e){this.selectedObj=e,e&&e.type!=="Scene"?(this.selectionBox.setFromObject(e),this.selectionBox.visible=this.gridHelper.visible,this.axisGizmo.position.copy(e.position),this.axisGizmo.position.y+=.05,this.axisGizmo.visible=this.gridHelper.visible):(this.selectionBox.visible=!1,this.axisGizmo.visible=!1)}onKeyDown(e){this.flyKeys.add(e)}onKeyUp(e){this.flyKeys.delete(e)}handleMouseDown(e,t,i,o){const s=t.getBoundingClientRect(),r=new ht((e.clientX-s.left)/s.width*2-1,-((e.clientY-s.top)/s.height)*2+1);if(e.button===2){this.isRightDragging=!0,this.dragStartX=e.clientX,this.dragStartY=e.clientY;return}if(e.button===1){this.isMiddleDragging=!0,this.dragStartX=e.clientX,this.dragStartY=e.clientY;return}if(e.button===0){this.raycaster.setFromCamera(r,this.camera);const a=i.map(c=>c.object).filter(c=>c.type!=="Scene"&&c.visible),l=this.raycaster.intersectObjects(a,!0);if(l.length>0){const c=l[0].object,d=i.find(h=>{let f=c;for(;f;){if(f===h.object)return!0;f=f.parent}return!1});if(d&&(o(d.id),this.tool!=="select")){this.isGizmoDragging=!0,this.dragStartX=e.clientX,this.dragStartY=e.clientY,this.dragPlane.setFromNormalAndCoplanarPoint(new I(0,1,0),d.object.position);const h=new I;this.raycaster.ray.intersectPlane(this.dragPlane,h)&&this.dragOffset.copy(d.object.position).sub(h)}}}}handleMouseMove(e,t,i){const o=e.clientX-this.dragStartX,s=e.clientY-this.dragStartY;if(this.isRightDragging){this.yaw-=o*.0045,this.pitch=se.clamp(this.pitch-s*.0045,-1.48,1.48),this.dragStartX=e.clientX,this.dragStartY=e.clientY;return}if(this.isMiddleDragging){const r=new I(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.flyPos.addScaledVector(r,-o*.025),this.flyPos.y+=s*.025,this.dragStartX=e.clientX,this.dragStartY=e.clientY;return}if(this.isGizmoDragging&&this.selectedObj&&this.selectedObj.type!=="Scene"){if(this.tool==="move"){const r=t.getBoundingClientRect(),a=new ht((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const l=new I;this.raycaster.ray.intersectPlane(this.dragPlane,l)&&(l.add(this.dragOffset),this.snapEnabled&&(l.x=Math.round(l.x/this.snapStep)*this.snapStep,l.z=Math.round(l.z/this.snapStep)*this.snapStep),this.selectedObj.position.x=l.x,this.selectedObj.position.z=l.z,i())}else if(this.tool==="rotate")this.selectedObj.rotation.y+=o*.012,this.dragStartX=e.clientX,this.dragStartY=e.clientY,i();else if(this.tool==="scale"){const r=(o-s)*.008,a=Math.max(.2,Math.min(5,this.selectedObj.scale.x+r));this.selectedObj.scale.setScalar(a),this.dragStartX=e.clientX,this.dragStartY=e.clientY,i()}}}handleMouseUp(){this.isRightDragging=!1,this.isMiddleDragging=!1,this.isGizmoDragging=!1}handleWheel(e){const t=new I(0,0,-1).applyQuaternion(this.camera.quaternion);this.flyPos.addScaledVector(t,-e*.012),this.flyPos.y=Math.max(.6,this.flyPos.y)}update(e){const t=new To().setFromEuler(new An(this.pitch,this.yaw,0,"YXZ"));if(this.camera.quaternion.copy(t),this.isRightDragging){const i=(this.flyKeys.has("ShiftLeft")?16:8)*e,o=new I(0,0,-1).applyQuaternion(t),s=new I(1,0,0).applyQuaternion(t);this.flyKeys.has("KeyW")&&this.flyPos.addScaledVector(o,i),this.flyKeys.has("KeyS")&&this.flyPos.addScaledVector(o,-i),this.flyKeys.has("KeyD")&&this.flyPos.addScaledVector(s,i),this.flyKeys.has("KeyA")&&this.flyPos.addScaledVector(s,-i),this.flyKeys.has("KeyE")&&(this.flyPos.y+=i),this.flyKeys.has("KeyQ")&&(this.flyPos.y-=i),this.flyPos.y=Math.max(.4,this.flyPos.y)}this.camera.position.copy(this.flyPos),this.selectedObj&&this.selectedObj.type!=="Scene"&&this.gridHelper.visible&&(this.selectionBox.update(),this.axisGizmo.position.copy(this.selectedObj.position),this.axisGizmo.position.y+=.05)}}const u0=[],tn=document.getElementById("game-canvas"),$o=document.getElementById("hud"),Yc=document.getElementById("btn-jacket"),qc=document.getElementById("btn-hat"),jc=document.getElementById("btn-camera"),za=document.getElementById("btn-menu"),h0=document.getElementById("online-badge"),$c=document.getElementById("crosshair"),f0=document.getElementById("hp-fill"),p0=document.getElementById("hp-text"),m0=document.getElementById("stamina-fill"),g0=document.getElementById("stamina-text"),Zc=Array.from(document.querySelectorAll(".weapon-slot")),Kc=new kg(tn),nn=new Nu,gt=new zg(56,"emp_carbine");nn.add(gt.camera);const oc=Qg(nn),ho=new qg(nn),Wt=new d0(nn),mi=new Gi("world","World","World",nn),Mi=new n0("player","Player","emp_carbine");Mi.root.position.set(0,0,4);Mi.homePos.set(0,0,4);Mi.blocks=[Zt("on_process")];const Nn=new fa("police","Policial","pistol");Nn.root.position.set(-2.5,0,-3.5);Nn.homePos.set(-2.5,0,-3.5);Nn.blocks=[Zt("on_process"),Zt("if_distance","spider_robot","18"),Zt("look_at","spider_robot"),Zt("shoot","spider_robot","7")];const ei=new Vc("civilian","Civil","none");ei.root.position.set(2.5,0,-3);ei.homePos.set(2.5,0,-3);ei.blocks=[Zt("on_ready"),Zt("look_at","player")];const Ct=new Tn("spider_robot","SpiderBot");Ct.root.position.set(5.5,0,-5.5);Ct.blocks=[Zt("on_process"),Zt("move_toward","player","3.0"),Zt("shoot","player","6")];const _0=new Gi("camera","Camera3D","Camera3D",gt.camera),x0=new t0("hud_ui","HUD (UI)",$o);Mi.addChild(_0);Mi.addChild(x0);for(const n of[Mi,Nn,ei,Ct])mi.addChild(n),nn.add(n.root);function Jc(n,e=[]){e.push(n);for(const t of n.children)Jc(t,e);return e}const Rt=Jc(mi);for(const n of u0){const e=Rt.find(t=>t.id===n.id);e&&(e.nodeType!=="World"&&e.nodeType!=="Camera3D"&&(e.root.position.set(...n.position),e.root.scale.set(...n.scale)),Array.isArray(n.blocks)&&n.blocks.length>0&&(e.blocks=n.blocks.map(t=>({...t}))))}function Cn(){return Rt.find(e=>e instanceof zn&&e.aiMode==="player")??Mi}let Kt="project_manager",Gs=!1,qo=null,mt=!1,Vs=!1,Fs=!1,Mo=0,Vn=null,pt=null,Qc=0,ed=0,v0=1;const cn=new Set,Mn=new I,Ri=new I,sc=new I,Pi=new I,ga=new Map,So=new Map,Fi=new Map,Ws=new $g({onPeerJoin:n=>{const e=Hc({variant:"player",initialWeapon:"emp_carbine"});e.root.position.set(0,0,6),nn.add(e.root),Fi.set(n,{character:e,targetPos:new I(0,0,6),targetRotY:Math.PI,weapon:"emp_carbine",aiming:!1,aimPitch:0,moving:!1,sprinting:!1,grounded:!0})},onPeerLeave:n=>{const e=Fi.get(n);e&&(nn.remove(e.character.root),Fi.delete(n))},onPeerState:(n,e)=>{const t=Fi.get(n);t&&(t.targetPos.set(e.x,e.y,e.z),t.targetRotY=e.rotY,t.weapon!==e.weapon&&(t.weapon=e.weapon,t.character.setWeapon(e.weapon)),t.aiming=e.aiming,t.aimPitch=e.aimPitch,t.moving=e.moving,t.sprinting=e.sprinting,t.grounded=e.grounded)},onPeerShot:(n,e)=>{const t=Fi.get(n);t&&t.character.triggerRecoil(.18),ho.spawnShot(new I(...e.origin),new I(...e.dir),e.pellets,e.spread,e.speed,e.color,e.damage)},onSpiderSync:n=>{Ws.isHost()||(Ct.root.position.set(n.x,0,n.z),Ct.root.rotation.y=n.rotY,Ct.setHp(n.hp),Ct.robot.isAlive=n.isAlive)},onCountChange:n=>{h0.textContent=n===1?"ONLINE: 1 JOGADOR":`ONLINE: ${n} JOGADORES`}});Ws.connect();const Di=new jg(document.getElementById("touch-layer"),document.getElementById("joy-base"),document.getElementById("joy-stick"),document.getElementById("touch-look-zone"),document.getElementById("tbtn-fire"),document.getElementById("tbtn-aim"),document.getElementById("tbtn-jump"),document.getElementById("tbtn-cam"),{onLookDelta:(n,e)=>{mt&&gt.addLookDelta(n,e)},onZoomDelta:n=>{if(!mt)return;const{modeChanged:e,mode:t}=gt.addZoomDelta(n);e&&(Va(),Cn().rig.setBodyVisible(t==="third_person"),Ga())},onJump:()=>{const n=Cn();mt&&n.isGrounded&&n.stamina>=8&&(n.vy=8.2,n.isGrounded=!1,n.stamina=Math.max(0,n.stamina-12),Mo=.55)},onCycleCamera:()=>{mt&&Wa()}});function _a(n){qo=n,n.template==="sandbox"?(Ct.root.visible=!1,Ct.robot.hasCollision=!1,Ct.aiMode="none",Nn.root.visible=!1,ei.root.visible=!1):n.template==="combat"?(Ct.root.visible=!0,Ct.setHp(Ct.maxHp),Ct.aiMode="spider_bot",Nn.root.visible=!0,Nn.aiMode="police",ei.root.visible=!1):(Ct.root.visible=!0,Ct.setHp(Ct.maxHp),Ct.aiMode="spider_bot",Nn.root.visible=!0,Nn.aiMode="police",ei.root.visible=!0,ei.aiMode="civilian")}function ka(n){var t;Gs=n,Kt="play",mt=!0,Wt.setVisible(!1),Zo.hide(),kn.hide(),kn.setPlayState(!0),$o.classList.remove("hidden"),za.textContent=n?"ENGINE [ESC]":ve("hudMenu"),Cn().rig.setBodyVisible(gt.mode==="third_person"),(t=tn.requestPointerLock)==null||t.call(tn)}function Ha(){mt=!1,Vs=!1,Xs(!1),$o.classList.add("hidden"),kn.setPlayState(!1);for(const n of Rt)n instanceof zn&&n.rig.setBodyVisible(!0);document.pointerLockElement===tn&&document.exitPointerLock(),Gs&&qo?(Kt="editor",Wt.setVisible(!0),kn.show(qo)):(Kt="project_manager",Wt.setVisible(!1),Zo.show())}const Zo=c0({onOpenProjectEngine:n=>{_a(n),Kt="editor",mt=!1,Gs=!0,Zo.hide(),$o.classList.add("hidden"),Wt.setVisible(!0),kn.show(n)},onRunProject:n=>{_a(n),ka(!1)}});document.body.appendChild(Zo.root);const kn=l0(Rt,{onBackToProjectManager:()=>{Kt="project_manager",mt=!1,Wt.setVisible(!1),kn.hide(),$o.classList.add("hidden"),Zo.show()},onPlayProject:()=>ka(!0),onPausePlay:()=>{mt=!mt,kn.logOutput(mt?"Simulação retomada.":"Simulação pausada.")},onStopPlay:()=>Ha(),onResetScene:()=>{Mi.root.position.set(0,0,4),Nn.root.position.set(-2.5,0,-3.5),ei.root.position.set(2.5,0,-3),Ct.root.position.set(5.5,0,-5.5),Ct.setHp(Ct.maxHp),qo&&_a(qo)},onSelectNode:n=>{Wt.setSelectedObject(n.root)},onToolChange:(n,e)=>{Wt.tool=n,Wt.snapEnabled=e},onAssignPlayerAI:n=>{for(const e of Rt)e instanceof En&&e!==n&&e.aiMode==="player"&&(e.aiMode=e instanceof fa?"police":e instanceof Tn?"spider_bot":"civilian");n.aiMode="player"},onSpawnNode:n=>{const e=v0++;if(n==="box"||n==="sphere"||n==="cylinder"){const t=n==="box"?new yi(1.1,1.1,1.1):n==="sphere"?new ni(.65,24,18):new Ia(.55,.55,1.5,20),i=new bn({color:"#3b82f6",roughness:.55}),o=new fe(t,i);o.castShadow=!0,o.receiveShadow=!0,He(o,.02),o.position.set((Math.random()-.5)*4,n==="cylinder"?.75:.55,(Math.random()-.5)*4),nn.add(o);const s=new ha(`mesh_${e}`,`${n==="box"?"Box":n==="sphere"?"Sphere":"Cylinder"}_${e}`,"Prop3D",o,n==="cylinder"?3:2,!0);return s.blocks=[Zt("on_ready")],s.onColorChange=r=>{i.color.set(r)},mi.addChild(s),Rt.push(s),s}if(n==="light"){const t=new qu("#ffe082",4,18);t.position.set(0,3.2,0);const i=new fe(new ni(.18,12,10),new Wn({color:"#ffe082"}));t.add(i),nn.add(t);const o=new ha(`light_${e}`,`PointLight_${e}`,"PointLight3D",t,1,!1);return o.colorHex="#ffe082",o.onColorChange=s=>{t.color.set(s),i.material.color.set(s)},mi.addChild(o),Rt.push(o),o}if(n==="npc"){const t=e%2===0?new fa(`npc_${e}`,`Policial_${e}`,"pistol"):new Vc(`npc_${e}`,`Pessoa_${e}`,"none");return t.removable=!0,t.root.position.set((Math.random()-.5)*5,0,-2),t.homePos.copy(t.root.position),t.blocks=[Zt("on_process"),Zt("look_at","player")],nn.add(t.root),mi.addChild(t),Rt.push(t),t}if(n==="spider"){const t=new Tn(`spider_${e}`,`SpiderBot_${e}`);return t.removable=!0,t.root.position.set((Math.random()-.5)*6,0,-6),t.blocks=[Zt("on_process"),Zt("move_toward","player","2.5")],nn.add(t.root),mi.addChild(t),Rt.push(t),t}return null},onDeleteNode:n=>{const e=Rt.findIndex(t=>t.id===n.id);e!==-1&&Rt.splice(e,1),mi.removeChild(n),nn.remove(n.root)}});document.body.appendChild(kn.root);Ba(()=>{Kt==="play"&&(za.textContent=Gs?"ENGINE [ESC]":ve("hudMenu"))});function Ga(){jc.textContent=gt.mode==="first_person"?"CÂMERA: 1ª PESSOA [V]":"CÂMERA: 3ª PESSOA [V]"}function Oo(n){Cn().setWeapon(n),n!=="none"?gt.setWeapon(n):Xs(!1);for(const t of Zc)t.classList.toggle("active",t.dataset.weapon===n)}function Va(n){const e=Cn();e.targetYaw=gt.yaw+Math.PI,e.root.rotation.y=e.targetYaw}function td(){const n=Cn(),e=!n.hasJacket;n.setJacket(e),Yc.textContent=e?"JAQUETA: ON [J]":"JAQUETA: OFF [J]"}function nd(){const n=Cn(),e=!n.hasHat;n.setHat(e),qc.textContent=e?"CHAPÉU: ON [H]":"CHAPÉU: OFF [H]"}function Wa(){const n=gt.toggleMode();Va(),Cn().rig.setBodyVisible(n==="third_person"),Ga()}function Xs(n){const e=Cn(),t=n&&e.hasEquippedWeapon();Fs=t,e.rig.setAiming(t),gt.setAiming(t),$c.classList.toggle("aiming",t)}function ro(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}function xa(n){const e=Rt.indexOf(n);e!==-1&&Rt.splice(e,1),mi.removeChild(n),nn.remove(n.root),So.delete(n.id),ga.delete(n.id),(pt==null?void 0:pt.obj)===n&&(pt=null)}function y0(){const n=[];for(const e of Rt){if(!(e instanceof En)||!e.root.visible||e instanceof Tn&&!e.robot.hasCollision)continue;let t=ga.get(e.id);t||(t=new I,ga.set(e.id,t));const i=e instanceof Tn?.62:.85;t.set(e.root.position.x,e.root.position.y+i,e.root.position.z);let o=So.get(e.id);o||(o={center:t,radius:e instanceof Tn?.85:.62,onHit:s=>{e instanceof Tn?e.takeDamage(s):e instanceof zn&&(e.flinchTimer=.2,e.takeDamage(s),e.isAlive||(e.aiMode==="player"?(e.setHp(e.maxHp),e.root.position.copy(e.homePos)):xa(e)))}},So.set(e.id,o)),n.push(o)}return n}function rc(n,e,t){const i=So.get(n.id);if(!n.hasEquippedWeapon()){n.punchCooldown=.42,n.fireCooldown=.42,n.rig.triggerPunch();const r=Math.sin(n.root.rotation.y),a=Math.cos(n.root.rotation.y);for(const l of Rt){if(!(l instanceof En)||l===n||!l.root.visible||l instanceof Tn&&!l.robot.hasCollision)continue;const c=l.root.position.x-n.root.position.x,d=l.root.position.z-n.root.position.z,h=Math.hypot(c,d),f=h>.01?(c*r+d*a)/h:1;h<=2.25&&(f>.2||n.aiMode!=="player")&&(l.takeDamage(12),l instanceof zn&&(l.flinchTimer=.22))}return}const o=n.weapon,s=Vg[o];if(n.fireCooldown=n.aiMode==="player"?s.cooldown:Math.max(.45,s.cooldown*2.2),n.aimAlignTimer=Math.max(.65,s.cooldown+.25),n.aiMode==="player"){gt.camera.getWorldDirection(Ri);const r=gt.camera.position;let a=48;if(Ri.y<-.001){const c=-r.y/Ri.y;c>1&&c<a&&(a=c)}for(const c of e){if(c===i)continue;const d=c.center.x-r.x,h=c.center.y-r.y,f=c.center.z-r.z,p=d*Ri.x+h*Ri.y+f*Ri.z;p>.8&&p<a&&d*d+h*h+f*f-p*p<=c.radius*c.radius&&(a=p)}sc.copy(r).addScaledVector(Ri,a),gt.mode==="first_person"?(n.root.rotation.y=gt.yaw+Math.PI,n.targetYaw=n.root.rotation.y,n.rig.getMuzzleWorldPosition(Mn),gt.triggerRecoil(s.recoilKick)):(n.root.rotation.y=gt.yaw+Math.PI,n.targetYaw=n.root.rotation.y,n.rig.getMuzzleWorldPosition(Mn),n.rig.triggerRecoil(s.recoilKick)),Pi.copy(sc).sub(Mn).normalize();const l=o==="emp_carbine"?25:o==="pistol"?18:14;ho.spawnShot(Mn,Pi,s.pellets,s.spread,s.projectileSpeed,s.projectileColor,l,i),Ws.sendShot({origin:[Mn.x,Mn.y,Mn.z],dir:[Pi.x,Pi.y,Pi.z],pellets:s.pellets,spread:s.spread,speed:s.projectileSpeed,color:s.projectileColor,damage:l})}else t&&(n.rig.triggerRecoil(s.recoilKick*.75),n.rig.getMuzzleWorldPosition(Mn),Pi.copy(t).sub(Mn).normalize(),ho.spawnShot(Mn,Pi,s.pellets,s.spread+.01,s.projectileSpeed*.85,"#38bdf8",9,i))}jc.addEventListener("click",Wa);Yc.addEventListener("click",td);qc.addEventListener("click",nd);za.addEventListener("click",Ha);for(const n of Zc){const e=()=>{const t=n.dataset.weapon;t&&Oo(t)};n.addEventListener("click",e),n.addEventListener("touchstart",t=>{t.preventDefault(),t.stopPropagation(),e()},{passive:!1})}tn.addEventListener("mousedown",n=>{var e;if(Kt==="editor"){Wt.handleMouseDown(n,tn,Rt.map(t=>({id:t.id,object:t.root})),t=>kn.selectNodeById(t));return}mt&&(document.pointerLockElement!==tn&&((e=tn.requestPointerLock)==null||e.call(tn)),n.button===0?Vs=!0:n.button===2&&Xs(!0))});window.addEventListener("mouseup",n=>{if(Kt==="editor"){Wt.handleMouseUp();return}n.button===0&&(Vs=!1),n.button===2&&Xs(!1)});window.addEventListener("contextmenu",n=>{(mt||Kt==="editor"&&n.target===tn)&&n.preventDefault()});window.addEventListener("keydown",n=>{if(Kt==="editor"){if(n.code==="F5"){n.preventDefault(),ka(!0);return}Wt.onKeyDown(n.code);return}const e=Cn();if(n.code==="Digit1"&&mt){Oo("pistol");return}if(n.code==="Digit2"&&mt){Oo("emp_carbine");return}if(n.code==="Digit3"&&mt){Oo("pulse_shotgun");return}if(n.code==="Digit4"&&mt){Oo("none");return}if(n.code==="Space"&&mt&&(e.isGrounded||Vn)&&!n.repeat&&e.stamina>=8){Vn=null,e.vy=8.2,e.isGrounded=!1,e.stamina=Math.max(0,e.stamina-12),Mo=.55;return}if(n.code==="KeyC"&&mt&&!n.repeat&&Vn&&(Vn=null,e.isGrounded=!1),n.code==="KeyX"&&mt&&!n.repeat){if(pt)return;for(const t of Rt)if(!(t===e||!t.collider.enabled||!t.collider.climbable||!t.root.visible)&&t.collider.blocks<=Gc&&Math.hypot(e.root.position.x-t.root.position.x,e.root.position.z-t.root.position.z)<t.collider.radius+1.05){Vn={position:t.root.position,radius:t.collider.radius,blocks:t.collider.blocks,mesh:t.root,climbable:!0},Qc=0,ed=0,e.root.position.set(t.root.position.x,t.collider.blocks*Oa,t.root.position.z),e.vy=0,e.isGrounded=!0;break}return}if(n.code==="KeyR"&&mt&&!n.repeat){if(pt){pt.obj.root.position.set(e.root.position.x+Math.sin(e.root.rotation.y)*1.15,pt.baseY,e.root.position.z+Math.cos(e.root.rotation.y)*1.15),pt=null;return}let t=null;for(const i of Rt){if(i===e||!i.collider.enabled||!i.root.visible)continue;const o=Math.hypot(e.root.position.x-i.root.position.x,e.root.position.z-i.root.position.z);o<i.collider.radius+1.35&&(!t||o<t.dist)&&(t={obj:i,dist:o})}t&&(pt={obj:t.obj,baseY:t.obj.root.position.y});return}if(n.code==="KeyV"&&mt&&!n.repeat){Wa();return}if(n.code==="KeyJ"&&mt&&!n.repeat){td();return}if(n.code==="KeyH"&&mt&&!n.repeat){nd();return}if(n.code==="Escape"&&mt){Ha();return}cn.add(n.code)});window.addEventListener("keyup",n=>{cn.delete(n.code),Wt.onKeyUp(n.code)});window.addEventListener("mousemove",n=>{if(Kt==="editor"){Wt.handleMouseMove(n,tn,()=>kn.refreshInspector());return}mt&&document.pointerLockElement===tn&&gt.addLookDelta(n.movementX,n.movementY)});window.addEventListener("wheel",n=>{if(Kt==="editor"&&n.target===tn){Wt.handleWheel(n.deltaY);return}if(!mt)return;const{modeChanged:e,mode:t}=gt.addZoomDelta(n.deltaY);e&&(Va(),Cn().rig.setBodyVisible(t==="third_person"),Ga())},{passive:!0});window.addEventListener("resize",()=>{Kc.resize()});let ac=performance.now(),Sn=0;function M0(n,e,t,i){n.fireCooldown=Math.max(0,n.fireCooldown-e),n.punchCooldown=Math.max(0,n.punchCooldown-e),n.aimAlignTimer=Math.max(0,n.aimAlignTimer-e),n.flinchTimer=Math.max(0,n.flinchTimer-e),n.root.rotation.x=n.flinchTimer>0?Math.sin(n.flinchTimer*40)*.14:0;let o=0,s=!1,r=!1;if(mt&&n.aiMode==="player"){cn.has("KeyE")&&gt.addLookDelta(14,0);const a=(Fs||Di.state.isAiming)&&n.hasEquippedWeapon();a!==Fs&&Di.state.isAiming&&(n.rig.setAiming(a),gt.setAiming(a),$c.classList.toggle("aiming",a));const l=cn.has("KeyC")&&!Vn;n.rig.setCrouching(l);let c=Di.state.moveX,d=Di.state.moveZ;(cn.has("KeyW")||cn.has("ArrowUp"))&&(d-=1),(cn.has("KeyS")||cn.has("ArrowDown"))&&(d+=1),(cn.has("KeyA")||cn.has("ArrowLeft"))&&(c-=1),(cn.has("KeyD")||cn.has("ArrowRight"))&&(c+=1);const h=Math.hypot(Di.state.moveX,Di.state.moveZ),f=cn.has("ShiftLeft")||cn.has("ShiftRight")||h>.88;if(c!==0||d!==0){s=!0,r=f&&n.stamina>1,r&&(n.stamina=Math.max(0,n.stamina-22*e),Mo=.65);const u=Math.hypot(c,d);c/=u,d/=u;const T=Math.sin(gt.yaw),E=Math.cos(gt.yaw),S=c*E+d*T,L=-c*T+d*E,C=r&&!a?8.4:a?3.4:4.8;n.root.position.x+=S*C*e,n.root.position.z+=L*C*e,!(n.rig.leftLeg.visible||n.rig.rightLeg.visible)&&n.isGrounded&&(n.vy=5.4,n.isGrounded=!1);const R=n.root.position.x,b=n.root.position.z,v=Ql(R),P=Ql(b);(v!==R||P!==b)&&(gt.shiftBy(v-R,P-b),n.root.position.x=v,n.root.position.z=P),!a&&n.aimAlignTimer<=0&&(n.targetYaw=Math.atan2(S,L))}!r&&Mo<=0&&(n.stamina=Math.min(100,n.stamina+(s?10:18)*e)),f0.style.width=`${Math.round(n.hp)}%`,p0.textContent=String(Math.round(n.hp)),m0.style.width=`${Math.round(n.stamina)}%`,g0.textContent=String(Math.round(n.stamina)),n.state=pt?"carrying":n.isGrounded?s?"moving":"idle":"jumping",n.rig.setCarrying(!!pt),pt&&(pt.obj instanceof Tn&&!pt.obj.robot.hasCollision?pt=null:pt.obj.root.position.set(n.root.position.x,n.root.position.y+1.65,n.root.position.z));const p=[];for(const u of Rt)!u.collider.enabled||u===n||!u.root.visible||(pt==null?void 0:pt.obj)!==u&&(u instanceof Tn&&!u.robot.hasCollision||p.push({position:u.root.position,radius:u.collider.radius,blocks:u.collider.blocks,mesh:u.root,climbable:u.collider.climbable,isStatic:u.collider.isStatic}));for(const u of Fi.values())p.push({position:u.character.root.position,radius:.42,blocks:3,mesh:u.character.root,isStatic:!0});n.rig.getMuzzleWorldPosition(Mn);const{supportY:g,climbToY:x}=Zg(n.root.position,.42,n.vy,s,p,n.hasEquippedWeapon()?Mn:void 0,.16);Vn?(n.root.position.x=Vn.position.x+Qc,n.root.position.z=Vn.position.z+ed,n.root.position.y=Vn.blocks*Oa,n.rig.setClimbing(!1),n.isGrounded=!0):x!==null?(n.root.position.y=se.lerp(n.root.position.y,x+.02,1-Math.exp(-16*e)),n.vy=Math.max(0,n.vy*.5),n.isGrounded=!1):n.root.position.y>g||n.vy>0?(n.isGrounded=!1,n.vy-=24.5*e,n.root.position.y+=n.vy*e,n.root.position.y<=g&&(n.root.position.y=g,n.vy=0,n.isGrounded=!0)):(n.root.position.y=g,n.isGrounded=!0);const m=Vs||Di.state.isFiring;if(m&&n.fireCooldown<=0&&!pt&&rc(n,t),n.rig.setAimPitch(gt.pitch),gt.mode==="third_person"&&!a&&!m&&n.aimAlignTimer<=0){let u=(gt.yaw+Math.PI-n.root.rotation.y+Math.PI)%(Math.PI*2)-Math.PI;u<-Math.PI&&(u+=Math.PI*2),n.rig.setLookTwist(u)}else n.rig.setLookTwist(0);gt.mode==="first_person"||a||n.aimAlignTimer>0?n.root.rotation.y=ro(n.root.rotation.y,gt.yaw+Math.PI,1-Math.exp(-24*e)):n.root.rotation.y=ro(n.root.rotation.y,n.targetYaw,1-Math.exp(-14*e)),o=s?r?1.55:1:0}else if(mt&&(pt==null?void 0:pt.obj)!==n&&n.root.visible){if(n.rig.setCarrying(!1),n.aiMode==="police"){const l=Rt.find(c=>c instanceof Tn&&c.isAlive&&c.root.visible);if(l){const c=l.root.position.x-n.root.position.x,d=l.root.position.z-n.root.position.z,h=Math.hypot(c,d);if(h<18){n.root.rotation.y=ro(n.root.rotation.y,Math.atan2(c,d),1-Math.exp(-8*e));const f=n.hasEquippedWeapon();if(n.rig.setAiming(f),h>(f?7.5:1.7)){const g=(f?2.6:3.4)*e;n.root.position.x+=c/h*g,n.root.position.z+=d/h*g,o=f?.65:.9,n.state="moving"}else n.state="attacking";if(n.fireCooldown<=0&&(f?h<16:h<=2.1)){const g=new I(l.root.position.x,l.root.position.y+.55,l.root.position.z);rc(n,t,g)}}else n.rig.setAiming(!1),n.state="idle"}else{n.rig.setAiming(!1);const c=n.homePos.x+Math.cos(Sn*.45)*3,d=n.homePos.z+Math.sin(Sn*.45)*3,h=c-n.root.position.x,f=d-n.root.position.z,p=Math.hypot(h,f);p>.2?(n.root.rotation.y=ro(n.root.rotation.y,Math.atan2(h,f),1-Math.exp(-5*e)),n.root.position.x+=h/p*1.8*e,n.root.position.z+=f/p*1.8*e,o=.45,n.state="moving"):n.state="idle"}}else if(n.aiMode==="civilian"){n.rig.setAiming(!1);const l=i.root.position.x-n.root.position.x,c=i.root.position.z-n.root.position.z;Math.hypot(l,c)<12&&(n.root.rotation.y=ro(n.root.rotation.y,Math.atan2(l,c),1-Math.exp(-4*e)))}else n.rig.setAiming(!1);!(n.rig.leftLeg.visible||n.rig.rightLeg.visible)&&o>.05&&n.isGrounded&&(n.vy=5.2,n.isGrounded=!1),(n.root.position.y>0||n.vy>0)&&(n.isGrounded=!1,n.vy-=24.5*e,n.root.position.y+=n.vy*e,n.root.position.y<=0&&(n.root.position.y=0,n.vy=0,n.isGrounded=!0))}else n.rig.setAiming(!1);return n.rig.updateAnimation(Sn+(n.id==="police"?1.1:0),o,n.isGrounded,e),{isMoving:s,isSprinting:r}}function id(n){requestAnimationFrame(id);const e=Math.min(.05,(n-ac)/1e3);ac=n,Sn+=e,Mo=Math.max(0,Mo-e);const t=Cn();!mt&&Kt!=="editor"&&(gt.yaw=Math.sin(Sn*.25)*.45);const i=y0();for(const r of Rt)r instanceof En&&r!==t&&(pt==null?void 0:pt.obj)!==r&&(r.root.position.x=ec(r.root.position.x,t.root.position.x),r.root.position.z=ec(r.root.position.z,t.root.position.z));let o=!1,s=!1;for(const r of Rt)if(r instanceof zn){const a=M0(r,e,i,t);r===t&&(o=a.isMoving,s=a.isSprinting)}if(mt){const r=a=>{const l=a.toLowerCase(),c=Rt.find(d=>d.id.toLowerCase()===l||d.name.toLowerCase()===l);return c?c.root:null};for(const a of Rt)a.nodeType==="World"||a.nodeType==="Camera3D"||a instanceof En&&a.aiMode==="player"||!(a.nodeType==="Prop3D"||a.id.startsWith("npc_")||a.id.startsWith("spider_")||a instanceof En&&a.aiMode==="custom_blocks")||a0(a.id,a.root,a.blocks,{dt:e,elapsed:Sn,findTarget:r,shootAt:(c,d,h)=>{if(a instanceof zn&&!a.hasEquippedWeapon()){a.rig.triggerPunch();return}const f=c.position.clone().add(new I(0,1,0)),p=d.position.clone().add(new I(0,.75,0)).sub(f).normalize();ho.spawnShot(f,p,1,.02,28,"#f59e0b",h,So.get(a.id))},setAI:c=>{a instanceof En&&(a.aiMode=c)},setWeapon:c=>{a instanceof zn&&a.setWeapon(c)},log:c=>kn.logOutput(c)})}if(mt)for(const r of Rt)r instanceof ha&&r.physics.enabled&&(pt==null?void 0:pt.obj)!==r&&r.root.visible&&(r.root.position.y>.55||r.physics.vy>0)&&(r.physics.isGrounded=!1,r.physics.vy-=r.physics.gravity*e,r.root.position.y+=r.physics.vy*e,r.root.position.y<=.55&&(r.root.position.y=.55,r.physics.vy=0,r.physics.isGrounded=!0));for(const r of Rt){if(!(r instanceof Tn))continue;const a=(pt==null?void 0:pt.obj)===r;if(mt&&!a&&r.aiMode==="spider_bot"&&r.root.visible){const l=t;r.robot.update(e,Sn,l.root.position,c=>{l.takeDamage(c),l.isAlive||(l.setHp(l.maxHp),l.root.position.copy(l.homePos))},(c,d)=>{ho.spawnShot(c,d,1,.02,26,"#ff2b24",6,So.get(r.id))}),r.syncFromRobot(),r.isAlive||xa(r)}else Kt==="project_manager"&&r.root.visible&&(r.robot.update(e,Sn,Nn.root.position,()=>{}),r.syncFromRobot(),r.isAlive||xa(r))}Kt==="editor"?(Wt.update(e),yo.uPlanetOrigin.value.copy(Wt.camera.position),oc.update(Sn,Wt.camera.position)):(gt.update(t.root.position,e,Sn,o),yo.uPlanetOrigin.value.copy(t.root.position),oc.update(Sn,gt.camera.position));for(const r of Fi.values()){r.character.root.position.lerp(r.targetPos,1-Math.exp(-16*e)),r.character.root.rotation.y=ro(r.character.root.rotation.y,r.targetRotY,1-Math.exp(-16*e)),r.character.setAiming(r.aiming),r.character.setAimPitch(r.aimPitch);const a=r.moving?r.sprinting?1.55:1:0;r.character.updateAnimation(Sn,a,r.grounded,e)}Ws.tick(e,{x:t.root.position.x,y:t.root.position.y,z:t.root.position.z,rotY:t.root.rotation.y,weapon:t.weapon==="none"?"pistol":t.weapon,aiming:Fs,aimPitch:gt.pitch,moving:o,sprinting:s,grounded:t.isGrounded},{x:Ct.root.position.x,z:Ct.root.position.z,rotY:Ct.root.rotation.y,hp:Ct.hp,isAlive:Ct.isAlive}),ho.update(e,i),Kc.render(nn,Kt==="editor"?Wt.camera:gt.camera)}requestAnimationFrame(id);
