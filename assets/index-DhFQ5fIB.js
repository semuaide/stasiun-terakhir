var mc=Object.defineProperty;var gc=(i,e,t)=>e in i?mc(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var xe=(i,e,t)=>gc(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Er="188",_c=0,eo=1,xc=2,Na=1,vc=2,Wi=3,ai=0,zt=1,Rn=2,bi=0,Ki=1,to=2,no=3,io=4,Sc=5,Mi=100,Mc=101,yc=102,bc=103,Ec=104,Tc=200,Ac=201,wc=202,Rc=203,ol=204,ll=205,Cc=206,Pc=207,Lc=208,Dc=209,Ic=210,Nc=211,kc=212,Uc=213,Fc=214,Us=0,Fs=1,Os=2,Yi=3,Bs=4,zs=5,Gs=6,Hs=7,cl=0,Oc=1,Bc=2,In=0,ul=1,hl=2,dl=3,Tr=4,fl=5,pl=6,ml=7,gl=300,qn=301,si=302,ka=303,Ua=304,$i=1e3,Pn=1001,Vs=1002,gt=1003,is=1004,ao=1005,Xt=1006,zc=1007,Ai=1008,Zt=1009,_l=1010,xl=1011,Zi=1012,Ar=1013,Mn=1014,un=1015,yn=1016,wr=1017,Rr=1018,wi=1020,vl=35902,Sl=35899,Ml=1021,yl=1022,vn=1023,kn=1026,Cn=1027,bl=1028,Cr=1029,ri=1030,Pr=1031,Lr=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Ws=35840,Xs=35841,qs=35842,Ks=35843,Ys=36196,$s=37492,Zs=37496,Js=37488,js=37489,Va=37490,Qs=37491,er=37808,tr=37809,nr=37810,ir=37811,ar=37812,sr=37813,rr=37814,or=37815,lr=37816,cr=37817,ur=37818,hr=37819,dr=37820,fr=37821,pr=36492,mr=36494,gr=36495,_r=36283,xr=36284,Wa=36285,vr=36286,Gc=3200,Sr=0,Hc=1,Vn="",Vt="srgb",Xa="srgb-linear",qa="linear",je="srgb",as=7680,Vc=519,Wc=512,Xc=513,qc=514,El=515,Kc=516,Yc=517,Tl=518,Al=519,$c=35044,so="300 es",hn=2e3,Ji=2001;function Zc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jc(){const i=Ka("canvas");return i.style.display="block",i}const ro={};function oo(...i){const e="THREE."+i.shift();console.log(e,...i)}function wl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=wl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=wl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ln(...i){const e=i.join(" ");e in ro||(ro[e]=!0,Ue(...i))}function jc(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Qc={[Us]:Us,[Os]:Gs,[Bs]:Bs,[Yi]:zs,[Fs]:Fs,[Gs]:Os,[Hs]:Hs,[zs]:Yi};class li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ss=Math.PI/180,Ya=180/Math.PI;function ta(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function rs(i,e,t){return(1-t)*i+t*e}function Mr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Dr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Dr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const zr=class zr{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zr.prototype.isVector2=!0;let He=zr;class Li{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],m=n[a+3],h=s[r+0],g=s[r+1],_=s[r+2],M=s[r+3];if(m!==M||l!==h||c!==g||u!==_){let p=l*h+c*g+u*_+m*M;p<0&&(h=-h,g=-g,_=-_,M=-M,p=-p);let f=1-o;if(p<.9995){const y=Math.acos(p),C=Math.sin(y);f=Math.sin(f*y)/C,o=Math.sin(o*y)/C,l=l*f+h*o,c=c*f+g*o,u=u*f+_*o,m=m*f+M*o}else{l=l*f+h*o,c=c*f+g*o,u=u*f+_*o,m=m*f+M*o;const y=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=y,c*=y,u*=y,m*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],m=s[r],h=s[r+1],g=s[r+2],_=s[r+3];return e[t]=o*_+u*m+l*g-c*h,e[t+1]=l*_+u*h+c*m-o*g,e[t+2]=c*_+u*g+o*h-l*m,e[t+3]=u*_-o*m-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),m=o(s/2),h=l(n/2),g=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=h*u*m+c*g*_,this._y=c*g*m-h*u*_,this._z=c*u*_+h*g*m,this._w=c*u*m-h*g*_;break;case"YXZ":this._x=h*u*m+c*g*_,this._y=c*g*m-h*u*_,this._z=c*u*_-h*g*m,this._w=c*u*m+h*g*_;break;case"ZXY":this._x=h*u*m-c*g*_,this._y=c*g*m+h*u*_,this._z=c*u*_+h*g*m,this._w=c*u*m-h*g*_;break;case"ZYX":this._x=h*u*m-c*g*_,this._y=c*g*m+h*u*_,this._z=c*u*_-h*g*m,this._w=c*u*m+h*g*_;break;case"YZX":this._x=h*u*m+c*g*_,this._y=c*g*m+h*u*_,this._z=c*u*_-h*g*m,this._w=c*u*m-h*g*_;break;case"XZY":this._x=h*u*m-c*g*_,this._y=c*g*m-h*u*_,this._z=c*u*_+h*g*m,this._w=c*u*m+h*g*_;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],h=n+o+m;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-c)*g,this._z=(r-a)*g}else if(n>o&&n>m){const g=2*Math.sqrt(1+n-o-m);this._w=(u-l)/g,this._x=.25*g,this._y=(a+r)/g,this._z=(s+c)/g}else if(o>m){const g=2*Math.sqrt(1+o-n-m);this._w=(s-c)/g,this._x=(a+r)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+m-n-o);this._w=(r-a)/g,this._x=(s+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gr=class Gr{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*n),u=2*(o*t-s*a),m=2*(s*n-r*t);return this.x=t+l*c+r*m-o*u,this.y=n+l*u+o*c-s*m,this.z=a+l*m+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gr.prototype.isVector3=!0;let G=Gr;const os=new G,lo=new Li,Hr=class Hr{constructor(e,t,n,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c)}set(e,t,n,a,s,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],h=n[2],g=n[5],_=n[8],M=a[0],p=a[3],f=a[6],y=a[1],C=a[4],T=a[7],w=a[2],E=a[5],d=a[8];return s[0]=r*M+o*y+l*w,s[3]=r*p+o*C+l*E,s[6]=r*f+o*T+l*d,s[1]=c*M+u*y+m*w,s[4]=c*p+u*C+m*E,s[7]=c*f+u*T+m*d,s[2]=h*M+g*y+_*w,s[5]=h*p+g*C+_*E,s[8]=h*f+g*T+_*d,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*r-o*c,h=o*l-u*s,g=c*s-r*l,_=t*m+n*h+a*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=m*M,e[1]=(a*c-u*n)*M,e[2]=(o*n-a*r)*M,e[3]=h*M,e[4]=(u*t-a*l)*M,e[5]=(a*s-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(r*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ls.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ls.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hr.prototype.isMatrix3=!0;let Fe=Hr;const ls=new Fe,co=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uo=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iu(){const i={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===je&&(a.r=Nn(a.r),a.g=Nn(a.g),a.b=Nn(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===je&&(a.r=Ei(a.r),a.g=Ei(a.g),a.b=Ei(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Vn?qa:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xa]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:co,fromXYZ:uo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:co,fromXYZ:uo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const qe=iu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ci;class au{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ci===void 0&&(ci=Ka("canvas")),ci.width=e.width,ci.height=e.height;const a=ci.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ka("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Nn(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let su=0;class Ir{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(cs(a[r].image)):s.push(cs(a[r]))}else s=cs(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function cs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let ru=0;const us=new G;class Nt extends li{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Pn,a=Pn,s=Xt,r=Ai,o=vn,l=Zt,c=Nt.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ta(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(us).x}get height(){return this.source.getSize(us).y}get depth(){return this.source.getSize(us).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=gl;Nt.DEFAULT_ANISOTROPY=1;const Vr=class Vr{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Xe(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const l=e.elements,c=l[0],u=l[4],m=l[8],h=l[1],g=l[5],_=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(m-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,T=(g+1)/2,w=(f+1)/2,E=(u+h)/4,d=(m+M)/4,S=(_+p)/4;return C>T&&C>w?C<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(C),a=E/n,s=d/n):T>w?T<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(T),n=E/a,s=S/a):w<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),n=d/s,a=S/s),this.set(n,a,s,t),this}let y=Math.sqrt((p-_)*(p-_)+(m-M)*(m-M)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(m-M)/y,this.z=(h-u)/y,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vr.prototype.isVector4=!0;let ct=Vr;class ou extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const a=n.count;for(let s=0;s<a;s++)this.textures[s]=new Nt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rl extends Nt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=gt,this.minFilter=gt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lu extends Nt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=gt,this.minFilter=gt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ja=class ja{constructor(e,t,n,a,s,r,o,l,c,u,m,h,g,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c,u,m,h,g,_,M,p)}set(e,t,n,a,s,r,o,l,c,u,m,h,g,_,M,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=m,f[14]=h,f[3]=g,f[7]=_,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/ui.setFromMatrixColumn(e,0).length(),s=1/ui.setFromMatrixColumn(e,1).length(),r=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const h=r*u,g=r*m,_=o*u,M=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=g+_*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=_+g*c,t[10]=r*l}else if(e.order==="YXZ"){const h=l*u,g=l*m,_=c*u,M=c*m;t[0]=h+M*o,t[4]=_*o-g,t[8]=r*c,t[1]=r*m,t[5]=r*u,t[9]=-o,t[2]=g*o-_,t[6]=M+h*o,t[10]=r*l}else if(e.order==="ZXY"){const h=l*u,g=l*m,_=c*u,M=c*m;t[0]=h-M*o,t[4]=-r*m,t[8]=_+g*o,t[1]=g+_*o,t[5]=r*u,t[9]=M-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const h=r*u,g=r*m,_=o*u,M=o*m;t[0]=l*u,t[4]=_*c-g,t[8]=h*c+M,t[1]=l*m,t[5]=M*c+h,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const h=r*l,g=r*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-h*m,t[8]=_*m+g,t[1]=m,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*m+_,t[10]=h-M*m}else if(e.order==="XZY"){const h=r*l,g=r*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=h*m+M,t[5]=r*u,t[9]=g*m-_,t[2]=_*m-g,t[6]=o*u,t[10]=M*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cu,e,uu)}lookAt(e,t,n){const a=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),On.crossVectors(n,qt),On.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),On.crossVectors(n,qt)),On.normalize(),ra.crossVectors(qt,On),a[0]=On.x,a[4]=ra.x,a[8]=qt.x,a[1]=On.y,a[5]=ra.y,a[9]=qt.y,a[2]=On.z,a[6]=ra.z,a[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],h=n[9],g=n[13],_=n[2],M=n[6],p=n[10],f=n[14],y=n[3],C=n[7],T=n[11],w=n[15],E=a[0],d=a[4],S=a[8],N=a[12],R=a[1],k=a[5],O=a[9],D=a[13],H=a[2],V=a[6],J=a[10],B=a[14],j=a[3],q=a[7],ee=a[11],pe=a[15];return s[0]=r*E+o*R+l*H+c*j,s[4]=r*d+o*k+l*V+c*q,s[8]=r*S+o*O+l*J+c*ee,s[12]=r*N+o*D+l*B+c*pe,s[1]=u*E+m*R+h*H+g*j,s[5]=u*d+m*k+h*V+g*q,s[9]=u*S+m*O+h*J+g*ee,s[13]=u*N+m*D+h*B+g*pe,s[2]=_*E+M*R+p*H+f*j,s[6]=_*d+M*k+p*V+f*q,s[10]=_*S+M*O+p*J+f*ee,s[14]=_*N+M*D+p*B+f*pe,s[3]=y*E+C*R+T*H+w*j,s[7]=y*d+C*k+T*V+w*q,s[11]=y*S+C*O+T*J+w*ee,s[15]=y*N+C*D+T*B+w*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],h=e[10],g=e[14],_=e[3],M=e[7],p=e[11],f=e[15],y=l*g-c*h,C=o*g-c*m,T=o*h-l*m,w=r*g-c*u,E=r*h-l*u,d=r*m-o*u;return t*(M*y-p*C+f*T)-n*(_*y-p*w+f*E)+a*(_*C-M*w+f*d)-s*(_*T-M*E+p*d)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-n*(s*u-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],h=e[10],g=e[11],_=e[12],M=e[13],p=e[14],f=e[15],y=t*o-n*r,C=t*l-a*r,T=t*c-s*r,w=n*l-a*o,E=n*c-s*o,d=a*c-s*l,S=u*M-m*_,N=u*p-h*_,R=u*f-g*_,k=m*p-h*M,O=m*f-g*M,D=h*f-g*p,H=y*D-C*O+T*k+w*R-E*N+d*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/H;return e[0]=(o*D-l*O+c*k)*V,e[1]=(a*O-n*D-s*k)*V,e[2]=(M*d-p*E+f*w)*V,e[3]=(h*E-m*d-g*w)*V,e[4]=(l*R-r*D-c*N)*V,e[5]=(t*D-a*R+s*N)*V,e[6]=(p*T-_*d-f*C)*V,e[7]=(u*d-h*T+g*C)*V,e[8]=(r*O-o*R+c*S)*V,e[9]=(n*R-t*O-s*S)*V,e[10]=(_*E-M*T+f*y)*V,e[11]=(m*T-u*E-g*y)*V,e[12]=(o*N-r*k-l*S)*V,e[13]=(t*k-n*N+a*S)*V,e[14]=(M*C-_*w-p*y)*V,e[15]=(u*w-m*C+h*y)*V,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,m=o+o,h=s*c,g=s*u,_=s*m,M=r*u,p=r*m,f=o*m,y=l*c,C=l*u,T=l*m,w=n.x,E=n.y,d=n.z;return a[0]=(1-(M+f))*w,a[1]=(g+T)*w,a[2]=(_-C)*w,a[3]=0,a[4]=(g-T)*E,a[5]=(1-(h+f))*E,a[6]=(p+y)*E,a[7]=0,a[8]=(_+C)*d,a[9]=(p-y)*d,a[10]=(1-(h+M))*d,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ui.set(a[0],a[1],a[2]).length();const o=ui.set(a[4],a[5],a[6]).length(),l=ui.set(a[8],a[9],a[10]).length();s<0&&(r=-r),sn.copy(this);const c=1/r,u=1/o,m=1/l;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=m,sn.elements[9]*=m,sn.elements[10]*=m,t.setFromRotationMatrix(sn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,a,s,r,o=hn,l=!1){const c=this.elements,u=2*s/(t-e),m=2*s/(n-a),h=(t+e)/(t-e),g=(n+a)/(n-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===hn)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Ji)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=hn,l=!1){const c=this.elements,u=2/(t-e),m=2/(n-a),h=-(t+e)/(t-e),g=-(n+a)/(n-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===hn)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===Ji)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ja.prototype.isMatrix4=!0;let ht=ja;const ui=new G,sn=new ht,cu=new G(0,0,0),uu=new G(1,1,1),On=new G,ra=new G,qt=new G,ho=new ht,fo=new Li;class Kn{constructor(e=0,t=0,n=0,a=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],m=a[2],h=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ho.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ho,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fo.setFromEuler(this),this.setFromQuaternion(fo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hu=0;const po=new G,hi=new Li,bn=new ht,oa=new G,Bi=new G,du=new G,fu=new Li,mo=new G(1,0,0),go=new G(0,1,0),_o=new G(0,0,1),xo={type:"added"},pu={type:"removed"},di={type:"childadded",child:null},hs={type:"childremoved",child:null};let ds=!0,fs=!0;class Gt extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new G,t=new Kn,n=new Li,a=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Fe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=ds,this.matrixWorldAutoUpdate=fs,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(mo,e)}rotateY(e){return this.rotateOnAxis(go,e)}rotateZ(e){return this.rotateOnAxis(_o,e)}translateOnAxis(e,t){return po.copy(e).applyQuaternion(this.quaternion),this.position.add(po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mo,e)}translateY(e){return this.translateOnAxis(go,e)}translateZ(e){return this.translateOnAxis(_o,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Bi,oa,this.up):bn.lookAt(oa,Bi,this.up),this.quaternion.setFromRotationMatrix(bn),a&&(bn.extractRotation(a.matrixWorld),hi.setFromRotationMatrix(bn),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xo),di.child=e,this.dispatchEvent(di),di.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pu),hs.child=e,this.dispatchEvent(hs),hs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xo),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,e,du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const m=l[c];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),m=r(e.shapes),h=r(e.skeletons),g=r(e.animations),_=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=a,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ds}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ds=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fs=e}}Gt.DEFAULT_UP=new G(0,1,0);class At extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mu={type:"move"};class ps{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=u.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mu)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},jn={h:0,s:0,l:0};function ms(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=qe.workingColorSpace){if(e=eu(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ms(r,s,e+1/3),this.g=ms(r,s,e),this.b=ms(r,s,e-1/3)}return qe.colorSpaceToWorking(this,a),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return qe.workingToColorSpace(Lt.copy(this),e),Math.round(Xe(Lt.r*255,0,255))*65536+Math.round(Xe(Lt.g*255,0,255))*256+Math.round(Xe(Lt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Lt.copy(this),t);const n=Lt.r,a=Lt.g,s=Lt.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const m=r-o;switch(c=u<=.5?m/(r+o):m/(2-r-o),r){case n:l=(a-s)/m+(a<s?6:0);break;case a:l=(s-n)/m+2;break;case s:l=(n-a)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Vt){qe.workingToColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,a=Lt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(rn),this.setHSL(rn.h+e,rn.s+t,rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rn),e.getHSL(jn),rn.s===0&&(rn.h=jn.h),jn.s===0&&(jn.h=rn.h);const n=rs(rn.h,jn.h,t),a=rs(rn.s,jn.s,t),s=rs(rn.l,jn.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new Ve;Ve.NAMES=Pl;class Nr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new Nr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gu extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const on=new G,En=new G,gs=new G,Tn=new G,fi=new G,pi=new G,vo=new G,_s=new G,xs=new G,vs=new G,Ss=new ct,Ms=new ct,ys=new ct;class Wn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),on.subVectors(e,t),a.cross(on);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){on.subVectors(a,t),En.subVectors(n,t),gs.subVectors(e,t);const r=on.dot(on),o=on.dot(En),l=on.dot(gs),c=En.dot(En),u=En.dot(gs),m=r*c-o*o;if(m===0)return s.set(0,0,0),null;const h=1/m,g=(c*l-o*u)*h,_=(r*u-o*l)*h;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tn.x),l.addScaledVector(r,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return Ss.setScalar(0),Ms.setScalar(0),ys.setScalar(0),Ss.fromBufferAttribute(e,t),Ms.fromBufferAttribute(e,n),ys.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Ss,s.x),r.addScaledVector(Ms,s.y),r.addScaledVector(ys,s.z),r}static isFrontFacing(e,t,n,a){return on.subVectors(n,t),En.subVectors(e,t),on.cross(En).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),En.subVectors(this.a,this.b),on.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return Wn.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;fi.subVectors(a,n),pi.subVectors(s,n),_s.subVectors(e,n);const l=fi.dot(_s),c=pi.dot(_s);if(l<=0&&c<=0)return t.copy(n);xs.subVectors(e,a);const u=fi.dot(xs),m=pi.dot(xs);if(u>=0&&m<=u)return t.copy(a);const h=l*m-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(n).addScaledVector(fi,r);vs.subVectors(e,s);const g=fi.dot(vs),_=pi.dot(vs);if(_>=0&&g<=_)return t.copy(s);const M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(pi,o);const p=u*_-g*m;if(p<=0&&m-u>=0&&g-_>=0)return vo.subVectors(s,a),o=(m-u)/(m-u+(g-_)),t.copy(a).addScaledVector(vo,o);const f=1/(p+M+h);return r=M*f,o=h*f,t.copy(n).addScaledVector(fi,r).addScaledVector(pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class na{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ln):ln.fromBufferAttribute(s,r),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zi),ca.subVectors(this.max,zi),mi.subVectors(e.a,zi),gi.subVectors(e.b,zi),_i.subVectors(e.c,zi),!bs(_u,mi,gi,_i,ca)))return!1;Bn.subVectors(gi,mi),zn.subVectors(_i,gi),Qn.subVectors(mi,_i);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-Qn.z,Qn.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,Qn.z,0,-Qn.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-Qn.y,Qn.x,0];return bs(t,mi,gi,_i,ca)?(ua.crossVectors(Bn,zn),t=[ua.x,ua.y,ua.z],bs(t,mi,gi,_i,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new G,new G,new G,new G,new G,new G,new G,new G],ln=new G,la=new na,mi=new G,gi=new G,_i=new G,Bn=new G,zn=new G,Qn=new G,zi=new G,ca=new G,ua=new G,ei=new G,_u=[1,0,0,0,1,0,0,0,1];function bs(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){ei.fromArray(i,s);const o=a.x*Math.abs(ei.x)+a.y*Math.abs(ei.y)+a.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),u=n.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const _t=new G,ha=new He;let xu=0;class Xn extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?Dr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):nu(e,this.array)}}class Ll extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dl extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const vu=new na,Gi=new G,Es=new G;class Qa{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vu.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gi.subVectors(e,this.center);const t=Gi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Gi,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gi.copy(e.center).add(Es)),this.expandByPoint(Gi.copy(e.center).sub(Es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Su=0;const Jt=new ht,Ts=new Gt,xi=new G,Kt=new na,Hi=new na,pn=new G,da=new G,fa=new G;class nn extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?Dl:Ll)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,Kt.min),fa.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Hi.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(Kt.min,Hi.min),fa.addVectors(Kt.max,Hi.max),Kt.expandByPoint(da),Kt.expandByPoint(fa)):(Kt.expandByPoint(Hi.min),Kt.expandByPoint(Hi.max))}Kt.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)pn.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(pn));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(e,c),pn.add(xi)),a=Math.max(a,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new G,l[N]=new G;const u=new G,m=new G,h=new G,g=new He,_=new He,M=new He,p=new G,f=new G;function y(N,R,k){c[N]=c[R]=c[k]=1,u.fromBufferAttribute(n,N),m.fromBufferAttribute(n,R),h.fromBufferAttribute(n,k),g.fromBufferAttribute(s,N),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,k),m.sub(u),h.sub(u),_.sub(g),M.sub(g);const O=1/(_.x*M.y-M.x*_.y);isFinite(O)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(h,-_.y).multiplyScalar(O),f.copy(h).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(O),o[N].add(p),o[R].add(p),o[k].add(p),l[N].add(f),l[R].add(f),l[k].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,R=C.length;N<R;++N){const k=C[N],O=k.start,D=k.count;for(let H=O,V=Math.min(e.count,O+D);H<V;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new G,w=new G,E=new G,d=new G;function S(N){E.fromBufferAttribute(a,N),d.copy(E);const R=o[N];T.copy(R),T.sub(E.multiplyScalar(E.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),w.crossVectors(d,R);const O=w.dot(l[N])<0?-1:1;r.setXYZW(N,T.x,T.y,T.z,O)}for(let N=0,R=n.count;N<R;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);const a=new G,s=new G,r=new G,o=new G,l=new G,c=new G,u=new G,m=new G;if(e)for(let h=0,g=e.count;h<g;h+=3){const _=e.getX(h+0),M=e.getX(h+1),p=e.getX(h+2);a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,p),u.subVectors(r,s),m.subVectors(a,s),u.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)a.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),u.subVectors(r,s),m.subVectors(a,s),u.cross(m),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,m=o.normalized,h=new c.constructor(l.length*u);let g=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*u;for(let f=0;f<u;f++)h[_++]=c[g++]}return new Xn(h,u,m)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,m=c.length;u<m;u++){const h=c[u],g=e(h,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let m=0,h=c.length;m<h;m++){const g=c[m];u.push(g.toJSON(e.data))}u.length>0&&(a[l]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],m=s[c];for(let h=0,g=m.length;h<g;h++)u.push(m[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const m=r[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const As=new G,Mu=new G,yu=new Fe;class Hn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=As.subVectors(n,t).cross(Mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(As),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||yu.getNormalMatrix(e),a=this.coplanarPoint(As).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bu=0;class Di extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Ki,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=ll,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wn=new G,ws=new G,pa=new G,ma=new G;class Il{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){ws.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(ws);const s=e.distanceTo(t)*.5,r=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),u=Math.abs(1-r*r);let m,h,g,_;if(u>0)if(m=r*l-o,h=r*o-l,_=s*u,m>=0)if(h>=-_)if(h<=_){const M=1/u;m*=M,h*=M,g=m*(m+r*h+2*o)+h*(r*m+h+2*l)+c}else h=s,m=Math.max(0,-(r*h+o)),g=-m*m+h*(h+2*l)+c;else h=-s,m=Math.max(0,-(r*h+o)),g=-m*m+h*(h+2*l)+c;else h<=-_?(m=Math.max(0,-(-r*s+o)),h=m>0?-s:Math.min(Math.max(-s,-l),s),g=-m*m+h*(h+2*l)+c):h<=_?(m=0,h=Math.min(Math.max(-s,-l),s),g=h*(h+2*l)+c):(m=Math.max(0,-(r*s+o)),h=m>0?s:Math.min(Math.max(-s,-l),s),g=-m*m+h*(h+2*l)+c);else h=r>0?-s:s,m=Math.max(0,-(r*h+o)),g=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(ws).addScaledVector(pa,h),g}intersectSphere(e,t){if(e.radius<0)return null;wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),a=wn.dot(wn)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,a=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,a=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,r=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,r=(e.min.y-h.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),m>=0?(o=(e.min.z-h.z)*m,l=(e.max.z-h.z)*m):(o=(e.max.z-h.z)*m,l=(e.min.z-h.z)*m),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-r.x,h=e.y-r.y,g=e.z-r.z,_=t.x-r.x,M=t.y-r.y,p=t.z-r.z,f=n.x-r.x,y=n.y-r.y,C=n.z-r.z,T=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let d,S,N,R,k,O,D,H,V,J,B,j;if(T>=w&&T>=E?(N=l,O=m,V=_,j=f,l>=0?(d=c,S=u,R=h,k=g,D=M,H=p,J=y,B=C):(d=u,S=c,R=g,k=h,D=p,H=M,J=C,B=y)):w>=E?(N=c,O=h,V=M,j=y,c>=0?(d=u,S=l,R=g,k=m,D=p,H=_,J=C,B=f):(d=l,S=u,R=m,k=g,D=_,H=p,J=f,B=C)):(N=u,O=g,V=p,j=C,u>=0?(d=l,S=c,R=m,k=h,D=_,H=M,J=f,B=y):(d=c,S=l,R=h,k=m,D=M,H=_,J=y,B=f)),N===0)return null;const q=d/N,ee=S/N,pe=1/N,ve=R-q*O,Oe=k-ee*O,$=D-q*V,de=H-ee*V,Me=J-q*j,Ce=B-ee*j,fe=Me*de-Ce*$,Ne=ve*Ce-Oe*Me,ot=$*Oe-de*ve;if(a){if(fe<0||Ne<0||ot<0)return null}else if((fe<0||Ne<0||ot<0)&&(fe>0||Ne>0||ot>0))return null;const Le=fe+Ne+ot;if(Le===0)return null;const $e=pe*(fe*O+Ne*V+ot*j);return(Le>0?$e<0:$e>0)?null:this.at($e/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ji extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const So=new ht,ti=new Il,ga=new Qa,Mo=new G,_a=new G,xa=new G,va=new G,yo=new G,bo=new G,Eo=new G,Sa=new He,Ma=new He,ya=new He,Rs=new ct,ba=new ct,To=new G,Ea=new G;class ge extends Gt{constructor(e=new nn,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){ba.setScalar(0);for(let c=0,u=r.length;c<u;c++){const m=l[c];m!==0&&(Rs.fromBufferAttribute(r[c],t),o?ba.addScaledVector(Rs,m):ba.addScaledVector(Rs.sub(n),m))}n.add(ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ti.copy(e.ray).recast(e.near),!(ga.containsPoint(ti.origin)===!1&&(ti.intersectSphere(ga,Mo)===null||ti.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(So.copy(s).invert(),ti.copy(e.ray).applyMatrix4(So),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=h.length;_<M;_++){const p=h[_],f=r[p.materialIndex],y=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let T=y,w=C;T<w;T+=3){const E=o.getX(T),d=o.getX(T+1),S=o.getX(T+2);a=Ta(this,f,e,n,c,u,m,E,d,S),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{const _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=_,f=M;p<f;p+=3){const y=o.getX(p),C=o.getX(p+1),T=o.getX(p+2);a=Ta(this,r,e,n,c,u,m,y,C,T),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=h.length;_<M;_++){const p=h[_],f=r[p.materialIndex],y=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=y,w=C;T<w;T+=3){const E=T,d=T+1,S=T+2;a=Ta(this,f,e,n,c,u,m,E,d,S),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{const _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=_,f=M;p<f;p+=3){const y=p,C=p+1,T=p+2;a=Ta(this,r,e,n,c,u,m,y,C,T),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}}function Eu(i,e,t,n,a,s,r,o){let l;if(e.side===zt?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===ai,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,e,t,n,a,s,r,o,l,c){i.getVertexAttribute("position",o,_a),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",c,va);const u=Eu(i,e,t,n,_a,xa,va,To);if(u){const m=new G;Wn.getBarycoord(To,_a,xa,va,m),a&&(i.getVertexAttribute("uv",o,Sa),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,ya),u.uv=new He().addScaledVector(Sa,m.x).addScaledVector(Ma,m.y).addScaledVector(ya,m.z)),s&&(i.getVertexAttribute("uv1",o,Sa),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,ya),u.uv1=new He().addScaledVector(Sa,m.x).addScaledVector(Ma,m.y).addScaledVector(ya,m.z)),r&&(i.getVertexAttribute("normal",o,yo),i.getVertexAttribute("normal",l,bo),i.getVertexAttribute("normal",c,Eo),u.normal=new G().addScaledVector(yo,m.x).addScaledVector(bo,m.y).addScaledVector(Eo,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new G,materialIndex:0};Wn.getNormal(_a,xa,va,h.normal),u.face=h,u.barycoord=m}return u}class Tu extends Nt{constructor(e=null,t=1,n=1,a,s,r,o,l,c=gt,u=gt,m,h){super(null,r,o,l,c,u,a,s,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ni=new Qa,Au=new He(.5,.5),Aa=new G;class Qi{constructor(e=new Hn,t=new Hn,n=new Hn,a=new Hn,s=new Hn,r=new Hn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],m=s[5],h=s[6],g=s[7],_=s[8],M=s[9],p=s[10],f=s[11],y=s[12],C=s[13],T=s[14],w=s[15];if(a[0].setComponents(c-r,g-u,f-_,w-y).normalize(),a[1].setComponents(c+r,g+u,f+_,w+y).normalize(),a[2].setComponents(c+o,g+m,f+M,w+C).normalize(),a[3].setComponents(c-o,g-m,f-M,w-C).normalize(),n)a[4].setComponents(l,h,p,T).normalize(),a[5].setComponents(c-l,g-h,f-p,w-T).normalize();else if(a[4].setComponents(c-l,g-h,f-p,w-T).normalize(),t===hn)a[5].setComponents(c+l,g+h,f+p,w+T).normalize();else if(t===Ji)a[5].setComponents(l,h,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){ni.center.set(0,0,0);const t=Au.distanceTo(e.center);return ni.radius=.7071067811865476+t,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Aa.x=a.normal.x>0?e.max.x:e.min.x,Aa.y=a.normal.y>0?e.max.y:e.min.y,Aa.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ao=new ht;class kr{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];Ao.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new Qi),n[a].setFromProjectionMatrix(Ao,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new Qi),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new kr().copy(this)}}class Nl extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wo=new ht,yr=new Il,wa=new Qa,Ra=new G;class wu extends Gt{constructor(e=new nn,t=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(a),wa.radius+=s,e.ray.intersectsSphere(wa)===!1)return;wo.copy(a).invert(),yr.copy(e.ray).applyMatrix4(wo);const o=s/a.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const h=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let _=h,M=g;_<M;_++){const p=c.getX(_);Ra.fromBufferAttribute(m,p),Ro(Ra,p,l,a,e,t,this)}}else{const h=Math.max(0,r.start),g=Math.min(m.count,r.start+r.count);for(let _=h,M=g;_<M;_++)Ra.fromBufferAttribute(m,_),Ro(Ra,_,l,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ro(i,e,t,n,a,s,r){const o=yr.distanceSqToPoint(i);if(o<t){const l=new G;yr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class kl extends Nt{constructor(e=[],t=qn,n,a,s,r,o,l,c,u){super(e,t,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ul extends Nt{constructor(e,t,n,a,s,r,o,l,c){super(e,t,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends Nt{constructor(e,t,n=Mn,a,s,r,o=gt,l=gt,c,u=kn,m=1){if(u!==kn&&u!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:m};super(h,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Fl extends Ri{constructor(e,t=Mn,n=qn,a,s,r=gt,o=gt,l,c=kn){const u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,a,s,r,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ol extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ke extends nn{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],m=[];let h=0,g=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,a,r,2),_("x","z","y",1,-1,e,n,-t,a,r,3),_("x","y","z",1,-1,e,t,n,a,s,4),_("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(m,2));function _(M,p,f,y,C,T,w,E,d,S,N){const R=T/d,k=w/S,O=T/2,D=w/2,H=E/2,V=d+1,J=S+1;let B=0,j=0;const q=new G;for(let ee=0;ee<J;ee++){const pe=ee*k-D;for(let ve=0;ve<V;ve++){const Oe=ve*R-O;q[M]=Oe*y,q[p]=pe*C,q[f]=H,c.push(q.x,q.y,q.z),q[M]=0,q[p]=0,q[f]=E>0?1:-1,u.push(q.x,q.y,q.z),m.push(ve/d),m.push(1-ee/S),B+=1}}for(let ee=0;ee<S;ee++)for(let pe=0;pe<d;pe++){const ve=h+pe+V*ee,Oe=h+pe+V*(ee+1),$=h+(pe+1)+V*(ee+1),de=h+(pe+1)+V*ee;l.push(ve,Oe,de),l.push(Oe,$,de),j+=6}o.addGroup(g,j,N),g+=j,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dt extends nn{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],m=[],h=[],g=[];let _=0;const M=[],p=n/2;let f=0;y(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(g,2));function y(){const T=new G,w=new G;let E=0;const d=(t-e)/n;for(let S=0;S<=s;S++){const N=[],R=S/s,k=R*(t-e)+e;for(let O=0;O<=a;O++){const D=O/a,H=D*l+o,V=Math.sin(H),J=Math.cos(H);w.x=k*V,w.y=-R*n+p,w.z=k*J,m.push(w.x,w.y,w.z),T.set(V,d,J).normalize(),h.push(T.x,T.y,T.z),g.push(D,1-R),N.push(_++)}M.push(N)}for(let S=0;S<a;S++)for(let N=0;N<s;N++){const R=M[N][S],k=M[N+1][S],O=M[N+1][S+1],D=M[N][S+1];(e>0||N!==0)&&(u.push(R,k,D),E+=3),(t>0||N!==s-1)&&(u.push(k,O,D),E+=3)}c.addGroup(f,E,0),f+=E}function C(T){const w=_,E=new He,d=new G;let S=0;const N=T===!0?e:t,R=T===!0?1:-1;for(let O=1;O<=a;O++)m.push(0,p*R,0),h.push(0,R,0),g.push(.5,.5),_++;const k=_;for(let O=0;O<=a;O++){const H=O/a*l+o,V=Math.cos(H),J=Math.sin(H);d.x=N*J,d.y=p*R,d.z=N*V,m.push(d.x,d.y,d.z),h.push(0,R,0),E.x=V*.5+.5,E.y=J*.5*R+.5,g.push(E.x,E.y),_++}for(let O=0;O<a;O++){const D=w+O,H=k+O;T===!0?u.push(H,H+1,D):u.push(H+1,H,D),S+=3}c.addGroup(f,S,T===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qt extends nn{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,m=e/o,h=t/l,g=[],_=[],M=[],p=[];for(let f=0;f<u;f++){const y=f*h-r;for(let C=0;C<c;C++){const T=C*m-s;_.push(T,-y,0),M.push(0,0,1),p.push(C/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const C=y+c*f,T=y+c*(f+1),w=y+1+c*(f+1),E=y+1+c*f;g.push(C,T,E),g.push(T,w,E)}this.setIndex(g),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(M,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tt extends nn{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],m=new G,h=new G,g=[],_=[],M=[],p=[];for(let f=0;f<=n;f++){const y=[],C=f/n,T=r+C*o,w=e*Math.cos(T),E=Math.sqrt(e*e-w*w);let d=0;f===0&&r===0?d=.5/t:f===n&&l===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){const N=S/t,R=a+N*s;m.x=-E*Math.cos(R),m.y=w,m.z=E*Math.sin(R),_.push(m.x,m.y,m.z),h.copy(m).normalize(),M.push(h.x,h.y,h.z),p.push(N+d,1-C),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){const C=u[f][y+1],T=u[f][y],w=u[f+1][y],E=u[f+1][y+1];(f!==0||r>0)&&g.push(C,T,E),(f!==n-1||l<Math.PI)&&g.push(T,w,E)}this.setIndex(g),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(M,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ur extends nn{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);const l=[],c=[],u=[],m=[],h=new G,g=new G,_=new G;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let f=0;f<=a;f++){const y=f/a*s;g.x=(e+t*Math.cos(p))*Math.cos(y),g.y=(e+t*Math.cos(p))*Math.sin(y),g.z=t*Math.sin(p),c.push(g.x,g.y,g.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),_.subVectors(g,h).normalize(),u.push(_.x,_.y,_.z),m.push(f/a),m.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=a;p++){const f=(a+1)*M+p-1,y=(a+1)*(M-1)+p-1,C=(a+1)*(M-1)+p,T=(a+1)*M+p;l.push(f,y,T),l.push(y,C,T)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ci(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(Co(a))a.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Co(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Ci(i[t]);for(const a in n)e[a]=n[a]}return e}function Co(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ru(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Cu={clone:Ci,merge:Bt};var Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=Ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(a.value);break;case"v2":this.uniforms[n].value=new He().fromArray(a.value);break;case"v3":this.uniforms[n].value=new G().fromArray(a.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Du extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tt extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iu extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nu extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fr extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ku extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cs=new ht,Po=new G,Lo=new G;class zl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Po.setFromMatrixPosition(e.matrixWorld),t.position.copy(Po),Lo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Cs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cs,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===Ji||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ca=new G,Pa=new Li,mn=new G;class Gl extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Pa,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ca,Pa,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,mn.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}}const Gn=new G,Do=new He,Io=new He;class $t extends Gl{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Do,Io),t.subVectors(Io,Do)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ss*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Uu extends zl{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ya*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Fu extends Fr{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ou extends zl{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}}class Dn extends Fr{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Bu extends Gl{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vi=-90,Si=1;class Or extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new $t(vi,Si,e,t);a.layers=this.layers,this.add(a);const s=new $t(vi,Si,e,t);s.layers=this.layers,this.add(s);const r=new $t(vi,Si,e,t);r.layers=this.layers,this.add(r);const o=new $t(vi,Si,e,t);o.layers=this.layers,this.add(o);const l=new $t(vi,Si,e,t);l.layers=this.layers,this.add(l);const c=new $t(vi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,h,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class zu extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function No(i,e,t,n){const a=Hu(n);switch(t){case Ml:return i*e;case bl:return i*e/a.components*a.byteLength;case Cr:return i*e/a.components*a.byteLength;case ri:return i*e*2/a.components*a.byteLength;case Pr:return i*e*2/a.components*a.byteLength;case yl:return i*e*3/a.components*a.byteLength;case vn:return i*e*4/a.components*a.byteLength;case Lr:return i*e*4/a.components*a.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xs:case Ks:return Math.max(i,16)*Math.max(e,8)/4;case Ws:case qs:return Math.max(i,8)*Math.max(e,8)/2;case Ys:case $s:case Js:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zs:case Va:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ir:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ar:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case or:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ur:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pr:case mr:case gr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _r:case xr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case vr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hu(i){switch(i){case Zt:case _l:return{byteLength:1,components:1};case Zi:case xl:case yn:return{byteLength:2,components:1};case wr:case Rr:return{byteLength:2,components:4};case Mn:case Ar:case un:return{byteLength:4,components:1};case vl:case Sl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Er}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Er);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hl(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Vu(i){const e=new WeakMap;function t(l,c){const u=l.array,m=l.usage,h=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,m),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const m=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,m);else{h.sort(a);let g=0;for(let _=1;_<h.length;_++){const M=h[g],p=h[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,h[g]=p)}h.length=g+1;for(let _=0,M=h.length;_<M;_++){const p=h[_];i.bufferSubData(u,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:o}}var Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ih=`#ifdef USE_IRIDESCENCE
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
#endif`,ah=`#ifdef USE_BUMPMAP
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
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fh=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ph=`vec3 transformedNormal = objectNormal;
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
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_h=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bh=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Th=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ph=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kh=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Gh=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hh=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xh=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$h=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qh=`#if defined( USE_POINTS_UV )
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
#endif`,ed=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,id=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sd=`#ifdef USE_MORPHTARGETS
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
#endif`,rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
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
#endif`,fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Rd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pd=`#ifdef USE_SKINNING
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
#endif`,Ld=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fd=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Od=`#ifdef USE_TRANSMISSION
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
#endif`,Bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wd=`uniform sampler2D t2D;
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`#include <common>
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
}`,Zd=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jd=`#define DISTANCE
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
}`,jd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ef=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`uniform float scale;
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
}`,nf=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#define LAMBERT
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
}`,of=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,lf=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,uf=`#define NORMAL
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
}`,hf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,df=`#define PHONG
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
}`,ff=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,pf=`#define STANDARD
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
}`,mf=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,gf=`#define TOON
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
}`,_f=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,xf=`uniform float size;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Sf=`#include <common>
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
}`,Mf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,yf=`uniform float rotation;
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
}`,bf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Ku,alphatest_fragment:Yu,alphatest_pars_fragment:$u,aomap_fragment:Zu,aomap_pars_fragment:Ju,batching_pars_vertex:ju,batching_vertex:Qu,begin_vertex:eh,beginnormal_vertex:th,bsdfs:nh,iridescence_fragment:ih,bumpmap_pars_fragment:ah,clipping_planes_fragment:sh,clipping_planes_pars_fragment:rh,clipping_planes_pars_vertex:oh,clipping_planes_vertex:lh,color_fragment:ch,color_pars_fragment:uh,color_pars_vertex:hh,color_vertex:dh,common:fh,defaultnormal_vertex:ph,displacementmap_pars_vertex:mh,displacementmap_vertex:gh,emissivemap_fragment:_h,emissivemap_pars_fragment:xh,colorspace_fragment:vh,colorspace_pars_fragment:Sh,envmap_fragment:Mh,envmap_common_pars_fragment:yh,envmap_pars_fragment:bh,envmap_pars_vertex:Eh,envmap_physical_pars_fragment:kh,envmap_vertex:Th,fog_vertex:Ah,fog_pars_vertex:wh,fog_fragment:Rh,fog_pars_fragment:Ch,gradientmap_pars_fragment:Ph,lightmap_pars_fragment:Lh,lights_lambert_fragment:Dh,lights_lambert_pars_fragment:Ih,lights_pars_begin:Nh,lights_toon_fragment:Uh,lights_toon_pars_fragment:Fh,lights_phong_fragment:Oh,lights_phong_pars_fragment:Bh,lights_physical_fragment:zh,lights_physical_pars_fragment:Gh,lights_fragment_begin:Hh,lights_fragment_maps:Vh,lights_fragment_end:Wh,lightprobes_pars_fragment:Xh,logdepthbuf_fragment:qh,logdepthbuf_pars_fragment:Kh,logdepthbuf_pars_vertex:Yh,logdepthbuf_vertex:$h,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:jh,map_particle_pars_fragment:Qh,metalnessmap_fragment:ed,metalnessmap_pars_fragment:td,morphinstance_vertex:nd,morphcolor_vertex:id,morphnormal_vertex:ad,morphtarget_pars_vertex:sd,morphtarget_vertex:rd,normal_fragment_begin:od,normal_fragment_maps:ld,normal_pars_fragment:cd,normal_pars_vertex:ud,normal_vertex:hd,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:fd,clearcoat_normal_fragment_maps:pd,clearcoat_pars_fragment:md,iridescence_pars_fragment:gd,opaque_fragment:_d,packing:xd,premultiplied_alpha_fragment:vd,project_vertex:Sd,dithering_fragment:Md,dithering_pars_fragment:yd,roughnessmap_fragment:bd,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ad,shadowmap_vertex:wd,shadowmask_pars_fragment:Rd,skinbase_vertex:Cd,skinning_pars_vertex:Pd,skinning_vertex:Ld,skinnormal_vertex:Dd,specularmap_fragment:Id,specularmap_pars_fragment:Nd,tonemapping_fragment:kd,tonemapping_pars_fragment:Ud,transmission_fragment:Fd,transmission_pars_fragment:Od,uv_pars_fragment:Bd,uv_pars_vertex:zd,uv_vertex:Gd,worldpos_vertex:Hd,background_vert:Vd,background_frag:Wd,backgroundCube_vert:Xd,backgroundCube_frag:qd,cube_vert:Kd,cube_frag:Yd,depth_vert:$d,depth_frag:Zd,distance_vert:Jd,distance_frag:jd,equirect_vert:Qd,equirect_frag:ef,linedashed_vert:tf,linedashed_frag:nf,meshbasic_vert:af,meshbasic_frag:sf,meshlambert_vert:rf,meshlambert_frag:of,meshmatcap_vert:lf,meshmatcap_frag:cf,meshnormal_vert:uf,meshnormal_frag:hf,meshphong_vert:df,meshphong_frag:ff,meshphysical_vert:pf,meshphysical_frag:mf,meshtoon_vert:gf,meshtoon_frag:_f,points_vert:xf,points_frag:vf,shadow_vert:Sf,shadow_frag:Mf,sprite_vert:yf,sprite_frag:bf};class Br extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new kl(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ke(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:bi});s.uniforms.tEquirect.value=t;const r=new ge(a,s),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Xt),new Or(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}class Vl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Or(1,10,null),this._boxMesh=new ge(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qn||e.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ko(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ko(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $a(i,e,t){return new Br(i,{minFilter:Ai,generateMipmaps:e,type:yn,colorSpace:Xa,depthBuffer:t})}function Ii(i,e,t){return new oi({name:i,uniforms:e,vertexShader:Be.cube_vert,fragmentShader:t,side:zt,blending:bi,depthTest:!1,depthWrite:!1})}function ko(i){return Ii(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uo(i){return Ii(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Ef=256,Fo=256,Tf=512;class Af{constructor(e){this._cubeMapGenerator=new Vl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(Mr(6/s),16),Ef),o=Math.min(2*r,Fo),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=$a(r,!1,!1),n.texture.minFilter=Xt);const m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wf());const h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(m.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,a=e.mapping===qn||e.mapping===si?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Mr(a),Fo),Tf);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$a(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function wf(){return Ii("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const me={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},_n={basic:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Bt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Bt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Bt([me.points,me.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Bt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Bt([me.common,me.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Bt([me.sprite,me.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Bt([me.common,me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Bt([me.lights,me.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};_n.physical={uniforms:Bt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const La={r:0,b:0,g:0},Rf=new ht,Wl=new Fe;Wl.set(-1,0,0,0,1,0,0,0,1);function Cf(i,e,t,n,a,s){const r=new Ve(0);let o=a===!0?0:1,l,c,u=null,m=0,h=null,g=new WeakMap,_=null;function M(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const d=E.mapping;(d===qn||d===si||d===ka||d===Ua)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(w):E=e.get(E)}return E}function p(w){const E=w.background;let d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));const S=w.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==S){const N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Af(i)),d.renderTarget=_.fromTexture(E,S,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function f(w){let E=!1;const d=M(w);d===null?C(r,o):d&&d.isColor&&(C(d,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,E){const d=M(E);d&&d.isCubeTexture?(c===void 0&&(c=new ge(new Ke(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Ci(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wl),c.material.toneMapped=qe.getTransfer(d.colorSpace)!==je,(u!==d||m!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,m=d.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new ge(new Qt(2,2),new oi({name:"BackgroundMaterial",uniforms:Ci(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qe.getTransfer(d.colorSpace)!==je,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||m!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,m=d.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function C(w,E){w.getRGB(La,Bl(i)),t.buffers.color.setClear(La.r,La.g,La.b,E,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(w,E=1){r.set(w),o=E,C(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,C(r,o)},render:f,addToRenderList:y,dispose:T}}function Pf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=h(null);let s=a,r=!1;function o(k,O,D,H,V){let J=!1;const B=m(k,H,D,O);s!==B&&(s=B,c(s.object)),J=g(k,H,D,V),J&&_(k,H,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,T(k,O,D,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function m(k,O,D,H){const V=H.wireframe===!0;let J=n[O.id];J===void 0&&(J={},n[O.id]=J);const B=k.isInstancedMesh===!0?k.id:0;let j=J[B];j===void 0&&(j={},J[B]=j);let q=j[D.id];q===void 0&&(q={},j[D.id]=q);let ee=q[V];return ee===void 0&&(ee=h(l()),q[V]=ee),ee}function h(k){const O=[],D=[],H=[];for(let V=0;V<t;V++)O[V]=0,D[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:H,object:k,attributes:{},index:null}}function g(k,O,D,H){const V=s.attributes,J=O.attributes;let B=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){const pe=V[q];let ve=J[q];if(ve===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(ve=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(ve=k.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;B++}return s.attributesNum!==B||s.index!==H}function _(k,O,D,H){const V={},J=O.attributes;let B=0;const j=D.getAttributes();for(const q in j)if(j[q].location>=0){let pe=J[q];pe===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(pe=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(pe=k.instanceColor));const ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),V[q]=ve,B++}s.attributes=V,s.attributesNum=B,s.index=H}function M(){const k=s.newAttributes;for(let O=0,D=k.length;O<D;O++)k[O]=0}function p(k){f(k,0)}function f(k,O){const D=s.newAttributes,H=s.enabledAttributes,V=s.attributeDivisors;D[k]=1,H[k]===0&&(i.enableVertexAttribArray(k),H[k]=1),V[k]!==O&&(i.vertexAttribDivisor(k,O),V[k]=O)}function y(){const k=s.newAttributes,O=s.enabledAttributes;for(let D=0,H=O.length;D<H;D++)O[D]!==k[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function C(k,O,D,H,V,J,B){B===!0?i.vertexAttribIPointer(k,O,D,V,J):i.vertexAttribPointer(k,O,D,H,V,J)}function T(k,O,D,H){M();const V=H.attributes,J=D.getAttributes(),B=O.defaultAttributeValues;for(const j in J){const q=J[j];if(q.location>=0){let ee=V[j];if(ee===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor)),ee!==void 0){const pe=ee.normalized,ve=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;const $=Oe.buffer,de=Oe.type,Me=Oe.bytesPerElement,Ce=de===i.INT||de===i.UNSIGNED_INT||ee.gpuType===Ar;if(ee.isInterleavedBufferAttribute){const fe=ee.data,Ne=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ot=ee.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)f(q.location+Le,fe.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Le=0;Le<q.locationSize;Le++)C(q.location+Le,ve/q.locationSize,de,pe,Ne*Me,(ot+ve/q.locationSize*Le)*Me,Ce)}else{if(ee.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)f(q.location+fe,ee.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<q.locationSize;fe++)p(q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let fe=0;fe<q.locationSize;fe++)C(q.location+fe,ve/q.locationSize,de,pe,ve*Me,ve/q.locationSize*fe*Me,Ce)}}else if(B!==void 0){const pe=B[j];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(q.location,pe);break;case 3:i.vertexAttrib3fv(q.location,pe);break;case 4:i.vertexAttrib4fv(q.location,pe);break;default:i.vertexAttrib1fv(q.location,pe)}}}}y()}function w(){N();for(const k in n){const O=n[k];for(const D in O){const H=O[D];for(const V in H){const J=H[V];for(const B in J)u(J[B].object),delete J[B];delete H[V]}}delete n[k]}}function E(k){if(n[k.id]===void 0)return;const O=n[k.id];for(const D in O){const H=O[D];for(const V in H){const J=H[V];for(const B in J)u(J[B].object),delete J[B];delete H[V]}}delete n[k.id]}function d(k){for(const O in n){const D=n[O];for(const H in D){const V=D[H];if(V[k.id]===void 0)continue;const J=V[k.id];for(const B in J)u(J[B].object),delete J[B];delete V[k.id]}}}function S(k){for(const O in n){const D=n[O],H=k.isInstancedMesh===!0?k.id:0,V=D[H];if(V!==void 0){for(const J in V){const B=V[J];for(const j in B)u(B[j].object),delete B[j];delete V[J]}delete D[H],Object.keys(D).length===0&&delete n[O]}}}function N(){R(),r=!0,s!==a&&(s=a,c(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:p,disableUnusedAttributes:y}}function Lf(i,e,t){let n;function a(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Df(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const d=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(d){return!(d!==vn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const S=d===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Zt&&d!==un&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:T,maxSamples:w,samples:E}}function If(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new Hn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const g=m.length!==0||h||n!==0||a;return a=h,n=m.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){t=u(m,h,0)},this.setState=function(m,h,g){const _=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!a||_===null||_.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,C=y*4;let T=f.clippingState||null;l.value=T,T=u(_,h,C,g);for(let w=0;w!==C;++w)T[w]=t[w];f.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,h,g,_){const M=m!==null?m.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const f=g+M*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,T=g;C!==M;++C,T+=4)r.copy(m[C]).applyMatrix4(y,o),r.normal.toArray(p,T),p[T+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const Oo=256,Nf=3,kf=20,Xl=256,ql=16,Uf=3,Ff=new G,Of=new Ve;class Za{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){const{size:r=256,position:o=Ff}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Of));const p=new Or(n,a,u);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oo,Mr(e))}_fromTexture(e,t){e.mapping===qn||e.mapping===si?this._setSize(e.image.length===0?Oo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=$a(e,!1,!1),n=Math.log2(e)-Nf;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$a(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bf(),this._integrationMaterial=zf());const t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ql);for(let r=0;r<=n;r++){const o=Za.lodToRoughness(r,n);if(r>n-Uf)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Xl*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gf());const n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Bf(){return Ii("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zf(){return Ii("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ql}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gf(){return Ii("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hf(i){let e=new WeakMap,t=new WeakMap,n=null;function a(h,g=!1){return h==null?null:g?r(h):s(h)}function s(h){if(h&&h.isTexture){const g=h.mapping;if(g===ka||g===Ua)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const M=new Br(_.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,_=g===ka||g===Ua,M=g===qn||g===si;if(_||M){let p=t.get(h);const f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Za(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const y=h.image;return _&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Za(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,g){return g===ka?h.mapping=qn:g===Ua&&(h.mapping=si),h}function l(h){let g=0;const _=6;for(let M=0;M<_;M++)h[M]!==void 0&&g++;return g===_}function c(h){const g=h.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function u(h){const g=h.target;g.removeEventListener("dispose",u);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:m}}function Vf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Ln("WebGLRenderer: "+n+" extension not supported."),a}}}function Wf(i,e,t,n){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const p in M)e.update(M[p],i.ARRAY_BUFFER)}function m(_){const M=_.index,p=_.attributes.position;let f=0;if(p===void 0)return;const y=M!==null?M.count:p.count-1,C=p.count>=65535?Dl:Ll,T=new C(Math.ceil(y/3)*6,1),w=T.array;if(M!==null){const d=M.array;f=M.version;for(let S=0,N=0;S<y;S+=3){const R=d[S+0],k=d[S+1],O=d[S+2];w[N++]=R,w[N++]=k,w[N++]=k,w[N++]=O,w[N++]=O,w[N++]=R}}else{f=p.version;for(let d=0,S=0;d<y;d+=3){const N=d+0,R=d+1,k=d+2;w[S++]=N,w[S++]=R,w[S++]=R,w[S++]=k,w[S++]=k,w[S++]=N}}T.version=f;const E=s.get(_);E&&e.remove(E),s.set(_,T)}function h(_){const M=s.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&m(_)}else m(_);return s.get(_)}function g(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function Xf(i,e,t){let n;function a(m){n=m}let s,r;function o(m){s=m.type,r=m.bytesPerElement}function l(m,h){i.drawElements(n,h,s,m*r),t.update(h,n,1)}function c(m,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,m*r,g),t.update(h,n,g))}function u(m,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,g);let M=0;for(let p=0;p<g;p++)M+=h[p];t.update(M,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Kf(i,e,t){const n=new WeakMap,a=new ct;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==m){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var g=R;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let T=0;_===!0&&(T=1),M===!0&&(T=2),p===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const d=new Float32Array(w*E*4*m),S=new Rl(d,w,E,m);S.type=un,S.needsUpdate=!0;const N=T*4;for(let k=0;k<m;k++){const O=f[k],D=y[k],H=C[k],V=w*E*4*k;for(let J=0;J<O.count;J++){const B=J*N;_===!0&&(a.fromBufferAttribute(O,J),d[V+B+0]=a.x,d[V+B+1]=a.y,d[V+B+2]=a.z,d[V+B+3]=0),M===!0&&(a.fromBufferAttribute(D,J),d[V+B+4]=a.x,d[V+B+5]=a.y,d[V+B+6]=a.z,d[V+B+7]=0),p===!0&&(a.fromBufferAttribute(H,J),d[V+B+8]=a.x,d[V+B+9]=a.y,d[V+B+10]=a.z,d[V+B+11]=H.itemSize===4?a.w:1)}}h={count:m,texture:S,size:new He(w,E)},n.set(o,h),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Yf(i,e,t,n,a){let s=new WeakMap;function r(c){const u=a.render.frame,m=c.geometry,h=e.get(c,m);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const $f={[ul]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[Tr]:"ACES_FILMIC_TONE_MAPPING",[pl]:"AGX_TONE_MAPPING",[ml]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function Zf(i,e,t,n,a,s){const r=new Sn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new nn;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));const m=new Du({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ge(u,m),g=new Bu(-1,1,1,-1,0,1);let _=null,M=null,p=!1,f,y=null,C=[],T=!1,w=performance.now();this.setSize=function(E,d){r.setSize(E,d),o!==null&&o.setSize(E,d),l!==null&&l.setSize(E,d);for(let S=0;S<C.length;S++){const N=C[S];N.setSize&&N.setSize(E,d)}},this.setEffects=function(E){C=E,T=C.length>0&&C[0].isRenderPass===!0;const d=r.width,S=r.height;C.length>0&&o===null&&(o=new Sn(d,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(d,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}));const N=a===!0&&C.some(R=>R.needsDepthTexture===!0);N!==(r.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ri(d,S),s===!0&&(c.format=Cn,c.type=wi)),r.dispose(),r.depthTexture=N?c:null,r.resolveDepthBuffer=N,r.storeMultisampledDepthBuffer=N);for(let R=0;R<C.length;R++){const k=C[R];k.setSize&&k.setSize(d,S),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,d){if(p||E.toneMapping===In&&C.length===0)return!1;if(y=d,d!==null){const S=d.width,N=d.height;(r.width!==S||r.height!==N)&&this.setSize(S,N)}return T===!1&&E.setRenderTarget(r),f=E.toneMapping,E.toneMapping=In,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=f,p=!0;const d=performance.now(),S=(d-w)/1e3;w=d;let N=r,R=o;for(let k=0;k<C.length;k++){const O=C[k];O.enabled!==!1&&(O.render(E,R,N,S),O.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,m.defines={},qe.getTransfer(_)===je&&(m.defines.SRGB_TRANSFER="");const k=$f[M];k&&(m.defines[k]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(y),E.render(h,g),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}const Kl=new Nt,Yl=new Ri(1,1),$l=new Fl(1),Zl=new Rl,Jl=new lu,jl=new kl,Bo=[],zo=[],Go=new Float32Array(16),Ho=new Float32Array(9),Vo=new Float32Array(4);function Ni(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=Bo[a];if(s===void 0&&(s=new Float32Array(a),Bo[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function es(i,e){let t=zo[e];t===void 0&&(t=new Int32Array(e),zo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function tp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Vo.set(n),i.uniformMatrix2fv(this.addr,!1,Vo),Mt(t,n)}}function np(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Ho.set(n),i.uniformMatrix3fv(this.addr,!1,Ho),Mt(t,n)}}function ip(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Go.set(n),i.uniformMatrix4fv(this.addr,!1,Go),Mt(t,n)}}function ap(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function lp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function ts(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function dp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=ts(Yl):s=Kl,t.setTexture2D(e||s,a)}function fp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Jl,a)}function pp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ts($l):s=jl,t.setTextureCube(e||s,a)}function mp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Zl,a)}function gp(i){switch(i){case 5126:return Jf;case 35664:return jf;case 35665:return Qf;case 35666:return ep;case 35674:return tp;case 35675:return np;case 35676:return ip;case 5124:case 35670:return ap;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return op;case 5125:return lp;case 36294:return cp;case 36295:return up;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}function _p(i,e){i.uniform1fv(this.addr,e)}function xp(i,e){const t=Ni(e,this.size,2);i.uniform2fv(this.addr,t)}function vp(i,e){const t=Ni(e,this.size,3);i.uniform3fv(this.addr,t)}function Sp(i,e){const t=Ni(e,this.size,4);i.uniform4fv(this.addr,t)}function Mp(i,e){const t=Ni(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yp(i,e){const t=Ni(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bp(i,e){const t=Ni(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ep(i,e){i.uniform1iv(this.addr,e)}function Tp(i,e){i.uniform2iv(this.addr,e)}function Ap(i,e){i.uniform3iv(this.addr,e)}function wp(i,e){i.uniform4iv(this.addr,e)}function Rp(i,e){i.uniform1uiv(this.addr,e)}function Cp(i,e){i.uniform2uiv(this.addr,e)}function Pp(i,e){i.uniform3uiv(this.addr,e)}function Lp(i,e){i.uniform4uiv(this.addr,e)}function Dp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=ts(Yl):r=Kl;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Ip(i,e,t){const n=this.cache,a=e.length,s=es(t,a);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Jl,s[r])}function Np(i,e,t){const n=this.cache,a=e.length,s=es(t,a);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ts($l):r=jl;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function kp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);St(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Zl,s[r])}function Up(i){switch(i){case 5126:return _p;case 35664:return xp;case 35665:return vp;case 35666:return Sp;case 35674:return Mp;case 35675:return yp;case 35676:return bp;case 5124:case 35670:return Ep;case 35667:case 35671:return Tp;case 35668:case 35672:return Ap;case 35669:case 35673:return wp;case 5125:return Rp;case 36294:return Cp;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return kp}}class Fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gp(t.type)}}class Op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Up(t.type)}}class Bp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const Ps=/(\w+)(\])?(\[|\.)?/g;function Wo(i,e){i.seq.push(e),i.map[e.id]=e}function zp(i,e,t){const n=i.name,a=n.length;for(Ps.lastIndex=0;;){const s=Ps.exec(n),r=Ps.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Wo(t,c===void 0?new Fp(o,i,e):new Op(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Bp(o),Wo(t,m)),t=m}}}class Ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);zp(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function Xo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Gp=37297;let Hp=0;function Vp(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const qo=new Fe;function Wp(i){qe._getMatrix(qo,qe.workingColorSpace,i);const e=`mat3( ${qo.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ko(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vp(i.getShaderSource(e),o)}else return s}function Xp(i,e){const t=Wp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qp={[ul]:"Linear",[hl]:"Reinhard",[dl]:"Cineon",[Tr]:"ACESFilmic",[pl]:"AgX",[ml]:"Neutral",[fl]:"Custom"};function Kp(i,e){const t=qp[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Da=new G;function Yp(){qe.getLuminanceCoefficients(Da);const i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)}function Zp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Xi(i){return i!==""}function Yo(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $o(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function br(i){return i.replace(jp,Qp)}function Qp(i,e){const t=Be[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return br(t)}const em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zo(i){return i.replace(em,tm)}function tm(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Jo(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const nm={[Na]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function im(i){return nm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const am={[si]:"ENVMAP_MODE_REFRACTION"};function sm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":am[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const rm={[cl]:"ENVMAP_BLENDING_MULTIPLY",[Oc]:"ENVMAP_BLENDING_MIX",[Bc]:"ENVMAP_BLENDING_ADD"};function om(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rm[i.combine]||"ENVMAP_BLENDING_NONE"}function lm(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=im(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sm(t),m=om(t),h=$p(t),g=Zp(s),_=a.createProgram();let M,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xi).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xi).join(`
`),p.length>0&&(p+=`
`)):(M=[Jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),p=[Jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Be.tonemapping_pars_fragment:"",t.toneMapping!==In?Kp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Xp("linearToOutputTexel",t.outputColorSpace),Yp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xi).join(`
`)),r=br(r),r=Yo(r,t),r=$o(r,t),o=br(o),o=Yo(o,t),o=$o(o,t),r=Zo(r),o=Zo(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===so?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===so?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=f+M+r,C=f+p+o,T=Xo(a,a.VERTEX_SHADER,y),w=Xo(a,a.FRAGMENT_SHADER,C);a.attachShader(_,T),a.attachShader(_,w),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const k=a.getProgramInfoLog(_)||"",O=a.getShaderInfoLog(T)||"",D=a.getShaderInfoLog(w)||"",H=k.trim(),V=O.trim(),J=D.trim();let B=!0,j=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,T,w);else{const q=Ko(a,T,"vertex"),ee=Ko(a,w,"fragment");Je("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+q+`
`+ee)}else H!==""?Ue("WebGLProgram: Program Info Log:",H):(V===""||J==="")&&(j=!1);j&&(R.diagnostics={runnable:B,programLog:H,vertexShader:{log:V,prefix:M},fragmentShader:{log:J,prefix:p}})}a.deleteShader(T),a.deleteShader(w),d=new Ga(a,_),S=Jp(a,_)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(_,Gp)),N},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let cm=0;class um{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hm(e),t.set(e,n)),n}}class hm{constructor(e){this.id=cm++,this.code=e,this.usedTimes=0}}function dm(i){return i===ri||i===Va||i===Wa}function fm(i,e,t,n,a,s){const r=new Cl,o=new um,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,S,N,R,k,O){const D=R.fog,H=k.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||V,J),j=h[d.type];let q=n.precision;d.precision!==null&&(q=n.getMaxPrecision(d.precision),q!==d.precision&&Ue("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead."));const ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=ee!==void 0?ee.length:0;let ve=0;H.morphAttributes.position!==void 0&&(ve=1),H.morphAttributes.normal!==void 0&&(ve=2),H.morphAttributes.color!==void 0&&(ve=3);let Oe,$,de,Me;if(j){const le=_n[j];Oe=le.vertexShader,$=le.fragmentShader}else{Oe=d.vertexShader,$=d.fragmentShader;const le=o.getVertexShaderStage(d),ke=o.getFragmentShaderStage(d);o.update(d,le,ke),de=le.id,Me=ke.id}const Ce=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ne=k.isInstancedMesh===!0,ot=k.isBatchedMesh===!0,Le=!!d.map,$e=!!d.matcap,nt=!!B,ze=nt&&B.isPMREMTexture===!0,dt=!!d.aoMap,ut=!!d.lightMap,kt=!!d.bumpMap&&d.wireframe===!1,st=!!d.normalMap,Ut=!!d.displacementMap,ft=!!d.emissiveMap,xt=!!d.metalnessMap,Ht=!!d.roughnessMap,Ft=d.anisotropy>0,L=d.clearcoat>0,Et=d.diffuseRoughness>0,Qe=d.dispersion>0,et=d.retroreflectivity>0,ce=d.iridescence>0,pt=d.sheen>0,Pe=d.transmission>0,De=Ft&&!!d.anisotropyMap,b=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,U=L&&!!d.clearcoatRoughnessMap,ne=Et&&!!d.diffuseRoughnessMap,Z=ce&&!!d.iridescenceMap,se=ce&&!!d.iridescenceThicknessMap,oe=pt&&!!d.sheenColorMap,K=pt&&!!d.sheenRoughnessMap,Y=!!d.specularMap,re=!!d.specularColorMap,ye=!!d.specularIntensityMap,A=Pe&&!!d.transmissionMap,I=Pe&&!!d.thicknessMap,X=!!d.gradientMap,Q=!!d.alphaMap,ie=d.alphaTest>0,ae=!!d.alphaHash,Ae=!!d.extensions;let te=In;d.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(te=i.toneMapping);const we=ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Se={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Oe,fragmentShader:$,defines:d.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:ot,batchingColor:ot&&k._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&k.instanceColor!==null,instancingMorph:Ne&&k.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Le,matcap:$e,envMap:nt,envMapMode:nt&&B.mapping,envMapPMREM:ze,envMapMaxLod:ze?we.length-1:null,envMapSize:ze?we[0].width:null,aoMap:dt,lightMap:ut,bumpMap:kt,normalMap:st,displacementMap:Ut,emissiveMap:ft,normalMapObjectSpace:st&&d.normalMapType===Hc,normalMapTangentSpace:st&&d.normalMapType===Sr,packedNormalMap:st&&d.normalMapType===Sr&&dm(d.normalMap.format),metalnessMap:xt,roughnessMap:Ht,anisotropy:Ft,anisotropyMap:De,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:Et,diffuseRoughnessMap:ne,dispersion:Qe,retroreflection:et,iridescence:ce,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:pt,sheenColorMap:oe,sheenRoughnessMap:K,specularMap:Y,specularColorMap:re,specularIntensityMap:ye,transmission:Pe,transmissionMap:A,thicknessMap:I,gradientMap:X,opaque:d.transparent===!1&&d.blending===Ki&&d.alphaToCoverage===!1,alphaMap:Q,alphaTest:ie,alphaHash:ae,combine:d.combine,mapUv:Le&&g(d.map.channel),aoMapUv:dt&&g(d.aoMap.channel),lightMapUv:ut&&g(d.lightMap.channel),bumpMapUv:kt&&g(d.bumpMap.channel),normalMapUv:st&&g(d.normalMap.channel),displacementMapUv:Ut&&g(d.displacementMap.channel),emissiveMapUv:ft&&g(d.emissiveMap.channel),metalnessMapUv:xt&&g(d.metalnessMap.channel),roughnessMapUv:Ht&&g(d.roughnessMap.channel),anisotropyMapUv:De&&g(d.anisotropyMap.channel),clearcoatMapUv:b&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:re&&g(d.specularColorMap.channel),specularIntensityMapUv:ye&&g(d.specularIntensityMap.channel),transmissionMapUv:A&&g(d.transmissionMap.channel),thicknessMapUv:I&&g(d.thicknessMap.channel),alphaMapUv:Q&&g(d.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(st||Ft),vertexNormals:!!H.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Le||Q),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||H.attributes.normal===void 0&&st===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:fe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(le=>le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Le&&d.map.isVideoTexture===!0&&qe.getTransfer(d.map.colorSpace)===je,decodeVideoTextureEmissive:ft&&d.emissiveMap.isVideoTexture===!0&&qe.getTransfer(d.emissiveMap.colorSpace)===je,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Rn,flipSided:d.side===zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ae&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&d.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function M(d){const S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(const N in d.defines)S.push(N),S.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(p(S,d),f(S,d)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function f(d,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),d.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),d.push(r.mask)}function y(d){const S=h[d.type];let N;if(S){const R=_n[S];N=Cu.clone(R.uniforms)}else N=d.uniforms;return N}function C(d,S){let N=u.get(S);return N!==void 0?++N.usedTimes:(N=new lm(i,S,d,a),c.push(N),u.set(S,N)),N}function T(d){if(--d.usedTimes===0){const S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:E}}function pm(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function mm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qo(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,_,M,p,f){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:g,material:_,materialVariant:r(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:f},i[e]=y):(y.id=h.id,y.object=h,y.geometry=g,y.material=_,y.materialVariant=r(h),y.groupOrder=M,y.renderOrder=h.renderOrder,y.z=p,y.group=f),e++,y}function l(h,g,_,M,p,f,y){y.reversedDepth===!0&&(p=-p);const C=o(h,g,_,M,p,f);_.transmission>0?n.push(C):_.transparent===!0?a.push(C):t.push(C)}function c(h,g,_,M,p,f){const y=o(h,g,_,M,p,f);_.transmission>0?n.unshift(y):_.transparent===!0?a.unshift(y):t.unshift(y)}function u(h,g){t.length>1&&t.sort(h||mm),n.length>1&&n.sort(g||jo),a.length>1&&a.sort(g||jo)}function m(){for(let h=e,g=i.length;h<g;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:l,unshift:c,finish:m,sort:u}}function gm(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new Qo,i.set(n,[r])):a>=s.length?(r=new Qo,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function _m(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ve};break;case"SpotLight":t={position:new G,direction:new G,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function xm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vm=0;function Sm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mm(i){const e=new _m,t=xm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new G,s=new ht,r=new ht;function o(c){let u=0,m=0,h=0,g=0,_=0,M=0,p=0,f=0,y=0,C=0,T=0,w=0,E=0,d=0,S=0,N=0;c.sort(Sm);for(let k=0,O=c.length;k<O;k++){const D=c[k],H=D.color,V=D.intensity,J=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ri?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*V,m+=H.g*V,h+=H.b*V;else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=ee,n.sunShadowMap[_]=B;const pe=q.getViewportCount();for(let ve=0;ve<pe;ve++)n.sunShadowMatrix[M+ve]=q.getMatrix(ve),n.sunShadowCascade[M+ve]=q._cascadeData[ve];M+=pe,_++}n.sun[g]=j,g++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=j,p++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(H).multiplyScalar(V),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[y]=j;const q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[y]=q.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=B,d++}y++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(H).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[C]=j,C++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[f]=ee,n.pointShadowMap[f]=B,n.pointShadowMatrix[f]=D.shadow.matrix,E++}n.point[f]=j,f++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[T]=j,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=h;const R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==d||R.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=y,n.rectArea.length=C,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=y,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=d,R.numSpotMaps=S,n.version=vm++)}function l(c,u){let m=0,h=0,g=0,_=0,M=0,p=0;const f=u.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){const T=c[y];if(T.isSunLight){const w=n.sun[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),m++}else if(T.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),h++}else if(T.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),_++}else if(T.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),r.identity(),s.copy(T.matrixWorld),s.premultiply(f),r.extractRotation(s),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),M++}else if(T.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function el(i){const e=new Mm(i),t=[],n=[],a=[];function s(m){u.camera=m,t.length=0,n.length=0,a.length=0}function r(m){m.isLightProbeGrid?a.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),a.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ym(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new el(i),e.set(a,[o])):s>=r.length?(o=new el(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tm=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Am=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],tl=new ht,Vi=new G,Ls=new G;function wm(i,e,t){let n=new Qi;const a=new He,s=new He,r=new ct,o=new Iu,l=new Nu,c={},u=t.maxTextureSize,m={[ai]:zt,[zt]:ai,[Rn]:Rn},h=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:bm,fragmentShader:Em}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ge(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let f=this.type;this.render=function(E,d,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===vc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);const N=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),O=i.state;O.setBlending(bi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=f!==this.type;D&&d.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=E.length;H<V;H++){const J=E[H],B=J.shadow;if(B===void 0){Ue("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const j=B.getFrameExtents();a.multiply(j),s.copy(B.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/j.x),a.x=s.x*j.x,B.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/j.y),a.y=s.y*j.y,B.mapSize.y=s.y));const q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wi){if(J.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Sn(a.x,a.y,{format:ri,type:yn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new Ri(a.x,a.y,un),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gt,B.map.depthTexture.magFilter=gt}else J.isPointLight?(B.map=new Br(a.x),B.map.depthTexture=new Fl(a.x,Mn)):(B.map=new Sn(a.x,a.y),B.map.depthTexture=new Ri(a.x,a.y,Mn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=kn,this.type===Na?(B.map.depthTexture.compareFunction=q?Tl:El,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=gt,B.map.depthTexture.magFilter=gt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==a.x||B.map.height!==a.y)&&B.map.setSize(a.x,a.y);const ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,S);const pe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ve=0;ve<ee;ve++){const Oe=B.getCamera(ve);if(J.isPointLight){const $=B.camera,de=B.matrix,Me=J.distance||$.far;Me!==$.far&&($.far=Me,$.updateProjectionMatrix()),Vi.setFromMatrixPosition(J.matrixWorld),$.position.copy(Vi),Ls.copy($.position),Ls.add(Tm[ve]),$.up.copy(Am[ve]),$.lookAt(Ls),$.updateMatrixWorld(),de.makeTranslation(-Vi.x,-Vi.y,-Vi.z),tl.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(tl,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(B.map),i.clear());const $=B.getViewport(ve);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),O.viewport(r)}n=B.getFrustum(ve),T(d,S,Oe,J,pe,this.type)}B.isPointLightShadow!==!0&&this.type===Wi&&y(B,S),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(N,R,k)};function y(E,d){const S=e.update(M);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Sn(a.x,a.y,{format:ri,type:yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,S,h,M,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,S,g,M,null)}function C(E,d,S,N){let R=null;const k=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)R=k;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const O=R.uuid,D=d.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let V=H[D];V===void 0&&(V=R.clone(),H[D]=V,d.addEventListener("dispose",w)),R=V}if(R.visible=d.visible,R.wireframe=d.wireframe,N===Wi?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=i.properties.get(R);O.light=S}return R}function T(E,d,S,N,R,k){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Wi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const H=e.update(E),V=E.material;if(Array.isArray(V)){const J=H.groups;for(let B=0,j=J.length;B<j;B++){const q=J[B],ee=V[q.materialIndex];if(ee&&ee.visible){const pe=C(E,ee,N,k);E.onBeforeShadow(i,E,d,S,H,pe,q),i.renderBufferDirect(S,null,H,pe,E,q),E.onAfterShadow(i,E,d,S,H,pe,q)}}}else if(V.visible){const J=C(E,V,N,k);E.onBeforeShadow(i,E,d,S,H,J,null),i.renderBufferDirect(S,null,H,J,E,null),E.onAfterShadow(i,E,d,S,H,J,null)}}const D=E.children;for(let H=0,V=D.length;H<V;H++)T(D[H],d,S,N,R,k)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const N=c[S],R=E.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Rm(i,e){function t(){let A=!1;const I=new ct;let X=null;const Q=new ct(0,0,0,0);return{setMask:function(ie){X!==ie&&!A&&(i.colorMask(ie,ie,ie,ie),X=ie)},setLocked:function(ie){A=ie},setClear:function(ie,ae,Ae,te,we){we===!0&&(ie*=te,ae*=te,Ae*=te),I.set(ie,ae,Ae,te),Q.equals(I)===!1&&(i.clearColor(ie,ae,Ae,te),Q.copy(I))},reset:function(){A=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let A=!1,I=!1,X=null,Q=null,ie=null;return{setReversed:function(ae){if(I!==ae){const Ae=e.get("EXT_clip_control");ae?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),I=ae;const te=ie;ie=null,this.setClear(te)}},getReversed:function(){return I},setTest:function(ae){ae?fe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ae){X!==ae&&!A&&(i.depthMask(ae),X=ae)},setFunc:function(ae){if(I&&(ae=Qc[ae]),Q!==ae){switch(ae){case Us:i.depthFunc(i.NEVER);break;case Fs:i.depthFunc(i.ALWAYS);break;case Os:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Bs:i.depthFunc(i.EQUAL);break;case zs:i.depthFunc(i.GEQUAL);break;case Gs:i.depthFunc(i.GREATER);break;case Hs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ae}},setLocked:function(ae){A=ae},setClear:function(ae){ie!==ae&&(ie=ae,I&&(ae=1-ae),i.clearDepth(ae))},reset:function(){A=!1,X=null,Q=null,ie=null,I=!1}}}function a(){let A=!1,I=null,X=null,Q=null,ie=null,ae=null,Ae=null,te=null,we=null;return{setTest:function(Se){A||(Se?fe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Se){I!==Se&&!A&&(i.stencilMask(Se),I=Se)},setFunc:function(Se,le,ke){(X!==Se||Q!==le||ie!==ke)&&(i.stencilFunc(Se,le,ke),X=Se,Q=le,ie=ke)},setOp:function(Se,le,ke){(ae!==Se||Ae!==le||te!==ke)&&(i.stencilOp(Se,le,ke),ae=Se,Ae=le,te=ke)},setLocked:function(Se){A=Se},setClear:function(Se){we!==Se&&(i.clearStencil(Se),we=Se)},reset:function(){A=!1,I=null,X=null,Q=null,ie=null,ae=null,Ae=null,te=null,we=null}}}const s=new t,r=new n,o=new a;let l={};const c=new WeakMap;let u={},m={},h={},g=new WeakMap,_=[],M=null,p=!1,f=null,y=null,C=null,T=null,w=null,E=null,d=null,S=new Ve(0,0,0),N=0,R=!1,k=null,O=null,D=null,H=null,V=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,j=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=j>=2);let ee=null,pe={};const ve=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),$=new ct().fromArray(ve),de=new ct().fromArray(Oe);function Me(A,I,X,Q){const ie=new Uint8Array(4),ae=i.createTexture();i.bindTexture(A,ae),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<X;Ae++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(I,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(I+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ae}const Ce={};Ce[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),r.setFunc(Yi),st(!1),Ut(eo),fe(i.CULL_FACE),ut(bi);function fe(A){u[A]!==!0&&(i.enable(A),u[A]=!0)}function Ne(A){u[A]!==!1&&(i.disable(A),u[A]=!1)}function ot(A,I){return A===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===I&&h[i.READ_FRAMEBUFFER]===I?!1:(i.bindFramebuffer(i.FRAMEBUFFER,I),h[i.DRAW_FRAMEBUFFER]=I,h[i.READ_FRAMEBUFFER]=I,!0):h[A]===I?!1:(i.bindFramebuffer(A,I),h[A]=I,!0)}function Le(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),h[A]||null}function $e(A,I){let X=_,Q=!1;if(A){X=g.get(I),X===void 0&&(X=[],g.set(I,X));const ie=A.textures;if(X.length!==ie.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ae=ie.length;ae<Ae;ae++)X[ae]=i.COLOR_ATTACHMENT0+ae;X.length=ie.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function nt(A){return M!==A?(i.useProgram(A),M=A,!0):!1}const ze={[Mi]:i.FUNC_ADD,[Mc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};ze[bc]=i.MIN,ze[Ec]=i.MAX;const dt={[Tc]:i.ZERO,[Ac]:i.ONE,[wc]:i.SRC_COLOR,[ol]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Lc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[Dc]:i.ONE_MINUS_DST_COLOR,[Pc]:i.ONE_MINUS_DST_ALPHA,[Nc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[Uc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(A,I,X,Q,ie,ae,Ae,te,we,Se){if(A===bi){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),A!==Sc){if(A!==f||Se!==R){if((y!==Mi||w!==Mi)&&(i.blendEquation(i.FUNC_ADD),y=Mi,w=Mi),Se)switch(A){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFunc(i.ONE,i.ONE);break;case no:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case io:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",A);break}else switch(A){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case no:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case io:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",A);break}C=null,T=null,E=null,d=null,S.set(0,0,0),N=0,f=A,R=Se}return}ie=ie||I,ae=ae||X,Ae=Ae||Q,(I!==y||ie!==w)&&(i.blendEquationSeparate(ze[I],ze[ie]),y=I,w=ie),(X!==C||Q!==T||ae!==E||Ae!==d)&&(i.blendFuncSeparate(dt[X],dt[Q],dt[ae],dt[Ae]),C=X,T=Q,E=ae,d=Ae),(te.equals(S)===!1||we!==N)&&(i.blendColor(te.r,te.g,te.b,we),S.copy(te),N=we),f=A,R=!1}function kt(A,I){A.side===Rn?Ne(i.CULL_FACE):fe(i.CULL_FACE);let X=A.side===zt;I&&(X=!X),st(X),A.blending===Ki&&A.transparent===!1?ut(bi):ut(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),s.setMask(A.colorWrite);const Q=A.stencilWrite;o.setTest(Q),Q&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),xt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(A){k!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),k=A)}function Ut(A){A!==_c?(fe(i.CULL_FACE),A!==O&&(A===eo?i.cullFace(i.BACK):A===xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),O=A}function ft(A){A!==D&&(B&&i.lineWidth(A),D=A)}function xt(A,I,X){A?(fe(i.POLYGON_OFFSET_FILL),(H!==I||V!==X)&&(H=I,V=X,r.getReversed()&&(I=-I,X=-X),i.polygonOffset(I,X))):Ne(i.POLYGON_OFFSET_FILL)}function Ht(A){A?fe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Ft(A){A===void 0&&(A=i.TEXTURE0+J-1),ee!==A&&(i.activeTexture(A),ee=A)}function L(A,I,X){X===void 0&&(ee===null?X=i.TEXTURE0+J-1:X=ee);let Q=pe[X];Q===void 0&&(Q={type:void 0,texture:void 0},pe[X]=Q),(Q.type!==A||Q.texture!==I)&&(ee!==X&&(i.activeTexture(X),ee=X),i.bindTexture(A,I||Ce[A]),Q.type=A,Q.texture=I)}function Et(){const A=pe[ee];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function ce(){try{i.texSubImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function pt(){try{i.texSubImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function b(){try{i.texStorage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function x(){try{i.texStorage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function U(){try{i.texImage2D(...arguments)}catch(A){Je("WebGLState:",A)}}function ne(){try{i.texImage3D(...arguments)}catch(A){Je("WebGLState:",A)}}function Z(A){return m[A]!==void 0?m[A]:i.getParameter(A)}function se(A,I){m[A]!==I&&(i.pixelStorei(A,I),m[A]=I)}function oe(A){$.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),$.copy(A))}function K(A){de.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),de.copy(A))}function Y(A,I){let X=c.get(I);X===void 0&&(X=new WeakMap,c.set(I,X));let Q=X.get(A);Q===void 0&&(Q=i.getUniformBlockIndex(I,A.name),i.uniformBlockBinding(I,Q,Q),X.set(A,Q))}function re(A,I,X){const ie=c.get(I).get(A);l[ie]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,X),l[ie]=X)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},ee=null,pe={},h={},l={},g=new WeakMap,_=[],M=null,p=!1,f=null,y=null,C=null,T=null,w=null,E=null,d=null,S=new Ve(0,0,0),N=0,R=!1,k=null,O=null,D=null,H=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:fe,disable:Ne,bindFramebuffer:ot,getBoundFramebuffer:Le,drawBuffers:$e,useProgram:nt,setBlending:ut,setMaterial:kt,setFlipSided:st,setCullFace:Ut,setLineWidth:ft,setPolygonOffset:xt,setScissorTest:Ht,activeTexture:Ft,bindTexture:L,unbindTexture:Et,compressedTexImage2D:Qe,compressedTexImage3D:et,texImage2D:U,texImage3D:ne,pixelStorei:se,getParameter:Z,updateUBOMapping:Y,uniformBlockBinding:re,texStorage2D:b,texStorage3D:x,texSubImage2D:ce,texSubImage3D:pt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:De,scissor:oe,viewport:K,reset:ye}}function Cm(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,m=new Set;let h;const g=new WeakMap,_=new Set,M=new FinalizationRegistry(b=>_.delete(b));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return p?new OffscreenCanvas(b,x):Ka("canvas")}function y(b,x,U){let ne=1;const Z=De(b);if((Z.width>U||Z.height>U)&&(ne=U/Math.max(Z.width,Z.height)),ne<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const se=Math.floor(ne*Z.width),oe=Math.floor(ne*Z.height);h===void 0&&(h=f(se,oe));const K=x?f(se,oe):h;return K.width=se,K.height=oe,K.getContext("2d").drawImage(b,0,0,se,oe),Ue("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+oe+")."),K}else return"data"in b&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function C(b){return b.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function T(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,x,U,ne,Z,se=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let oe;ne&&(oe=e.get("EXT_texture_norm16"),oe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(U===i.FLOAT&&(K=i.R32F),U===i.HALF_FLOAT&&(K=i.R16F),U===i.UNSIGNED_BYTE&&(K=i.R8),U===i.UNSIGNED_SHORT&&oe&&(K=oe.R16_EXT),U===i.SHORT&&oe&&(K=oe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.R8UI),U===i.UNSIGNED_SHORT&&(K=i.R16UI),U===i.UNSIGNED_INT&&(K=i.R32UI),U===i.BYTE&&(K=i.R8I),U===i.SHORT&&(K=i.R16I),U===i.INT&&(K=i.R32I)),x===i.RG&&(U===i.FLOAT&&(K=i.RG32F),U===i.HALF_FLOAT&&(K=i.RG16F),U===i.UNSIGNED_BYTE&&(K=i.RG8),U===i.UNSIGNED_SHORT&&oe&&(K=oe.RG16_EXT),U===i.SHORT&&oe&&(K=oe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RG8UI),U===i.UNSIGNED_SHORT&&(K=i.RG16UI),U===i.UNSIGNED_INT&&(K=i.RG32UI),U===i.BYTE&&(K=i.RG8I),U===i.SHORT&&(K=i.RG16I),U===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGB8UI),U===i.UNSIGNED_SHORT&&(K=i.RGB16UI),U===i.UNSIGNED_INT&&(K=i.RGB32UI),U===i.BYTE&&(K=i.RGB8I),U===i.SHORT&&(K=i.RGB16I),U===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),U===i.UNSIGNED_INT&&(K=i.RGBA32UI),U===i.BYTE&&(K=i.RGBA8I),U===i.SHORT&&(K=i.RGBA16I),U===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&oe&&(K=oe.RGB16_EXT),U===i.SHORT&&oe&&(K=oe.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){const Y=se?qa:qe.getTransfer(Z);U===i.FLOAT&&(K=i.RGBA32F),U===i.HALF_FLOAT&&(K=i.RGBA16F),U===i.UNSIGNED_BYTE&&(K=Y===je?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&oe&&(K=oe.RGBA16_EXT),U===i.SHORT&&oe&&(K=oe.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function d(b,x){let U;return b?x===null||x===Mn||x===wi?U=i.DEPTH24_STENCIL8:x===un?U=i.DEPTH32F_STENCIL8:x===Zi&&(U=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mn||x===wi?U=i.DEPTH_COMPONENT24:x===un?U=i.DEPTH_COMPONENT32F:x===Zi&&(U=i.DEPTH_COMPONENT16),U}function S(b,x){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==gt&&b.minFilter!==Xt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function N(b){const x=new WeakRef(b);n.get(b).__ref=x,_.add(x),M.register(b,x,x)}function R(b){const x=n.get(b).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function k(b){D(b.target)}function O(b){H(b.target)}function D(b){b.removeEventListener("dispose",k),R(b),J(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&m.delete(b)}function H(b){b.removeEventListener("dispose",O),R(b),j(b)}function V(){for(const b of _){const x=b.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):D(x))}_.clear(),m.clear()}function J(b){const x=n.get(b);if(x.__webglInit===void 0)return;const U=b.source,ne=g.get(U);if(ne){const Z=ne[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&B(b),Object.keys(ne).length===0&&g.delete(U)}n.remove(b)}function B(b){const x=n.get(b);i.deleteTexture(x.__webglTexture);const U=b.source,ne=g.get(U);delete ne[x.__cacheKey],r.memory.textures--}function j(b){const x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();const U=b.depthTexture;if(U&&U.renderTarget===b&&D(U),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let se=0;se<x.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ne=b.textures;for(let Z=0,se=ne.length;Z<se;Z++){const oe=n.get(ne[Z]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),r.memory.textures--),n.remove(ne[Z])}n.remove(b)}let q=0;function ee(){q=0}function pe(){return q}function ve(b){q=b}function Oe(){const b=q;return b>=a.maxTextures&&Ue("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+a.maxTextures),q+=1,b}function $(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function de(b,x){const U=n.get(b);if(b.isVideoTexture&&pt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){const ne=b.image;if(ne===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(U,b,x);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function Me(b,x){const U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ut(U,b,x);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function Ce(b,x){const U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ut(U,b,x);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function fe(b,x){const U=n.get(b);if(b.version>0&&U.__version!==b.version){kt(U,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}const Ne={[$i]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},ot={[gt]:i.NEAREST,[is]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[zc]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Le={[Wc]:i.NEVER,[Al]:i.ALWAYS,[Xc]:i.LESS,[El]:i.LEQUAL,[qc]:i.EQUAL,[Tl]:i.GEQUAL,[Kc]:i.GREATER,[Yc]:i.NOTEQUAL};function $e(b,x){let U=x.magFilter,ne=x.minFilter;if(x.type===un&&x.format!==kn&&x.format!==Cn&&e.has("OES_texture_float_linear")===!1&&((U!==gt||ne!==gt&&ne!==is)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=gt,ne=ne!==gt&&ne!==Xt&&x.mipmaps.length>0?is:gt),i.texParameteri(b,i.TEXTURE_WRAP_S,Ne[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ne[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ne[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ot[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ot[ne]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gt||x.minFilter!==ao&&x.minFilter!==Ai||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",k),N(x));const ne=x.source;let Z=g.get(ne);Z===void 0&&(Z={},g.set(ne,Z));const se=$(x);if(se!==b.__cacheKey){Z[se]===void 0&&(Z[se]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,U=!0),Z[se].usedTimes++;const oe=Z[b.__cacheKey];oe!==void 0&&(Z[b.__cacheKey].usedTimes--,oe.usedTimes===0&&B(x)),b.__cacheKey=se,b.__webglTexture=Z[se].texture}return U}function ze(b,x,U){return Math.floor(Math.floor(b/U)/x)}function dt(b,x,U,ne){const se=b.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,ne,x.data);else{se.sort((ye,A)=>ye.start-A.start);let oe=0;for(let ye=1;ye<se.length;ye++){const A=se[oe],I=se[ye],X=A.start+A.count,Q=ze(I.start,x.width,4),ie=ze(A.start,x.width,4);I.start<=X+1&&Q===ie&&ze(I.start+I.count-1,x.width,4)===Q?A.count=Math.max(A.count,I.start+I.count-A.start):(++oe,se[oe]=I)}se.length=oe+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ye=0,A=se.length;ye<A;ye++){const I=se[ye],X=Math.floor(I.start/4),Q=Math.ceil(I.count/4),ie=X%x.width,ae=Math.floor(X/x.width),Ae=Q,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(i.TEXTURE_2D,0,ie,ae,Ae,te,U,ne,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ut(b,x,U){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);const Z=nt(b,x),se=x.source;t.bindTexture(ne,b.__webglTexture,i.TEXTURE0+U);const oe=n.get(se);if(se.version!==oe.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const te=qe.getPrimaries(qe.workingColorSpace),we=x.colorSpace===Vn?null:qe.getPrimaries(x.colorSpace),Se=x.colorSpace===Vn||te===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=y(x.image,!1,a.maxTextureSize);Y=Pe(x,Y);const re=s.convert(x.format,x.colorSpace),ye=s.convert(x.type);let A=E(x.internalFormat,re,ye,x.normalized,x.colorSpace,x.isVideoTexture);$e(ne,x);let I;const X=x.mipmaps,Q=x.isVideoTexture!==!0,ie=oe.__version===void 0||Z===!0,ae=se.dataReady,Ae=S(x,Y);if(x.isDepthTexture)A=d(x.format===Cn,x.type),ie&&(Q?t.texStorage2D(i.TEXTURE_2D,1,A,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,re,ye,null));else if(x.isDataTexture)if(X.length>0){Q&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,A,X[0].width,X[0].height);for(let te=0,we=X.length;te<we;te++)I=X[te],Q?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,I.width,I.height,re,ye,I.data):t.texImage2D(i.TEXTURE_2D,te,A,I.width,I.height,0,re,ye,I.data);x.generateMipmaps=!1}else Q?(ie&&t.texStorage2D(i.TEXTURE_2D,Ae,A,Y.width,Y.height),ae&&dt(x,Y,re,ye)):t.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,re,ye,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Q&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,A,X[0].width,X[0].height,Y.depth);for(let te=0,we=X.length;te<we;te++)if(I=X[te],x.format!==vn)if(re!==null)if(Q){if(ae)if(x.layerUpdates.size>0){const Se=No(I.width,I.height,x.format,x.type);for(const le of x.layerUpdates){const ke=I.data.subarray(le*Se/I.data.BYTES_PER_ELEMENT,(le+1)*Se/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,le,I.width,I.height,1,re,ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,I.width,I.height,Y.depth,re,I.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,A,I.width,I.height,Y.depth,0,I.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,I.width,I.height,Y.depth,re,ye,I.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,A,I.width,I.height,Y.depth,0,re,ye,I.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Q&&ie&&t.texStorage2D(i.TEXTURE_2D,Ae,A,X[0].width,X[0].height);for(let te=0,we=X.length;te<we;te++)I=X[te],x.format!==vn?re!==null?Q?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,I.width,I.height,re,I.data):t.compressedTexImage2D(i.TEXTURE_2D,te,A,I.width,I.height,0,I.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,I.width,I.height,re,ye,I.data):t.texImage2D(i.TEXTURE_2D,te,A,I.width,I.height,0,re,ye,I.data)}else if(x.isDataArrayTexture)if(Q){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,A,Y.width,Y.height,Y.depth),ae)if(x.layerUpdates.size>0){const te=No(Y.width,Y.height,x.format,x.type);for(const we of x.layerUpdates){const Se=Y.data.subarray(we*te/Y.data.BYTES_PER_ELEMENT,(we+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,Y.width,Y.height,1,re,ye,Se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,re,ye,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,Y.width,Y.height,Y.depth,0,re,ye,Y.data);else if(x.isData3DTexture)Q?(ie&&t.texStorage3D(i.TEXTURE_3D,Ae,A,Y.width,Y.height,Y.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,re,ye,Y.data)):t.texImage3D(i.TEXTURE_3D,0,A,Y.width,Y.height,Y.depth,0,re,ye,Y.data);else if(x.isFramebufferTexture){if(ie)if(Q)t.texStorage2D(i.TEXTURE_2D,Ae,A,Y.width,Y.height);else{let te=Y.width,we=Y.height;for(let Se=0;Se<Ae;Se++)t.texImage2D(i.TEXTURE_2D,Se,A,te,we,0,re,ye,null),te>>=1,we>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),m.add(x),te.onpaint=ke=>{const it=ke.changedElements;for(const wt of m)it.includes(wt.image)&&(wt.needsUpdate=!0)},te.requestPaint();return}let we;try{we=te.getElementImageDefaultSize(Y)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;te.requestPaint();return}const Se=Math.ceil(we.width),le=Math.ceil(we.height);if(Se===0||le===0)return;(ie||b.__width!==Se||b.__height!==le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,le,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Se,b.__height=le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Se,height:le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(X.length>0){if(Q&&ie){const te=De(X[0]);t.texStorage2D(i.TEXTURE_2D,Ae,A,te.width,te.height)}for(let te=0,we=X.length;te<we;te++)I=X[te],Q?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ye,I):t.texImage2D(i.TEXTURE_2D,te,A,re,ye,I);x.generateMipmaps=!1}else if(Q){if(ie){const te=De(Y);t.texStorage2D(i.TEXTURE_2D,Ae,A,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ye,Y)}else t.texImage2D(i.TEXTURE_2D,0,A,re,ye,Y);C(x)&&x.mipmapsAutoUpdate===!0&&T(ne),oe.__version=se.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function kt(b,x,U){if(x.image.length!==6)return;const ne=nt(b,x),Z=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);const se=n.get(Z);if(Z.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+U);const oe=qe.getPrimaries(qe.workingColorSpace),K=x.colorSpace===Vn?null:qe.getPrimaries(x.colorSpace),Y=x.colorSpace===Vn||oe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const re=x.isCompressedTexture||x.image[0].isCompressedTexture,ye=x.image[0]&&x.image[0].isDataTexture,A=[];for(let le=0;le<6;le++)!re&&!ye?A[le]=y(x.image[le],!0,a.maxCubemapSize):A[le]=ye?x.image[le].image:x.image[le],A[le]=Pe(x,A[le]);const I=A[0],X=s.convert(x.format,x.colorSpace),Q=s.convert(x.type);let ie=E(x.internalFormat,X,Q,x.normalized,x.colorSpace);const ae=x.isVideoTexture!==!0,Ae=se.__version===void 0||ne===!0,te=Z.dataReady;let we=S(x,I);$e(i.TEXTURE_CUBE_MAP,x);let Se;if(x.isDepthTexture){if(ie=d(x.format===Cn,x.type),Ae)if(ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,I.width,I.height);else for(let le=0;le<6;le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ie,I.width,I.height,0,X,Q,null)}else if(re){ae&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ie,I.width,I.height);for(let le=0;le<6;le++){Se=A[le].mipmaps;for(let ke=0;ke<Se.length;ke++){const it=Se[ke];x.format!==vn?X!==null?ae?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,it.width,it.height,X,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,ie,it.width,it.height,0,it.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,0,0,it.width,it.height,X,Q,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke,ie,it.width,it.height,0,X,Q,it.data)}}}else{if(Se=x.mipmaps,ae&&Ae){Se.length>0&&we++;const le=De(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ie,le.width,le.height)}for(let le=0;le<6;le++)if(ye){ae?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,A[le].width,A[le].height,X,Q,A[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ie,A[le].width,A[le].height,0,X,Q,A[le].data);for(let ke=0;ke<Se.length;ke++){const wt=Se[ke].image[le].image;ae?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,wt.width,wt.height,X,Q,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,ie,wt.width,wt.height,0,X,Q,wt.data)}}else{ae?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,X,Q,A[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ie,X,Q,A[le]);for(let ke=0;ke<Se.length;ke++){const it=Se[ke];ae?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,0,0,X,Q,it.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke+1,ie,X,Q,it.image[le])}}}C(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),se.__version=Z.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function st(b,x,U,ne,Z,se){const oe=s.convert(U.format,U.colorSpace),K=s.convert(U.type),Y=E(U.internalFormat,oe,K,U.normalized,U.colorSpace),re=n.get(x),ye=n.get(U);if(ye.__renderTarget=x,!re.__hasExternalTextures){const A=Math.max(1,x.width>>se),I=Math.max(1,x.height>>se);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,Y,A,I,x.depth,0,oe,K,null):t.texImage2D(Z,se,Y,A,I,0,oe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ce(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Z,ye.__webglTexture,0,et(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Z,ye.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(b,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){const ne=x.depthTexture,Z=ne&&ne.isDepthTexture?ne.type:null,se=d(x.stencilBuffer,Z),oe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(x),se,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,b)}else{const ne=x.textures;for(let Z=0;Z<ne.length;Z++){const se=ne[Z],oe=s.convert(se.format,se.colorSpace),K=s.convert(se.type),Y=E(se.internalFormat,oe,K,se.normalized,se.colorSpace);ce(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(x),Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(b,x,U){const ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(x.depthTexture);Z.__renderTarget=x;const se=ne?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),ne?fe(x.depthTexture,0):de(x.depthTexture,0);const oe=Z.__webglTexture,K=et(x),Y=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,re=x.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===kn)ce(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Y,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,re,Y,oe,0);else if(x.depthTexture.format===Cn)ce(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Y,oe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,re,Y,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(b){const x=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const ne=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",Z)};ne.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=ne}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)ft(x.__webglFramebuffer[ne],b,ne);else b.texture.mipmaps.length>0?ft(x.__webglFramebuffer[0],b,0):ft(x.__webglFramebuffer,b,0);else if(U){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ut(x.__webglDepthbuffer[ne],b,!1);else{const Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ut(x.__webglDepthbuffer,b,!1);else{const Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(b,x,U){const ne=n.get(b);x!==void 0&&st(ne.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&xt(b)}function Ft(b){const x=b.texture,U=n.get(b),ne=n.get(x);b.addEventListener("dispose",O),N(b);const Z=b.textures,se=b.isWebGLCubeRenderTarget===!0,oe=Z.length>1;if(oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,r.memory.textures++),se){U.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){U.__webglFramebuffer[K]=[];for(let Y=0;Y<x.mipmaps.length;Y++)U.__webglFramebuffer[K][Y]=i.createFramebuffer()}else U.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)U.__webglFramebuffer[K]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(oe)for(let K=0,Y=Z.length;K<Y;K++){const re=n.get(Z[K]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&ce(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){const Y=Z[K];U.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[K]);const re=s.convert(Y.format,Y.colorSpace),ye=s.convert(Y.type),A=E(Y.internalFormat,re,ye,Y.normalized,Y.colorSpace,b.isXRRenderTarget===!0),I=et(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,I,A,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,U.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),$e(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)st(U.__webglFramebuffer[K][Y],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else st(U.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let K=0,Y=Z.length;K<Y;K++){const re=Z[K],ye=n.get(re);let A=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(A=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,ye.__webglTexture),$e(A,re),st(U.__webglFramebuffer,b,re,i.COLOR_ATTACHMENT0+K,A,0),C(re)&&T(A)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(K=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),$e(K,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)st(U.__webglFramebuffer[Y],b,x,i.COLOR_ATTACHMENT0,K,Y);else st(U.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,K,0);C(x)?T(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&xt(b)}function L(b){const x=b.textures;for(let U=0,ne=x.length;U<ne;U++){const Z=x[U];if(C(Z)&&Z.mipmapsAutoUpdate===!0){const se=w(b),oe=n.get(Z).__webglTexture;t.bindTexture(se,oe),T(se),t.unbindTexture()}}}const Et=[];function Qe(b){if(b.samples>0){if(ce(b)===!1){const x=b.textures,U=b.width,ne=b.height;let Z=i.COLOR_BUFFER_BIT;const se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(b),K=x.length>1;if(K)for(let re=0;re<x.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<x.length;re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ye=n.get(x[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,U,ne,0,0,U,ne,Z,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+re),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Et.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let re=0;re<x.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ye=n.get(x[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function et(b){return Math.min(a.maxSamples,b.samples)}function ce(b){const x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pt(b){const x=r.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function Pe(b,x){const U=b.colorSpace,ne=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Xa&&U!==Vn&&(qe.getTransfer(U)===je?(ne!==vn||Z!==Zt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",U)),x}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=ee,this.getTextureUnits=pe,this.setTextureUnits=ve,this.setTexture2D=de,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=fe,this.rebindTextures=Ht,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ce,this.dispose=V}function Pm(i,e){function t(n,a=Vn){let s;const r=qe.getTransfer(a);if(n===Zt)return i.UNSIGNED_BYTE;if(n===wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Ar)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===yl)return i.RGB;if(n===vn)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===Pr)return i.RG_INTEGER;if(n===Lr)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(r===je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ws||n===Xs||n===qs||n===Ks)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ws)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ks)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ys||n===$s||n===Zs||n===Js||n===js||n===Va||n===Qs)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ys||n===$s)return r===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zs)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Js)return s.COMPRESSED_R11_EAC;if(n===js)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return s.COMPRESSED_RG11_EAC;if(n===Qs)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===er||n===tr||n===nr||n===ir||n===ar||n===sr||n===rr||n===or||n===lr||n===cr||n===ur||n===hr||n===dr||n===fr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===er)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ir)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ar)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===or)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ur)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fr)return r===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===mr||n===gr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pr)return r===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_r||n===xr||n===Wa||n===vr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_r)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dm=`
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

}`;class Im{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Lm,fragmentShader:Dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nm extends li{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,m=null,h=null,g=null,_=null;const M=typeof XRWebGLBinding<"u",p=new Im,f={},y=t.getContextAttributes();let C=null,T=null;const w=[],E=[],d=new He;let S=null,N=null;const R=new $t;R.viewport=new ct;const k=new $t;k.viewport=new ct;const O=[R,k],D=new zu;let H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=w[$];return de===void 0&&(de=new ps,w[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=w[$];return de===void 0&&(de=new ps,w[$]=de),de.getGripSpace()},this.getHand=function($){let de=w[$];return de===void 0&&(de=new ps,w[$]=de),de.getHandSpace()};function J($){const de=E.indexOf($.inputSource);if(de===-1)return;const Me=w[de];Me!==void 0&&(Me.update($.inputSource,$.frame,c||r),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",j);for(let $=0;$<w.length;$++){const de=E[$];de!==null&&(E[$]=null,w[$].disconnect(de))}H=null,V=null,p.reset();for(const $ in f)delete f[$];if(e.setRenderTarget(C),g=null,h=null,m=null,a=null,T=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),N!==null){const $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(C=e.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",B),a.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Cn:kn,Ce=y.stencil?wi:Mn);const Ne={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};m=this.getBinding(),h=m.createProjectionLayer(Ne),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Sn(h.textureWidth,h.textureHeight,{format:vn,type:Zt,depthTexture:new Ri(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(a,t,Me),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Sn(g.framebufferWidth,g.framebufferHeight,{format:vn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Oe.setContext(a),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j($){for(let de=0;de<$.removed.length;de++){const Me=$.removed[de],Ce=E.indexOf(Me);Ce>=0&&(E[Ce]=null,w[Ce].disconnect(Me))}for(let de=0;de<$.added.length;de++){const Me=$.added[de];let Ce=E.indexOf(Me);if(Ce===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=E.length){E.push(Me),Ce=Ne;break}else if(E[Ne]===null){E[Ne]=Me,Ce=Ne;break}if(Ce===-1)break}const fe=w[Ce];fe&&fe.connect(Me)}}function q($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let de=$.near,Me=$.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),D.near=k.near=R.near=de,D.far=k.far=R.far=Me,(H!==D.near||V!==D.far)&&(a.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,V=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const Ce=$.parent,fe=D.cameras;q(D,Ce);for(let Ne=0;Ne<fe.length;Ne++)q(fe[Ne],Ce);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),ee($,D,Ce)};function ee($,de,Me){Me===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ya*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function($){return f[$]};let pe=null;function ve($,de){if(u=de.getViewerPose(c||r),_=de,u!==null){const Me=u.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Ce=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Le=0;Le<Me.length;Le++){const $e=Me[Le];let nt=null;if(g!==null)nt=g.getViewport($e);else{const dt=m.getViewSubImage(h,$e);nt=dt.viewport,Le===0&&(e.setRenderTargetTextures(T,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(T))}let ze=O[Le];ze===void 0&&(ze=new $t,ze.layers.enable(Le),ze.viewport=new ct,O[Le]=ze),ze.matrix.fromArray($e.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray($e.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),Le===0&&(D.matrix.copy(ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(ze)}const fe=a.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){m=n.getBinding();const Le=m.getDepthInformation(Me[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,a.renderState)}if(fe&&fe.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let Le=0;Le<Me.length;Le++){const $e=Me[Le].camera;if($e){let nt=f[$e];nt||(nt=new Ol,f[$e]=nt);const ze=m.getCameraImage($e);nt.sourceTexture=ze}}}}for(let Me=0;Me<w.length;Me++){const Ce=E[Me],fe=w[Me];Ce!==null&&fe!==void 0&&fe.update(Ce,de,c||r)}pe&&pe($,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}const Oe=new Hl;Oe.setAnimationLoop(ve),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}}const km=new ht,Ql=new Fe;Ql.set(-1,0,0,0,1,0,0,0,1);function Um(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Bl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function a(p,f,y,C,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(p,f):f.isMeshLambertMaterial?(s(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(p,f),m(p,f)):f.isMeshPhongMaterial?(s(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(p,f),h(p,f),f.isMeshPhysicalMaterial&&g(p,f,T)):f.isMeshMatcapMaterial?(s(p,f),_(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),M(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,y,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===zt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===zt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=e.get(f),C=y.envMap,T=y.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(km.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ql),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=C*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){const y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Fm(i,e,t,n){let a={},s={};function r(y,C){const T=C.program;n.uniformBlockBinding(y,T,a[y.id])}function o(y,C){let T=a[y.id];T===void 0&&(_(y),T=l(y),a[y.id]=T,y.addEventListener("dispose",p));const w=C.program;n.updateUBOMapping(y,w);const E=e.render.frame;s[y.id]!==E&&(c(y),s[y.id]=E)}function l(y){const C=i.createBuffer(),T=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(y){const C=a[y.id],T=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,d=T.length;E<d;E++){const S=T[E];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)u(S[N],E,N,w);else u(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,C,T,w){if(h(y,C,T,w)===!0){const E=y.__offset,d=y.value;if(Array.isArray(d)){let S=0;for(let N=0;N<d.length;N++){const R=d[N],k=M(R,!0);m(R,y.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function m(y,C,T){typeof y=="number"||typeof y=="boolean"?C[T]=y:y.isMatrix3?(C[T]=y.elements[0],C[T+1]=y.elements[1],C[T+2]=y.elements[2],C[T+3]=0,C[T+4]=y.elements[3],C[T+5]=y.elements[4],C[T+6]=y.elements[5],C[T+7]=0,C[T+8]=y.elements[6],C[T+9]=y.elements[7],C[T+10]=y.elements[8],C[T+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-T),T):y.toArray(C,T)}function h(y,C,T,w){const E=y.value,d=C+"_"+T;if(Array.isArray(E)){w[d]===void 0&&(w[d]=[]);const S=w[d];let N=!1;for(let R=0;R<E.length;R++)g(E[R],S,R)===!0&&(N=!0);return N}return g(E,w,d)}function g(y,C,T){if(C[T]===void 0)return typeof y=="number"||typeof y=="boolean"?C[T]=y:ArrayBuffer.isView(y)?C[T]=y.slice():C[T]=y.clone(),!0;{const w=C[T];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return C[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function _(y){const C=y.uniforms;let T=0;const w=16;for(let d=0,S=C.length;d<S;d++){const N=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,k=N.length;R<k;R++){const O=N[R],D=Array.isArray(O.value)?O.value:[O.value],H=Array.isArray(C[d])||Array.isArray(O.value);let V=T;for(let B=0,j=D.length;B<j;B++){const q=D[B],ee=M(q,H),pe=T%w,ve=pe%ee.boundary,Oe=pe+ve;T+=ve,Oe!==0&&w-Oe<ee.storage&&(T+=w-Oe),B===0&&(V=T),T+=ee.storage}const J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((T-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}const E=T%w;return E>0&&(T+=w-E),y.__size=T,y.__cache={},this}function M(y,C){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(y){const C=y.target;C.removeEventListener("dispose",p),i.deleteBuffer(a[C.id]),delete a[C.id],delete s[C.id]}function f(){for(const y in a)i.deleteBuffer(a[y]);a={},s={}}return{bind:r,update:o,dispose:f}}const Om=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function Bm(){return gn===null&&(gn=new Tu(Om,16,16,ri,yn),gn.name="DFG_LUT",gn.minFilter=Xt,gn.magFilter=Xt,gn.wrapS=Pn,gn.wrapT=Pn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class zm{constructor(e={}){const{canvas:t=Jc(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Zt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;const M=g,p=new Set([Lr,Pr,Cr]),f=new Set([Zt,Mn,Zi,wi,wr,Rr]),y=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,E=null;const d=[],S=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let k=!1,O=null,D=null,H=null,V=null;this._outputColorSpace=Vt;let J=0,B=0,j=null,q=-1,ee=null;const pe=new ct,ve=new ct;let Oe=null;const $=new Ve(0);let de=0,Me=t.width,Ce=t.height,fe=1,Ne=null,ot=null;const Le=new ct(0,0,Me,Ce),$e=new ct(0,0,Me,Ce);let nt=!1;const ze=new Qi,dt=new kr;let ut=!1,kt=!1;const st=new ht,Ut=new G,ft=new ct,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function Ft(){return j===null?fe:1}let L=n;function Et(v,P){return t.getContext(v,P)}let Qe,et,ce,pt,Pe,De,b,x,U,ne,Z,se,oe,K,Y,re,ye,A,I,X,Q,ie,ae;try{const v={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Er}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",le,!1),L===null){const P="webgl2";if(L=Et(P,v),L===null)throw Et(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(v){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Je("WebGLRenderer: "+v.message),v}function Ae(){Qe=new Vf(L),Qe.init(),Q=new Pm(L,Qe),et=new Df(L,Qe,e,Q),ce=new Rm(L,Qe),et.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),D=L.createFramebuffer(),H=L.createFramebuffer(),V=L.createFramebuffer(),pt=new qf(L),Pe=new pm,De=new Cm(L,Qe,ce,Pe,et,Q,pt),b=new Hf(R),x=new Vu(L),ie=new Pf(L,x),U=new Wf(L,x,pt,ie),ne=new Yf(L,U,x,ie,pt),A=new Kf(L,et,De),Y=new If(Pe),Z=new fm(R,b,Qe,et,ie,Y),se=new Um(R,Pe),oe=new gm,K=new ym(Qe),ye=new Cf(R,b,ce,ne,_,l),re=new wm(R,ne,et),ae=new Fm(L,pt,et,ce),I=new Lf(L,Qe,pt),X=new Xf(L,Qe,pt),pt.programs=Z.programs,R.capabilities=et,R.extensions=Qe,R.properties=Pe,R.renderLists=oe,R.shadowMap=re,R.state=ce,R.info=pt}M!==Zt&&(N=new Zf(M,t.width,t.height,o,a,s));const te=new Nm(R,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const v=Qe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Qe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(v){v===void 0||v===fe||(fe=v,this.setSize(Me,Ce,!1))},this.getSize=function(v){return v.set(Me,Ce)},this.setSize=function(v,P,W=!0){if(te.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=v,Ce=P,t.width=Math.floor(v*fe),t.height=Math.floor(P*fe),W===!0&&(t.style.width=v+"px",t.style.height=P+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Me*fe,Ce*fe).floor()},this.setDrawingBufferSize=function(v,P,W){Me=v,Ce=P,fe=W,t.width=Math.floor(v*W),t.height=Math.floor(P*W),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(M===Zt){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pe)},this.getViewport=function(v){return v.copy(Le)},this.setViewport=function(v,P,W,F){v.isVector4?Le.set(v.x,v.y,v.z,v.w):Le.set(v,P,W,F),ce.viewport(pe.copy(Le).multiplyScalar(Ft()).round())},this.getScissor=function(v){return v.copy($e)},this.setScissor=function(v,P,W,F){v.isVector4?$e.set(v.x,v.y,v.z,v.w):$e.set(v,P,W,F),ce.scissor(ve.copy($e).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(v){ce.setScissorTest(nt=v)},this.setOpaqueSort=function(v){Ne=v},this.setTransparentSort=function(v){ot=v},this.getClearColor=function(v){return v.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,W=!0){let F=0;if(v){let z=!1;if(j!==null){const ue=j.texture.format;z=p.has(ue)}if(z){const ue=j.texture.type,be=f.has(ue),he=ye.getClearColor(),_e=ye.getClearAlpha(),Re=he.r,Ie=he.g,We=he.b;be?(y[0]=Re,y[1]=Ie,y[2]=We,y[3]=_e,L.clearBufferuiv(L.COLOR,0,y)):(C[0]=Re,C[1]=Ie,C[2]=We,C[3]=_e,L.clearBufferiv(L.COLOR,0,C))}else F|=L.COLOR_BUFFER_BIT}P&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",le,!1),N!==null&&N.dispose(),ye.dispose(),oe.dispose(),K.dispose(),De.dispose(),Pe.dispose(),b.dispose(),ne.dispose(),U.dispose(),ie.dispose(),ae.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Wr),te.removeEventListener("sessionend",Xr),$n.stop()};function we(v){v.preventDefault(),oo("WebGLRenderer: Context Lost."),k=!0}function Se(){oo("WebGLRenderer: Context Restored."),k=!1;const v=pt.autoReset,P=re.enabled,W=re.autoUpdate,F=re.needsUpdate,z=re.type;Ae(),pt.autoReset=v,re.enabled=P,re.autoUpdate=W,re.needsUpdate=F,re.type=z}function le(v){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ke(v){const P=v.target;P.removeEventListener("dispose",ke),it(P)}function it(v){wt(v),Pe.remove(v)}function wt(v){const P=Pe.get(v).programs;P!==void 0&&(P.forEach(function(W){Z.releaseProgram(W)}),(v.isShaderMaterial||v.isNodeMaterial)&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,W,F,z,ue){P===null&&(P=xt);const be=z.isMesh&&z.matrixWorld.determinantAffine()<0,he=dc(v,P,W,F,z);ce.setMaterial(F,be);let _e=W.index,Re=1;if(F.wireframe===!0){if(_e=U.getWireframeAttribute(W),_e===void 0)return;Re=2}const Ie=W.drawRange,We=W.attributes.position;let Te=Ie.start*Re,Ge=(Ie.start+Ie.count)*Re;ue!==null&&(Te=Math.max(Te,ue.start*Re),Ge=Math.min(Ge,(ue.start+ue.count)*Re)),_e!==null?(Te=Math.max(Te,0),Ge=Math.min(Ge,_e.count)):We!=null&&(Te=Math.max(Te,0),Ge=Math.min(Ge,We.count));const mt=Ge-Te;if(mt<0||mt===1/0)return;ie.setup(z,F,he,W,_e);let rt,at=I;if(_e!==null&&(rt=x.get(_e),at=X,at.setIndex(rt)),z.isMesh)F.wireframe===!0?(ce.setLineWidth(F.wireframeLinewidth*Ft()),at.setMode(L.LINES)):at.setMode(L.TRIANGLES);else if(z.isLine){let Rt=F.linewidth;Rt===void 0&&(Rt=1),ce.setLineWidth(Rt*Ft()),z.isLineSegments?at.setMode(L.LINES):z.isLineLoop?at.setMode(L.LINE_LOOP):at.setMode(L.LINE_STRIP)}else z.isPoints?at.setMode(L.POINTS):z.isSprite&&at.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))at.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Rt=z._multiDrawStarts,Ee=z._multiDrawCounts,Ot=z._multiDrawCount,Ze=_e?x.get(_e).bytesPerElement:1,Zn=Pe.get(F).currentProgram.getUniforms();for(let Ct=0;Ct<Ot;Ct++)Zn.setValue(L,"_gl_DrawID",Ct),at.render(Rt[Ct]/Ze,Ee[Ct])}else if(z.isInstancedMesh)at.renderInstances(Te,mt,z.count);else if(W.isInstancedBufferGeometry){const Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Rt);at.renderInstances(Te,mt,Ee)}else at.render(Te,mt)};function Fi(v,P,W,F){O!==null&&v.isNodeMaterial&&O.setObject(F,v),ut===!0&&Y.setState(v,W,!1),v.transparent===!0&&v.side===Rn&&v.forceSinglePass===!1?(v.side=zt,v.needsUpdate=!0,Oi(v,P,F),v.side=ai,v.needsUpdate=!0,Oi(v,P,F),v.side=Rn):Oi(v,P,F)}this.compile=function(v,P,W=null){W===null&&(W=v),O!==null&&O.renderStart(v,P,W),E=K.get(W),E.init(P),S.push(E),W.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),v!==W&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),kt=this.localClippingEnabled,ut=Y.init(this.clippingPlanes,kt),ut===!0&&Y.setGlobalState(this.clippingPlanes,P),O!==null&&re.render(E.state.shadowsArray,W,P);const F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){const he=ue[be];Fi(he,W,P,z),F.add(he)}else Fi(ue,W,P,z),F.add(ue)}),E=S.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(v,P,W=null){const F=this.compile(v,P,W);return new Promise(z=>{function ue(){if(F.forEach(function(be){const _e=Pe.get(be).currentProgram;(_e===void 0||_e.isReady())&&F.delete(be)}),F.size===0){z(v);return}setTimeout(ue,10)}Qe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Un=null;function uc(v){Un&&Un(v)}function Wr(){$n.stop()}function Xr(){$n.start()}const $n=new Hl;$n.setAnimationLoop(uc),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(v){Un=v,te.setAnimationLoop(v),v===null?$n.stop():$n.start()},te.addEventListener("sessionstart",Wr),te.addEventListener("sessionend",Xr),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(v,P);const W=te.enabled===!0&&te.isPresenting===!0,F=N!==null&&(j===null||W)&&N.begin(R,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,j),E=K.get(v,S.length),E.init(P),E.state.textureUnits=De.getTextureUnits(),S.push(E),st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?dt.setFromArrayCamera(P):ze.setFromProjectionMatrix(st,hn,P.reversedDepth),kt=this.localClippingEnabled,ut=Y.init(this.clippingPlanes,kt),w=oe.get(v,d.length),w.init(),d.push(w),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&ns(be,P,-1/0,R.sortObjects)}ns(v,P,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ne,ot),Ht=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ht&&ye.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),ut===!0&&Y.beginShadows();const z=E.state.shadowsArray;if(re.render(z,v,P),ut===!0&&Y.endShadows(),(F&&N.hasRenderPass())===!1){const be=w.opaque,he=w.transmissive;if(E.setupLights(),P.isArrayCamera){const _e=P.cameras;if(he.length>0)for(let Re=0,Ie=_e.length;Re<Ie;Re++){const We=_e[Re];Kr(be,he,v,We)}Ht&&ye.render(v);for(let Re=0,Ie=_e.length;Re<Ie;Re++){const We=_e[Re];qr(w,v,We,We.viewport)}}else he.length>0&&Kr(be,he,v,P),Ht&&ye.render(v),qr(w,v,P)}j!==null&&B===0&&(De.updateMultisampleRenderTarget(j),De.updateRenderTargetMipmap(j)),F&&N.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),ie.resetDefaultState(),q=-1,ee=null,S.pop(),S.length>0?(E=S[S.length-1],De.setTextureUnits(E.state.textureUnits),ut===!0&&Y.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,O!==null&&O.renderEnd()};function ns(v,P,W,F){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){const be=P.isArrayCamera?dt:ze;if(!v.frustumCulled||v.intersectsFrustum(be)){F&&ft.setFromMatrixPosition(v.matrixWorld).applyMatrix4(st);const he=ne.update(v),_e=v.material;_e.visible&&w.push(v,he,_e,W,ft.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){const be=P.isArrayCamera?dt:ze;if(!v.frustumCulled||v.intersectsFrustum(be)){const he=ne.update(v),_e=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ft.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ft.copy(he.boundingSphere.center)),ft.applyMatrix4(v.matrixWorld).applyMatrix4(st)),Array.isArray(_e)){const Re=he.groups;for(let Ie=0,We=Re.length;Ie<We;Ie++){const Te=Re[Ie],Ge=_e[Te.materialIndex];Ge&&Ge.visible&&w.push(v,he,Ge,W,ft.z,Te,P)}}else _e.visible&&w.push(v,he,_e,W,ft.z,null,P)}}}const ue=v.children;for(let be=0,he=ue.length;be<he;be++)ns(ue[be],P,W,F)}function qr(v,P,W,F){const{opaque:z,transmissive:ue,transparent:be}=v;E.setupLightsView(W),ut===!0&&Y.setGlobalState(R.clippingPlanes,W),F&&ce.viewport(pe.copy(F)),z.length>0&&aa(z,P,W),ue.length>0&&aa(ue,P,W),be.length>0&&aa(be,P,W),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Kr(v,P,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){const Te=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new Sn(1,1,{generateMipmaps:!0,type:Te?yn:Zt,minFilter:Ai,samples:Math.max(4,et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const ue=E.state.transmissionRenderTarget[F.id],be=F.viewport||pe;ue.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const he=R.getRenderTarget(),_e=R.getActiveCubeFace(),Re=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor($),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Ht&&ye.render(W);const Ie=R.toneMapping;R.toneMapping=In;const We=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),ut===!0&&Y.setGlobalState(R.clippingPlanes,F),aa(v,W,F),De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ge=0,mt=P.length;Ge<mt;Ge++){const rt=P[Ge],{object:at,geometry:Rt,material:Ee,group:Ot}=rt;if(Ee.side===Rn&&at.layers.test(F.layers)){const Ze=Ee.side;Ee.side=zt,Ee.needsUpdate=!0,Yr(at,W,F,Rt,Ee,Ot),Ee.side=Ze,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(De.updateMultisampleRenderTarget(ue),De.updateRenderTargetMipmap(ue))}R.setRenderTarget(he,_e,Re),R.setClearColor($,de),We!==void 0&&(F.viewport=We),R.toneMapping=Ie}function aa(v,P,W){const F=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ue=v.length;z<ue;z++){const be=v[z],{object:he,geometry:_e,group:Re}=be;let Ie=be.material;Ie.allowOverride===!0&&F!==null&&(Ie=F),he.layers.test(W.layers)&&Yr(he,P,W,_e,Ie,Re)}}function Yr(v,P,W,F,z,ue){O!==null&&z.isNodeMaterial&&O.setObject(v,z),v.onBeforeRender(R,P,W,F,z,ue),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(R,P,W,F,v,ue),z.transparent===!0&&z.side===Rn&&z.forceSinglePass===!1?(z.side=zt,z.needsUpdate=!0,R.renderBufferDirect(W,P,F,z,v,ue),z.side=ai,z.needsUpdate=!0,R.renderBufferDirect(W,P,F,z,v,ue),z.side=Rn):R.renderBufferDirect(W,P,F,z,v,ue),v.onAfterRender(R,P,W,F,z,ue)}function $r(v){let P=0;for(const W of v)W.texture!==null&&P++;return P}function Oi(v,P,W){P.isScene!==!0&&(P=xt);const F=Pe.get(v),z=E.state.lights,ue=E.state.shadowsArray,be=z.state.version,he=Z.getParameters(v,z.state,ue,P,W,E.state.lightProbeGridArray),_e=Z.getProgramCacheKey(he);let Re=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;const Ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=b.get(v.envMap||F.environment,Ie),F.envMapRotation=F.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Re===void 0&&(v.addEventListener("dispose",ke),Re=new Map,F.programs=Re,F.programVariants=new Map);let We=Re.get(_e);if(We!==void 0){if(F.currentProgram===We&&F.lightsStateVersion===be)return Jr(v,he),We}else he.uniforms=Z.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,W,he),v.onBeforeCompile(he,R),We=Z.acquireProgram(he,_e),Re.set(_e,We),F.uniforms=he.uniforms;const Te=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Te.clippingPlanes=Y.uniform),Jr(v,he),F.needsLights=pc(v),F.lightsStateVersion=be,F.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=$r(E.state.lightProbeGridArray),F.currentProgram=We,F.uniformsList=null,We}function hc(v,P,W,F,z){const ue=Pe.get(v),be=ue.currentProgram.id+","+F+","+z;let he=ue.programVariants.get(be);return he===void 0?(he=Oi(v,P,W),ue.programVariants.set(be,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=F,ue.toneMapping=z),he}function Zr(v){if(v.uniformsList===null){const P=v.currentProgram.getUniforms();v.uniformsList=Ga.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Jr(v,P){const W=Pe.get(v);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function dc(v,P,W,F,z){P.isScene!==!0&&(P=xt),De.resetTextureUnits();const ue=P.fog,be=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,he=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qe.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Re=b.get(F.envMap||be,_e),Ie=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,We=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Te=!!W.morphAttributes.position,Ge=!!W.morphAttributes.normal,mt=!!W.morphAttributes.color;let rt=In;F.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=R.toneMapping);const at=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Rt=at!==void 0?at.length:0,Ee=Pe.get(F),Ot=E.state.lights;if(ut===!0&&(kt===!0||v!==ee)){const lt=v===ee&&F.id===q;Y.setState(F,v,lt)}let Ze=!1,Zn=!1;F.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Ot.state.version||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==Re||F.fog===!0&&Ee.fog!==ue||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Y.numPlanes||Ee.numIntersection!==Y.numIntersection)||Ee.vertexAlphas!==Ie||Ee.vertexTangents!==We||Ee.morphTargets!==Te||Ee.morphNormals!==Ge||Ee.morphColors!==mt||Ee.morphTargetsCount!==Rt||Ee.numLightProbeGrids!==$r(E.state.lightProbeGridArray)?Ze=!0:(Ee.outputColorSpace!==he||Ee.toneMapping!==rt)&&(Zn=!0):(Ze=!0,Ee.__version=F.version);let Ct=Ee.currentProgram;(Ze===!0||Zn===!0)&&(Ct=Zn===!0?hc(F,P,z,he,rt):Oi(F,P,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Ct,Ee));let sa=!1,Fn=!1,Jn=!1;const Ye=Ct.getUniforms(),yt=Ee.uniforms;if(ce.useProgram(Ct.program)&&(sa=!0,Fn=!0,Jn=!0),F.id!==q&&(q=F.id,Fn=!0),sa||ee!==v){ce.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ye.setValue(L,"projectionMatrix",v.projectionMatrix),Ye.setValue(L,"viewMatrix",v.matrixWorldInverse);const vt=Ye.map.cameraPosition;vt!==void 0&&vt.setValue(L,Ut.setFromMatrixPosition(v.matrixWorld)),et.logarithmicDepthBuffer&&Ye.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Ye.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),ee!==v&&(ee=v,Fn=!0,Jn=!0)}if(Ee.needsLights&&(Ot.state.sunShadowMap.length>0&&Ye.setValue(L,"sunShadowMap",Ot.state.sunShadowMap,De),Ot.state.directionalShadowMap.length>0&&Ye.setValue(L,"directionalShadowMap",Ot.state.directionalShadowMap,De),Ot.state.spotShadowMap.length>0&&Ye.setValue(L,"spotShadowMap",Ot.state.spotShadowMap,De),Ot.state.pointShadowMap.length>0&&Ye.setValue(L,"pointShadowMap",Ot.state.pointShadowMap,De)),z.isSkinnedMesh){Ye.setOptional(L,z,"bindMatrix"),Ye.setOptional(L,z,"bindMatrixInverse");const lt=z.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Ye.setValue(L,"boneTexture",lt.boneTexture,De))}z.isBatchedMesh&&(Ye.setOptional(L,z,"batchingTexture"),Ye.setValue(L,"batchingTexture",z._matricesTexture,De),Ye.setOptional(L,z,"batchingIdTexture"),Ye.setValue(L,"batchingIdTexture",z._indirectTexture,De),Ye.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Ye.setValue(L,"batchingColorTexture",z._colorsTexture,De));const an=W.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&A.update(z,W,Ct),(Fn||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,Ye.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(yt.envMapIntensity.value=P.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Bm()),Fn){if(Ye.setValue(L,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&fc(yt,Jn),ue&&F.fog===!0&&se.refreshFogUniforms(yt,ue),se.refreshMaterialUniforms(yt,F,fe,Ce,E.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const lt=T;let vt=0;for(const fn of E.state.lightProbeGridArray)fn.texture!==null&&(lt.textures[vt]=fn.texture,lt.min[vt]=fn.boundingBox.min,lt.max[vt]=fn.boundingBox.max,lt.resolution[vt]=fn.resolution,lt.intensity[vt]=fn.intensity,vt++);for(const fn in lt)lt[fn].length=vt;yt.probesSH.value=lt.textures,yt.probesMin.value=lt.min,yt.probesMax.value=lt.max,yt.probesResolution.value=lt.resolution,yt.probesIntensity.value=lt.intensity}Ga.upload(L,Zr(Ee),yt,De)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ga.upload(L,Zr(Ee),yt,De),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Ye.setValue(L,"center",z.center),Ye.setValue(L,"modelViewMatrix",z.modelViewMatrix),Ye.setValue(L,"normalMatrix",z.normalMatrix),Ye.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){const lt=F.uniformsGroups;for(let vt=0,fn=lt.length;vt<fn;vt++){const Qr=lt[vt];ae.update(Qr,Ct),ae.bind(Qr,Ct)}}return Ct}function fc(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function pc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,W){const F=Pe.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Pe.get(v.texture).__webglTexture=P,Pe.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){const W=Pe.get(v);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,W=0){j=v,J=P,B=W;let F=null,z=!1,ue=!1;if(v){const he=Pe.get(v);if(he.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(L.FRAMEBUFFER,he.__webglFramebuffer),pe.copy(v.viewport),ve.copy(v.scissor),Oe=v.scissorTest,ce.viewport(pe),ce.scissor(ve),ce.setScissorTest(Oe),q=-1;return}else if(he.__webglFramebuffer===void 0)De.setupRenderTarget(v);else if(he.__hasExternalTextures)De.rebindTextures(v,Pe.get(v.texture).__webglTexture,Pe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ie=v.depthTexture;if(he.__boundDepthTexture!==Ie){if(Ie!==null&&Pe.has(Ie)&&(v.width!==Ie.image.width||v.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(v)}}const _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ue=!0);const Re=Pe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Re[P])?F=Re[P][W]:F=Re[P],z=!0):v.samples>0&&De.useMultisampledRTT(v)===!1?F=Pe.get(v).__webglMultisampledFramebuffer:Array.isArray(Re)?F=Re[W]:F=Re,pe.copy(v.viewport),ve.copy(v.scissor),Oe=v.scissorTest}else pe.copy(Le).multiplyScalar(fe).round(),ve.copy($e).multiplyScalar(fe).round(),Oe=nt;if(W!==0&&(F=D),ce.bindFramebuffer(L.FRAMEBUFFER,F)&&ce.drawBuffers(v,F),ce.viewport(pe),ce.scissor(ve),ce.setScissorTest(Oe),z){const he=Pe.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,W)}else if(ue){const he=P;for(let _e=0;_e<v.textures.length;_e++){const Re=Pe.get(v.textures[_e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_e,Re.__webglTexture,W,he)}}else if(v!==null&&W!==0){const he=Pe.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,he.__webglTexture,W)}q=-1};function jr(v){const P=Pe.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=et.textureFormatReadable(v.format),P.__typeReadable=et.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,W,F,z,ue,be,he=0){if(!(v&&v.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),Array.isArray(_e)&&(_e=_e[0]),_e){const Re=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,_e);try{const Ie=v.textures[he],We=Ie.format,Te=Ie.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+he);const Ge=jr(Ie);if(Ge.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-F&&W>=0&&W<=v.height-z&&L.readPixels(P,W,F,z,Q.convert(We),Q.convert(Te),ue)}finally{ce.bindFramebuffer(L.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(v,P,W,F,z,ue,be,he=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),Array.isArray(_e)&&(_e=_e[0]),_e)if(P>=0&&P<=v.width-F&&W>=0&&W<=v.height-z){const Re=ce.getBoundFramebuffer(L.READ_FRAMEBUFFER);ce.bindFramebuffer(L.READ_FRAMEBUFFER,_e);const Ie=v.textures[he],We=Ie.format,Te=Ie.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+he);const Ge=jr(Ie);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),L.readPixels(P,W,F,z,Q.convert(We),Q.convert(Te),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(L.READ_FRAMEBUFFER,Re);const rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jc(L,rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(mt),L.deleteSync(rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,W=0){const F=Math.pow(2,-W),z=Math.floor(v.image.width*F),ue=Math.floor(v.image.height*F),be=P!==null?P.x:0,he=P!==null?P.y:0;De.setTexture2D(v,0),ce.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,be,he,z,ue),ce.unbindTexture()},this.copyTextureToTexture=function(v,P,W=null,F=null,z=0,ue=0){let be,he,_e,Re,Ie,We,Te,Ge,mt;const rt=v.isCompressedTexture?v.mipmaps[ue]:v.image;if(W!==null)be=W.max.x-W.min.x,he=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,Ie=W.min.y,We=W.isBox3?W.min.z:0;else{const Ye=Math.pow(2,-z);be=Math.floor(v.width*Ye),he=Math.floor(v.height*Ye),v.isDataArrayTexture?_e=rt.depth:v.isData3DTexture?_e=Math.floor(rt.depth*Ye):_e=1,Re=0,Ie=0,We=0}F!==null?(Te=F.x,Ge=F.y,mt=F.z):(Te=0,Ge=0,mt=0);const at=Q.convert(P.format),Rt=Q.convert(P.type);let Ee;P.isData3DTexture?(De.setTexture3D(P,0),Ee=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ee=L.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ee=L.TEXTURE_2D),ce.activeTexture(L.TEXTURE0),ce.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ce.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ce.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);const Ot=ce.getParameter(L.UNPACK_ROW_LENGTH),Ze=ce.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=ce.getParameter(L.UNPACK_SKIP_PIXELS),Ct=ce.getParameter(L.UNPACK_SKIP_ROWS),sa=ce.getParameter(L.UNPACK_SKIP_IMAGES);ce.pixelStorei(L.UNPACK_ROW_LENGTH,rt.width),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt.height),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),ce.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,We);const Fn=v.isDataArrayTexture||v.isData3DTexture,Jn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){const Ye=Pe.get(v),yt=Pe.get(P),an=Pe.get(Ye.__renderTarget),lt=Pe.get(yt.__renderTarget);ce.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let vt=0;vt<_e;vt++)Fn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(v).__webglTexture,z,We+vt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,ue,mt+vt)),L.blitFramebuffer(Re,Ie,Re+be,Ie+he,Te,Ge,Te+be,Ge+he,L.DEPTH_BUFFER_BIT,L.NEAREST);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Pe.has(v)){const Ye=Pe.get(v),yt=Pe.get(P);ce.bindFramebuffer(L.READ_FRAMEBUFFER,H),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let an=0;an<_e;an++)Fn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,z,We+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,z),Jn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.__webglTexture,ue,mt+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,ue),z!==0?L.blitFramebuffer(Re,Ie,Re+be,Ie+he,Te,Ge,Te+be,Ge+he,L.COLOR_BUFFER_BIT,L.NEAREST):Jn?L.copyTexSubImage3D(Ee,ue,Te,Ge,mt+an,Re,Ie,be,he):L.copyTexSubImage2D(Ee,ue,Te,Ge,Re,Ie,be,he);ce.bindFramebuffer(L.READ_FRAMEBUFFER,null),ce.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Ee,ue,Te,Ge,mt,be,he,_e,at,Rt,rt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,ue,Te,Ge,mt,rt.width,rt.height,_e,at,rt.data):L.texSubImage3D(Ee,ue,Te,Ge,mt,be,he,_e,at,Rt,rt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,Te,Ge,be,he,at,Rt,rt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,Te,Ge,rt.width,rt.height,at,rt.data):L.texSubImage2D(L.TEXTURE_2D,ue,Te,Ge,be,he,at,Rt,rt);ce.pixelStorei(L.UNPACK_ROW_LENGTH,Ot),ce.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze),ce.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),ce.pixelStorei(L.UNPACK_SKIP_ROWS,Ct),ce.pixelStorei(L.UNPACK_SKIP_IMAGES,sa),ue===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Ee),ce.unbindTexture()},this.initRenderTarget=function(v){Pe.get(v).__webglFramebuffer===void 0&&De.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?De.setTextureCube(v,0):v.isData3DTexture?De.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?De.setTexture2DArray(v,0):De.setTexture2D(v,0),ce.unbindTexture()},this.resetState=function(){J=0,B=0,j=null,ce.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const ec="stasiun-adaptive-v1",Ds={skillLevel:3,stealthStreak:0,carStreak:0,mistakeStreak:0,avgReactionMs:1450,reactionSamples:0,carsClearedTotal:0,runsPlayed:0,runsWon:0,bestLevel:3,lastAdjustment:"steady"};function Gm(){try{const i=JSON.parse(localStorage.getItem(ec)||"null");return!i||typeof i!="object"?{...Ds}:{...Ds,...i,skillLevel:yi(Number(i.skillLevel)||3,1,10)}}catch{return{...Ds}}}function Ti(i){try{localStorage.setItem(ec,JSON.stringify(i))}catch{}}function yi(i,e,t){return Math.max(e,Math.min(t,i))}function Ia(i,e,t){let n=i.skillLevel;e==="ekspres"&&(n=yi(n+2,4,10)),e==="pengamat"&&(n=yi(n-2,1,5));const a=Math.min(2,Math.floor((t-1)/2)),s=yi(n+a*.45,1,10),r={bateraiStabil:i.carStreak>=2,napasPanjang:i.stealthStreak>=3,indraRel:i.carStreak>=4||i.stealthStreak>=5},o=2.95-(s-1)*.17,l=Number((o+(r.indraRel?.55:0)+(e==="pengamat"?.65:0)).toFixed(2)),c=Math.max(6.2,14.5-s*.78),u=Math.max(c+3.5,20.5-s*.95),m=Number((2.6+s*.14).toFixed(2)),h=t===1?1:t<=4?2:s>=6?3:2,g=s>=7?4:s>=4?3:2,_=e==="pengamat"?.08:yi(.1+(s-2)*.06,.08,.55),M=(r.napasPanjang?14:19)+(s-1)*.6,p=r.napasPanjang?28:21;return{effectiveLevel:Math.round(s),entityIntervalSec:[c,u],telegraphSec:l,passDurationSec:m,fusesPerCar:h,tapsPerFuse:g,blackoutChance:_,breathDrainPerSec:M,breathRegenPerSec:p,showExtraHint:i.skillLevel<=3||i.mistakeStreak>=1||e==="pengamat",perks:r}}function nl(i,e){const t={napasPanjang:i.stealthStreak>=3,indraRel:i.carStreak>=4||i.stealthStreak>=5},n=Math.min(20,i.reactionSamples+1),a=Math.round((i.avgReactionMs*i.reactionSamples+yi(e,200,4e3))/n),s={...i,stealthStreak:i.stealthStreak+1,mistakeStreak:0,avgReactionMs:a,reactionSamples:n,lastAdjustment:"steady"};let r=null;s.stealthStreak>=3&&s.stealthStreak%3===0&&e<1550&&s.skillLevel<10&&(s.skillLevel+=1,s.bestLevel=Math.max(s.bestLevel,s.skillLevel),s.lastAdjustment="up",r="up");let o=null;return!t.napasPanjang&&s.stealthStreak>=3?o="Napas Panjang (+35% Tahan Napas)":!t.indraRel&&s.stealthStreak>=5&&(o="Indra Rel (Peringatan Lebih Awal)"),Ti(s),{state:s,event:r,perkUnlocked:o}}function Hm(i,e){const t=i.carStreak>=2,n=i.carStreak>=4||i.stealthStreak>=5,a={...i,carsClearedTotal:i.carsClearedTotal+1,carStreak:e?i.carStreak+1:0,mistakeStreak:e?0:i.mistakeStreak,lastAdjustment:"steady"};let s=null;e&&a.carStreak>=2&&a.carStreak%2===0&&a.skillLevel<10&&(a.skillLevel+=1,a.bestLevel=Math.max(a.bestLevel,a.skillLevel),a.lastAdjustment="up",s="up");let r=null;return!t&&a.carStreak>=2?r="Baterai Stabil (Senter Lebih Terang)":!n&&a.carStreak>=4&&(r="Indra Rel (Peringatan Lebih Awal)"),Ti(a),{state:a,event:s,perkUnlocked:r}}function Is(i,e=!1){const t={...i,stealthStreak:0,carStreak:0,mistakeStreak:i.mistakeStreak+1,lastAdjustment:"steady"};let n=null;return(t.mistakeStreak>=2||e)&&t.skillLevel>1&&(t.skillLevel-=1,t.mistakeStreak=0,t.lastAdjustment="down",n="down"),Ti(t),{state:t,event:n}}class Vm{constructor(){xe(this,"ctx",null);xe(this,"master",null);xe(this,"filter",null);xe(this,"humGain",null);xe(this,"windGain",null);xe(this,"muted",!1);xe(this,"running",!1);xe(this,"clackTimer",0);xe(this,"heartTimer",0)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=14e3,this.filter=n;const a=t.createGain();a.gain.value=this.muted?0:.42,this.master=a,n.connect(a),a.connect(t.destination);const s=t.createOscillator();s.type="sawtooth",s.frequency.value=100;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=180,r.Q.value=4;const o=t.createGain();o.gain.value=.028,s.connect(r),r.connect(o),o.connect(n),s.start(),this.humGain=o;const l=t.sampleRate*2,c=t.createBuffer(1,l,t.sampleRate),u=c.getChannelData(0);let m=0;for(let M=0;M<l;M++){const p=Math.random()*2-1;m=(m+.03*p)/1.03,u[M]=m*3.2}const h=t.createBufferSource();h.buffer=c,h.loop=!0;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=135,g.Q.value=1.2;const _=t.createGain();_.gain.value=.14,h.connect(g),g.connect(_),_.connect(n),h.start(),this.windGain=_,this.running=!0}catch{}}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.06)}isMuted(){return this.muted}update(e,t,n,a,s){if(!this.ctx||!this.running||this.muted)return;const r=this.ctx.currentTime;if(this.filter){const o=a?460:12e3;this.filter.frequency.setTargetAtTime(o,r,.09)}this.humGain&&this.humGain.gain.setTargetAtTime(.014+s*.025,r,.08),this.windGain&&this.windGain.gain.setTargetAtTime(.06+t*.12+n*.08,r,.12),t>.15&&(this.clackTimer-=e*(.7+t*.9),this.clackTimer<=0&&(this.playClack(),this.clackTimer=1.45)),n>.25&&(this.heartTimer-=e,this.heartTimer<=0&&(this.playHeartbeat(n),this.heartTimer=Math.max(.38,1.05-n*.58)))}playClack(){if(!this.ctx||!this.filter)return;const e=this.ctx.currentTime;[0,.16].forEach((t,n)=>{if(!this.ctx||!this.filter)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(n===0?74:62,e+t),a.frequency.exponentialRampToValueAtTime(28,e+t+.09),s.gain.setValueAtTime(.11,e+t),s.gain.exponentialRampToValueAtTime(.001,e+t+.1),a.connect(s),s.connect(this.filter),a.start(e+t),a.stop(e+t+.11)})}playHeartbeat(e){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime;[0,.17].forEach((n,a)=>{if(!this.ctx||!this.master)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(a===0?58:48,t+n),s.frequency.exponentialRampToValueAtTime(26,t+n+.13);const o=(a===0?.24:.16)*Math.min(1,e);r.gain.setValueAtTime(o,t+n),r.gain.exponentialRampToValueAtTime(.001,t+n+.15),s.connect(r),r.connect(this.master),s.start(t+n),s.stop(t+n+.16)})}playWhisperCue(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=.85,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*t),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*Math.sin(l/a.length*Math.PI);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1400,e),r.frequency.exponentialRampToValueAtTime(620,e+t),r.Q.value=6;const o=this.ctx.createGain();o.gain.setValueAtTime(.18,e),o.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(r),r.connect(o),o.connect(this.master),s.start(e)}playFuseClick(e,t){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type=t?"triangle":"square";const r=t?520:240+e*75;a.frequency.setValueAtTime(r,n),a.frequency.exponentialRampToValueAtTime(t?780:r*1.35,n+.08),s.gain.setValueAtTime(t?.18:.12,n),s.gain.exponentialRampToValueAtTime(.001,n+(t?.24:.09)),a.connect(s),s.connect(this.master),a.start(n),a.stop(n+(t?.26:.1))}playSpark(){if(!this.ctx||!this.filter||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.14),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*(1-l/a.length);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=2600;const o=this.ctx.createGain();o.gain.value=.12,s.connect(r),r.connect(o),o.connect(this.filter),s.start(e)}playReliefChime(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime;[392,493.88,587.33].forEach((t,n)=>{if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,e+n*.07),s.gain.setValueAtTime(.11,e+n*.07),s.gain.exponentialRampToValueAtTime(.001,e+n*.07+.55),a.connect(s),s.connect(this.master),a.start(e+n*.07),a.stop(e+n*.07+.58)})}playDoorSlide(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=.45,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*t),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*Math.sin(l/a.length*Math.PI);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(900,e),r.frequency.linearRampToValueAtTime(340,e+t);const o=this.ctx.createGain();o.gain.value=.16,s.connect(r),r.connect(o),o.connect(this.master),s.start(e)}playHitShock(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(34,e+.42),n.gain.setValueAtTime(.32,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.46)}playStep(){if(!this.ctx||!this.filter||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(95+Math.random()*18,e),t.frequency.exponentialRampToValueAtTime(38,e+.06),n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.065),t.connect(n),n.connect(this.filter),t.start(e),t.stop(e+.07)}panOut(e,t){if(!this.ctx||!this.master)return;const n=this.ctx.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,t)),e.connect(n),n.connect(this.master)}playGhostSting(e,t=0){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type=e==="whisper"?"sine":"sawtooth";const r=e==="crawler"?90:e==="hands"?210:e==="hanger"?160:280;a.frequency.setValueAtTime(r,n),a.frequency.exponentialRampToValueAtTime(e==="whisper"?140:48,n+.55),s.gain.setValueAtTime(.22,n),s.gain.exponentialRampToValueAtTime(.001,n+.58),a.connect(s),this.panOut(s,t),a.start(n),a.stop(n+.6),(e==="whisper"||e==="seated")&&this.playWhisperCue(),e==="hands"&&this.playGlassKnock(t)}playGlassKnock(e=0){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;[0,.12,.26].forEach(n=>{if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(420,t+n),a.frequency.exponentialRampToValueAtTime(180,t+n+.08),s.gain.setValueAtTime(.16,t+n),s.gain.exponentialRampToValueAtTime(.001,t+n+.09),a.connect(s),this.panOut(s,e),a.start(t+n),a.stop(t+n+.1)})}playBreathBehind(e=0){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,a=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.7),this.ctx.sampleRate),s=a.getChannelData(0);for(let c=0;c<s.length;c++){const u=Math.sin(c/s.length*Math.PI);s[c]=(Math.random()*2-1)*u*.7}const r=this.ctx.createBufferSource();r.buffer=a;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=700,o.Q.value=2.4;const l=this.ctx.createGain();l.gain.value=.2,r.connect(o),o.connect(l),this.panOut(l,e),r.start(t)}playFuseBuzz(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(118,e),t.frequency.linearRampToValueAtTime(132,e+.18),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.2),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.21)}playPowerClunk(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(70,e),t.frequency.exponentialRampToValueAtTime(28,e+.28),n.gain.setValueAtTime(.34,e),n.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.34),[.08,.16,.24,.32].forEach((a,s)=>{if(!this.ctx||!this.master)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.value=240+s*80,o.gain.setValueAtTime(.12,e+a),o.gain.exponentialRampToValueAtTime(.001,e+a+.1),r.connect(o),o.connect(this.master),r.start(e+a),r.stop(e+a+.11)})}playShockFail(){this.playHitShock(),this.playSpark()}}const tc=[{id:"merah",label:"Merah",hex:"#e24b4b"},{id:"kuning",label:"Kuning",hex:"#e2b13a"},{id:"biru",label:"Biru",hex:"#3aa0e2"},{id:"hijau",label:"Hijau",hex:"#3ad48a"},{id:"putih",label:"Putih",hex:"#e8eef2"}];function il(i){const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function Wm(i,e){return Math.max(2,Math.min(5,e+(i>=4?1:0)))}function Xm(i){return Math.max(10,20-i*1.35)}function qm(i){return i<=2?1:i<=4?2:3}function Km(i,e,t){const n=Wm(e,t),a=il(tc.map(o=>o.id)).slice(0,n),s=Xm(e),r=qm(e);return{fuseId:i,colors:a,tray:il(a),placed:Array.from({length:n},()=>null),timeLeft:s,timeTotal:s,interruptions:r,interruptionLeft:0,nextInterruptAt:s*.62,interruptActive:!1,interruptNeedBreath:!0,status:"playing",failReason:"",selected:null}}function al(i){return tc.find(e=>e.id===i)}const Pi=15984340,Ym=1181708,ea=1708568,$m=328456;function tn(i,e,t,n={}){return new tt({color:i,emissive:e,emissiveIntensity:t,roughness:.78,metalness:.04,...n})}function ia(i,e,t,n=1){const a=new At;a.position.set(0,e,t);const s=new ge(new Tt(.18*n,14,12),tn(Pi,16769732,.95));s.scale.set(.9,1.22,.86),a.add(s);const r=new ji({color:$m}),o=new ji({color:16775400});[-1,1].forEach(m=>{const h=new ge(new Tt(.052*n,8,8),r);h.position.set(m*.06*n,.02*n,.12*n),h.scale.set(1.2,1.45,.7);const g=new ge(new Tt(.018*n,8,8),o);g.position.set(m*.06*n,.018*n,.16*n),a.add(h,g)});const l=new ge(new Tt(.028*n,8,8),r);l.position.set(0,-.07*n,.12*n),l.scale.set(1.4,.7,.5),a.add(l);const c=tn(Ym,2756632,.18),u=new ge(new Tt(.175*n,12,10),c);u.position.set(0,.06*n,-.02*n),u.scale.set(1.05,.85,1.05),a.add(u);for(let m=0;m<9;m++){const h=new ge(new Dt(.02*n,.008*n,.92*n,6),c),g=-.16*n+m*.04*n;h.position.set(g,-.42*n,-.05*n+m%2*.02),h.rotation.z=(m-4)*.06,a.add(h)}return[-1,1].forEach(m=>{const h=new ge(new Ke(.07*n,.85*n,.05*n),c);h.position.set(m*.16*n,-.38*n,.02*n),a.add(h)}),i.add(a),a}function nc(i,e=1){const t=new ge(new Dt(.16,.34,1.15*e,10),tn(ea,3810352,.28));t.position.y=.62*e,i.add(t);const n=new ge(new Tt(.22,10,8),tn(ea,3810352,.22));n.scale.set(1.25,.5,.7),n.position.y=1.18*e,i.add(n),[-1,1].forEach(a=>{const s=new ge(new Dt(.035,.028,.72,7),tn(Pi,12298384,.35));s.position.set(a*.26,.82*e,.04),s.rotation.z=a*.18,i.add(s)})}function ic(){const i=new At;nc(i,1.08),ia(i,1.52,.04,1.08);const e=new Dn(16770760,2.6,5.4);return e.position.set(0,1.55,.35),i.add(e),i.scale.setScalar(1.22),i}function Zm(){const i=new At,e=new ge(new Dt(.18,.3,.62,10),tn(ea,3810352,.3));e.position.y=.52,i.add(e);const t=new ge(new Ke(.42,.12,.38),tn(ea,2758688,.2));t.position.set(0,.28,.12),i.add(t);const n=ia(i,1.08,.06,1.05);n.name="head";const a=new Dn(16769216,2.4,4.6);return a.position.set(0,1.1,.3),i.add(a),i.scale.setScalar(1.18),i}function Jm(){const i=new At;nc(i,.95),ia(i,1.42,.02,1.12),[-1,1].forEach(t=>{const n=new ge(new Dt(.03,.026,.55,7),tn(Pi,13350810,.4));n.position.set(t*.12,1.72,0),n.rotation.z=t*.15,i.add(n);const a=new ge(new Tt(.05,8,8),tn(Pi,14206120,.45));a.position.set(t*.16,1.98,0),i.add(a)});const e=new Dn(16767152,2.5,4.8);return e.position.set(0,1.5,.3),i.add(e),i.scale.setScalar(1.16),i}function jm(){const i=new At,e=new ge(new Dt(.14,.18,.7,8),tn(ea,3810352,.3));e.rotation.z=Math.PI/2,e.position.set(0,.16,0),i.add(e);const t=ia(i,.2,.38,.95);t.rotation.x=-.4,[-1,1].forEach(a=>{const s=new ge(new Dt(.03,.024,.42,6),tn(Pi,13350810,.4));s.rotation.z=Math.PI/2,s.position.set(a*.28,.1,.22),i.add(s)});const n=new Dn(16765096,2.3,4.2);return n.position.set(0,.35,.4),i.add(n),i.scale.setScalar(1.28),i}function Qm(){const i=new At,e=tn(Pi,14205604,.7);[-1,1].forEach(a=>{const s=new ge(new Ke(.16,.2,.04),e);s.position.set(a*.16,0,0),i.add(s);for(let r=0;r<4;r++){const o=new ge(new Dt(.016,.012,.16,6),e);o.position.set(a*.16-.05+r*.034,.16,.01),i.add(o)}});const t=ia(i,-.02,-.08,.85);t.position.z=-.12;const n=new Dn(16771276,2.2,3.6);return n.position.set(0,0,.25),i.add(n),i.scale.setScalar(1.35),i}function eg(){const i=ic();return i.scale.setScalar(.92),i}function tg(i){return i==="seated"?Zm():i==="hanger"?Jm():i==="crawler"?jm():i==="hands"?Qm():i==="windowRunner"?eg():ic()}const sl=["endFigure","seated","windowRunner","hands","hanger","flickerCloser","crawler","whisper"];function ac(i){return Math.min(9,3+i)}function ng(i){const e=ac(i),t=[];for(let n=0;n<e;n++)t.push(sl[(n+i-1)%sl.length]);return t.includes("endFigure")||(t[0]="endFigure"),i>=2&&!t.includes("seated")&&(t[1]="seated"),i>=3&&!t.includes("hands")&&(t[2]="hands"),i>=4&&!t.includes("hanger")&&(t[3]="hanger"),i>=5&&!t.includes("crawler")&&(t[4]="crawler"),i>=6&&!t.includes("flickerCloser")&&(t[5]="flickerCloser"),t}function Ns(i,e){return e?i==="hands"?"TANGAN DI KACA — TAHAN NAPAS & MATIKAN SENTER!":i==="crawler"?"SESUATU MERAYAP DI BAWAH KURSI — TAHAN NAPAS!":i==="flickerCloser"?"SOSOK MAKIN DEKAT — TAHAN NAPAS!":i==="hanger"?"SOSOK DI PEGANGAN — TAHAN NAPAS!":"SOSOK DEKAT — TAHAN NAPAS!":i==="endFigure"?"SOSOK DI UJUNG GERBONG":i==="seated"?"PENUMPANG DI KURSI...":i==="windowRunner"?"BAYANGAN LARI DI LUAR JENDELA":i==="whisper"?"BISIKAN DI TELINGA":i==="hands"?"TANGAN MENEKAN KACA":i==="hanger"?"SOSOK BERGANTUNG DI PEGANGAN":i==="crawler"?"GERAKAN DI BAWAH KURSI":i==="flickerCloser"?"LAMPU BERKEDIP — SOSOK MAJU":"ADA YANG MENGINTAI"}function ig(i,e,t){const n=tg(i),a=e%2===0?-1:1,s=7.4-e*(14.2/Math.max(1,ac(t)-.2)),r=i==="hands"||i==="crawler"||i==="flickerCloser"||i==="hanger"||t>=4&&i==="seated";i==="endFigure"?(n.position.set(.08,0,-8.2),n.rotation.y=0):i==="seated"?(n.position.set(a*.92,.2,s),n.rotation.y=a===1?-1.15:1.15):i==="windowRunner"?(n.position.set(a*1.85,.15,s+3),n.rotation.y=a===1?-Math.PI/2:Math.PI/2):i==="hands"?(n.position.set(a*1.42,1.48,s),n.rotation.y=a===1?-Math.PI/2:Math.PI/2):i==="hanger"?(n.position.set(a*.28,.18,s),n.rotation.y=a>0?-.25:.25):i==="crawler"?(n.position.set(a*.72,.02,s),n.rotation.y=a===1?-1.2:1.2):i==="flickerCloser"?(n.position.set(.08,0,s-5.2),n.rotation.y=0):(n.position.set(a*.72,0,s),n.rotation.y=a>0?-.6:.6),n.visible=i==="endFigure";const o=n.getObjectByName("head")??n.children.find(l=>l instanceof At)??null;return{id:`${t}-${e}-${i}`,kind:i,group:n,head:o,triggerZ:s,side:a,requiresBreath:r,started:i==="endFigure",done:!1,hitArmed:!1,timer:0,duration:i==="windowRunner"?2.4:i==="flickerCloser"?4.6:3.2,flickerStep:0,baseZ:n.position.z,stingPlayed:!1}}function ag(i,e){return ng(e).map((n,a)=>{const s=ig(n,a,e);return i.add(s.group),s})}function sg(i,e,t,n,a,s){let r=!1,o=!1,l=!1;if(!i.started&&t<i.triggerZ+2.4&&(i.started=!0,i.group.visible=!0,i.timer=i.duration,r=!0),!i.started||i.done)return{justStarted:r,shouldHit:o,justFinished:l};i.timer-=e;const c=i.duration-i.timer;if(i.kind==="endFigure")i.group.position.y=Math.sin(c*2.2)*.02,a&&s&&t<i.group.position.z+8.5&&c>1.1&&(i.group.visible=!1,i.done=!0,l=!0);else if(i.kind==="seated"){if(i.head){const u=s?.85:.15;i.head.rotation.y+=(u*i.side-i.head.rotation.y)*Math.min(1,e*3.2)}i.timer<=0&&t<i.triggerZ-2.2&&(i.done=!0,i.group.visible=!1,l=!0)}else if(i.kind==="windowRunner"){const u=Math.min(1,c/i.duration);i.group.position.z=i.triggerZ+3.4-u*8.2,i.group.position.y=.2+Math.abs(Math.sin(c*10))*.05,u>=1&&(i.done=!0,i.group.visible=!1,l=!0)}else if(i.kind==="hands"){i.group.position.z=t-1.6;const u=.04+Math.sin(c*8)*.03;i.group.position.x=i.side*(1.5-u),i.timer<=0&&(i.done=!0,i.group.visible=!1,l=!0)}else if(i.kind==="hanger")i.group.rotation.z=Math.sin(c*3.4)*.18,i.group.position.y=.22+Math.sin(c*2.6)*.04,i.timer<=0&&(i.done=!0,i.group.visible=!1,l=!0);else if(i.kind==="crawler"){const u=Math.min(1,c/1.4);i.group.position.x=i.side*(1.15-u*.55),i.group.position.z=i.triggerZ+Math.sin(c*6)*.08,i.timer<=0&&(i.done=!0,i.group.visible=!1,l=!0)}else if(i.kind==="flickerCloser"){const u=Math.min(4,Math.floor(c/.9));i.flickerStep=u,i.group.position.z=i.baseZ+u*1.15,i.group.visible=Math.sin(c*18)>-.35,i.timer<=0&&(i.done=!0,i.group.visible=!1,l=!0)}else i.kind==="whisper"&&(i.group.position.z=t-1.1,i.group.position.x=i.side*.7,i.group.visible=!0,i.timer<=0&&(i.done=!0,i.group.visible=!1,l=!0));return i.requiresBreath&&i.started&&!i.done&&!n&&(i.hitArmed=!0,c>.55&&(o=!0)),{justStarted:r,shouldHit:o,justFinished:l}}function ki(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function Ui(i,e=1,t=1){const n=new Ul(i);return n.colorSpace=Vt,n.wrapS=$i,n.wrapT=$i,n.repeat.set(e,t),n}function rg(){const[i,e]=ki(512,512);e.fillStyle="#182026",e.fillRect(0,0,512,512);for(let t=0;t<512;t+=32)e.fillStyle=t%64===0?"#1b252c":"#151c22",e.fillRect(0,t,512,30),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(0,t+30,512,2);e.fillStyle="rgba(180,210,220,0.06)";for(let t=16;t<512;t+=32)for(let n=16;n<512;n+=32)e.beginPath(),e.arc(t,n,4,0,Math.PI*2),e.fill();for(let t=0;t<60;t++)e.fillStyle=t%2===0?"rgba(5,10,14,0.18)":"rgba(120,185,180,0.04)",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,18+Math.random()*44,10+Math.random()*28,0,0,Math.PI*2),e.fill();e.fillStyle="#c9952b",e.fillRect(8,0,14,512),e.fillRect(490,0,14,512),e.fillStyle="#182026";for(let t=0;t<512;t+=32)e.fillRect(8,t,14,8),e.fillRect(490,t,14,8);return Ui(i,1,7)}function og(){const[i,e]=ki(512,512),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#24333b"),t.addColorStop(.55,"#1b272e"),t.addColorStop(1,"#131b20"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let n=0;n<512;n+=2)e.fillStyle=n%4===0?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.04)",e.fillRect(0,n,512,1);e.strokeStyle="rgba(0,0,0,0.45)",e.lineWidth=3,e.strokeRect(4,4,248,504),e.strokeRect(260,4,248,504),e.fillStyle="#2b5e63",e.fillRect(0,295,512,18),e.fillStyle="#d9923b",e.fillRect(0,315,512,6);for(let n=0;n<14;n++){const a=Math.random()*512,s=40+Math.random()*140,r=e.createLinearGradient(a,0,a,s);r.addColorStop(0,"rgba(85,48,26,0.22)"),r.addColorStop(1,"rgba(85,48,26,0)"),e.fillStyle=r,e.fillRect(a,30+Math.random()*260,4+Math.random()*8,s)}return Ui(i,5,1)}function lg(){const[i,e]=ki(512,512);e.fillStyle="#0a0e12",e.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)e.fillStyle="#151d24",e.fillRect(t,0,14,512),e.fillStyle="#070a0d",e.fillRect(t+14,0,6,512);return e.fillStyle="#1d2730",e.fillRect(0,180,512,10),e.fillRect(0,205,512,6),e.fillRect(0,340,512,12),Ui(i,10,1)}function cg(i){const[e,t]=ki(512,128);t.fillStyle="#0a1116",t.fillRect(0,0,512,128),t.strokeStyle="#48747a",t.lineWidth=4,t.strokeRect(4,4,504,120),t.fillStyle="#88d9c8",t.font="bold 18px monospace",t.fillText("JALUR TENGAH MALAM · 00:00",22,32);const n=["KOTA LAMA","TEROWONGAN 0","BARAT","PERON SUNYI","GUDANG REL","TERAKHIR"];return t.strokeStyle="#35585e",t.lineWidth=5,t.beginPath(),t.moveTo(42,74),t.lineTo(470,74),t.stroke(),n.forEach((a,s)=>{const r=42+s*85.6,o=s+1<i,l=s+1===i;t.beginPath(),t.arc(r,74,l?10:7,0,Math.PI*2),t.fillStyle=l?"#ff9d3b":o?"#52c49b":"#22363d",t.fill(),t.strokeStyle="#d9f2ec",t.lineWidth=2,t.stroke(),t.fillStyle=l?"#ffd28a":"#9db8bc",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText(a,r,105)}),t.textAlign="left",Ui(e,1,1)}function ug(i){const[e,t]=ki(256,360),n=i===0?"#18242a":i===1?"#241918":"#16201f";t.fillStyle=n,t.fillRect(0,0,256,360),t.strokeStyle=i===1?"#d46348":"#7ec4b4",t.lineWidth=6,t.strokeRect(10,10,236,340),t.textAlign="center",t.fillStyle=i===1?"#ff9d3b":"#9de3d2",t.font="bold 20px monospace";const a=["PERINGATAN","KERETA 00:00","PROTOKOL REL"];return t.fillText(a[i%3],128,58),t.strokeStyle="#e8f0ec",t.lineWidth=3,i===0?(t.beginPath(),t.ellipse(128,155,62,34,0,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(128,155,16,0,Math.PI*2),t.fillStyle="#ff9d3b",t.fill()):i===1?(t.strokeRect(72,112,112,82),t.fillStyle="#c8453a",t.fillRect(88,128,34,34),t.fillRect(134,128,34,34)):(t.beginPath(),t.moveTo(128,105),t.lineTo(175,195),t.lineTo(81,195),t.closePath(),t.stroke(),t.fillStyle="#ff9d3b",t.font="bold 44px sans-serif",t.fillText("!",128,182)),t.fillStyle="#d9e4e2",t.font="bold 16px sans-serif",(i===0?["JANGAN TATAP","JENDELA SAAT","LAMPU BERKEDIP"]:i===1?["MATIKAN SENTER","& TAHAN NAPAS","SAAT SOSOK LEWAT"]:["PERBAIKI SEKRING","UNTUK MEMBUKA","PINTU GERBONG"]).forEach((r,o)=>t.fillText(r,128,245+o*26)),Ui(e,1,1)}function hg(i){const[e,t]=ki(512,128);return t.fillStyle="#0e1920",t.fillRect(0,0,512,128),t.fillStyle="#d48a2e",t.fillRect(0,0,512,14),t.fillRect(0,114,512,14),t.fillStyle="#e8f2ef",t.font="bold 36px monospace",t.textAlign="center",t.fillText(i.toUpperCase(),256,76),Ui(e,1,1)}const ii=["Stasiun Kota Lama","Terowongan 0","Persimpangan Barat","Peron Sunyi","Gudang Rel","Stasiun Terakhir"];function dg(){const i=document.createElement("canvas");i.width=128,i.height=32;const e=i.getContext("2d");e.fillStyle="#d9922b",e.fillRect(0,0,128,32),e.fillStyle="#14181c";for(let n=-32;n<160;n+=24)e.beginPath(),e.moveTo(n,32),e.lineTo(n+12,32),e.lineTo(n+28,0),e.lineTo(n+16,0),e.closePath(),e.fill();const t=new Ul(i);return t.colorSpace=Vt,t}function fg(i,e,t){const n=new At,a=[],s=I=>(a.push(I),I),r=24,o=1.65,l=2.75,c=s(rg()),u=s(og()),m=s(lg()),h=s(cg(i)),g=s(hg(ii[(i-1)%ii.length])),_=s(dg()),M=s(new tt({map:c,roughness:.52,metalness:.22})),p=s(new tt({map:u,roughness:.48,metalness:.38})),f=s(new tt({color:1911603,roughness:.42,metalness:.65})),y=s(new tt({color:11979988,roughness:.22,metalness:.88})),C=s(new tt({color:i%2===0?5383473:1920340,roughness:.78,metalness:.08})),T=s(new tt({color:1255475,roughness:.14,metalness:.25,transparent:!0,opacity:.24})),w=new ge(s(new Qt(o*2,r)),M);w.rotation.x=-Math.PI/2,n.add(w);const E=s(new tt({color:5879976,emissive:2914414,emissiveIntensity:.65}));[-.58,.58].forEach(I=>{const X=new ge(s(new Qt(.035,r-3)),E);X.rotation.x=-Math.PI/2,X.position.set(I,.004,0),n.add(X)});const d=s(new tt({color:2372668,roughness:.55,metalness:.28})),S=new ge(s(new Qt(o*2,r)),d);S.rotation.x=Math.PI/2,S.position.y=l,n.add(S);for(let I=-10.5;I<=10.5;I+=3){const X=new ge(s(new Ke(o*2,.09,.14)),f);X.position.set(0,l-.04,I),n.add(X)}const N=s(new tt({color:16761200,emissive:16749358,emissiveIntensity:1.5}));[-1,1].forEach(I=>{const X=I*o,Q=new ge(s(new Ke(.12,1.02,r)),p);Q.position.set(X,.51,0),n.add(Q);const ie=new ge(s(new Ke(.12,.68,r)),p);ie.position.set(X,l-.34,0),n.add(ie);const ae=new ge(s(new Ke(.16,.05,r-.4)),y);ae.position.set(X-I*.03,1.03,0),n.add(ae);for(let we=-11.5;we<=11.5;we+=3.83){const Se=new ge(s(new Ke(.18,1.15,.62)),f);if(Se.position.set(X-I*.03,1.56,we),n.add(Se),Math.abs(we)<9){const le=new ge(s(new Ke(.05,.14,.07)),N);le.position.set(X-I*.12,2.02,we),n.add(le)}}const Ae=new ge(s(new Qt(r-1,1.08)),T);Ae.position.set(X-I*.02,1.56,0),Ae.rotation.y=I===1?-Math.PI/2:Math.PI/2,n.add(Ae),[-6.6,0,6.6].forEach(we=>{const Se=new ge(s(new Ke(.52,.44,4.4)),C);Se.position.set(X-I*.31,.22,we),n.add(Se);const le=new ge(s(new Ke(.12,.54,4.4)),C);le.position.set(X-I*.11,.67,we),n.add(le),[-2.15,2.15].forEach(ke=>{const it=new ge(s(new Ke(.46,.04,.06)),y);it.position.set(X-I*.31,.56,we+ke),n.add(it)})});const te=new ge(s(new Dt(.022,.022,r-2,8)),y);te.rotation.x=Math.PI/2,te.position.set(I*.86,2.28,0),n.add(te)});const R=[],k=s(new tt({color:2965319,roughness:.6})),O=s(new tt({color:14477542,roughness:.35,metalness:.25}));[-1,1].forEach(I=>{for(let X=-8.5;X<=8.5;X+=2.35){const Q=new At;Q.position.set(I*.86,2.28,X);const ie=new ge(s(new Ke(.032,.27,.016)),k);ie.position.y=-.135;const ae=new ge(s(new Ur(.072,.015,6,14)),O);ae.position.y=-.31,ae.rotation.y=Math.PI/2,Q.add(ie,ae),n.add(Q),R.push(Q)}});for(let I=-7.5;I<=7.5;I+=5)[-.95,.95].forEach(X=>{const Q=new ge(s(new Dt(.028,.028,l,10)),y);Q.position.set(X,l/2,I),n.add(Q)});for(let I=0;I<3;I++){const X=s(ug(I)),Q=s(new tt({map:X,roughness:.45,emissive:1451046,emissiveMap:X,emissiveIntensity:.35})),ie=new ge(s(new Qt(.46,.64)),Q),ae=I%2===0?-1:1;ie.position.set(ae*(o-.13),1.58,-7.65+I*7.66),ie.rotation.y=ae===1?-Math.PI/2:Math.PI/2,n.add(ie)}const D=s(new tt({map:h,emissive:5413262,emissiveMap:h,emissiveIntensity:1.05})),H=new ge(s(new Qt(1.85,.44)),D);H.position.set(0,2.38,-11.71),n.add(H);const V=new ge(s(new Ke(o*2,l,.25)),f);V.position.set(0,l/2,11.85),n.add(V);const J=-11.65,B=new ge(s(new Ke(1.05,l,.25)),f);B.position.set(-1.15,l/2,-11.85);const j=new ge(s(new Ke(1.05,l,.25)),f);j.position.set(1.15,l/2,-11.85);const q=new ge(s(new Ke(1.3,.65,.25)),f);q.position.set(0,l-.32,-11.85),n.add(B,j,q);const ee=s(new tt({color:3097421,roughness:.38,metalness:.62})),pe=new ge(s(new Ke(.62,2.1,.09)),ee);pe.position.set(-.31,1.05,-11.78);const ve=new ge(s(new Ke(.62,2.1,.09)),ee);ve.position.set(.31,1.05,-11.78),n.add(pe,ve);const Oe=s(new tt({color:15221571,emissive:15221571,emissiveIntensity:1.9})),$=new ge(s(new Ke(.76,.09,.08)),Oe);$.position.set(0,2.12,-11.7),n.add($);const de=new Dn(15221571,1.8,6.5);de.position.set(0,2.05,-11.2),n.add(de);const Me=[];for(let I=0;I<5;I++){const X=-8.6+I*4.3,Q=new ge(s(new Ke(.44,.08,1.7)),f);Q.position.set(0,l-.04,X),n.add(Q);const ie=s(new tt({color:14286838,emissive:10152154,emissiveIntensity:1.45})),ae=new ge(s(new Ke(.24,.04,1.55)),ie);ae.position.set(0,l-.08,X),n.add(ae);const Ae=new Dn(10414809,3.3,11.5,1.5);Ae.position.set(0,l-.25,X),n.add(Ae),Me.push({tubeMat:ie,light:Ae,baseIntensity:3.3})}const Ce=s(new tt({map:_,roughness:.45})),fe=[[-1,3.83],[1,-3.83],[-1,-7.66]],Ne=[];for(let I=0;I<e;I++){const[X,Q]=fe[I%fe.length],ie=new At,ae=X*(o-.13);ie.position.set(ae,1.4,Q),ie.rotation.y=X===1?-Math.PI/2:Math.PI/2;const Ae=new ge(s(new Ke(.42,.54,.12)),f);ie.add(Ae);const te=new ge(s(new Qt(.38,.065)),Ce);te.position.set(0,.21,.064),ie.add(te);const we=new ge(s(new Ke(.34,.34,.03)),s(new tt({color:725526,roughness:.75})));we.position.set(0,-.02,.055),ie.add(we);const Se=[];for(let wt=0;wt<3;wt++){const Fi=new ge(s(new Ke(.035,.14,.02)),y);Fi.position.set(-.095+wt*.095,-.03,.072),ie.add(Fi);const Un=new ge(s(new Ke(.044,.09,.045)),s(new tt({color:15900472,emissive:9193997,emissiveIntensity:.75,metalness:.35})));Un.position.set(-.095+wt*.095,-.04,.088),Un.rotation.x=.5,ie.add(Un),Se.push(Un)}const le=s(new tt({color:16749619,emissive:16740378,emissiveIntensity:2.1})),ke=new ge(s(new Tt(.046,12,12)),le);ke.position.set(0,.32,.05),ie.add(ke);const it=new Dn(16745515,2.1,4.8);it.position.set(0,.25,.38),ie.add(it),n.add(ie),Ne.push({id:I+1,group:ie,position:new G(ae,1.4,Q),beacon:ke,beaconMat:le,beaconLight:it,levers:Se,repaired:!1,progress:0,requiredTaps:t,sparkTimer:Math.random()*1.4})}const ot=new At,Le=s(new tt({map:m,roughness:.88,side:zt})),$e=new ge(s(new Ke(9.4,5.2,80)),Le);$e.position.set(0,1.8,0),ot.add($e);const nt=[],ze=s(new tt({color:16765058,emissive:16752435,emissiveIntensity:2.4}));for(let I=-34;I<=34;I+=10)[-4.3,4.3].forEach(X=>{const Q=new ge(s(new Ke(.18,.34,.72)),ze);Q.position.set(X,2.25,I),ot.add(Q),nt.push(Q)});n.add(ot);const dt=new At,ut=s(new tt({color:1780531,roughness:.85})),kt=new ge(s(new Ke(3.2,.8,28)),ut);kt.position.set(3.45,.25,0),dt.add(kt);const st=s(new tt({map:g,emissive:7034416,emissiveMap:g,emissiveIntensity:1})),Ut=new ge(s(new Qt(3.2,.8)),st);Ut.position.set(4.15,2.1,-2),Ut.rotation.y=-Math.PI/2,dt.add(Ut),dt.visible=!1,n.add(dt);const ft=new At,xt=s(new tt({color:1708568,emissive:3810352,emissiveIntensity:.42,roughness:.85,transparent:!0,opacity:.98})),Ht=s(new tt({color:15786188,emissive:13218970,emissiveIntensity:.62,roughness:.72})),Ft=new ge(s(new Dt(.16,.36,1.62,12)),xt);Ft.position.y=.92;const L=new ge(s(new Tt(.28,12,10)),xt);L.scale.set(1.2,.55,.75),L.position.y=1.65;const Et=new ge(s(new Tt(.17,14,14)),Ht);Et.scale.set(.76,1.32,.85),Et.position.set(.02,1.95,.03),Et.rotation.z=-.14;const Qe=new ge(s(new Dt(.048,.032,1.12,8)),xt);Qe.position.set(-.31,1.12,.08),Qe.rotation.z=.16;const et=new ge(s(new Dt(.048,.032,1.12,8)),xt);et.position.set(.31,1.12,.08),et.rotation.z=-.16;const ce=s(new ji({color:329995})),pt=s(new ji({color:16773584})),Pe=new ge(s(new Tt(.046,8,8)),ce);Pe.position.set(-.05,1.98,.15),Pe.scale.set(1.1,1.35,.7);const De=new ge(s(new Tt(.046,8,8)),ce);De.position.set(.06,1.96,.15),De.scale.set(1.1,1.35,.7);const b=new ge(s(new Tt(.016,8,8)),pt);b.position.set(-.05,1.98,.185);const x=new ge(s(new Tt(.016,8,8)),pt);x.position.set(.06,1.96,.185);const U=s(new tt({color:1181708,emissive:2756632,emissiveIntensity:.2,roughness:.9})),ne=new ge(s(new Tt(.19,12,10)),U);ne.position.set(.02,2.08,-.01),ne.scale.set(1.05,.8,1.05);const Z=[];for(let I=0;I<8;I++){const X=new ge(s(new Dt(.02,.008,.78,6)),U);X.position.set(-.14+I*.04,1.62,-.06),Z.push(X)}const se=new Dn(16769732,2.1,5.2);se.position.set(0,1.9,.45),ft.add(Ft,L,Et,Qe,et,Pe,De,b,x,ne,...Z,se),ft.visible=!1,n.add(ft);const oe=36,K=new Float32Array(oe*3),Y=new Float32Array(oe*3);for(let I=0;I<oe;I++)K[I*3+1]=-99;const re=s(new nn);re.setAttribute("position",new Xn(K,3));const ye=s(new Nl({color:16764016,size:.06,transparent:!0,opacity:.92})),A=new wu(re,ye);return n.add(A),{root:n,straps:R,ceilingLights:Me,fuseBoxes:Ne,doorLeft:pe,doorRight:ve,doorLedMat:Oe,doorLight:de,doorZ:J,tunnelGroup:ot,tunnelLamps:nt,platformGroup:dt,entity:{group:ft,eyes:[b,x],bodyMat:xt},sparks:A,sparkVelocities:Y,dispose:()=>{a.forEach(I=>I.dispose())}}}class pg{constructor(e,t,n){xe(this,"canvas");xe(this,"renderer");xe(this,"scene");xe(this,"camera");xe(this,"flashlight");xe(this,"flashTarget");xe(this,"world",null);xe(this,"audio",new Vm);xe(this,"screen","title");xe(this,"mode","rute");xe(this,"carIndex",1);xe(this,"totalCars",6);xe(this,"lives",3);xe(this,"maxLives",3);xe(this,"carHitTaken",!1);xe(this,"stealthDodges",0);xe(this,"adaptive",Gm());xe(this,"params",Ia(this.adaptive,"rute",1));xe(this,"playerZ",9.4);xe(this,"playerX",0);xe(this,"yaw",0);xe(this,"pitch",-.02);xe(this,"walking",!1);xe(this,"walkingBack",!1);xe(this,"holdingBreath",!1);xe(this,"breath",100);xe(this,"breathExhausted",!1);xe(this,"stepAccum",0);xe(this,"entityPhase","idle");xe(this,"entityKind","window");xe(this,"entitySide",1);xe(this,"entityTimer",9);xe(this,"telegraphStartedAt",0);xe(this,"reactionCapturedMs",null);xe(this,"exposedTime",0);xe(this,"graceTimer",0);xe(this,"blackoutTimer",0);xe(this,"shakeTime",0);xe(this,"doorOpenAnim",0);xe(this,"transitioning",!1);xe(this,"toast",null);xe(this,"toastTimer",0);xe(this,"ghosts",[]);xe(this,"fusePuzzle",null);xe(this,"powerOnTimer",0);xe(this,"powerGhost",null);xe(this,"fuseBuzzTimer",0);xe(this,"ghostHint",null);xe(this,"debugHoldGhost",!1);xe(this,"dragging",!1);xe(this,"lastPtrX",0);xe(this,"lastPtrY",0);xe(this,"activePtrId",null);xe(this,"clock",new Gu);xe(this,"elapsed",0);xe(this,"onHud");xe(this,"onFinish");xe(this,"lastHudPush",0);xe(this,"loop",()=>{requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta());this.elapsed+=e,this.updateWorld(e),this.renderer.render(this.scene,this.camera),this.elapsed-this.lastHudPush>.09&&this.pushHud(!1)});this.canvas=e,this.onHud=t,this.onFinish=n,this.renderer=new zm({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Tr,this.renderer.toneMappingExposure=1.3,this.scene=new gu,this.scene.background=new Ve(330512),this.scene.fog=new Nr(396563,.036),this.camera=new $t(68,window.innerWidth/window.innerHeight,.1,70),this.scene.add(this.camera);const a=new ku(7317160,1450537,1.05);this.scene.add(a),this.flashlight=new Fu(16773590,6.2,24,Math.PI/4.8,.5,1.2),this.flashTarget=new Gt,this.scene.add(this.flashlight),this.scene.add(this.flashTarget),this.flashlight.target=this.flashTarget,this.loadCar(1),this.bindEvents(),this.pushHud(!0),this.loop()}loadCar(e){this.world&&(this.scene.remove(this.world.root),this.world.dispose()),this.carIndex=e,this.carHitTaken=!1,this.params=Ia(this.adaptive,this.mode,e),this.world=fg(e,this.params.fusesPerCar,this.params.tapsPerFuse),this.scene.add(this.world.root),this.ghosts=ag(this.world.root,e),this.fusePuzzle=null,this.powerOnTimer=0,this.ghostHint=null,this.debugHoldGhost=!1,this.powerGhost&&(this.scene.remove(this.powerGhost),this.powerGhost=null),this.playerZ=9.4,this.playerX=0,this.yaw=0,this.pitch=-.02,this.doorOpenAnim=0,this.entityPhase="idle",this.exposedTime=0,this.graceTimer=1.2;const[t,n]=this.params.entityIntervalSec;this.entityTimer=t+Math.random()*(n-t)*.6,this.world.platformGroup&&(this.world.platformGroup.visible=e%2===0)}startGame(e){this.audio.init(),this.mode=e,this.screen="playing",this.lives=this.maxLives,this.breath=100,this.breathExhausted=!1,this.stealthDodges=0,this.holdingBreath=!1,this.walking=!1,this.adaptive.runsPlayed+=1,Ti(this.adaptive),this.loadCar(1),this.showToast(`Gerbong 1 · ${ii[0]}`,"info"),this.pushHud(!0)}returnToTitle(){this.screen="title",this.walking=!1,this.holdingBreath=!1,this.loadCar(1),this.pushHud(!0)}setWalking(e){this.screen!=="playing"||this.fusePuzzle||(this.audio.init(),this.walking=e,e&&this.holdingBreath&&(this.holdingBreath=!1))}setHoldingBreath(e){this.screen==="playing"&&(this.audio.init(),!(e&&this.breathExhausted)&&(e&&!this.holdingBreath&&this.entityPhase==="telegraph"&&this.reactionCapturedMs===null&&(this.reactionCapturedMs=performance.now()-this.telegraphStartedAt),this.holdingBreath=e,e&&(this.walking=!1)))}toggleMute(){const e=!this.audio.isMuted();return this.audio.setMuted(e),this.pushHud(!0),e}triggerAction(){if(this.screen!=="playing"||!this.world||this.transitioning||(this.audio.init(),this.fusePuzzle))return;const e=this.findNearestFuse();if(e&&!e.repaired){this.openFusePuzzle(e);return}this.isNearDoor()&&this.allFusesRepaired()&&this.advanceCar()}advanceCar(){if(this.transitioning)return;this.transitioning=!0,this.audio.playDoorSlide();const e=document.getElementById("fade");e&&e.classList.add("on");const t=Hm(this.adaptive,!this.carHitTaken);this.adaptive=t.state,t.event==="up"?this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`,"up"):t.perkUnlocked&&this.showToast(`⚡ PERK AKTIF: ${t.perkUnlocked}`,"perk"),window.setTimeout(()=>{if(this.carIndex>=this.totalCars){this.screen="won",this.adaptive.runsWon+=1,Ti(this.adaptive),this.transitioning=!1,e&&e.classList.remove("on"),this.pushHud(!0),this.onFinish(!0,this.carIndex,this.mode);return}this.loadCar(this.carIndex+1),this.toast||this.showToast(`Gerbong ${this.carIndex} · ${ii[(this.carIndex-1)%ii.length]}`,"info"),this.transitioning=!1,e&&e.classList.remove("on"),this.pushHud(!0)},460)}showToast(e,t){this.toast={text:e,tone:t},this.toastTimer=3.2}allFusesRepaired(){return!!this.world&&this.world.fuseBoxes.every(e=>e.repaired)}openFusePuzzle(e){this.walking=!1,this.ghostHint=null,this.fusePuzzle=Km(e.id,this.carIndex,e.requiredTaps),this.audio.playFuseBuzz(),this.showToast("Panel sekring terbuka — pasang sesuai warna","info"),this.pushHud(!0)}selectFuse(e){!this.fusePuzzle||this.fusePuzzle.status!=="playing"||(this.fusePuzzle.selected=this.fusePuzzle.selected===e?null:e,this.pushHud(!0))}placeFuse(e,t){const n=this.fusePuzzle;if(!n||n.status!=="playing"||n.interruptActive)return;const a=t??n.selected;if(a&&!n.placed[e]){if(n.colors[e]!==a){this.failFuse("Salah warna! Panel menyetrum");return}if(n.placed[e]=a,n.tray=n.tray.filter(s=>s!==a),n.selected=null,this.audio.playFuseClick(e+1,n.placed.every(Boolean)),n.placed.every(Boolean)){this.succeedFuse();return}this.pushHud(!0)}}retryFuse(){if(!this.world||!this.fusePuzzle)return;const e=this.world.fuseBoxes.find(t=>t.id===this.fusePuzzle.fuseId);e&&this.openFusePuzzle(e)}closeFusePuzzle(){this.fusePuzzle=null,this.pushHud(!0)}succeedFuse(){if(!this.world||!this.fusePuzzle)return;const e=this.world.fuseBoxes.find(t=>t.id===this.fusePuzzle.fuseId);e&&(e.repaired=!0,e.progress=e.requiredTaps,e.levers.forEach(t=>{t.rotation.x=-.48}),e.beaconMat.color.setHex(5103784),e.beaconMat.emissive.setHex(2668674),e.beaconLight.color.setHex(3856796),e.beaconLight.intensity=1.4,this.fusePuzzle.status="success",this.powerOnTimer=2.4,this.audio.playPowerClunk(),this.revealPowerGhost(),this.allFusesRepaired()?(this.world.doorLedMat.color.setHex(5103784),this.world.doorLedMat.emissive.setHex(3856796),this.world.doorLight.color.setHex(5103784),this.showToast("Listrik pulih! Sosok tersingkap lalu lenyap","perk")):this.showToast(`Sekring #${e.id} aktif!`,"info"),window.setTimeout(()=>{this.fusePuzzle=null,this.pushHud(!0)},900),this.pushHud(!0))}failFuse(e){this.fusePuzzle&&(this.fusePuzzle.status="fail",this.fusePuzzle.failReason=e,this.shakeTime=.6,this.audio.playShockFail(),this.lives=Math.max(0,this.lives-(this.carIndex>=4?1:0)),this.lives<=0&&(this.screen="lost",this.fusePuzzle=null,this.onFinish(!1,this.carIndex,this.mode)),this.pushHud(!0))}revealPowerGhost(){var t,n;this.powerGhost&&this.scene.remove(this.powerGhost);const e=((t=this.ghosts[0])==null?void 0:t.group.clone())??((n=this.world)==null?void 0:n.entity.group.clone());e&&(e.visible=!0,e.position.set(.05,0,this.playerZ-2.7),e.rotation.y=0,e.scale.multiplyScalar(1.15),this.scene.add(e),this.powerGhost=e,this.audio.playGhostSting("endFigure",0))}findNearestFuse(){if(!this.world)return null;let e=null,t=2.65;for(const n of this.world.fuseBoxes){if(n.repaired)continue;const a=Math.hypot(this.playerX-n.position.x,this.playerZ-n.position.z);a<t&&(t=a,e=n)}return e}isNearDoor(){return!!this.world&&Math.abs(this.playerZ-this.world.doorZ)<2.65}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),this.canvas.addEventListener("pointerdown",t=>{this.screen==="playing"&&(this.audio.init(),this.dragging=!0,this.activePtrId=t.pointerId,this.lastPtrX=t.clientX,this.lastPtrY=t.clientY)}),window.addEventListener("pointermove",t=>{if(!this.dragging||t.pointerId!==this.activePtrId)return;const n=t.clientX-this.lastPtrX,a=t.clientY-this.lastPtrY;this.lastPtrX=t.clientX,this.lastPtrY=t.clientY,this.yaw-=n*.0052,this.pitch=Math.max(-.52,Math.min(.45,this.pitch-a*.0042))});const e=t=>{t.pointerId===this.activePtrId&&(this.dragging=!1,this.activePtrId=null)};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("keydown",t=>{this.screen==="playing"&&((t.code==="KeyW"||t.code==="ArrowUp")&&this.setWalking(!0),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.walkingBack=!0),t.code==="Space"&&(t.preventDefault(),this.setHoldingBreath(!0)),(t.code==="KeyE"||t.code==="Enter")&&this.triggerAction(),(t.code==="KeyA"||t.code==="ArrowLeft")&&(this.yaw+=.14),(t.code==="KeyD"||t.code==="ArrowRight")&&(this.yaw-=.14))}),window.addEventListener("keyup",t=>{(t.code==="KeyW"||t.code==="ArrowUp")&&this.setWalking(!1),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.walkingBack=!1),t.code==="Space"&&this.setHoldingBreath(!1)})}updateWorld(e){var y;if(!this.world)return;const t=this.elapsed,n=Math.sin(t*1.65)*.016+Math.sin(t*3.9)*.004,a=Math.sin(t*7.8)*.008;this.world.straps.forEach((C,T)=>{C.rotation.z=n*6.5+Math.sin(t*2.4+T*.6)*.09});const s=this.mode==="ekspres"?26:19;if(this.world.tunnelLamps.forEach(C=>{C.position.z+=s*e,C.position.z>36&&(C.position.z-=72)}),this.updateSparks(e),this.screen==="title"){this.camera.position.set(Math.sin(t*.35)*.18,1.52+a,6.4),this.camera.rotation.set(.04,Math.sin(t*.24)*.08,n*.7,"YXZ"),this.flashlight.intensity=5.4,this.flashlight.position.copy(this.camera.position),this.flashTarget.position.set(Math.sin(t*.24)*1.2,1.4,-6),this.world.entity.group.visible=!0,this.world.entity.group.position.set(.28+Math.sin(t*.7)*.08,0,-4.6),this.world.entity.group.rotation.y=0,this.updateCeilingLights(e,.12);return}if(this.screen!=="playing"){this.updateCeilingLights(e,.1);return}this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&(this.toast=null)),this.graceTimer>0&&(this.graceTimer-=e),this.shakeTime>0&&(this.shakeTime-=e),this.blackoutTimer>0&&(this.blackoutTimer-=e),this.powerOnTimer>0&&(this.powerOnTimer-=e,this.powerGhost&&(this.powerGhost.visible=this.powerOnTimer>.35,this.powerOnTimer<=0&&(this.scene.remove(this.powerGhost),this.powerGhost=null))),this.updateFusePuzzle(e),this.updateGhosts(e);const r=(this.walking?1:0)-(this.walkingBack?1:0);if(r!==0&&!this.holdingBreath&&!this.transitioning&&!this.fusePuzzle){const T=-Math.sin(this.yaw)*r,w=-Math.cos(this.yaw)*r;this.playerX=Math.max(-.88,Math.min(.88,this.playerX+T*3.25*e)),this.playerZ=Math.max(-10.55,Math.min(10.5,this.playerZ+w*3.25*e)),this.stepAccum+=e*3.25,this.stepAccum>1.25&&(this.stepAccum=0,this.audio.playStep())}this.holdingBreath?(this.breath=Math.max(0,this.breath-this.params.breathDrainPerSec*e),this.breath<=1&&(this.holdingBreath=!1,this.breathExhausted=!0,this.showToast("Napas habis! Tarik napas sejenak","down"))):(this.breath=Math.min(100,this.breath+this.params.breathRegenPerSec*e),this.breathExhausted&&this.breath>=28&&(this.breathExhausted=!1)),this.fusePuzzle||this.updateEntity(e),this.allFusesRepaired()&&(this.doorOpenAnim=Math.min(1,this.doorOpenAnim+e*1.4),this.world.doorLeft.position.x=-.31-this.doorOpenAnim*.42,this.world.doorRight.position.x=.31+this.doorOpenAnim*.42);const o=this.holdingBreath?-.22:0,l=r!==0&&!this.holdingBreath?Math.sin(t*9.5)*.045:0,c=this.shakeTime>0?(Math.random()-.5)*.14:0,u=this.shakeTime>0?(Math.random()-.5)*.14:0,m=(y=this.fusePuzzle)!=null&&y.interruptActive?Math.PI:0;this.camera.position.set(this.playerX+c,1.58+o+a+l+u,this.playerZ),this.camera.rotation.set(this.pitch,this.yaw+m,n*.85,"YXZ");const h=this.holdingBreath?.08:this.params.perks.bateraiStabil?7.2:5.8;this.flashlight.intensity+=(h-this.flashlight.intensity)*Math.min(1,e*12),this.flashlight.angle=this.params.perks.bateraiStabil?Math.PI/4.2:Math.PI/4.8,this.flashlight.position.copy(this.camera.position);const g=new G(0,0,-1).applyEuler(this.camera.rotation);this.flashTarget.position.copy(this.camera.position).add(g.multiplyScalar(6));const _=this.ghosts.some(C=>C.started&&!C.done)?.55:0,M=this.entityPhase==="passing"?1:this.entityPhase==="telegraph"?.65:_;this.updateCeilingLights(e,this.fusePuzzle||this.powerOnTimer>0?.85:M),this.audio.update(e,1,M,this.holdingBreath,this.blackoutTimer>0?1:M);const p=document.getElementById("frost");p&&(p.style.opacity=this.holdingBreath?"0.75":M>.5?"0.42":"0");const f=document.getElementById("vignette");f&&f.classList.toggle("danger",this.shakeTime>0||this.entityPhase==="passing"&&!this.holdingBreath)}updateCeilingLights(e,t){if(!this.world)return;const n=this.allFusesRepaired(),a=this.elapsed;this.world.ceilingLights.forEach((s,r)=>{let o=n?1.25:.9;if(this.powerOnTimer>0)o=this.powerOnTimer<2.4-r*.28?1.85:.12;else if(this.blackoutTimer>0)o=.14;else if(t>.3){const l=Math.sin(a*(26+r*7))>-.25?.72:.22;o*=l}else!n&&r%2===1&&(o*=.8+Math.sin(a*12+r*2)*.18);s.light.intensity=s.baseIntensity*o,s.tubeMat.emissiveIntensity=1.35*o}),this.world.fuseBoxes.forEach(s=>{if(!s.repaired){const r=1.3+Math.sin(a*6+s.id)*.75;s.beaconMat.emissiveIntensity=r,s.beaconLight.intensity=r*1.1}})}updateSparks(e){if(!this.world)return;const t=this.world.sparks.geometry.attributes.position,n=this.world.sparkVelocities;for(let a=0;a<t.count;a++){let s=t.getY(a);s>-50&&(t.setX(a,t.getX(a)+n[a*3]*e),s+=n[a*3+1]*e,n[a*3+1]-=4.2*e,t.setY(a,s<0?-99:s),t.setZ(a,t.getZ(a)+n[a*3+2]*e))}for(const a of this.world.fuseBoxes)if(!a.repaired&&(a.sparkTimer-=e,a.sparkTimer<=0)){a.sparkTimer=1.1+Math.random()*2,this.screen==="playing"&&Math.abs(this.playerZ-a.position.z)<6&&this.audio.playSpark();for(let s=0;s<6;s++){const r=Math.floor(Math.random()*t.count);t.setXYZ(r,a.position.x*.92,a.position.y,a.position.z),n[r*3]=(Math.random()-.5)*1.4,n[r*3+1]=.6+Math.random()*1.3,n[r*3+2]=(Math.random()-.5)*1.4}}t.needsUpdate=!0}updateEntity(e){if(!this.world)return;if(this.entityTimer-=e,this.entityPhase==="idle"){if(this.world.entity.group.visible=!1,this.entityTimer<=0&&!this.transitioning){this.entityPhase="telegraph";const n=this.carIndex>=3?["window","aisle","platform"]:["window","aisle"];this.entityKind=n[Math.floor(Math.random()*n.length)],this.entitySide=Math.random()<.5?-1:1,this.entityTimer=this.params.telegraphSec,this.telegraphStartedAt=performance.now(),this.reactionCapturedMs=this.holdingBreath?250:null,this.exposedTime=0,this.audio.playWhisperCue(),Math.random()<this.params.blackoutChance&&(this.blackoutTimer=1.25),this.pushHud(!0)}return}if(this.entityPhase==="telegraph"){this.world.entity.group.visible=!0,this.entityKind==="aisle"?(this.world.entity.group.position.set(0,0,-6.2),this.world.entity.group.rotation.y=0):(this.world.entity.group.position.set(this.entitySide*1.95,.25,this.playerZ-4.5),this.world.entity.group.rotation.y=this.entitySide===1?-Math.PI/2:Math.PI/2),this.entityTimer<=0&&(this.entityPhase="passing",this.entityTimer=this.params.passDurationSec,this.pushHud(!0));return}this.world.entity.group.visible=!0;const t=1-Math.max(0,this.entityTimer)/this.params.passDurationSec;if(this.entityKind==="aisle"){const n=-6.2+t*(this.playerZ+8);this.world.entity.group.position.set(Math.sin(t*8)*.14,0,n),this.world.entity.group.rotation.y=0}else if(this.entityKind==="platform")this.world.entity.group.position.set(2,.22,this.playerZ+(t-.5)*4),this.world.entity.group.rotation.y=-Math.PI/2;else{const n=this.playerZ-5+t*10;this.world.entity.group.position.set(this.entitySide*1.95,.26,n),this.world.entity.group.rotation.y=this.entitySide===1?-Math.PI/2:Math.PI/2}if(!this.holdingBreath&&this.graceTimer<=0&&(this.exposedTime+=e,this.exposedTime>.45)){this.takeHit();return}if(this.entityTimer<=0){this.entityPhase="idle",this.world.entity.group.visible=!1;const[n,a]=this.params.entityIntervalSec;this.entityTimer=n+Math.random()*(a-n),this.stealthDodges+=1;const s=this.reactionCapturedMs??1200,r=nl(this.adaptive,s);this.adaptive=r.state,this.params=Ia(this.adaptive,this.mode,this.carIndex),this.audio.playReliefChime(),r.event==="up"?this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`,"up"):r.perkUnlocked?this.showToast(`⚡ PERK AKTIF: ${r.perkUnlocked}`,"perk"):this.showToast("Sosok berlalu... Aman.","info"),this.pushHud(!0)}}updateFusePuzzle(e){const t=this.fusePuzzle;if(!(!t||t.status!=="playing")){if(t.timeLeft-=e,this.fuseBuzzTimer-=e,this.fuseBuzzTimer<=0&&(this.fuseBuzzTimer=.55,this.audio.playFuseBuzz(),this.audio.playSpark()),!t.interruptActive&&t.interruptions>0&&t.timeLeft<=t.nextInterruptAt&&(t.interruptActive=!0,t.interruptNeedBreath=!0,t.interruptionLeft=2.3,t.interruptions-=1,t.nextInterruptAt=t.timeLeft*.45,this.audio.playBreathBehind(.7),this.audio.playStep(),this.revealPowerGhost(),this.showToast("Ada yang mendekat dari belakang!","down"),this.pushHud(!0)),t.interruptActive){if(t.interruptionLeft-=e,this.holdingBreath)t.interruptActive=!1,t.interruptionLeft=0,this.powerGhost&&(this.scene.remove(this.powerGhost),this.powerGhost=null),this.showToast("Sosok berlalu... lanjutkan sekring","info"),this.pushHud(!0);else if(t.interruptionLeft<=0){this.failFuse("Sosok menangkapmu saat memperbaiki sekring");return}}t.timeLeft<=0&&this.failFuse("Waktu habis! Panel meledak")}}updateGhosts(e){if(this.fusePuzzle||this.debugHoldGhost)return;this.ghostHint=null;const t=!this.holdingBreath,n=new G(0,0,-1).applyEuler(this.camera.rotation);for(const a of this.ghosts){const s=a.group.position.clone().sub(this.camera.position).normalize(),r=n.dot(s)>.72,o=sg(a,e,this.playerZ,this.holdingBreath,t,r);if(o.justStarted){const l=a.side*.7;this.audio.playGhostSting(a.kind,l),a.kind==="whisper"&&this.audio.playBreathBehind(l),this.ghostHint=Ns(a.kind,a.requiresBreath),this.pushHud(!0)}else a.started&&!a.done&&(this.ghostHint=Ns(a.kind,a.requiresBreath));if(o.shouldHit&&this.graceTimer<=0){this.takeHit(),a.done=!0,a.group.visible=!1;return}}}takeHit(){this.lives-=1,this.carHitTaken=!0,this.shakeTime=.55,this.graceTimer=2,this.entityPhase="idle",this.world&&(this.world.entity.group.visible=!1);const[e,t]=this.params.entityIntervalSec;this.entityTimer=e+2.5+Math.random()*(t-e),this.audio.playHitShock();const n=this.lives<=0&&this.carIndex<=2,a=Is(this.adaptive,n);if(this.adaptive=a.state,this.params=Ia(this.adaptive,this.mode,this.carIndex),this.lives<=0){this.screen="lost",this.walking=!1,this.holdingBreath=!1,this.pushHud(!0),this.onFinish(!1,this.carIndex,this.mode);return}a.event==="down"?this.showToast(`▼ RITME MELAMBAT · LV ${this.adaptive.skillLevel} (Petunjuk diperjelas)`,"down"):this.showToast("Terlihat sosok! Tahan Napas saat lampu berkedip","down"),this.pushHud(!0)}getDebugApi(){return{getSnapshot:()=>this.buildSnapshot(),triggerEntityNow:(e="aisle")=>{this.entityKind=e,this.entitySide=1,this.entityPhase="telegraph",this.entityTimer=1.6,this.telegraphStartedAt=performance.now(),this.pushHud(!0)},jumpToCar:e=>{this.screen="playing",this.debugHoldGhost=!1,this.loadCar(Math.max(1,Math.min(6,e))),this.pushHud(!0)},poseGhost:e=>{const t=this.ghosts.find(n=>n.kind===e)??this.ghosts[0];return t?(this.debugHoldGhost=!0,this.ghosts.forEach(n=>{n!==t&&(n.group.visible=!1)}),t.started=!0,t.done=!1,t.group.visible=!0,t.timer=Math.max(t.timer,t.duration),this.playerX=0,this.yaw=0,this.pitch=-.04,t.kind==="endFigure"||t.kind==="flickerCloser"?(this.playerZ=t.group.position.z+3.3,this.pitch=.02):t.kind==="hanger"?(this.playerZ=t.group.position.z+2.6,this.pitch=.16):t.kind==="crawler"?(this.playerZ=t.group.position.z+2.4,this.playerX=t.side*-.15,this.yaw=t.side===1?-.42:.42,this.pitch=-.32):t.kind==="seated"?(this.playerZ=t.group.position.z+2.2,this.yaw=t.side===1?-.55:.55,this.pitch=-.08):t.kind==="hands"||t.kind==="windowRunner"?(this.playerZ=t.group.position.z+1.8,this.yaw=t.side===1?-.95:.95,this.pitch=.04):(this.playerZ=t.group.position.z+2.5,this.yaw=t.side===1?-.35:.35),this.ghostHint=Ns(t.kind,t.requiresBreath),this.pushHud(!0),{ok:!0,kind:t.kind,car:this.carIndex,z:t.group.position.z}):{ok:!1,kind:e,car:this.carIndex}},selectFuse:e=>this.selectFuse(e),placeFuse:(e,t)=>this.placeFuse(e,t),retryFuse:()=>this.retryFuse(),openFuseNow:()=>{var t;const e=(t=this.world)==null?void 0:t.fuseBoxes.find(n=>!n.repaired);e&&(this.playerZ=e.position.z+1.4,this.playerX=e.position.x*.2,this.openFusePuzzle(e))},solveFuseNow:()=>{this.fusePuzzle||this.getDebugApi().openFuseNow();const e=this.fusePuzzle;e&&(e.interruptActive=!1,e.colors.forEach((t,n)=>{e.placed[n]=t}),e.tray=[],this.succeedFuse())},forcePowerOn:()=>{this.powerOnTimer=2.2,this.revealPowerGhost(),this.audio.playPowerClunk(),this.pushHud(!0)},setPose:(e,t=0,n=-.02)=>{this.playerZ=e,this.yaw=t,this.pitch=n,this.pushHud(!0)},frameGameplayShowcase:()=>{var t;const e=(t=this.world)==null?void 0:t.fuseBoxes.find(n=>!n.repaired);e&&(this.playerZ=e.position.z+1.65,this.playerX=.18,this.yaw=.22,this.pitch=-.02,this.toast=null,this.toastTimer=0,this.pushHud(!0))},testAdaptiveUpAndDown:()=>{const e=this.adaptive.skillLevel;let t={...this.adaptive,stealthStreak:0,mistakeStreak:0};for(let s=0;s<3;s++)t=nl(t,780).state;const n=t.skillLevel;t=Is(t,!1).state,t=Is(t,!1).state;const a=t.skillLevel;return Ti(this.adaptive),{startLv:e,afterUp:n,afterDown:a}}}}buildSnapshot(){var s,r,o;const e=((s=this.world)==null?void 0:s.fuseBoxes)||[],t=this.findNearestFuse();let n=null;this.entityPhase==="telegraph"?n=this.entityKind==="aisle"?"BAYANGAN DI LORONG — TAHAN NAPAS!":this.entityKind==="platform"?"PENJAGA PERON DI LUAR — MATIKAN SENTER!":`SOSOK DI JENDELA ${this.entitySide===1?"KANAN":"KIRI"} — TAHAN NAPAS!`:this.entityPhase==="passing"?n=this.holdingBreath?"DIAM... SOSOK SEDANG MELINTAS":"BAHAYA! TAHAN NAPAS SEKARANG!":(r=this.fusePuzzle)!=null&&r.interruptActive?n=this.holdingBreath?"DIAM... SOSOK DI BELAKANG":"LIHAT KE BELAKANG — TAHAN NAPAS!":this.ghostHint&&(n=this.ghostHint);let a=null;if(this.params.showExtraHint&&!this.allFusesRepaired()){const l=e.find(c=>!c.repaired);l&&(a=`Sekring berikutnya di ${l.position.x<0?"dinding kiri":"dinding kanan"}`)}return{screen:this.screen,mode:this.mode,carIndex:this.carIndex,totalCars:this.totalCars,stationName:ii[(this.carIndex-1)%ii.length],lives:this.lives,maxLives:this.maxLives,fusesDone:e.filter(l=>l.repaired).length,fusesTotal:e.length,breath:Math.round(this.breath),holdingBreath:this.holdingBreath,walking:this.walking,doorUnlocked:this.allFusesRepaired(),nearFuse:t?{id:t.id,progress:t.progress,required:t.requiredTaps}:null,nearDoor:this.isNearDoor()&&this.allFusesRepaired(),warningText:n,warningUrgent:this.entityPhase==="passing"&&!this.holdingBreath||!!((o=this.fusePuzzle)!=null&&o.interruptActive)&&!this.holdingBreath||this.ghosts.some(l=>l.requiresBreath&&l.started&&!l.done&&!this.holdingBreath),entityPhase:this.entityPhase,adaptive:this.adaptive,params:this.params,toast:this.toast,stealthDodges:this.stealthDodges,muted:this.audio.isMuted(),nextFuseHint:a,fusePuzzle:this.fusePuzzle?{...this.fusePuzzle,placed:[...this.fusePuzzle.placed],tray:[...this.fusePuzzle.tray],colors:[...this.fusePuzzle.colors]}:null,powerOn:this.powerOnTimer>0,ghostHint:this.ghostHint}}pushHud(e){(e||this.elapsed-this.lastHudPush>.09)&&(this.lastHudPush=this.elapsed,this.onHud(this.buildSnapshot()))}}const mg=JSON.parse(`[{"id":1,"title":"The Stand","author":"Stephen King","year":1978,"genre":"Horor Apokaliptik","summary":"Wabah flu super bernama Captain Trips melenyapkan hampir seluruh populasi dunia dalam hitungan minggu. Para penyintas yang tersisa ditarik oleh dua mimpi berlawanan menuju pertarungan terakhir antara harapan di Boulder dan kegelapan di Las Vegas.","chapters":[{"title":"Gerbang Laboratorium Terbuka","text":"Satu kebocoran mikroskopis di fasilitas militer gurun mengubah malam biasa menjadi awal keheningan global. Virus menyebar lewat jalan raya, terminal, dan gerbong kereta sebelum siapa pun sempat menutup perbatasan."},{"title":"Kota-Kota yang Membisu","text":"Lampu lalu lintas tetap berganti warna di persimpangan kosong. Para penyintas seperti Stu Redman dan Fran Goldsmith menyadari bahwa bahaya terbesar bukan hanya penyakit, melainkan sunyi yang menggerogoti kewarasan."},{"title":"Dua Mimpi di Tengah Malam","text":"Di sela tidur gelisah, para penyintas mulai melihat figur yang sama: Ibu Abagail di ladang jagung Nebraska yang memanggil dengan kehangatan, serta Pria Berjalan di jalanan gelap yang menjanjikan kekuasaan."},{"title":"Perjalanan Melintasi Terowongan Lincoln","text":"Larry Underwood harus menyeberangi terowongan gelap penuh mobil terbengkalai di New York. Setiap langkah di kegelapan bawah tanah menguji batas ketakutan manusia saat cahaya senter hampir padam."},{"title":"Zona Bebas dan Benteng Barat","text":"Di Boulder, para penyintas membangun kembali listrik, hukum, dan kepercayaan. Sementara di Las Vegas, Randall Flagg mengumpulkan mereka yang terpesona oleh ketertiban besi dan teror."},{"title":"Ujian Akhir di Gurun","text":"Empat utusan berjalan tanpa senjata menuju jantung kekuasaan Flagg. Kemenangan datang bukan dari kekuatan fisik, melainkan keberanian menghadapi kegelapan tanpa menyerahkan nurani."}]},{"id":2,"title":"'Salem's Lot","author":"Stephen King","year":1975,"genre":"Horor Gotik Modern","summary":"Penulis Ben Mears kembali ke kota kecil Jerusalem's Lot untuk menghadapi trauma masa kecil di Rumah Marsten. Namun rumah tua di puncak bukit itu baru saja dihuni tamu asing yang perlahan mengubah seluruh kota menjadi sarang malam.","chapters":[{"title":"Kepulangan ke Rumah Marsten","text":"Ben Mears kembali ke kota kecil di Maine yang dulu menyisakan mimpi buruk masa kanak-kanak. Rumah Marsten di atas bukit masih berdiri, menatap lembah seperti mata yang tak pernah terpejam."},{"title":"Toko Antik di Jalan Utama","text":"Richard Straker membuka toko antik yang mencurigakan bersama rekan bisnisnya, Kurt Barlow, yang tak pernah terlihat di siang hari. Sebuah peti kayu besar diantar ke bukit tepat sebelum senja."},{"title":"Ketukan di Kaca Jendela","text":"Seorang anak laki-laki menghilang di hutan berkabut, lalu adiknya mendengar ketukan pelan di jendela lantai dua. Di balik tirai, wajah pucat yang melayang meminta izin untuk masuk."},{"title":"Kota yang Menutup Tirai","text":"Satu per satu warga mulai tertidur di siang hari dan terbangun dengan dahaga asing saat matahari tenggelam. Guru bahasa Matt Burke dan bocah cerdas Mark Petrie mulai menyatukan kepingan mengerikan itu."},{"title":"Penggerebekan di Ruang Bawah Tanah","text":"Berbekal keyakinan, salib kayu, dan senter, kelompok kecil Ben turun ke ruang bawah tanah yang lembap. Barlow bukan sekadar legenda tua, melainkan pemangsa sabar yang telah menyiapkan jebakan."},{"title":"Api di Bukit Terakhir","text":"Ketika seluruh kota akhirnya jatuh ke dalam malam abadi, hanya keberanian untuk kembali dan menyalakan api pembersih yang mampu memutus kutukan Jerusalem's Lot."}]},{"id":3,"title":"Carrie","author":"Stephen King","year":1974,"genre":"Horor Psikologis","summary":"Carrie White tumbuh di bawah tekanan ibunya yang fanatik dan ejekan kejam teman-teman sekolahnya. Di balik sikap pemalu itu, tersembunyi kekuatan telekinesis yang bangkit tepat pada malam pesta dansa sekolah.","chapters":[{"title":"Ruang Ganti dan Lemari Doa","text":"Carrie tidak pernah diajari memahami tubuhnya sendiri maupun dunia luar. Ejekan di sekolah dan hukuman kurungan di rumah menumpuk bara emosi yang tak terlihat oleh siapa pun."},{"title":"Benda-Benda yang Bergetar","text":"Bola lampu pecah tanpa disentuh dan cermin retak saat Carrie marah. Ia mulai melatih kekuatan telekinesisnya secara diam-diam di perpustakaan dan kamarnya."},{"title":"Undangan yang Tampak Tulus","text":"Merasa bersalah, Sue Snell meminta kekasihnya Tommy Ross mengajak Carrie ke pesta prom. Untuk pertama kalinya, Carrie menjahit gaun sendiri dan merasakan harapan menjadi remaja biasa."},{"title":"Rencana Kejam di Balik Panggung","text":"Chris Hargensen yang dendam menyusun jebakan mengerikan di atas balok langit-langit aula. Sementara semua siswa sibuk memilih ratu prom, tali tersembunyi sudah siap ditarik."},{"title":"Malam Pesta yang Membara","text":"Di puncak kebahagiaan Carrie di atas panggung, tawa meledak bersamaan dengan jatuhnya ember jebakan. Pintu-pintu aula terkunci rapat oleh kekuatan pikiran yang tak terbendung lagi."},{"title":"Sisa Abu Chamberlain","text":"Diceritakan melalui potongan berita, kesaksian, dan laporan komisi, tragedi Carrie menjadi pengingat pahit tentang bagaimana kekejaman kecil yang dibiarkan bisa melahirkan bencana besar."}]},{"id":4,"title":"Doctor Sleep","author":"Stephen King","year":2013,"genre":"Horor Supernatural","summary":"Puluhan tahun setelah selamat dari Hotel Overlook, Dan Torrance berjuang meredam trauma masa lalunya sambil bekerja di panti perawatan. Kemampuannya kembali dibutuhkan ketika seorang gadis berbakat bernama Abra diburu kelompok pengembara abadi bernama True Knot.","chapters":[{"title":"Kotak-Kotak di Dalam Pikiran","text":"Sejak kecil, Dan belajar mengunci bayangan kelam dari masa lalunya ke dalam peti mental. Namun ingatan dan rasa takut tetap mengejarnya hingga dewasa."},{"title":"Kota Kecil dan Kucing Azzie","text":"Di New Hampshire, Dan menemukan tujuan baru sebagai perawat malam yang menenangkan pasien di ambang kematian, hingga dijuluki Doctor Sleep."},{"title":"Pesan di Papan Tulis","text":"Dari jarak ratusan kilometer, seorang anak bernama Abra Stone mulai menulis pesan telepati di dinding kamar Dan. Pancaran bakatnya jauh lebih terang daripada siapa pun yang pernah ditemui Dan."},{"title":"Kafilah True Knot","text":"Dipimpin Rose the Hat, kelompok pengembara berkendara karavan melintasi Amerika untuk memburu 'uap' kehidupan dari anak-anak berbakat. Abra tanpa sengaja menyaksikan ritual mereka."},{"title":"Perangkap di Jalur Hutan","text":"Dan, Billy Freeman, dan Abra menyusun jebakan balik agar True Knot terpancing keluar dari persembunyian. Pertarungan pikiran berlangsung sengit di antara realitas dan dunia batin."},{"title":"Kembali ke Reruntuhan Overlook","text":"Pertarungan penentuan membawa mereka ke lokasi bekas Hotel Overlook di pegunungan. Kali ini, Dan membuka peti mental terakhirnya untuk mengubah hantu masa lalu menjadi senjata pelindung."}]},{"id":5,"title":"The Road","author":"Cormac McCarthy","year":2006,"genre":"Thriller Pasca-Apokalips","summary":"Seorang ayah dan anak lelakinya berjalan menyusuri jalan raya kelabu yang tertutup abu menuju pantai selatan. Di dunia tanpa matahari dan makanan, mereka menjaga satu hal yang tak boleh padam: api kemanusiaan di dalam diri.","chapters":[{"title":"Hutan Abu dan Kereta Belanja","text":"Setiap pagi dimulai di bawah langit kelabu tanpa burung. Sang ayah mendorong kereta belanja berisi selimut dan beberapa kaleng makanan sambil mengawasi jalanan lewat cermin kecil."},{"title":"Rumah Tua dengan Pintu Bawah Tanah","text":"Kelaparan memaksa mereka memeriksa sebuah rumah besar di pinggir ladang. Di balik gembok ruang bawah tanah, mereka menemukan kengerian yang membuat sang ayah sadar betapa berharganya nyawa mereka."},{"title":"Bunker Rahasia di Kebun","text":"Di ambang keputusasaan, sepatu sang ayah mengetuk pintu besi tersembunyi di bawah tanah. Untuk beberapa malam, mereka menikmati kehangatan, air bersih, dan lampu minyak sebelum bahaya memaksa mereka pergi."},{"title":"Bayangan di Sepanjang Jalan","text":"Langkah kaki asing di kejauhan dan asap api unggun selalu menjadi tanda bahaya. Sang ayah mengajarkan anaknya kapan harus bersembunyi diam dan kapan harus terus melangkah."},{"title":"Pantai Selatan yang Dingin","text":"Samudra yang mereka impikan ternyata kelabu dan dingin, namun kapal karam di tepi pantai memberi suar dan harapan tipis. Di sana, sang anak tetap bersikeras menolong orang lain meski ayahnya waspada."},{"title":"Membawa Api","text":"Saat tubuh sang ayah akhirnya menyerah oleh batuk dan dingin, ia mewariskan keyakinan bahwa api kebaikan ada di dalam dada sang anak—cukup terang untuk menuntunnya menemukan keluarga baru."}]},{"id":6,"title":"House of Leaves","author":"Mark Z. Danielewski","year":2000,"genre":"Horor Eksperimental","summary":"Johnny Truant menemukan naskah kuno milik lelaki tua buta yang mengulas sebuah film dokumenter misterius tentang rumah keluarga Navidson—sebuah rumah yang ukuran bagian dalamnya seperempat inci lebih besar daripada bagian luarnya.","chapters":[{"title":"Catatan Kaki dari Apartemen Gelap","text":"Johnny Truant membawa pulang peti penuh catatan, kliping, dan analisis tentang 'The Navidson Record'—sebuah film yang tampaknya tidak pernah ada di dunia nyata."},{"title":"Seperempat Inci yang Mustahil","text":"Fotografer Will Navidson mengukur dinding ruang tamunya di Ash Tree Lane. Pengukuran laser membuktikan bagian dalam rumah lebih lebar daripada dinding luarnya."},{"title":"Lorong Lima Setengah Menit","text":"Sebuah pintu hitam muncul di dinding yang sebelumnya polos. Di baliknya terbentang lorong gelap dingin tanpa jendela yang berubah panjang setiap kali dimasuki."},{"title":"Tangga Spiral Tanpa Dasar","text":"Tim ekspedisi turun menuruni tangga raksasa yang suaranya bergema seperti geraman binatang jauh di kegelapan. Kompas berputar liar dan waktu berhenti bekerja secara normal."},{"title":"Labirin yang Menyesuaikan Diri","text":"Tata letak teks dan halaman buku ikut berputar, menyempit, dan membalik seperti lorong rumah itu sendiri. Ketakutan mulai merembes dari film ke dalam kehidupan nyata Johnny."},{"title":"Pencarian di Ruang Kosong","text":"Ketika Will terjebak sendirian di kedalaman gelap, hanya cinta dan keberanian istrinya Karen yang mampu menembus rumah yang terus membesar untuk membawanya pulang."}]},{"id":7,"title":"The Woman in Black","author":"Susan Hill","year":1983,"genre":"Horor Gotik Klasik","summary":"Pengacara muda Arthur Kipps dikirim ke rumah terpencil Eel Marsh House di tengah rawa pasang surut untuk mengurus surat warisan. Di balik kabut laut dan lonceng pemakaman, sosok wanita bergaun hitam membawa kutukan sunyi.","chapters":[{"title":"Kereta Menuju Crythin Gifford","text":"Arthur meninggalkan kabut London menuju kota pesisir sepi demi tugas rutin mengurus arsip mendiang Nyonya Drablow. Penduduk lokal langsung terdiam setiap kali nama rumah itu disebut."},{"title":"Sosok di Pemakaman","text":"Saat menghadiri pemakaman yang nyaris tanpa pelayat, Arthur melihat wanita kurus berpakaian duka hitam menatap tajam dari balik batu nisan—lalu lenyap begitu saja."},{"title":"Jalan Setapak di Tengah Rawa","text":"Eel Marsh House berdiri di pulau kecil yang hanya bisa dilewati saat air laut surut. Ketika pasang naik, rumah tua itu terisolasi total oleh rawa berkabut."},{"title":"Jeritan dari Rawa Kabut","text":"Di tengah malam, Arthur mendengar derap kuda dan jeritan kereta kuda yang tenggelam ke dalam rawa—padahal jalan di luar benar-benar kosong dan sunyi."},{"title":"Kamar Anak yang Terkunci","text":"Pintu kamar di lantai atas terbuka sendiri dan kursi goyang bergerak pelan di kegelapan. Dari tumpukan surat lama, Arthur menyingkap rahasia duka dan amarah Jennet Humfrye."},{"title":"Gema yang Tak Pernah Usai","text":"Meski Arthur berhasil keluar dari rawa hidup-hidup, bayangan wanita bergaun hitam mengajarkan bahwa sebagian kisah hantu tidak pernah benar-benar berakhir di tempat asalnya."}]},{"id":8,"title":"The Terror","author":"Dan Simmons","year":2007,"genre":"Horor Sejarah & Survival","summary":"Dua kapal ekspedisi Arktik Inggris, HMS Erebus dan HMS Terror, terjebak total dalam lautan es abadi tahun 1847. Di tengah suhu minus lima puluh derajat dan kelaparan, makhluk putih raksasa mulai memburu kru di kegelapan kutub.","chapters":[{"title":"Terjepit di Lautan Es","text":"Musim panas tak pernah datang ke Kutub Utara. Kedua kapal kayu terjebak bagai serangga dalam balok es raksasa, jauh dari jalur penyelamatan mana pun."},{"title":"Malam Kutub Tanpa Matahari","text":"Kegelapan berlangsung berbulan-bulan. Lampu minyak redup, kaleng makanan mulai rusak, dan para pelaut mendengar langkah berat mengitari lambung kapal di luar."},{"title":"Bayangan di Atas Salju","text":"Sesuatu yang jauh lebih besar dan cerdas daripada beruang kutub mengintai penjaga dek. Ia menyerang tanpa suara di tengah badai salju yang membutakan."},{"title":"Kepemimpinan Kapten Crozier","text":"Setelah Sir John Franklin gugur, Kapten Francis Crozier memikul beban terberat: menjaga kewarasan ratusan awak saat persediaan menipis dan pemberontakan mulai tumbuh."},{"title":"Meninggalkan Kapal","text":"Para penyintas menarik perahu berat melintasi daratan es tak berujung demi mencari perairan terbuka. Setiap perkemahan malam menjadi pertaruhan hidup dan mati."},{"title":"Pelajaran dari Tanah Es","text":"Di ujung batas kekuatan manusia, Crozier menemukan bahwa bertahan hidup di Arktik bukan tentang menaklukkan alam, melainkan memahami dan menghormati dunia es yang sunyi."}]},{"id":9,"title":"The Ruins","author":"Scott Smith","year":2006,"genre":"Horor Survival","summary":"Empat wisatawan muda di Meksiko mengikuti jejak arkeolog yang hilang menuju bukit reruntuhan Maya tersembunyi di tengah hutan. Begitu menginjak puncak bukit, mereka menyadari penduduk lokal tak ingin siapa pun keluar hidup-hidup.","chapters":[{"title":"Jejak di Peta Tangan","text":"Liburan santai di pantai berubah menjadi petualangan nekat saat Mathias mengajak Jeff, Amy, Eric, dan Stacy mencari kakaknya yang hilang di situs kuno tak terdaftar."},{"title":"Lingkaran Penjaga di Kaki Bukit","text":"Penduduk desa setempat langsung mengepung kaki bukit begitu para wisatawan melangkah ke reruntuhan. Mereka tidak menyerang—mereka hanya memastikan tak ada yang turun kembali."},{"title":"Lubang Gelap di Puncak","text":"Di tengah reruntuhan terdapat sumur batu tua tempat telepon berdering samar dari kedalaman. Turun ke dalamnya menjadi keputusan yang mengubah nasib seluruh rombongan."},{"title":"Sulur yang Mendengar","text":"Tanaman merambat merah gelap yang menyelimuti bukit ternyata tidak diam. Ia merayap pelan, meniru suara tawa dan dering ponsel untuk memancing mangsanya mendekat."},{"title":"Retaknya Kepercayaan","text":"Kehausan, luka, dan rasa curiga menguji persahabatan mereka. Tanpa air bersih dan di bawah terik matahari, setiap kesalahan kecil berujung fatal."},{"title":"Sunyi di Atas Bukit","text":"Kisah ini menjadi studi menegangkan tentang klaustrofobia di ruang terbuka—ketika ancaman paling menakutkan justru tumbuh tenang di bawah kaki kita sendiri."}]},{"id":10,"title":"The Ritual","author":"Adam Nevill","year":2011,"genre":"Horor Hutan & Folklor","summary":"Empat sahabat lama melakukan pendakian reuni di belantara Lingkar Arktik Swedia. Ketika mengambil jalan pintas menembus hutan purba tak terpetakan, mereka menemukan pondok kuno dengan altar tulang dan sosok bertanduk yang mengintai di balik pepohonan.","chapters":[{"title":"Jalan Pintas Menuju Hutan Purba","text":"Luke dan ketiga temannya ingin mempercepat perjalanan pulang setelah salah satu dari mereka cedera lutut. Pohon-pohon pinus kuno menutup langit seperti katedral gelap."},{"title":"Bangkai di Atas Cabang","text":"Mereka menemukan rusa tergantung tinggi di antara dahan dengan simbol aneh terukir di kulit kayu. Tidak ada jejak pemburu biasa di hutan seluas ini."},{"title":"Pondok di Tengah Kabut","text":"Hujan deras memaksa mereka bermalam di rumah kayu tua yang ditinggalkan. Di lotengnya berdiri patung ranting dan tulang yang membuat semua orang terjaga dalam mimpi buruk."},{"title":"Langkah Berat di Balik Pohon","text":"Kompas tidak membantu dan jarak antar pohon terasa berputar balik. Di sela kabut, siluet tinggi bertanduk melangkah pelan mengikuti arah lari mereka."},{"title":"Rumah di Ujung Lembah","text":"Saat akhirnya menemukan peradaban kecil di tepi hutan, Luke mendapati para penghuninya bukan penyelamat—melainkan pemuja tradisi kelam yang memanggil entitas hutan itu."},{"title":"Melawan Gelap dengan Api","text":"Terpojok sendirian tanpa jalan mundur, Luke harus melepaskan ketakutannya dan berhadapan langsung dengan sang penguasa hutan purba sebelum fajar tiba."}]},{"id":11,"title":"We Have Always Lived in the Castle","author":"Shirley Jackson","year":1962,"genre":"Thriller Gotik Psikologis","summary":"Merricat Blackwood tinggal terasing bersama kakaknya Constance dan Paman Julian di rumah megah keluarga setelah tragedi keracunan arsenik enam tahun silam. Ketenangan aneh mereka retak saat sepupu tamak Charles tiba mengincar harta keluarga.","chapters":[{"title":"Ritual Kecil Merricat","text":"Setiap Selasa dan Jumat, Merricat berjalan ke desa menghadapi tatapan dingin warga sambil memaku jimat dan mengubur benda kecil di halaman untuk melindungi rumah Blackwood."},{"title":"Meja Makan dan Gula Beracun","text":"Enam tahun lalu, empat anggota keluarga Blackwood tewas setelah makan malam beracun. Constance dibebaskan pengadilan, namun warga desa tak pernah berhenti berbisik."},{"title":"Tamu Tak Diundang","text":"Sepupu Charles datang dengan senyum manis dan jam saku emas. Ia cepat merebut perhatian Constance, namun Merricat mencium niat serakah di balik kesopanannya."},{"title":"Perang Dingin di Dalam Rumah","text":"Merricat membalas gangguan Charles dengan cara-cara ganjil yang membuat sang sepupu kehilangan kesabaran. Di balik ketenangan rumah besar itu, rahasia sebenarnya mulai tersibak."},{"title":"Malam Kebakaran","text":"Sebuah pipa menyala di kamar atas memicu api yang mengundang warga desa datang—bukan sekadar memadamkan, melainkan melampiaskan kebencian bertahun-tahun pada rumah Blackwood."},{"title":"Istana di Balik Reruntuhan","text":"Meski lantai atas tinggal puing, Merricat dan Constance menutup jendela, merapikan dapur, dan memilih hidup tenang dalam dunia kecil mereka sendiri yang tak tersentuh luar."}]},{"id":12,"title":"Ring","author":"Koji Suzuki","year":1991,"genre":"Horor Misteri Jepang","summary":"Empat remaja di Tokyo meninggal serentak akibat gagal jantung dengan ekspresi ketakutan luar biasa. Jurnalis Kazuyuki Asakawa melacak jejak mereka hingga ke sebuah vila pegunungan dan kaset video tanpa label yang memberi batas waktu tujuh hari.","chapters":[{"title":"Empat Kematian di Menit yang Sama","text":"Keponakan Asakawa meninggal mendadak di saat bersamaan dengan tiga temannya di kota berbeda. Satu-satunya benang merah adalah liburan akhir pekan mereka di penginapan Izu."},{"title":"Kaset Tanpa Label di Kabin B-4","text":"Di rak vila tempat para remaja menginap, Asakawa menemukan kaset VHS aneh berisi rangkaian gambar ganjil, sumur tua, dan pesan peringatan: yang menontonnya akan mati dalam tujuh hari."},{"title":"Pacuan Melawan Jam","text":"Setelah menonton kaset itu, Asakawa meminta bantuan sahabat eksentriknya, Ryuji Takayama. Keduanya harus memecahkan teka-teki rekaman sebelum hari ketujuh berakhir."},{"title":"Jejak Sadako di Pulau Oshima","text":"Penyelidikan membawa mereka menelusuri masa lalu seorang wanita berkemampuan psikis di Pulau Oshima dan tragedi mengerikan yang disembunyikan selama puluhan tahun."},{"title":"Dasar Sumur di Bawah Vila","text":"Asakawa dan Ryuji membongkar lantai bawah kabin dan menimba air gelap dari sumur kuno. Mereka mengira penemuan jasad Sadako akan mematahkan kutukan."},{"title":"Rahasia Siklus yang Tak Putus","text":"Ketika bahaya ternyata belum selesai pada hari ketujuh, Asakawa menyadari sifat sejati kutukan itu—seperti virus yang hanya berhenti jika terus disalin dan diteruskan."}]},{"id":13,"title":"Dark Matter","author":"Blake Crouch","year":2016,"genre":"Thriller Fiksi Ilmiah","summary":"Profesor fisika Jason Dessen diculik pria bertopeng di jalanan Chicago dan terbangun di laboratorium asing—tempat istrinya bukan lagi istrinya, anaknya tak pernah lahir, dan ia adalah ilmuwan jenius yang menciptakan kotak penembus realitas.","chapters":[{"title":"Apakah Kamu Bahagia dengan Hidupmu?","text":"Dalam perjalanan pulang membeli es krim untuk keluarga, Jason ditodong pria bertopeng yang menanyakan satu kalimat aneh sebelum menyuntiknya hingga tak sadarkan diri."},{"title":"Dunia yang Hampir Sama","text":"Jason terbangun di Chicago yang tampak akrab tetapi serba ganjil. Semua orang memujinya atas penemuan mustahil yang tak pernah ia ingat, sementara istrinya Daniela adalah seniman terkenal yang tak mengenalnya."},{"title":"Kotak Gelap dan Koridor Tak Terbatas","text":"Bersama Amanda, Jason menemukan kotak kubus raksasa yang membuka lorong tak berujung berisi jutaan pintu—setiap pintu mengarah ke cabang kehidupan alternatif dari setiap pilihan manusia."},{"title":"Pencarian Jalan Pulang","text":"Jason menyadari pintu mana yang terbuka ditentukan oleh kondisi emosi dan pikiran saat memegangnya. Mereka melintasi dunia beku, kota wabah, dan Chicago yang runtuh demi mencari rumah sejati."},{"title":"Bayangan Diri Sendiri","text":"Saat akhirnya menapakkan kaki kembali di dunianya yang asli, Jason menemukan ancaman yang paling tak terduga: bukan hanya satu, melainkan puluhan versi dirinya yang juga berjuang pulang."},{"title":"Pilihan yang Mendefinisikan Kita","text":"Di tengah kekacauan di rumah tepi danau, Daniela dan Jason membuktikan bahwa yang membuat seseorang 'asli' bukanlah persamaan fisika, melainkan pilihan cinta yang dibuat berulang kali."}]},{"id":14,"title":"The Thirteenth Tale","author":"Diane Setterfield","year":2006,"genre":"Misteri Gotik","summary":"Penulis terkenal penuh rahasia Vida Winter mengundang pustakawati muda Margaret Lea untuk menulis biografi sejatinya sebelum meninggal. Di balik rumah tua Angelfield, tersembunyi kisah si kembar misterius dan cerita ketiga belas yang hilang.","chapters":[{"title":"Surat dari Penulis Misterius","text":"Selama puluhan tahun Vida Winter mengarang cerita bohong tentang masa lalunya. Kini ia memilih Margaret Lea, putri pemilik toko buku antik, untuk mendengarkan kebenaran untuk pertama kalinya."},{"title":"Rumah Tua Angelfield","text":"Melalui suara serak Vida di depan perapian, Margaret dibawa ke masa lalu rumah besar Angelfield yang dingin, liar, dan dipenuhi rahasia keluarga March."},{"title":"Adeline dan Emmeline","text":"Si kembar tumbuh tanpa aturan seperti dua sisi bayangan yang saling terikat. Pengasuh dan dokter berusaha memisahkan perilaku aneh mereka, namun sesuatu yang lebih dalam terus mengintai."},{"title":"Hantu di Kebun Berkabut","text":"Di sela penulisan biografi, Margaret menemukan sosok bayangan di taman dan catatan harian dokter tua yang memperlihatkan celah dalam cerita Vida."},{"title":"Kebakaran dan Anak Ketiga","text":"Ketika Margaret mengunjungi reruntuhan Angelfield yang hangus, ia menyadari teka-teki terbesar bukan tentang dua anak kembar, melainkan siapa sebenarnya yang selamat dari api malam itu."},{"title":"Kisah Ketiga Belas yang Utuh","text":"Dengan menyingkap rahasia Vida Winter, Margaret sekaligus berdamai dengan luka kembarannya sendiri—membuktikan bahwa setiap kisah yang jujur memiliki daya penyembuh."}]},{"id":15,"title":"The Shadow of the Wind","author":"Carlos Ruiz Zafón","year":2001,"genre":"Misteri Gotik Barcelona","summary":"Di Barcelona pascaperang, Daniel Sempere yang berusia sepuluh tahun dibawa ayahnya ke Pemakaman Buku-Buku yang Terlupakan dan memilih novel karya Julián Carax. Ia segera mendapati seseorang bertopeng api sedang membakar semua salinan buku itu.","chapters":[{"title":"Pemakaman Buku yang Terlupakan","text":"Pada subuh berkabut tahun 1945, Daniel melangkah ke labirin perpustakaan rahasia di jantung Barcelona. Tradisi mengatakan setiap pengunjung baru memilih satu buku untuk dilindungi seumur hidup."},{"title":"Pria Berwajah Hangus","text":"Novel 'Bayangan Angin' memikat Daniel sejak halaman pertama. Namun di jalanan gelap kota, seorang pria misterius bernama Laín Coubert—sama dengan nama tokoh iblis dalam novel itu—mengancam akan membakar buku terakhir tersebut."},{"title":"Fermín dan Toko Buku Sempere","text":"Dibantu sahabat setianya Fermín Romero de Torres yang jenaka namun tajam, Daniel melacak jejak pengarang Julián Carax yang menghilang secara misterius di Paris."},{"title":"Rumah Tua Keluarga Aldaya","text":"Setiap saksi yang ditemui Daniel mengungkap kisah cinta terlarang antara Julián dan Penélope Aldaya, serta pengkhianatan keluarga yang berujung tragedi di ruang bawah tanah."},{"title":"Inspektur Fumero di Tengah Hujan","text":"Inspektur polisi kejam Javier Fumero mengejar Daniel dan Fermín di lorong-lorong gelap Barcelona. Masa lalu Carax ternyata beririsan langsung dengan bahaya yang mengancam orang-orang terdekat Daniel."},{"title":"Buku yang Menyelamatkan Pengarangnya","text":"Di rumah kosong penuh debu dan bayangan, Daniel akhirnya berhadapan dengan kebenaran tentang Coubert—dan memberi akhir baru bagi kisah yang hampir lenyap ditelan api."}]},{"id":16,"title":"The Historian","author":"Elizabeth Kostova","year":2005,"genre":"Thriller Misteri & Arsip","summary":"Seorang gadis muda menemukan buku kuno bersampul kulit kosong dengan ukiran naga dan setumpuk surat berawal 'Untuk penerusku yang malang' di perpustakaan ayahnya. Penelusurannya membuka perburuan lintas Eropa mencari makam asli Vlad the Impaler.","chapters":[{"title":"Buku Naga di Perpustakaan Ayah","text":"Di Amsterdam tahun 1972, sang narator membuka buku tua aneh tanpa tulisan selain gambar naga di halaman tengah. Ayahnya yang biasanya tenang langsung pucat melihat buku itu."},{"title":"Hilangnya Profesor Rossi","text":"Melalui kisah ayahnya Paul, terungkap bagaimana mentornya Profesor Rossi pernah menemukan buku serupa di meja kerjanya sebelum menghilang secara misterius dari universitas."},{"title":"Arsip Kuno di Istanbul","text":"Paul dan Helen Rossi—putri sang profesor—berkelana ke perpustakaan rahasia di Istanbul dan Budapest. Setiap arsip tua yang mereka sentuh seolah diikuti mata gelap dari lorong malam."},{"title":"Kereta Malam Melintasi Eropa Timur","text":"Perjalanan mereka membawa pembaca melintasi biara terpencil, kereta malam berkabut di Bulgaria, hingga pegunungan Rumania yang menyimpan jejak sejarah Vlad III."},{"title":"Biara di Tengah Pegunungan","text":"Ketika ayahnya ikut menghilang puluhan tahun kemudian, sang gadis melanjutkan jejak surat-surat lama itu hingga ke biara kuno tempat para penjaga arsip menyembunyikan rahasia terbesar."},{"title":"Sejarah yang Tak Pernah Tidur","text":"Perburuan berakhir dengan kesadaran bahwa ketakutan terbesar dari legenda bukan hanya taring di kegelapan, melainkan obsesi manusia untuk menyimpan dan melupakan sejarah."}]},{"id":17,"title":"The Alienist","author":"Caleb Carr","year":1994,"genre":"Thriller Kriminal Sejarah","summary":"Di New York tahun 1896 yang kelam, psikolog kriminal Dr. Laszlo Kreizler bekerja diam-diam bersama jurnalis John Moore, sekretaris cerdas Sara Howard, dan Komisaris Polisi Theodore Roosevelt untuk memburu pembunuh berantai pertama dengan metode profil psikologis.","chapters":[{"title":"Mayat di Jembatan Williamsburg","text":"Malam musim dingin New York diguncang pembunuhan mengerikan di atas menara jembatan yang belum selesai. Polisi lama enggan menyelidiki, namun Roosevelt memanggil sahabatnya Dr. Kreizler."},{"title":"Tim Rahasia di Jalan Broadway","text":"Di era ketika ilmu psikologi masih dianggap aneh, Kreizler membentuk tim kecil bersama ilustrator John Moore, Sara Howard, serta dua detektif ahli sidik jari Isaacson bersaudara."},{"title":"Membaca Pikiran Pemburu","text":"Alih-alih hanya mencari saksi mata, Kreizler memetakan pola tempat kejadian, kebiasaan korban, dan trauma masa kecil pelaku untuk membangun profil psikologis sang pembunuh."},{"title":"Gang Gelap dan Musuh di Dalam","text":"Penyelidikan mereka memancing amarah geng jalanan dan pejabat korup New York. Ancaman pembunuhan dan surat ejekan dari sang pelaku mulai mengarah langsung ke markas tim."},{"title":"Jejak di Rumah Sakit Jiwa Lama","text":"Arsip lama di pedalaman New York mengungkap nama asli pelaku dan alasan obsesinya terhadap ketinggian serta air—menuntun tim menuju lokasi target berikutnya."},{"title":"Pengejaran di Penampungan Air","text":"Di tengah kegelapan reservoir raksasa kota, Kreizler membuktikan bahwa memahami kegelapan dalam jiwa manusia adalah satu-satunya cara menghentikannya."}]},{"id":18,"title":"The Talented Mr. Ripley","author":"Patricia Highsmith","year":1955,"genre":"Thriller Psikologis Klasik","summary":"Tom Ripley, pemuda cerdas yang hidup pas-pasan di New York, dibayar seorang pengusaha kaya untuk membujuk putranya Dickie Greenleaf pulang dari Italia. Namun pesona hidup mewah Dickie membangkitkan obsesi berbahaya dalam diri Tom.","chapters":[{"title":"Tawaran di Bar Manhattan","text":"Herbert Greenleaf mengira Tom adalah sahabat dekat putranya dan menawari perjalanan gratis ke pesisir Italia. Bagi Tom yang ahli meniru tanda tangan dan suara, ini tiket menuju hidup baru."},{"title":"Musim Panas di Mongibello","text":"Di desa pantai yang cerah, Tom terpikat oleh gaya hidup bebas Dickie dan kekasihnya Marge. Ia belajar melukis, berbahasa Italia, dan diam-diam menghafal setiap gerak-gerik Dickie."},{"title":"Perahu di Teluk San Remo","text":"Ketika Dickie mulai bosan dan ingin menjauh, Tom merancang perjalanan perahu berdua. Di tengah laut yang sunyi, keputusan dingin mengubah selamanya siapa Tom Ripley."},{"title":"Hidup dengan Nama Orang Lain","text":"Tom mengenakan cincin, paspor, dan gaya bicara Dickie. Ia memindahkan rekening bank, menulis surat atas nama Dickie, dan meluncur mulus dari Roma ke Venesia."},{"title":"Tamu yang Terlalu Tajam","text":"Freddie Miles dan Marge mulai mencium kejanggalan di balik hilangnya Dickie. Polisi Italia datang mengetuk pintu apartemen, memaksa Tom memainkan dua identitas sekaligus dengan ketenangan es."},{"title":"Bayangan di Setiap Dermaga","text":"Saat kapal merapat di Yunani dan surat wasiat palsu lolos pemeriksaan, Tom mendapatkan semua yang ia inginkan—namun ia tahu mulai hari itu, ia harus selalu menoleh ke belakang setiap kali mendengar langkah kaki."}]}]`),Yn=mg,sc="stasiun-pustaka-v1";function gg(){try{const i=JSON.parse(localStorage.getItem(sc)||"[]");return Array.isArray(i)?Array.from(new Set(i.filter(e=>typeof e=="number"&&e>=1&&e<=Yn.length))):[]}catch{return[]}}function rc(i){try{localStorage.setItem(sc,JSON.stringify(Array.from(new Set(i))))}catch{}}function oc(i,e){const t=Yn.filter(a=>!i.includes(a.id)),n=[];for(;n.length<e&&t.length>0;){const a=Math.floor(Math.random()*t.length);n.push(t.splice(a,1)[0])}return n}function cn(i){return i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}const lc="/stasiun-terakhir/";function cc(i,e=!1){return`<button class="book-card${e?" is-locked":""}" ${e?"disabled":`data-open-book="${i.id}"`}>
    <div class="cover${e?" locked":""}">
      ${e?'<div class="cover-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span>TERKUNCI</span></div>':`<img class="cover-img" src="${lc}covers/${String(i.id).padStart(2,"0")}.jpg" alt="Sampul ${cn(i.title)}" decoding="async" draggable="false" />`}
    </div>
    <div class="cover-cap">
      <b>${e?"Arsip Terkunci":cn(i.title)}</b>
      <small>${e?"Selesaikan rute untuk membuka":cn(i.author)}</small>
    </div>
  </button>`}function _g(i,e=0){const t=i.chapters[e]||i.chapters[0];return`<div class="reader-wrap" data-close-reader>
    <div class="reader" role="dialog" aria-label="${cn(i.title)}">
      <div class="reader-head">
        <img class="reader-thumb" src="${lc}covers/${String(i.id).padStart(2,"0")}.jpg" alt="Sampul ${cn(i.title)}" />
        <div class="reader-meta">
          <div class="reader-genre">${cn(i.genre)} · ${i.year}</div>
          <h3>${cn(i.title)}</h3>
          <div class="reader-author">${cn(i.author)}</div>
        </div>
        <button class="icon-btn" data-close-reader aria-label="Tutup">✕</button>
      </div>
      <div class="reader-summary">${cn(i.summary)}</div>
      <div class="chapter-tabs">
        ${i.chapters.map((n,a)=>`<button class="ch-tab${a===e?" active":""}" data-book-ch="${i.id}:${a}">Bab ${a+1}</button>`).join("")}
      </div>
      <div class="chapter-body">
        <h4>Bab ${e+1}: ${cn(t.title)}</h4>
        <p>${cn(t.text)}</p>
      </div>
    </div>
  </div>`}const Ja=document.getElementById("ui"),xg=document.getElementById("gl");let It=gg(),dn=!1,Yt=null,qi=[],Ha=null,jt=null,Wt="",ks="";const en=new pg(xg,i=>{jt=i,!dn&&!Yt&&xn()},(i,e,t)=>{Ha={won:i,carReached:e,mode:t};const a=oc(It,i?t==="ekspres"?3:t==="pengamat"?1:2:1);a.length>0&&(It=[...It,...a.map(s=>s.id)],rc(It)),qi=a,Wt="",xn()});window.__stasiun={...en.getDebugApi(),openShelf:()=>{dn=!0,Wt="",xn()},closeShelf:()=>{dn=!1,Wt="",xn()},unlockSample:i=>{const e=oc(It,i);It=[...It,...e.map(t=>t.id)],rc(It),Wt="",xn()}};function vg(){return'<a class="brand-badge" href="https://semuaide.github.io/" target="_blank" rel="noopener noreferrer">SEMUAIDE GITHUB</a>'}function Sg(){return'<a class="portal-btn" href="https://semuaide.github.io/" target="_blank" rel="noopener noreferrer">Kembali ke Portal</a>'}function Mg(i){return`<div class="title-wrap">
    <div class="top-row">
      ${vg()}
      <button class="pill-btn" data-open-shelf>📚 Arsip (${It.length}/${Yn.length})</button>
    </div>

    <div class="hero-card">
      <div class="eyebrow">JALUR BAWAH TANAH · 00:00</div>
      <h1>STASIUN<br/>TERAKHIR</h1>
      <p class="subtitle">Susuri 6 gerbong penuh hantu. Pasang sekring sebelum waktu habis, dan <b>Tahan Napas</b> saat sosok mendekat.</p>

      <div class="adaptive-pill">
        <span>Mesin Adaptif</span>
        <b>Level ${i.adaptive.skillLevel}/10</b>
        <small>${i.adaptive.lastAdjustment==="up"?"▲ Naik":i.adaptive.lastAdjustment==="down"?"▼ Melambat":"● Seimbang"}</small>
      </div>

      <div class="mode-list">
        <button class="mode-btn primary" data-start="rute">
          <div><b>Rute 6 Gerbong</b><small>Bertahan hidup &amp; buka pintu antar-gerbong</small></div>
          <span>MULAI →</span>
        </button>
        <button class="mode-btn" data-start="ekspres">
          <div><b>Ekspres Tengah Malam</b><small>Ketegangan tinggi · blackout lebih sering · +3 buku</small></div>
          <span>EKSPRES</span>
        </button>
        <button class="mode-btn" data-start="pengamat">
          <div><b>Mode Pengamat</b><small>Ketegangan ringan · eksplorasi atmosfer kereta</small></div>
          <span>SANTAI</span>
        </button>
      </div>
    </div>

    <div class="rule-strip">Geser layar untuk menoleh · Tahan <b>JALAN</b> untuk maju · Tahan <b>NAPAS</b> saat sosok lewat</div>
    ${Sg()}
  </div>`}function yg(){return`<div class="hud">
    <div class="hud-top">
      <div class="hud-chip">
        <b id="h-car">G1/6</b>
        <span id="h-fuses">⚡ 0/1</span>
        <span class="lv-tag" id="h-lv">LV 3</span>
      </div>
      <div class="hud-right">
        <div class="lives" id="h-lives" aria-label="Ketenangan"></div>
        <button class="icon-mini" id="h-mute" data-toggle-mute aria-label="Suara">🔊</button>
        <button class="icon-mini" data-to-title aria-label="Menu">☰</button>
      </div>
    </div>

    <div class="obj-bar">
      <span id="h-obj"></span>
      <div class="perk-row" id="h-perks"></div>
    </div>

    <div class="warn-banner" id="h-warn" hidden></div>
    <div class="toast" id="h-toast" hidden></div>
    <div class="fuse-overlay" id="h-fuse" hidden></div>
    <div class="power-flash" id="h-power" hidden>LISTRIK MENYALA</div>

    <div class="hud-bottom">
      <button class="act-btn" id="h-act" data-action hidden></button>
      <div class="breath-meter">
        <span id="h-breath-label">NAPAS &amp; SENTER (TERANG)</span>
        <div class="breath-track"><div class="breath-fill" id="h-breath-fill" style="width:100%"></div></div>
      </div>
      <div class="ctrl-row">
        <button class="ctrl-btn walk" id="h-walk" data-hold-walk>
          <b>JALAN</b>
          <small>Tahan untuk maju</small>
        </button>
        <button class="ctrl-btn breath" id="h-breath" data-hold-breath>
          <b>TAHAN NAPAS</b>
          <small>Matikan senter &amp; diam</small>
        </button>
      </div>
    </div>
  </div>`}function rl(i){var M,p;const e=document.getElementById("h-car");if(!e)return;e.textContent=`G${i.carIndex}/${i.totalCars}`;const t=document.getElementById("h-fuses");t&&(t.textContent=`⚡ ${i.fusesDone}/${i.fusesTotal}`);const n=document.getElementById("h-lv");n&&(n.textContent=`LV ${i.adaptive.skillLevel}`);const a=document.getElementById("h-lives");a&&(a.innerHTML=Array.from({length:i.maxLives},(f,y)=>`<span class="life-dot${y<i.lives?" on":""}"></span>`).join(""));const s=document.getElementById("h-mute");s&&(s.textContent=i.muted?"🔇":"🔊");const r=document.getElementById("h-obj");r&&(r.textContent=i.doorUnlocked?"Pintu terbuka — jalan ke ujung depan gerbong":`Perbaiki sekring (${i.fusesDone}/${i.fusesTotal}) · ${i.stationName}`);const o=document.getElementById("h-perks");if(o){const f=[];i.params.perks.bateraiStabil&&f.push("🔦 Baterai"),i.params.perks.napasPanjang&&f.push("🫁 Napas+"),i.params.perks.indraRel&&f.push("👁 Indra"),o.innerHTML=f.map(y=>`<span>${y}</span>`).join(""),o.hidden=f.length===0}const l=document.getElementById("h-warn");l&&(i.warningText?(l.hidden=!1,l.textContent=i.warningText,l.classList.toggle("urgent",i.warningUrgent)):l.hidden=!0);const c=document.getElementById("h-toast");c&&(i.toast&&!i.warningText?(c.hidden=!1,c.textContent=i.toast.text,c.className=`toast ${i.toast.tone}`):c.hidden=!0);const u=document.getElementById("h-act");u&&(i.fusePuzzle?u.hidden=!0:i.nearFuse?(u.hidden=!1,u.className="act-btn fuse",u.textContent="⚡ PERBAIKI SEKRING"):i.nearDoor?(u.hidden=!1,u.className="act-btn door",u.textContent=`🚪 BUKA PINTU → GERBONG ${i.carIndex<i.totalCars?i.carIndex+1:"AKHIR"}`):u.hidden=!0);const m=document.getElementById("h-breath-label");m&&(m.textContent=`NAPAS & SENTER ${i.holdingBreath?"(TERSEMBUNYI)":"(TERANG)"}`);const h=document.getElementById("h-breath-fill");h&&(h.style.width=`${i.breath}%`,h.classList.toggle("holding",i.holdingBreath)),(M=document.getElementById("h-walk"))==null||M.classList.toggle("active",i.walking),(p=document.getElementById("h-breath"))==null||p.classList.toggle("active",i.holdingBreath);const g=document.getElementById("h-fuse");if(g)if(i.fusePuzzle&&i.fusePuzzle.status!=="success"){g.hidden=!1;const f=[i.fusePuzzle.fuseId,i.fusePuzzle.status,i.fusePuzzle.selected??"",i.fusePuzzle.interruptActive?"1":"0",i.fusePuzzle.placed.map(y=>y??"-").join(","),i.fusePuzzle.tray.join(","),i.fusePuzzle.failReason].join("|");if(f!==ks)ks=f,g.innerHTML=bg(i);else{const y=g.querySelector(".fuse-timer");y&&(y.textContent=`${Math.max(0,i.fusePuzzle.timeLeft).toFixed(1)} dtk`,y.classList.toggle("urgent",i.fusePuzzle.timeLeft<5))}g.classList.toggle("interrupt",i.fusePuzzle.interruptActive)}else g.hidden=!0,g.innerHTML="",ks="";const _=document.getElementById("h-power");_&&(_.hidden=!i.powerOn)}function bg(i){const e=i.fusePuzzle,t=Math.max(0,e.timeLeft).toFixed(1),n=e.colors.map((s,r)=>{const o=e.placed[r],l=al(s);return`<button class="fuse-slot${o?" filled":""}" data-fuse-slot="${r}" style="--fuse:${l.hex}">
        <span>${l.label}</span>
        <b>${o?"TERPASANG":"KOSONG"}</b>
      </button>`}).join(""),a=e.tray.map(s=>{const r=al(s);return`<button class="fuse-piece${e.selected===s?" selected":""}" data-fuse-color="${s}" style="--fuse:${r.hex}">${r.label}</button>`}).join("");return e.status==="fail"?`<div class="fuse-panel fail">
      <div class="fuse-kicker">TERSENGAT</div>
      <h3>Perbaikan gagal</h3>
      <p>${e.failReason}</p>
      <button class="act-btn fuse" data-fuse-retry>COBA LAGI</button>
    </div>`:`<div class="fuse-panel">
    <div class="fuse-head">
      <div>
        <div class="fuse-kicker">PANEL SEKRING #${e.fuseId}</div>
        <b>Pasang warna yang cocok</b>
      </div>
      <div class="fuse-timer${e.timeLeft<5?" urgent":""}">${t} dtk</div>
    </div>
    <div class="fuse-slots">${n}</div>
    <div class="fuse-tray">${a}</div>
    <p class="fuse-help">Ketuk sekring, lalu ketuk slot warnanya. Saat sosok muncul, tahan napas.</p>
    ${e.interruptActive?'<div class="fuse-interrupt">ADA YANG DI BELAKANG — TAHAN NAPAS!</div>':""}
  </div>`}function Eg(i){const e=i.screen==="won",t=(Ha==null?void 0:Ha.carReached)??i.carIndex,n=e?`Hadiah Arsip Baru (+${qi.length})`:qi.length>0?"Hadiah Penghibur Arsip (+1)":"Semua 18 Buku Arsip Sudah Terbuka!";return`<div class="end-wrap">
    <div class="end-card">
      <div class="end-badge ${e?"win":"loss"}">${e?"SELAMAT SAMPAI STASIUN TERAKHIR":`TERHENTI DI GERBONG ${t}`}</div>
      <h2>${e?"Kereta Berhenti di Fajar":"Lampu Gerbong Padam"}</h2>
      <p class="end-sub">${e?`Kamu melewati 6 gerbong dengan ${i.stealthDodges} penghindaran sunyi. Mesin adaptif kini di Level ${i.adaptive.skillLevel}/10.`:`Jangan menyerah—mesin adaptif menyesuaikan ritme ke Level ${i.adaptive.skillLevel}/10 agar percobaan berikutnya lebih seimbang.`}</p>

      <div class="reward-box">
        <div class="reward-head">${n}</div>
        ${qi.length>0?`<div class="reward-grid">${qi.map(a=>cc(a,!1)).join("")}</div>`:'<div class="reward-empty">Buka Rak Arsip untuk membaca 18 koleksi buku horor &amp; thriller.</div>'}
      </div>

      <div class="end-actions">
        <button class="mode-btn primary" data-start="${i.mode}"><span>MAIN LAGI →</span></button>
        <div class="end-row">
          <button class="pill-btn" data-open-shelf>📚 Rak Arsip (${It.length}/${Yn.length})</button>
          <button class="pill-btn" data-to-title>Menu Utama</button>
        </div>
      </div>
    </div>
  </div>`}function Tg(){return`<div class="shelf-wrap">
    <div class="shelf-head">
      <div>
        <div class="eyebrow">PUSTAKA STASIUN TERAKHIR</div>
        <h2>Arsip Horor &amp; Thriller (${It.length}/${Yn.length})</h2>
      </div>
      <button class="icon-btn" data-close-shelf aria-label="Tutup">✕</button>
    </div>
    <div class="shelf-grid">
      ${[...Yn].sort((i,e)=>Number(It.includes(e.id))-Number(It.includes(i.id))).map(i=>cc(i,!It.includes(i.id))).join("")}
    </div>
  </div>`}function xn(){if(!jt)return;const i=Yt?`reader:${Yt.book.id}:${Yt.chapter}:${dn}`:dn?`shelf:${It.length}`:jt.screen==="playing"?"playing":`${jt.screen}:${It.length}:${jt.adaptive.skillLevel}`;if(i==="playing"&&Wt==="playing"){rl(jt);return}if(i!==Wt){Wt=i;let e="";dn?e=Tg():jt.screen==="title"?e=Mg(jt):jt.screen==="playing"?e=yg():e=Eg(jt),Yt&&(e+=_g(Yt.book,Yt.chapter)),Ja.innerHTML=e,jt.screen==="playing"&&!dn&&!Yt&&(Ag(),rl(jt))}}function Ag(){const i=Ja.querySelector("[data-hold-walk]");if(i){const t=a=>{a.preventDefault(),en.setWalking(!0)},n=a=>{a.preventDefault(),en.setWalking(!1)};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n),i.addEventListener("pointercancel",n)}const e=Ja.querySelector("[data-hold-breath]");if(e){const t=a=>{a.preventDefault(),en.setHoldingBreath(!0)},n=a=>{a.preventDefault(),en.setHoldingBreath(!1)};e.addEventListener("pointerdown",t),e.addEventListener("pointerup",n),e.addEventListener("pointerleave",n),e.addEventListener("pointercancel",n)}}Ja.addEventListener("click",i=>{const e=i.target,t=e.closest("[data-book-ch]");if(t){const[o,l]=(t.dataset.bookCh||"").split(":").map(Number),c=Yn.find(u=>u.id===o);c&&(Yt={book:c,chapter:l||0},Wt="",xn());return}if(e.closest("[data-close-reader]")&&(e.hasAttribute("data-close-reader")||e.closest(".icon-btn"))){Yt=null,Wt="",xn();return}const n=e.closest("[data-open-book]");if(n){const o=Number(n.dataset.openBook),l=Yn.find(c=>c.id===o);l&&(Yt={book:l,chapter:0},Wt="",xn());return}const a=e.closest("[data-start]");if(a){dn=!1,Yt=null,Wt="",en.startGame(a.dataset.start||"rute");return}if(e.closest("[data-open-shelf]")){dn=!0,Wt="",xn();return}if(e.closest("[data-close-shelf]")){dn=!1,Wt="",xn();return}if(e.closest("[data-to-title]")){dn=!1,Yt=null,Wt="",en.returnToTitle();return}if(e.closest("[data-toggle-mute]")){en.toggleMute();return}if(e.closest("[data-action]")){en.triggerAction();return}const s=e.closest("[data-fuse-color]");if(s!=null&&s.dataset.fuseColor){en.selectFuse(s.dataset.fuseColor);return}const r=e.closest("[data-fuse-slot]");if(r!=null&&r.dataset.fuseSlot){en.placeFuse(Number(r.dataset.fuseSlot));return}e.closest("[data-fuse-retry]")&&en.retryFuse()});
