var Tc=Object.defineProperty;var Ac=(i,e,t)=>e in i?Tc(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var me=(i,e,t)=>Ac(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dr="188",wc=0,uo=1,Rc=2,Na=1,Cc=2,Xi=3,ii=0,zt=1,cn=2,Ei=0,Yi=1,ho=2,fo=3,po=4,Pc=5,yi=100,Lc=101,Dc=102,Ic=103,kc=104,Nc=200,Uc=201,Fc=202,Oc=203,Sl=204,Ml=205,Bc=206,zc=207,Gc=208,Hc=209,Vc=210,Wc=211,Xc=212,qc=213,Kc=214,Hs=0,Vs=1,Ws=2,Ji=3,Xs=4,qs=5,Ks=6,Ys=7,yl=0,Yc=1,$c=2,Ln=0,bl=1,El=2,Tl=3,Ir=4,Al=5,wl=6,Rl=7,Cl=300,Wn=301,ai=302,Ua=303,Fa=304,si=1e3,Cn=1001,$s=1002,pt=1003,os=1004,mo=1005,Xt=1006,Zc=1007,Ri=1008,Jt=1009,Pl=1010,Ll=1011,ji=1012,kr=1013,Mn=1014,un=1015,yn=1016,Nr=1017,Ur=1018,Ci=1020,Dl=35902,Il=35899,kl=1021,Nl=1022,vn=1023,In=1026,Rn=1027,Ul=1028,Fr=1029,ri=1030,Or=1031,Br=1033,Oa=33776,Ba=33777,za=33778,Ga=33779,Zs=35840,Js=35841,js=35842,Qs=35843,er=36196,tr=37492,nr=37496,ir=37488,ar=37489,Wa=37490,sr=37491,rr=37808,or=37809,lr=37810,cr=37811,ur=37812,hr=37813,dr=37814,fr=37815,pr=37816,mr=37817,gr=37818,_r=37819,xr=37820,vr=37821,Sr=36492,Mr=36494,yr=36495,br=36283,Er=36284,Xa=36285,Tr=36286,Jc=3200,Ar=0,jc=1,Gn="",yt="srgb",qa="srgb-linear",Ka="linear",et="srgb",ls=7680,Qc=519,eu=512,tu=513,nu=514,Fl=515,iu=516,au=517,Ol=518,Bl=519,su=35044,go="300 es",hn=2e3,Qi=2001;function ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){const i=Ya("canvas");return i.style.display="block",i}const _o={};function xo(...i){const e="THREE."+i.shift();console.log(e,...i)}function zl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=zl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=zl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){const e=i.join(" ");e in _o||(_o[e]=!0,Ne(...i))}function lu(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const cu={[Hs]:Hs,[Ws]:Ks,[Xs]:Xs,[Ji]:qs,[Vs]:Vs,[Ks]:Ws,[Ys]:Ys,[qs]:Ji};class ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cs=Math.PI/180,$a=180/Math.PI;function ia(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function us(i,e,t){return(1-t)*i+t*e}function wr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=zr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function du(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=zr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const $r=class $r{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$r.prototype.isVector2=!0;let Ve=$r;class Ii{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],c=n[a+1],h=n[a+2],m=n[a+3],u=s[r+0],g=s[r+1],_=s[r+2],M=s[r+3];if(m!==M||l!==u||c!==g||h!==_){let p=l*u+c*g+h*_+m*M;p<0&&(u=-u,g=-g,_=-_,M=-M,p=-p);let f=1-o;if(p<.9995){const b=Math.acos(p),C=Math.sin(b);f=Math.sin(f*b)/C,o=Math.sin(o*b)/C,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+M*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+M*o;const b=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=b,c*=b,h*=b,m*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],h=n[a+3],m=s[r],u=s[r+1],g=s[r+2],_=s[r+3];return e[t]=o*_+h*m+l*g-c*u,e[t+1]=l*_+h*u+c*m-o*g,e[t+2]=c*_+h*g+o*u-l*m,e[t+3]=h*_-o*m-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(a/2),m=o(s/2),u=l(n/2),g=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"YXZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"ZXY":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"ZYX":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"YZX":this._x=u*h*m+c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m-u*g*_;break;case"XZY":this._x=u*h*m-c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m+u*g*_;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],u=n+o+m;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(s-c)*g,this._z=(r-a)*g}else if(n>o&&n>m){const g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(a+r)/g,this._z=(s+c)/g}else if(o>m){const g=2*Math.sqrt(1+o-n-m);this._w=(s-c)/g,this._x=(a+r)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+m-n-o);this._w=(r-a)/g,this._x=(s+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-a*o,this._w=r*h-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zr=class Zr{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*n),h=2*(o*t-s*a),m=2*(s*n-r*t);return this.x=t+l*c+r*m-o*h,this.y=n+l*h+o*c-s*m,this.z=a+l*m+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hs.copy(this).projectOnVector(e),this.sub(hs)}reflect(e){return this.sub(hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zr.prototype.isVector3=!0;let z=Zr;const hs=new z,vo=new Ii,Jr=class Jr{constructor(e,t,n,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c)}set(e,t,n,a,s,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],_=n[8],M=a[0],p=a[3],f=a[6],b=a[1],C=a[4],T=a[7],w=a[2],E=a[5],d=a[8];return s[0]=r*M+o*b+l*w,s[3]=r*p+o*C+l*E,s[6]=r*f+o*T+l*d,s[1]=c*M+h*b+m*w,s[4]=c*p+h*C+m*E,s[7]=c*f+h*T+m*d,s[2]=u*M+g*b+_*w,s[5]=u*p+g*C+_*E,s[8]=u*f+g*T+_*d,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*s*h+n*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*r-o*c,u=o*l-h*s,g=c*s-r*l,_=t*m+n*u+a*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=m*M,e[1]=(a*c-h*n)*M,e[2]=(o*n-a*r)*M,e[3]=u*M,e[4]=(h*t-a*l)*M,e[5]=(a*s-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(r*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ds.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ds.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ds.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jr.prototype.isMatrix3=!0;let Ue=Jr;const ds=new Ue,So=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mo=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){const i={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===et&&(a.r=Dn(a.r),a.g=Dn(a.g),a.b=Dn(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===et&&(a.r=Ti(a.r),a.g=Ti(a.g),a.b=Ti(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Gn?Ka:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qa]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:So,fromXYZ:Mo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:So,fromXYZ:Mo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}const Ke=fu();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class pu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ui===void 0&&(ui=Ya("canvas")),ui.width=e.width,ui.height=e.height;const a=ui.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Dn(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mu=0;class Gr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(fs(a[r].image)):s.push(fs(a[r]))}else s=fs(a);n.url=s}return t||(e.images[this.uuid]=n),n}}function fs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let gu=0;const ps=new z;class Dt extends ci{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Cn,a=Cn,s=Xt,r=Ri,o=vn,l=Jt,c=Dt.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ia(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ps).x}get height(){return this.source.getSize(ps).y}get depth(){return this.source.getSize(ps).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Cl;Dt.DEFAULT_ANISOTROPY=1;const jr=class jr{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=qe(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s;const l=e.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],_=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,T=(g+1)/2,w=(f+1)/2,E=(h+u)/4,d=(m+M)/4,S=(_+p)/4;return C>T&&C>w?C<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(C),a=E/n,s=d/n):T>w?T<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(T),n=E/a,s=S/a):w<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),n=d/s,a=S/s),this.set(n,a,s,t),this}let b=Math.sqrt((p-_)*(p-_)+(m-M)*(m-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(m-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jr.prototype.isVector4=!0;let ct=jr;class _u extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const a=n.count;for(let s=0;s<a;s++)this.textures[s]=new Dt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends _u{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gl extends Dt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=pt,this.minFilter=pt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xu extends Dt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=pt,this.minFilter=pt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ja=class ja{constructor(e,t,n,a,s,r,o,l,c,h,m,u,g,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,c,h,m,u,g,_,M,p)}set(e,t,n,a,s,r,o,l,c,h,m,u,g,_,M,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=_,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,a=1/hi.setFromMatrixColumn(e,0).length(),s=1/hi.setFromMatrixColumn(e,1).length(),r=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const u=r*h,g=r*m,_=o*h,M=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=g+_*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=_+g*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,g=l*m,_=c*h,M=c*m;t[0]=u+M*o,t[4]=_*o-g,t[8]=r*c,t[1]=r*m,t[5]=r*h,t[9]=-o,t[2]=g*o-_,t[6]=M+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,g=l*m,_=c*h,M=c*m;t[0]=u-M*o,t[4]=-r*m,t[8]=_+g*o,t[1]=g+_*o,t[5]=r*h,t[9]=M-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,g=r*m,_=o*h,M=o*m;t[0]=l*h,t[4]=_*c-g,t[8]=u*c+M,t[1]=l*m,t[5]=M*c+u,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,g=r*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-u*m,t[8]=_*m+g,t[1]=m,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*m+_,t[10]=u-M*m}else if(e.order==="XZY"){const u=r*l,g=r*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=u*m+M,t[5]=r*h,t[9]=g*m-_,t[2]=_*m-g,t[6]=o*h,t[10]=M*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vu,e,Su)}lookAt(e,t,n){const a=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Un.crossVectors(n,qt),Un.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Un.crossVectors(n,qt)),Un.normalize(),oa.crossVectors(qt,Un),a[0]=Un.x,a[4]=oa.x,a[8]=qt.x,a[1]=Un.y,a[5]=oa.y,a[9]=qt.y,a[2]=Un.z,a[6]=oa.z,a[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],_=n[2],M=n[6],p=n[10],f=n[14],b=n[3],C=n[7],T=n[11],w=n[15],E=a[0],d=a[4],S=a[8],I=a[12],R=a[1],k=a[5],F=a[9],L=a[13],G=a[2],H=a[6],J=a[10],O=a[14],Q=a[3],W=a[7],ee=a[11],de=a[15];return s[0]=r*E+o*R+l*G+c*Q,s[4]=r*d+o*k+l*H+c*W,s[8]=r*S+o*F+l*J+c*ee,s[12]=r*I+o*L+l*O+c*de,s[1]=h*E+m*R+u*G+g*Q,s[5]=h*d+m*k+u*H+g*W,s[9]=h*S+m*F+u*J+g*ee,s[13]=h*I+m*L+u*O+g*de,s[2]=_*E+M*R+p*G+f*Q,s[6]=_*d+M*k+p*H+f*W,s[10]=_*S+M*F+p*J+f*ee,s[14]=_*I+M*L+p*O+f*de,s[3]=b*E+C*R+T*G+w*Q,s[7]=b*d+C*k+T*H+w*W,s[11]=b*S+C*F+T*J+w*ee,s[15]=b*I+C*L+T*O+w*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],u=e[10],g=e[14],_=e[3],M=e[7],p=e[11],f=e[15],b=l*g-c*u,C=o*g-c*m,T=o*u-l*m,w=r*g-c*h,E=r*u-l*h,d=r*m-o*h;return t*(M*b-p*C+f*T)-n*(_*b-p*w+f*E)+a*(_*C-M*w+f*d)-s*(_*T-M*E+p*d)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(s*h-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],u=e[10],g=e[11],_=e[12],M=e[13],p=e[14],f=e[15],b=t*o-n*r,C=t*l-a*r,T=t*c-s*r,w=n*l-a*o,E=n*c-s*o,d=a*c-s*l,S=h*M-m*_,I=h*p-u*_,R=h*f-g*_,k=m*p-u*M,F=m*f-g*M,L=u*f-g*p,G=b*L-C*F+T*k+w*R-E*I+d*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/G;return e[0]=(o*L-l*F+c*k)*H,e[1]=(a*F-n*L-s*k)*H,e[2]=(M*d-p*E+f*w)*H,e[3]=(u*E-m*d-g*w)*H,e[4]=(l*R-r*L-c*I)*H,e[5]=(t*L-a*R+s*I)*H,e[6]=(p*T-_*d-f*C)*H,e[7]=(h*d-u*T+g*C)*H,e[8]=(r*F-o*R+c*S)*H,e[9]=(n*R-t*F-s*S)*H,e[10]=(_*E-M*T+f*b)*H,e[11]=(m*T-h*E-g*b)*H,e[12]=(o*I-r*k-l*S)*H,e[13]=(t*k-n*I+a*S)*H,e[14]=(M*C-_*w-p*b)*H,e[15]=(h*w-m*C+u*b)*H,this}scale(e){const t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+n,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,h=r+r,m=o+o,u=s*c,g=s*h,_=s*m,M=r*h,p=r*m,f=o*m,b=l*c,C=l*h,T=l*m,w=n.x,E=n.y,d=n.z;return a[0]=(1-(M+f))*w,a[1]=(g+T)*w,a[2]=(_-C)*w,a[3]=0,a[4]=(g-T)*E,a[5]=(1-(u+f))*E,a[6]=(p+b)*E,a[7]=0,a[8]=(_+C)*d,a[9]=(p-b)*d,a[10]=(1-(u+M))*d,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=hi.set(a[0],a[1],a[2]).length();const o=hi.set(a[4],a[5],a[6]).length(),l=hi.set(a[8],a[9],a[10]).length();s<0&&(r=-r),an.copy(this);const c=1/r,h=1/o,m=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=m,an.elements[9]*=m,an.elements[10]*=m,t.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,a,s,r,o=hn,l=!1){const c=this.elements,h=2*s/(t-e),m=2*s/(n-a),u=(t+e)/(t-e),g=(n+a)/(n-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===hn)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Qi)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=hn,l=!1){const c=this.elements,h=2/(t-e),m=2/(n-a),u=-(t+e)/(t-e),g=-(n+a)/(n-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===hn)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===Qi)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ja.prototype.isMatrix4=!0;let ht=ja;const hi=new z,an=new ht,vu=new z(0,0,0),Su=new z(1,1,1),Un=new z,oa=new z,qt=new z,yo=new ht,bo=new Ii;class Xn{constructor(e=0,t=0,n=0,a=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],m=a[2],u=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bo.setFromEuler(this),this.setFromQuaternion(bo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Hl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mu=0;const Eo=new z,di=new Ii,bn=new ht,la=new z,zi=new z,yu=new z,bu=new Ii,To=new z(1,0,0),Ao=new z(0,1,0),wo=new z(0,0,1),Ro={type:"added"},Eu={type:"removed"},fi={type:"childadded",child:null},ms={type:"childremoved",child:null};let gs=!0,_s=!0;class Gt extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new z,t=new Xn,n=new Ii,a=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ue}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=gs,this.matrixWorldAutoUpdate=_s,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(To,e)}rotateY(e){return this.rotateOnAxis(Ao,e)}rotateZ(e){return this.rotateOnAxis(wo,e)}translateOnAxis(e,t){return Eo.copy(e).applyQuaternion(this.quaternion),this.position.add(Eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(To,e)}translateY(e){return this.translateOnAxis(Ao,e)}translateZ(e){return this.translateOnAxis(wo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(zi,la,this.up):bn.lookAt(la,zi,this.up),this.quaternion.setFromRotationMatrix(bn),a&&(bn.extractRotation(a.matrixWorld),di.setFromRotationMatrix(bn),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ro),fi.child=e,this.dispatchEvent(fi),fi.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eu),ms.child=e,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ro),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const m=l[c];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),m=r(e.shapes),u=r(e.skeletons),g=r(e.animations),_=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=a,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_s}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_s=e}}Gt.DEFAULT_UP=new z(0,1,0);class Pt extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tu={type:"move"};class xs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function vs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=Ke.workingColorSpace){if(e=uu(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=vs(r,s,e+1/3),this.g=vs(r,s,e),this.b=vs(r,s,e-1/3)}return Ke.colorSpaceToWorking(this,a),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=Vl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ke.workingToColorSpace(Ct.copy(this),e),Math.round(qe(Ct.r*255,0,255))*65536+Math.round(qe(Ct.g*255,0,255))*256+Math.round(qe(Ct.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ct.copy(this),t);const n=Ct.r,a=Ct.g,s=Ct.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const m=r-o;switch(c=h<=.5?m/(r+o):m/(2-r-o),r){case n:l=(a-s)/m+(a<s?6:0);break;case a:l=(s-n)/m+2;break;case s:l=(n-a)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=yt){Ke.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,a=Ct.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(Zn),sn.s===0&&(sn.h=Zn.h),Zn.s===0&&(Zn.h=sn.h);const n=us(sn.h,Zn.h,t),a=us(sn.s,Zn.s,t),s=us(sn.l,Zn.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new We;We.NAMES=Vl;class Hr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new Hr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Au extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const rn=new z,En=new z,Ss=new z,Tn=new z,pi=new z,mi=new z,Co=new z,Ms=new z,ys=new z,bs=new z,Es=new ct,Ts=new ct,As=new ct;class Hn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),rn.subVectors(e,t),a.cross(rn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){rn.subVectors(a,t),En.subVectors(n,t),Ss.subVectors(e,t);const r=rn.dot(rn),o=rn.dot(En),l=rn.dot(Ss),c=En.dot(En),h=En.dot(Ss),m=r*c-o*o;if(m===0)return s.set(0,0,0),null;const u=1/m,g=(c*l-o*h)*u,_=(r*h-o*l)*u;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tn.x),l.addScaledVector(r,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return Es.setScalar(0),Ts.setScalar(0),As.setScalar(0),Es.fromBufferAttribute(e,t),Ts.fromBufferAttribute(e,n),As.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(Es,s.x),r.addScaledVector(Ts,s.y),r.addScaledVector(As,s.z),r}static isFrontFacing(e,t,n,a){return rn.subVectors(n,t),En.subVectors(e,t),rn.cross(En).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,s=this.c;let r,o;pi.subVectors(a,n),mi.subVectors(s,n),Ms.subVectors(e,n);const l=pi.dot(Ms),c=mi.dot(Ms);if(l<=0&&c<=0)return t.copy(n);ys.subVectors(e,a);const h=pi.dot(ys),m=mi.dot(ys);if(h>=0&&m<=h)return t.copy(a);const u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(pi,r);bs.subVectors(e,s);const g=pi.dot(bs),_=mi.dot(bs);if(_>=0&&g<=_)return t.copy(s);const M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(mi,o);const p=h*_-g*m;if(p<=0&&m-h>=0&&g-_>=0)return Co.subVectors(s,a),o=(m-h)/(m-h+(g-_)),t.copy(a).addScaledVector(Co,o);const f=1/(p+M+u);return r=M*f,o=u*f,t.copy(n).addScaledVector(pi,r).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class aa{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,on):on.fromBufferAttribute(s,r),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gi),ua.subVectors(this.max,Gi),gi.subVectors(e.a,Gi),_i.subVectors(e.b,Gi),xi.subVectors(e.c,Gi),!ws(wu,gi,_i,xi,ua)))return!1;Fn.subVectors(_i,gi),On.subVectors(xi,_i),Jn.subVectors(gi,xi);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Jn.z,Jn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Jn.z,0,-Jn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Jn.y,Jn.x,0];return ws(t,gi,_i,xi,ua)?(ha.crossVectors(Fn,On),t=[ha.x,ha.y,ha.z],ws(t,gi,_i,xi,ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new z,new z,new z,new z,new z,new z,new z,new z],on=new z,ca=new aa,gi=new z,_i=new z,xi=new z,Fn=new z,On=new z,Jn=new z,Gi=new z,ua=new z,ha=new z,jn=new z,wu=[1,0,0,0,1,0,0,0,1];function ws(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){jn.fromArray(i,s);const o=a.x*Math.abs(jn.x)+a.y*Math.abs(jn.y)+a.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const _t=new z,da=new Ve;let Ru=0;class Vn extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?zr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}}class Wl extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xl extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Cu=new aa,Hi=new z,Rs=new z;class Qa{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cu.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hi.subVectors(e,this.center);const t=Hi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Hi,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hi.copy(e.center).add(Rs)),this.expandByPoint(Hi.copy(e.center).sub(Rs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Pu=0;const jt=new ht,Cs=new Gt,vi=new z,Kt=new aa,Vi=new aa,pn=new z,fa=new z,pa=new z;class en extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?Xl:Wl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Cs.lookAt(e),Cs.updateMatrix(),this.applyMatrix4(Cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const s=t[n];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,Kt.min),pa.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(Kt.min,Vi.min),pa.addVectors(Kt.max,Vi.max),Kt.expandByPoint(fa),Kt.expandByPoint(pa)):(Kt.expandByPoint(Vi.min),Kt.expandByPoint(Vi.max))}Kt.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)pn.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(pn));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(e,c),pn.add(vi)),a=Math.max(a,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,l[I]=new z;const h=new z,m=new z,u=new z,g=new Ve,_=new Ve,M=new Ve,p=new z,f=new z;function b(I,R,k){c[I]=c[R]=c[k]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),g.fromBufferAttribute(s,I),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,k),m.sub(h),u.sub(h),_.sub(g),M.sub(g);const F=1/(_.x*M.y-M.x*_.y);isFinite(F)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(F),f.copy(u).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[k].add(p),l[I].add(f),l[R].add(f),l[k].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let I=0,R=C.length;I<R;++I){const k=C[I],F=k.start,L=k.count;for(let G=F,H=Math.min(e.count,F+L);G<H;G+=3)b(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const T=new z,w=new z,E=new z,d=new z;function S(I){E.fromBufferAttribute(a,I),d.copy(E);const R=o[I];T.copy(R),T.sub(E.multiplyScalar(E.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),w.crossVectors(d,R);const F=w.dot(l[I])<0?-1:1;r.setXYZW(I,T.x,T.y,T.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const a=new z,s=new z,r=new z,o=new z,l=new z,c=new z,h=new z,m=new z;if(e)for(let u=0,g=e.count;u<g;u+=3){const _=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,p),h.subVectors(r,s),m.subVectors(a,s),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)a.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),m.subVectors(a,s),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h);let g=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new Vn(u,h,m)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,m=c.length;h<m;h++){const u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){const g=c[m];h.push(g.toJSON(e.data))}h.length>0&&(a[l]=h,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],m=s[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const m=r[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ps=new z,Lu=new z,Du=new Ue;class zn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Ps.subVectors(n,t).cross(Lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const a=e.delta(Ps),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Du.getNormalMatrix(e),a=this.coplanarPoint(Ps).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Iu=0;class ki extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Yi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Ml,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wn=new z,Ls=new z,ma=new z,ga=new z;class ql{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Ls.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(Ls);const s=e.distanceTo(t)*.5,r=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-r*r);let m,u,g,_;if(h>0)if(m=r*l-o,u=r*o-l,_=s*h,m>=0)if(u>=-_)if(u<=_){const M=1/h;m*=M,u*=M,g=m*(m+r*u+2*o)+u*(r*m+u+2*l)+c}else u=s,m=Math.max(0,-(r*u+o)),g=-m*m+u*(u+2*l)+c;else u=-s,m=Math.max(0,-(r*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-r*s+o)),u=m>0?-s:Math.min(Math.max(-s,-l),s),g=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-s,-l),s),g=u*(u+2*l)+c):(m=Math.max(0,-(r*s+o)),u=m>0?s:Math.min(Math.max(-s,-l),s),g=-m*m+u*(u+2*l)+c);else u=r>0?-s:s,m=Math.max(0,-(r*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),a&&a.copy(Ls).addScaledVector(ma,u),g}intersectSphere(e,t){if(e.radius<0)return null;wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),a=wn.dot(wn)-n*n,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-r.x,u=e.y-r.y,g=e.z-r.z,_=t.x-r.x,M=t.y-r.y,p=t.z-r.z,f=n.x-r.x,b=n.y-r.y,C=n.z-r.z,T=Math.abs(l),w=Math.abs(c),E=Math.abs(h);let d,S,I,R,k,F,L,G,H,J,O,Q;if(T>=w&&T>=E?(I=l,F=m,H=_,Q=f,l>=0?(d=c,S=h,R=u,k=g,L=M,G=p,J=b,O=C):(d=h,S=c,R=g,k=u,L=p,G=M,J=C,O=b)):w>=E?(I=c,F=u,H=M,Q=b,c>=0?(d=h,S=l,R=g,k=m,L=p,G=_,J=C,O=f):(d=l,S=h,R=m,k=g,L=_,G=p,J=f,O=C)):(I=h,F=g,H=p,Q=C,h>=0?(d=l,S=c,R=m,k=u,L=_,G=M,J=f,O=b):(d=c,S=l,R=u,k=m,L=M,G=_,J=b,O=f)),I===0)return null;const W=d/I,ee=S/I,de=1/I,Me=R-W*F,Oe=k-ee*F,Z=L-W*H,ue=G-ee*H,ye=J-W*Q,Pe=O-ee*Q,he=ye*ue-Pe*Z,ke=Me*Pe-Oe*ye,ot=Z*Oe-ue*Me;if(a){if(he<0||ke<0||ot<0)return null}else if((he<0||ke<0||ot<0)&&(he>0||ke>0||ot>0))return null;const Le=he+ke+ot;if(Le===0)return null;const $e=de*(he*F+ke*H+ot*Q);return(Le>0?$e<0:$e>0)?null:this.at($e/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ku extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Po=new ht,Qn=new ql,_a=new Qa,Lo=new z,xa=new z,va=new z,Sa=new z,Do=new z,Io=new z,ko=new z,Ma=new Ve,ya=new Ve,ba=new Ve,Ds=new ct,Ea=new ct,No=new z,Ta=new z;class be extends Gt{constructor(e=new en,t=new ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){Ea.setScalar(0);for(let c=0,h=r.length;c<h;c++){const m=l[c];m!==0&&(Ds.fromBufferAttribute(r[c],t),o?Ea.addScaledVector(Ds,m):Ea.addScaledVector(Ds.sub(n),m))}n.add(Ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(_a.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(_a,Lo)===null||Qn.origin.distanceToSquared(Lo)>(e.far-e.near)**2))&&(Po.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(Po),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,m=s.attributes.normal,u=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const p=u[_],f=r[p.materialIndex],b=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let T=b,w=C;T<w;T+=3){const E=o.getX(T),d=o.getX(T+1),S=o.getX(T+2);a=Aa(this,f,e,n,c,h,m,E,d,S),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{const _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=_,f=M;p<f;p+=3){const b=o.getX(p),C=o.getX(p+1),T=o.getX(p+2);a=Aa(this,r,e,n,c,h,m,b,C,T),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const p=u[_],f=r[p.materialIndex],b=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=b,w=C;T<w;T+=3){const E=T,d=T+1,S=T+2;a=Aa(this,f,e,n,c,h,m,E,d,S),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{const _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=_,f=M;p<f;p+=3){const b=p,C=p+1,T=p+2;a=Aa(this,r,e,n,c,h,m,b,C,T),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}}function Nu(i,e,t,n,a,s,r,o){let l;if(e.side===zt?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===ii,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Aa(i,e,t,n,a,s,r,o,l,c){i.getVertexAttribute("position",o,xa),i.getVertexAttribute("position",l,va),i.getVertexAttribute("position",c,Sa);const h=Nu(i,e,t,n,xa,va,Sa,No);if(h){const m=new z;Hn.getBarycoord(No,xa,va,Sa,m),a&&(i.getVertexAttribute("uv",o,Ma),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,ba),h.uv=new Ve().addScaledVector(Ma,m.x).addScaledVector(ya,m.y).addScaledVector(ba,m.z)),s&&(i.getVertexAttribute("uv1",o,Ma),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,ba),h.uv1=new Ve().addScaledVector(Ma,m.x).addScaledVector(ya,m.y).addScaledVector(ba,m.z)),r&&(i.getVertexAttribute("normal",o,Do),i.getVertexAttribute("normal",l,Io),i.getVertexAttribute("normal",c,ko),h.normal=new z().addScaledVector(Do,m.x).addScaledVector(Io,m.y).addScaledVector(ko,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new z,materialIndex:0};Hn.getNormal(xa,va,Sa,u.normal),h.face=u,h.barycoord=m}return h}class Uu extends Dt{constructor(e=null,t=1,n=1,a,s,r,o,l,c=pt,h=pt,m,u){super(null,r,o,l,c,h,a,s,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ei=new Qa,Fu=new Ve(.5,.5),wa=new z;class ea{constructor(e=new zn,t=new zn,n=new zn,a=new zn,s=new zn,r=new zn){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],m=s[5],u=s[6],g=s[7],_=s[8],M=s[9],p=s[10],f=s[11],b=s[12],C=s[13],T=s[14],w=s[15];if(a[0].setComponents(c-r,g-h,f-_,w-b).normalize(),a[1].setComponents(c+r,g+h,f+_,w+b).normalize(),a[2].setComponents(c+o,g+m,f+M,w+C).normalize(),a[3].setComponents(c-o,g-m,f-M,w-C).normalize(),n)a[4].setComponents(l,u,p,T).normalize(),a[5].setComponents(c-l,g-u,f-p,w-T).normalize();else if(a[4].setComponents(c-l,g-u,f-p,w-T).normalize(),t===hn)a[5].setComponents(c+l,g+u,f+p,w+T).normalize();else if(t===Qi)a[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Fu.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(wa.x=a.normal.x>0?e.max.x:e.min.x,wa.y=a.normal.y>0?e.max.y:e.min.y,wa.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uo=new ht;class Vr{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){const s=t[a];Uo.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new ea),n[a].setFromProjectionMatrix(Uo,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new ea),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new Vr().copy(this)}}class Kl extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fo=new ht,Rr=new ql,Ra=new Qa,Ca=new z;class Ou extends Gt{constructor(e=new en,t=new Kl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(a),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;Fo.copy(a).invert(),Rr.copy(e.ray).applyMatrix4(Fo);const o=s/a.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let _=u,M=g;_<M;_++){const p=c.getX(_);Ca.fromBufferAttribute(m,p),Oo(Ca,p,l,a,e,t,this)}}else{const u=Math.max(0,r.start),g=Math.min(m.count,r.start+r.count);for(let _=u,M=g;_<M;_++)Ca.fromBufferAttribute(m,_),Oo(Ca,_,l,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Oo(i,e,t,n,a,s,r){const o=Rr.distanceSqToPoint(i);if(o<t){const l=new z;Rr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Yl extends Dt{constructor(e=[],t=Wn,n,a,s,r,o,l,c,h){super(e,t,n,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oi extends Dt{constructor(e,t,n,a,s,r,o,l,c){super(e,t,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pi extends Dt{constructor(e,t,n=Mn,a,s,r,o=pt,l=pt,c,h=In,m=1){if(h!==In&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:m};super(u,a,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $l extends Pi{constructor(e,t=Mn,n=Wn,a,s,r=pt,o=pt,l,c=In){const h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,a,s,r,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zl extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ze extends en{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],m=[];let u=0,g=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,a,r,2),_("x","z","y",1,-1,e,n,-t,a,r,3),_("x","y","z",1,-1,e,t,n,a,s,4),_("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(m,2));function _(M,p,f,b,C,T,w,E,d,S,I){const R=T/d,k=w/S,F=T/2,L=w/2,G=E/2,H=d+1,J=S+1;let O=0,Q=0;const W=new z;for(let ee=0;ee<J;ee++){const de=ee*k-L;for(let Me=0;Me<H;Me++){const Oe=Me*R-F;W[M]=Oe*b,W[p]=de*C,W[f]=G,c.push(W.x,W.y,W.z),W[M]=0,W[p]=0,W[f]=E>0?1:-1,h.push(W.x,W.y,W.z),m.push(Me/d),m.push(1-ee/S),O+=1}}for(let ee=0;ee<S;ee++)for(let de=0;de<d;de++){const Me=u+de+H*ee,Oe=u+de+H*(ee+1),Z=u+(de+1)+H*(ee+1),ue=u+(de+1)+H*ee;l.push(Me,Oe,ue),l.push(Oe,Z,ue),Q+=6}o.addGroup(g,Q,I),g+=Q,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Et extends en{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const h=[],m=[],u=[],g=[];let _=0;const M=[],p=n/2;let f=0;b(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(g,2));function b(){const T=new z,w=new z;let E=0;const d=(t-e)/n;for(let S=0;S<=s;S++){const I=[],R=S/s,k=R*(t-e)+e;for(let F=0;F<=a;F++){const L=F/a,G=L*l+o,H=Math.sin(G),J=Math.cos(G);w.x=k*H,w.y=-R*n+p,w.z=k*J,m.push(w.x,w.y,w.z),T.set(H,d,J).normalize(),u.push(T.x,T.y,T.z),g.push(L,1-R),I.push(_++)}M.push(I)}for(let S=0;S<a;S++)for(let I=0;I<s;I++){const R=M[I][S],k=M[I+1][S],F=M[I+1][S+1],L=M[I][S+1];(e>0||I!==0)&&(h.push(R,k,L),E+=3),(t>0||I!==s-1)&&(h.push(k,F,L),E+=3)}c.addGroup(f,E,0),f+=E}function C(T){const w=_,E=new Ve,d=new z;let S=0;const I=T===!0?e:t,R=T===!0?1:-1;for(let F=1;F<=a;F++)m.push(0,p*R,0),u.push(0,R,0),g.push(.5,.5),_++;const k=_;for(let F=0;F<=a;F++){const G=F/a*l+o,H=Math.cos(G),J=Math.sin(G);d.x=I*J,d.y=p*R,d.z=I*H,m.push(d.x,d.y,d.z),u.push(0,R,0),E.x=H*.5+.5,E.y=J*.5*R+.5,g.push(E.x,E.y),_++}for(let F=0;F<a;F++){const L=w+F,G=k+F;T===!0?h.push(G,G+1,L):h.push(G+1,G,L),S+=3}c.addGroup(f,S,T===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wr extends Et{constructor(e=1,t=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Wr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yt extends en{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,h=l+1,m=e/o,u=t/l,g=[],_=[],M=[],p=[];for(let f=0;f<h;f++){const b=f*u-r;for(let C=0;C<c;C++){const T=C*m-s;_.push(T,-b,0),M.push(0,0,1),p.push(C/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const C=b+c*f,T=b+c*(f+1),w=b+1+c*(f+1),E=b+1+c*f;g.push(C,T,E),g.push(T,w,E)}this.setIndex(g),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(M,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.widthSegments,e.heightSegments)}}class kn extends en{constructor(e=1,t=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],m=new z,u=new z,g=[],_=[],M=[],p=[];for(let f=0;f<=n;f++){const b=[],C=f/n,T=r+C*o,w=e*Math.cos(T),E=Math.sqrt(e*e-w*w);let d=0;f===0&&r===0?d=.5/t:f===n&&l===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){const I=S/t,R=a+I*s;m.x=-E*Math.cos(R),m.y=w,m.z=E*Math.sin(R),_.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),p.push(I+d,1-C),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){const C=h[f][b+1],T=h[f][b],w=h[f+1][b],E=h[f+1][b+1];(f!==0||r>0)&&g.push(C,T,E),(f!==n-1||l<Math.PI)&&g.push(T,w,E)}this.setIndex(g),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(M,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xr extends en{constructor(e=1,t=.4,n=12,a=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),a=Math.floor(a);const l=[],c=[],h=[],m=[],u=new z,g=new z,_=new z;for(let M=0;M<=n;M++){const p=r+M/n*o;for(let f=0;f<=a;f++){const b=f/a*s;g.x=(e+t*Math.cos(p))*Math.cos(b),g.y=(e+t*Math.cos(p))*Math.sin(b),g.z=t*Math.sin(p),c.push(g.x,g.y,g.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),_.subVectors(g,u).normalize(),h.push(_.x,_.y,_.z),m.push(f/a),m.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=a;p++){const f=(a+1)*M+p-1,b=(a+1)*(M-1)+p-1,C=(a+1)*(M-1)+p,T=(a+1)*M+p;l.push(f,b,T),l.push(b,C,T)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Li(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];if(Bo(a))a.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Bo(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Li(i[t]);for(const a in n)e[a]=n[a]}return e}function Bo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const zu={clone:Li,merge:Bt};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Bu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(a.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(a.value);break;case"v3":this.uniforms[n].value=new z().fromArray(a.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(a.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(a.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vu extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Je extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wu extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xu extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qr extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qu extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Is=new ht,zo=new z,Go=new z;class jl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(zo),Go.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Go),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Is.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Is,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Is)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pa=new z,La=new Ii,mn=new z;class Ql extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,La,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pa,La,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,mn.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}}const Bn=new z,Ho=new Ve,Vo=new Ve;class Zt extends Ql{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-e/Bn.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Vo),t.subVectors(Vo,Ho)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ku extends jl{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=$a*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Yu extends qr{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class $u extends jl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}}class $i extends qr{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zu extends Ql{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Si=-90,Mi=1;class Kr extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Zt(Si,Mi,e,t);a.layers=this.layers,this.add(a);const s=new Zt(Si,Mi,e,t);s.layers=this.layers,this.add(s);const r=new Zt(Si,Mi,e,t);r.layers=this.layers,this.add(r);const o=new Zt(Si,Mi,e,t);o.layers=this.layers,this.add(o);const l=new Zt(Si,Mi,e,t);l.layers=this.layers,this.add(l);const c=new Zt(Si,Mi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,a),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,u,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ju extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ju{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ne("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Wo(i,e,t,n){const a=Qu(n);switch(t){case kl:return i*e;case Ul:return i*e/a.components*a.byteLength;case Fr:return i*e/a.components*a.byteLength;case ri:return i*e*2/a.components*a.byteLength;case Or:return i*e*2/a.components*a.byteLength;case Nl:return i*e*3/a.components*a.byteLength;case vn:return i*e*4/a.components*a.byteLength;case Br:return i*e*4/a.components*a.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Js:case Qs:return Math.max(i,16)*Math.max(e,8)/4;case Zs:case js:return Math.max(i,8)*Math.max(e,8)/2;case er:case tr:case ir:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case Wa:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case or:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ur:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _r:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sr:case Mr:case yr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case br:case Er:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xa:case Tr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qu(i){switch(i){case Jt:case Pl:return{byteLength:1,components:1};case ji:case Ll:case yn:return{byteLength:2,components:1};case Nr:case Ur:return{byteLength:2,components:4};case Mn:case kr:case un:return{byteLength:4,components:1};case Dl:case Il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dr}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dr);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ec(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function eh(i){const e=new WeakMap;function t(l,c){const h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(a);let g=0;for(let _=1;_<u.length;_++){const M=u[g],p=u[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,u[g]=p)}u.length=g+1;for(let _=0,M=u.length;_<M;_++){const p=u[_];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:o}}var th=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nh=`#ifdef USE_ALPHAHASH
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
#endif`,ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oh=`#ifdef USE_AOMAP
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
#endif`,lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ch=`#ifdef USE_BATCHING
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
#endif`,uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ph=`#ifdef USE_IRIDESCENCE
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
#endif`,mh=`#ifdef USE_BUMPMAP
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
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eh=`#define PI 3.141592653589793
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
} // validated`,Th=`vec3 transformedNormal = objectNormal;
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
#endif`,Ah=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ch=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ph="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gh=`#ifdef USE_GRADIENTMAP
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
}`,Hh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qh=`#ifdef USE_ANISOTROPY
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
#endif`,Kh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jh=`PhysicalMaterial material;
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
#endif`,jh=`uniform sampler2D dfgLUT;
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
}`,Qh=`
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ud=`#if defined( USE_POINTS_UV )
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
#endif`,hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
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
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ad=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bd=`float getShadowMask() {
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
}`,zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tf=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform float backgroundBlurriness;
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,cf=`#define DISTANCE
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
}`,uf=`#define DISTANCE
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
}`,hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,Sf=`#define MATCAP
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
}`,Mf=`#define NORMAL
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
}`,yf=`#define NORMAL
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
}`,bf=`#define PHONG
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
}`,Ef=`#define PHONG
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
}`,Tf=`#define STANDARD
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
}`,Af=`#define STANDARD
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
}`,wf=`#define TOON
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
}`,Rf=`#define TOON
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
}`,Cf=`uniform float size;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Df=`uniform vec3 color;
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
}`,If=`uniform float rotation;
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
}`,kf=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:th,alphahash_pars_fragment:nh,alphamap_fragment:ih,alphamap_pars_fragment:ah,alphatest_fragment:sh,alphatest_pars_fragment:rh,aomap_fragment:oh,aomap_pars_fragment:lh,batching_pars_vertex:ch,batching_vertex:uh,begin_vertex:hh,beginnormal_vertex:dh,bsdfs:fh,iridescence_fragment:ph,bumpmap_pars_fragment:mh,clipping_planes_fragment:gh,clipping_planes_pars_fragment:_h,clipping_planes_pars_vertex:xh,clipping_planes_vertex:vh,color_fragment:Sh,color_pars_fragment:Mh,color_pars_vertex:yh,color_vertex:bh,common:Eh,defaultnormal_vertex:Th,displacementmap_pars_vertex:Ah,displacementmap_vertex:wh,emissivemap_fragment:Rh,emissivemap_pars_fragment:Ch,colorspace_fragment:Ph,colorspace_pars_fragment:Lh,envmap_fragment:Dh,envmap_common_pars_fragment:Ih,envmap_pars_fragment:kh,envmap_pars_vertex:Nh,envmap_physical_pars_fragment:qh,envmap_vertex:Uh,fog_vertex:Fh,fog_pars_vertex:Oh,fog_fragment:Bh,fog_pars_fragment:zh,gradientmap_pars_fragment:Gh,lightmap_pars_fragment:Hh,lights_lambert_fragment:Vh,lights_lambert_pars_fragment:Wh,lights_pars_begin:Xh,lights_toon_fragment:Kh,lights_toon_pars_fragment:Yh,lights_phong_fragment:$h,lights_phong_pars_fragment:Zh,lights_physical_fragment:Jh,lights_physical_pars_fragment:jh,lights_fragment_begin:Qh,lights_fragment_maps:ed,lights_fragment_end:td,lightprobes_pars_fragment:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:sd,logdepthbuf_vertex:rd,map_fragment:od,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:ud,metalnessmap_fragment:hd,metalnessmap_pars_fragment:dd,morphinstance_vertex:fd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:Sd,normal_pars_vertex:Md,normal_vertex:yd,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Ed,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:Ad,iridescence_pars_fragment:wd,opaque_fragment:Rd,packing:Cd,premultiplied_alpha_fragment:Pd,project_vertex:Ld,dithering_fragment:Dd,dithering_pars_fragment:Id,roughnessmap_fragment:kd,roughnessmap_pars_fragment:Nd,shadowmap_pars_fragment:Ud,shadowmap_pars_vertex:Fd,shadowmap_vertex:Od,shadowmask_pars_fragment:Bd,skinbase_vertex:zd,skinning_pars_vertex:Gd,skinning_vertex:Hd,skinnormal_vertex:Vd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Kd,transmission_fragment:Yd,transmission_pars_fragment:$d,uv_pars_fragment:Zd,uv_pars_vertex:Jd,uv_vertex:jd,worldpos_vertex:Qd,background_vert:ef,background_frag:tf,backgroundCube_vert:nf,backgroundCube_frag:af,cube_vert:sf,cube_frag:rf,depth_vert:of,depth_frag:lf,distance_vert:cf,distance_frag:uf,equirect_vert:hf,equirect_frag:df,linedashed_vert:ff,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:xf,meshmatcap_vert:vf,meshmatcap_frag:Sf,meshnormal_vert:Mf,meshnormal_frag:yf,meshphong_vert:bf,meshphong_frag:Ef,meshphysical_vert:Tf,meshphysical_frag:Af,meshtoon_vert:wf,meshtoon_frag:Rf,points_vert:Cf,points_frag:Pf,shadow_vert:Lf,shadow_frag:Df,sprite_vert:If,sprite_frag:kf};class Yr extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Yl(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ze(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Ei});s.uniforms.tEquirect.value=t;const r=new be(a,s),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Xt),new Kr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}}class tc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new be(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wn||e.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=qo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xo(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Za(i,e,t){return new Yr(i,{minFilter:Ri,generateMipmaps:e,type:yn,colorSpace:qa,depthBuffer:t})}function Ni(i,e,t){return new li({name:i,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:zt,blending:Ei,depthTest:!1,depthWrite:!1})}function Xo(i){return Ni(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qo(i){return Ni(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Nf=256,Ko=256,Uf=512;class Ff{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(wr(6/s),16),Nf),o=Math.min(2*r,Ko),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Za(r,!1,!1),n.texture.minFilter=Xt);const m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Of());const u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,a=e.mapping===Wn||e.mapping===ai?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(wr(a),Ko),Uf);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Za(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Of(){return Ni("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ge={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},_n={basic:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Bt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Bt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Bt([ge.points,ge.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Bt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Bt([ge.common,ge.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Bt([ge.sprite,ge.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Bt([ge.common,ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Bt([ge.lights,ge.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};_n.physical={uniforms:Bt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Da={r:0,b:0,g:0},Bf=new ht,nc=new Ue;nc.set(-1,0,0,0,1,0,0,0,1);function zf(i,e,t,n,a,s){const r=new We(0);let o=a===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,_=null;function M(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const d=E.mapping;(d===Wn||d===ai||d===Ua||d===Fa)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(w):E=e.get(E)}return E}function p(w){const E=w.background;let d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));const S=w.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==S){const I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Ff(i)),d.renderTarget=_.fromTexture(E,S,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function f(w){let E=!1;const d=M(w);d===null?C(r,o):d&&d.isColor&&(C(d,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,E){const d=M(E);d&&d.isCubeTexture?(c===void 0&&(c=new be(new Ze(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Li(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bf.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nc),c.material.toneMapped=Ke.getTransfer(d.colorSpace)!==et,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new be(new Yt(2,2),new li({name:"BackgroundMaterial",uniforms:Li(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(d.colorSpace)!==et,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function C(w,E){w.getRGB(Da,Jl(i)),t.buffers.color.setClear(Da.r,Da.g,Da.b,E,s)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(w,E=1){r.set(w),o=E,C(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,C(r,o)},render:f,addToRenderList:b,dispose:T}}function Gf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let s=a,r=!1;function o(k,F,L,G,H){let J=!1;const O=m(k,G,L,F);s!==O&&(s=O,c(s.object)),J=g(k,G,L,H),J&&_(k,G,L,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,T(k,F,L,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function m(k,F,L,G){const H=G.wireframe===!0;let J=n[F.id];J===void 0&&(J={},n[F.id]=J);const O=k.isInstancedMesh===!0?k.id:0;let Q=J[O];Q===void 0&&(Q={},J[O]=Q);let W=Q[L.id];W===void 0&&(W={},Q[L.id]=W);let ee=W[H];return ee===void 0&&(ee=u(l()),W[H]=ee),ee}function u(k){const F=[],L=[],G=[];for(let H=0;H<t;H++)F[H]=0,L[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:G,object:k,attributes:{},index:null}}function g(k,F,L,G){const H=s.attributes,J=F.attributes;let O=0;const Q=L.getAttributes();for(const W in Q)if(Q[W].location>=0){const de=H[W];let Me=J[W];if(Me===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(Me=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(Me=k.instanceColor)),de===void 0||de.attribute!==Me||Me&&de.data!==Me.data)return!0;O++}return s.attributesNum!==O||s.index!==G}function _(k,F,L,G){const H={},J=F.attributes;let O=0;const Q=L.getAttributes();for(const W in Q)if(Q[W].location>=0){let de=J[W];de===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(de=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(de=k.instanceColor));const Me={};Me.attribute=de,de&&de.data&&(Me.data=de.data),H[W]=Me,O++}s.attributes=H,s.attributesNum=O,s.index=G}function M(){const k=s.newAttributes;for(let F=0,L=k.length;F<L;F++)k[F]=0}function p(k){f(k,0)}function f(k,F){const L=s.newAttributes,G=s.enabledAttributes,H=s.attributeDivisors;L[k]=1,G[k]===0&&(i.enableVertexAttribArray(k),G[k]=1),H[k]!==F&&(i.vertexAttribDivisor(k,F),H[k]=F)}function b(){const k=s.newAttributes,F=s.enabledAttributes;for(let L=0,G=F.length;L<G;L++)F[L]!==k[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function C(k,F,L,G,H,J,O){O===!0?i.vertexAttribIPointer(k,F,L,H,J):i.vertexAttribPointer(k,F,L,G,H,J)}function T(k,F,L,G){M();const H=G.attributes,J=L.getAttributes(),O=F.defaultAttributeValues;for(const Q in J){const W=J[Q];if(W.location>=0){let ee=H[Q];if(ee===void 0&&(Q==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),Q==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor)),ee!==void 0){const de=ee.normalized,Me=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;const Z=Oe.buffer,ue=Oe.type,ye=Oe.bytesPerElement,Pe=ue===i.INT||ue===i.UNSIGNED_INT||ee.gpuType===kr;if(ee.isInterleavedBufferAttribute){const he=ee.data,ke=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ot=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<W.locationSize;Le++)f(W.location+Le,he.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<W.locationSize;Le++)p(W.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Le=0;Le<W.locationSize;Le++)C(W.location+Le,Me/W.locationSize,ue,de,ke*ye,(ot+Me/W.locationSize*Le)*ye,Pe)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)f(W.location+he,ee.meshPerAttribute);k.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<W.locationSize;he++)C(W.location+he,Me/W.locationSize,ue,de,Me*ye,Me/W.locationSize*he*ye,Pe)}}else if(O!==void 0){const de=O[Q];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(W.location,de);break;case 3:i.vertexAttrib3fv(W.location,de);break;case 4:i.vertexAttrib4fv(W.location,de);break;default:i.vertexAttrib1fv(W.location,de)}}}}b()}function w(){I();for(const k in n){const F=n[k];for(const L in F){const G=F[L];for(const H in G){const J=G[H];for(const O in J)h(J[O].object),delete J[O];delete G[H]}}delete n[k]}}function E(k){if(n[k.id]===void 0)return;const F=n[k.id];for(const L in F){const G=F[L];for(const H in G){const J=G[H];for(const O in J)h(J[O].object),delete J[O];delete G[H]}}delete n[k.id]}function d(k){for(const F in n){const L=n[F];for(const G in L){const H=L[G];if(H[k.id]===void 0)continue;const J=H[k.id];for(const O in J)h(J[O].object),delete J[O];delete H[k.id]}}}function S(k){for(const F in n){const L=n[F],G=k.isInstancedMesh===!0?k.id:0,H=L[G];if(H!==void 0){for(const J in H){const O=H[J];for(const Q in O)h(O[Q].object),delete O[Q];delete H[J]}delete L[G],Object.keys(L).length===0&&delete n[F]}}}function I(){R(),r=!0,s!==a&&(s=a,c(s.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:p,disableUnusedAttributes:b}}function Hf(i,e,t){let n;function a(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Vf(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const d=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(d){return!(d!==vn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const S=d===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Jt&&d!==un&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:T,maxSamples:w,samples:E}}function Wf(i){const e=this;let t=null,n=0,a=!1,s=!1;const r=new zn,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const g=m.length!==0||u||n!==0||a;return a=u,n=m.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,u){t=h(m,u,0)},this.setState=function(m,u,g){const _=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!a||_===null||_.length===0||s&&!p)s?h(null):c();else{const b=s?0:n,C=b*4;let T=f.clippingState||null;l.value=T,T=h(_,u,C,g);for(let w=0;w!==C;++w)T[w]=t[w];f.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,u,g,_){const M=m!==null?m.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const f=g+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,T=g;C!==M;++C,T+=4)r.copy(m[C]).applyMatrix4(b,o),r.normal.toArray(p,T),p[T+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const Yo=256,Xf=3,qf=20,ic=256,ac=16,Kf=3,Yf=new z,$f=new We;class Ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){const{size:r=256,position:o=Yf}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor($f));const p=new Kr(n,a,h);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yo,wr(e))}_fromTexture(e,t){e.mapping===Wn||e.mapping===ai?this._setSize(e.image.length===0?Yo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Za(e,!1,!1),n=Math.log2(e)-Xf;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Za(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zf(),this._integrationMaterial=Jf());const t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ac);for(let r=0;r<=n;r++){const o=Ja.lodToRoughness(r,n);if(r>n-Kf)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ic*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jf());const n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Zf(){return Ni("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ic}u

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
	`)}function Jf(){return Ni("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ac}},`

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
	`)}function jf(){return Ni("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qf}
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
	`)}function Qf(i){let e=new WeakMap,t=new WeakMap,n=null;function a(u,g=!1){return u==null?null:g?r(u):s(u)}function s(u){if(u&&u.isTexture){const g=u.mapping;if(g===Ua||g===Fa)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new Yr(_.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const g=u.mapping,_=g===Ua||g===Fa,M=g===Wn||g===ai;if(_||M){let p=t.get(u);const f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ja(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return _&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Ja(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===Ua?u.mapping=Wn:g===Fa&&(u.mapping=ai),u}function l(u){let g=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&g++;return g===_}function c(u){const g=u.target;g.removeEventListener("dispose",c);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(u){const g=u.target;g.removeEventListener("dispose",h);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:m}}function ep(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Pn("WebGLRenderer: "+n+" extension not supported."),a}}}function tp(i,e,t,n){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),t.memory.geometries++),M}function h(_){const M=_.attributes;for(const p in M)e.update(M[p],i.ARRAY_BUFFER)}function m(_){const M=_.index,p=_.attributes.position;let f=0;if(p===void 0)return;const b=M!==null?M.count:p.count-1,C=p.count>=65535?Xl:Wl,T=new C(Math.ceil(b/3)*6,1),w=T.array;if(M!==null){const d=M.array;f=M.version;for(let S=0,I=0;S<b;S+=3){const R=d[S+0],k=d[S+1],F=d[S+2];w[I++]=R,w[I++]=k,w[I++]=k,w[I++]=F,w[I++]=F,w[I++]=R}}else{f=p.version;for(let d=0,S=0;d<b;d+=3){const I=d+0,R=d+1,k=d+2;w[S++]=I,w[S++]=R,w[S++]=R,w[S++]=k,w[S++]=k,w[S++]=I}}T.version=f;const E=s.get(_);E&&e.remove(E),s.set(_,T)}function u(_){const M=s.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&m(_)}else m(_);return s.get(_)}function g(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function np(i,e,t){let n;function a(m){n=m}let s,r;function o(m){s=m.type,r=m.bytesPerElement}function l(m,u){i.drawElements(n,u,s,m*r),t.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,s,m*r,g),t.update(u,n,g))}function h(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,m,0,g);let M=0;for(let p=0;p<g;p++)M+=u[p];t.update(M,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ip(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function ap(i,e,t){const n=new WeakMap,a=new ct;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==m){let R=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var g=R;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let T=0;_===!0&&(T=1),M===!0&&(T=2),p===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const d=new Float32Array(w*E*4*m),S=new Gl(d,w,E,m);S.type=un,S.needsUpdate=!0;const I=T*4;for(let k=0;k<m;k++){const F=f[k],L=b[k],G=C[k],H=w*E*4*k;for(let J=0;J<F.count;J++){const O=J*I;_===!0&&(a.fromBufferAttribute(F,J),d[H+O+0]=a.x,d[H+O+1]=a.y,d[H+O+2]=a.z,d[H+O+3]=0),M===!0&&(a.fromBufferAttribute(L,J),d[H+O+4]=a.x,d[H+O+5]=a.y,d[H+O+6]=a.z,d[H+O+7]=0),p===!0&&(a.fromBufferAttribute(G,J),d[H+O+8]=a.x,d[H+O+9]=a.y,d[H+O+10]=a.z,d[H+O+11]=G.itemSize===4?a.w:1)}}u={count:m,texture:S,size:new Ve(w,E)},n.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function sp(i,e,t,n,a){let s=new WeakMap;function r(c){const h=a.render.frame,m=c.geometry,u=e.get(c,m);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const g=c.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const rp={[bl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function op(i,e,t,n,a,s){const r=new Sn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new en;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));const m=new Vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,m),g=new Zu(-1,1,1,-1,0,1);let _=null,M=null,p=!1,f,b=null,C=[],T=!1,w=performance.now();this.setSize=function(E,d){r.setSize(E,d),o!==null&&o.setSize(E,d),l!==null&&l.setSize(E,d);for(let S=0;S<C.length;S++){const I=C[S];I.setSize&&I.setSize(E,d)}},this.setEffects=function(E){C=E,T=C.length>0&&C[0].isRenderPass===!0;const d=r.width,S=r.height;C.length>0&&o===null&&(o=new Sn(d,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(d,S,{type:yn,depthBuffer:!1,stencilBuffer:!1}));const I=a===!0&&C.some(R=>R.needsDepthTexture===!0);I!==(r.depthTexture!==null)&&(I===!0&&c===null&&(c=new Pi(d,S),s===!0&&(c.format=Rn,c.type=Ci)),r.dispose(),r.depthTexture=I?c:null,r.resolveDepthBuffer=I,r.storeMultisampledDepthBuffer=I);for(let R=0;R<C.length;R++){const k=C[R];k.setSize&&k.setSize(d,S),I&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(E,d){if(p||E.toneMapping===Ln&&C.length===0)return!1;if(b=d,d!==null){const S=d.width,I=d.height;(r.width!==S||r.height!==I)&&this.setSize(S,I)}return T===!1&&E.setRenderTarget(r),f=E.toneMapping,E.toneMapping=Ln,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=f,p=!0;const d=performance.now(),S=(d-w)/1e3;w=d;let I=r,R=o;for(let k=0;k<C.length;k++){const F=C[k];F.enabled!==!1&&(F.render(E,R,I,S),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,m.defines={},Ke.getTransfer(_)===et&&(m.defines.SRGB_TRANSFER="");const k=rp[M];k&&(m.defines[k]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(b),E.render(u,g),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}const sc=new Dt,rc=new Pi(1,1),oc=new $l(1),lc=new Gl,cc=new xu,uc=new Yl,$o=[],Zo=[],Jo=new Float32Array(16),jo=new Float32Array(9),Qo=new Float32Array(4);function Ui(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=$o[a];if(s===void 0&&(s=new Float32Array(a),$o[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function es(i,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function dp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;Qo.set(n),i.uniformMatrix2fv(this.addr,!1,Qo),St(t,n)}}function fp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;jo.set(n),i.uniformMatrix3fv(this.addr,!1,jo),St(t,n)}}function pp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;Jo.set(n),i.uniformMatrix4fv(this.addr,!1,Jo),St(t,n)}}function mp(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function _p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function vp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function ts(i){return i.version===0&&(i.compareFunction=Bl,i.needsUpdate=!0),i}function bp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=ts(rc):s=sc,t.setTexture2D(e||s,a)}function Ep(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||cc,a)}function Tp(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ts(oc):s=uc,t.setTextureCube(e||s,a)}function Ap(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||lc,a)}function wp(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return up;case 35666:return hp;case 35674:return dp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return Sp;case 36295:return Mp;case 36296:return yp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Tp;case 36289:case 36303:case 36311:case 36292:return Ap}}function Rp(i,e){i.uniform1fv(this.addr,e)}function Cp(i,e){const t=Ui(e,this.size,2);i.uniform2fv(this.addr,t)}function Pp(i,e){const t=Ui(e,this.size,3);i.uniform3fv(this.addr,t)}function Lp(i,e){const t=Ui(e,this.size,4);i.uniform4fv(this.addr,t)}function Dp(i,e){const t=Ui(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ip(i,e){const t=Ui(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kp(i,e){const t=Ui(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Np(i,e){i.uniform1iv(this.addr,e)}function Up(i,e){i.uniform2iv(this.addr,e)}function Fp(i,e){i.uniform3iv(this.addr,e)}function Op(i,e){i.uniform4iv(this.addr,e)}function Bp(i,e){i.uniform1uiv(this.addr,e)}function zp(i,e){i.uniform2uiv(this.addr,e)}function Gp(i,e){i.uniform3uiv(this.addr,e)}function Hp(i,e){i.uniform4uiv(this.addr,e)}function Vp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=ts(rc):r=sc;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function Wp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||cc,s[r])}function Xp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ts(oc):r=uc;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function qp(i,e,t){const n=this.cache,a=e.length,s=es(t,a);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||lc,s[r])}function Kp(i){switch(i){case 5126:return Rp;case 35664:return Cp;case 35665:return Pp;case 35666:return Lp;case 35674:return Dp;case 35675:return Ip;case 35676:return kp;case 5124:case 35670:return Np;case 35667:case 35671:return Up;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}class Yp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wp(t.type)}}class $p{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kp(t.type)}}class Zp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],n)}}}const ks=/(\w+)(\])?(\[|\.)?/g;function el(i,e){i.seq.push(e),i.map[e.id]=e}function Jp(i,e,t){const n=i.name,a=n.length;for(ks.lastIndex=0;;){const s=ks.exec(n),r=ks.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){el(t,c===void 0?new Yp(o,i,e):new $p(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Zp(o),el(t,m)),t=m}}}class Ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Jp(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&n.push(r)}return n}}function tl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const jp=37297;let Qp=0;function em(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const nl=new Ue;function tm(i){Ke._getMatrix(nl,Ke.workingColorSpace,i);const e=`mat3( ${nl.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function il(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+em(i.getShaderSource(e),o)}else return s}function nm(i,e){const t=tm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const im={[bl]:"Linear",[El]:"Reinhard",[Tl]:"Cineon",[Ir]:"ACESFilmic",[wl]:"AgX",[Rl]:"Neutral",[Al]:"Custom"};function am(i,e){const t=im[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new z;function sm(){Ke.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qi).join(`
`)}function om(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function qi(i){return i!==""}function al(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(i){return i.replace(cm,um)}function um(i,e){const t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cr(t)}const hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(i){return i.replace(hm,dm)}function dm(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function ol(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const fm={[Na]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function pm(i){return fm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mm={[ai]:"ENVMAP_MODE_REFRACTION"};function gm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _m={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[$c]:"ENVMAP_BLENDING_ADD"};function xm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_m[i.combine]||"ENVMAP_BLENDING_NONE"}function vm(i,e,t,n){const a=i.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=pm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gm(t),m=xm(t),u=rm(t),g=om(s),_=a.createProgram();let M,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qi).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qi).join(`
`),p.length>0&&(p+=`
`)):(M=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),p=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?ze.tonemapping_pars_fragment:"",t.toneMapping!==Ln?am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,nm("linearToOutputTexel",t.outputColorSpace),sm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),r=Cr(r),r=al(r,t),r=sl(r,t),o=Cr(o),o=al(o,t),o=sl(o,t),r=rl(r),o=rl(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===go?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=f+M+r,C=f+p+o,T=tl(a,a.VERTEX_SHADER,b),w=tl(a,a.FRAGMENT_SHADER,C);a.attachShader(_,T),a.attachShader(_,w),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const k=a.getProgramInfoLog(_)||"",F=a.getShaderInfoLog(T)||"",L=a.getShaderInfoLog(w)||"",G=k.trim(),H=F.trim(),J=L.trim();let O=!0,Q=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,T,w);else{const W=il(a,T,"vertex"),ee=il(a,w,"fragment");Qe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+W+`
`+ee)}else G!==""?Ne("WebGLProgram: Program Info Log:",G):(H===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:O,programLog:G,vertexShader:{log:H,prefix:M},fragmentShader:{log:J,prefix:p}})}a.deleteShader(T),a.deleteShader(w),d=new Ha(a,_),S=lm(a,_)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(_,jp)),I},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let Sm=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ym(e),t.set(e,n)),n}}class ym{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}}function bm(i){return i===ri||i===Wa||i===Xa}function Em(i,e,t,n,a,s){const r=new Hl,o=new Mm,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,S,I,R,k,F){const L=R.fog,G=k.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,O=e.get(d.envMap||H,J),Q=u[d.type];let W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Ne("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));const ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=ee!==void 0?ee.length:0;let Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let Oe,Z,ue,ye;if(Q){const pe=_n[Q];Oe=pe.vertexShader,Z=pe.fragmentShader}else{Oe=d.vertexShader,Z=d.fragmentShader;const pe=o.getVertexShaderStage(d),Be=o.getFragmentShaderStage(d);o.update(d,pe,Be),ue=pe.id,ye=Be.id}const Pe=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,ot=k.isBatchedMesh===!0,Le=!!d.map,$e=!!d.matcap,tt=!!O,Ge=tt&&O.isPMREMTexture===!0,dt=!!d.aoMap,ut=!!d.lightMap,It=!!d.bumpMap&&d.wireframe===!1,at=!!d.normalMap,kt=!!d.displacementMap,mt=!!d.emissiveMap,Nt=!!d.metalnessMap,Tt=!!d.roughnessMap,Ut=d.anisotropy>0,D=d.clearcoat>0,Ft=d.diffuseRoughness>0,st=d.dispersion>0,nt=d.retroreflectivity>0,q=d.iridescence>0,Re=d.sheen>0,xe=d.transmission>0,ve=Ut&&!!d.anisotropyMap,y=D&&!!d.clearcoatMap,x=D&&!!d.clearcoatNormalMap,N=D&&!!d.clearcoatRoughnessMap,j=Ft&&!!d.diffuseRoughnessMap,$=q&&!!d.iridescenceMap,ie=q&&!!d.iridescenceThicknessMap,se=Re&&!!d.sheenColorMap,X=Re&&!!d.sheenRoughnessMap,K=!!d.specularMap,re=!!d.specularColorMap,Se=!!d.specularIntensityMap,A=xe&&!!d.transmissionMap,Y=xe&&!!d.thicknessMap,te=!!d.gradientMap,ae=!!d.alphaMap,ce=d.alphaTest>0,fe=!!d.alphaHash,De=!!d.extensions;let ne=Ln;d.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Fe=Ge?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,we={shaderID:Q,shaderType:d.type,shaderName:d.name,vertexShader:Oe,fragmentShader:Z,defines:d.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ot,batchingColor:ot&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Le,matcap:$e,envMap:tt,envMapMode:tt&&O.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Fe.length-1:null,envMapSize:Ge?Fe[0].width:null,aoMap:dt,lightMap:ut,bumpMap:It,normalMap:at,displacementMap:kt,emissiveMap:mt,normalMapObjectSpace:at&&d.normalMapType===jc,normalMapTangentSpace:at&&d.normalMapType===Ar,packedNormalMap:at&&d.normalMapType===Ar&&bm(d.normalMap.format),metalnessMap:Nt,roughnessMap:Tt,anisotropy:Ut,anisotropyMap:ve,clearcoat:D,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:Ft,diffuseRoughnessMap:j,dispersion:st,retroreflection:nt,iridescence:q,iridescenceMap:$,iridescenceThicknessMap:ie,sheen:Re,sheenColorMap:se,sheenRoughnessMap:X,specularMap:K,specularColorMap:re,specularIntensityMap:Se,transmission:xe,transmissionMap:A,thicknessMap:Y,gradientMap:te,opaque:d.transparent===!1&&d.blending===Yi&&d.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:fe,combine:d.combine,mapUv:Le&&g(d.map.channel),aoMapUv:dt&&g(d.aoMap.channel),lightMapUv:ut&&g(d.lightMap.channel),bumpMapUv:It&&g(d.bumpMap.channel),normalMapUv:at&&g(d.normalMap.channel),displacementMapUv:kt&&g(d.displacementMap.channel),emissiveMapUv:mt&&g(d.emissiveMap.channel),metalnessMapUv:Nt&&g(d.metalnessMap.channel),roughnessMapUv:Tt&&g(d.roughnessMap.channel),anisotropyMapUv:ve&&g(d.anisotropyMap.channel),clearcoatMapUv:y&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:se&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(d.sheenRoughnessMap.channel),specularMapUv:K&&g(d.specularMap.channel),specularColorMapUv:re&&g(d.specularColorMap.channel),specularIntensityMapUv:Se&&g(d.specularIntensityMap.channel),transmissionMapUv:A&&g(d.transmissionMap.channel),thicknessMapUv:Y&&g(d.thicknessMap.channel),alphaMapUv:ae&&g(d.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(at||Ut),vertexNormals:!!G.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Le||ae),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||G.attributes.normal===void 0&&at===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:he,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(pe=>pe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Le&&d.map.isVideoTexture===!0&&Ke.getTransfer(d.map.colorSpace)===et,decodeVideoTextureEmissive:mt&&d.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(d.emissiveMap.colorSpace)===et,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===cn,flipSided:d.side===zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:De&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&d.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function M(d){const S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(const I in d.defines)S.push(I),S.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(p(S,d),f(S,d)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function f(d,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),d.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),d.push(r.mask)}function b(d){const S=u[d.type];let I;if(S){const R=_n[S];I=zu.clone(R.uniforms)}else I=d.uniforms;return I}function C(d,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new vm(i,S,d,a),c.push(I),h.set(S,I)),I}function T(d){if(--d.usedTimes===0){const S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:c,dispose:E}}function Tm(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ll(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cl(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,M,p,f){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:g,material:_,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},i[e]=b):(b.id=u.id,b.object=u,b.geometry=g,b.material=_,b.materialVariant=r(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=p,b.group=f),e++,b}function l(u,g,_,M,p,f,b){b.reversedDepth===!0&&(p=-p);const C=o(u,g,_,M,p,f);_.transmission>0?n.push(C):_.transparent===!0?a.push(C):t.push(C)}function c(u,g,_,M,p,f){const b=o(u,g,_,M,p,f);_.transmission>0?n.unshift(b):_.transparent===!0?a.unshift(b):t.unshift(b)}function h(u,g){t.length>1&&t.sort(u||Am),n.length>1&&n.sort(g||ll),a.length>1&&a.sort(g||ll)}function m(){for(let u=e,g=i.length;u<g;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:l,unshift:c,finish:m,sort:h}}function wm(){let i=new WeakMap;function e(n,a){const s=i.get(n);let r;return s===void 0?(r=new cl,i.set(n,[r])):a>=s.length?(r=new cl,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Cm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Pm=0;function Lm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dm(i){const e=new Rm,t=Cm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new z,s=new ht,r=new ht;function o(c){let h=0,m=0,u=0,g=0,_=0,M=0,p=0,f=0,b=0,C=0,T=0,w=0,E=0,d=0,S=0,I=0;c.sort(Lm);for(let k=0,F=c.length;k<F;k++){const L=c[k],G=L.color,H=L.intensity,J=L.distance;let O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ri?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*H,m+=G.g*H,u+=G.b*H;else if(L.isSunLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,ee=t.get(L);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=ee,n.sunShadowMap[_]=O;const de=W.getViewportCount();for(let Me=0;Me<de;Me++)n.sunShadowMatrix[M+Me]=W.getMatrix(Me),n.sunShadowCascade[M+Me]=W._cascadeData[Me];M+=de,_++}n.sun[g]=Q,g++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,ee=t.get(L);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=Q,p++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(G).multiplyScalar(H),Q.distance=J,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[b]=Q;const W=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[b]=W.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,n.spotShadow[b]=ee,n.spotShadowMap[b]=O,d++}b++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(G).multiplyScalar(H),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[C]=Q,C++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const W=L.shadow,ee=t.get(L);ee.shadowIntensity=W.intensity,ee.shadowBias=W.bias,ee.shadowNormalBias=W.normalBias,ee.shadowRadius=W.radius,ee.shadowMapSize=W.mapSize,ee.shadowCameraNear=W.camera.near,ee.shadowCameraFar=W.camera.far,n.pointShadow[f]=ee,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=L.shadow.matrix,E++}n.point[f]=Q,f++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(H),Q.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[T]=Q,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;const R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==b||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==d||R.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=b,n.rectArea.length=C,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=b,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=d,R.numSpotMaps=S,n.version=Pm++)}function l(c,h){let m=0,u=0,g=0,_=0,M=0,p=0;const f=h.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){const T=c[b];if(T.isSunLight){const w=n.sun[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),m++}else if(T.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),u++}else if(T.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(f),_++}else if(T.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),r.identity(),s.copy(T.matrixWorld),s.premultiply(f),r.extractRotation(s),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),M++}else if(T.isPointLight){const w=n.point[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function ul(i){const e=new Dm(i),t=[],n=[],a=[];function s(m){h.camera=m,t.length=0,n.length=0,a.length=0}function r(m){m.isLightProbeGrid?a.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),a.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Im(i){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new ul(i),e.set(a,[o])):s>=r.length?(o=new ul(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
}`,Um=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Fm=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],hl=new ht,Wi=new z,Ns=new z;function Om(i,e,t){let n=new ea;const a=new Ve,s=new Ve,r=new ct,o=new Wu,l=new Xu,c={},h=t.maxTextureSize,m={[ii]:zt,[zt]:ii,[cn]:cn},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:km,fragmentShader:Nm}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const _=new en;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new be(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let f=this.type;this.render=function(E,d,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Cc&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);const I=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=f!==this.type;L&&d.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=E.length;G<H;G++){const J=E[G],O=J.shadow;if(O===void 0){Ne("WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);const Q=O.getFrameExtents();a.multiply(Q),s.copy(O.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/Q.x),a.x=s.x*Q.x,O.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/Q.y),a.y=s.y*Q.y,O.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xi){if(J.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Sn(a.x,a.y,{format:ri,type:yn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),O.map.texture.name=J.name+".shadowMap",O.map.depthTexture=new Pi(a.x,a.y,un),O.map.depthTexture.name=J.name+".shadowMapDepth",O.map.depthTexture.format=In,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pt,O.map.depthTexture.magFilter=pt}else J.isPointLight?(O.map=new Yr(a.x),O.map.depthTexture=new $l(a.x,Mn)):(O.map=new Sn(a.x,a.y),O.map.depthTexture=new Pi(a.x,a.y,Mn)),O.map.depthTexture.name=J.name+".shadowMap",O.map.depthTexture.format=In,this.type===Na?(O.map.depthTexture.compareFunction=W?Ol:Fl,O.map.depthTexture.minFilter=Xt,O.map.depthTexture.magFilter=Xt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pt,O.map.depthTexture.magFilter=pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);const ee=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();J.isPointLight!==!0&&O.updateMatrices(J,S);const de=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let Me=0;Me<ee;Me++){const Oe=O.getCamera(Me);if(J.isPointLight){const Z=O.camera,ue=O.matrix,ye=J.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Wi.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Wi),Ns.copy(Z.position),Ns.add(Um[Me]),Z.up.copy(Fm[Me]),Z.lookAt(Ns),Z.updateMatrixWorld(),ue.makeTranslation(-Wi.x,-Wi.y,-Wi.z),hl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hl,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(O.map),i.clear());const Z=O.getViewport(Me);r.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(r)}n=O.getFrustum(Me),T(d,S,Oe,J,de,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&b(O,S),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,k)};function b(E,d){const S=e.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Sn(a.x,a.y,{format:ri,type:yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,S,u,M,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,S,g,M,null)}function C(E,d,S,I){let R=null;const k=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)R=k;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const F=R.uuid,L=d.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let H=G[L];H===void 0&&(H=R.clone(),G[L]=H,d.addEventListener("dispose",w)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,I===Xi?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=S}return R}function T(E,d,S,I,R,k){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===Xi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const G=e.update(E),H=E.material;if(Array.isArray(H)){const J=G.groups;for(let O=0,Q=J.length;O<Q;O++){const W=J[O],ee=H[W.materialIndex];if(ee&&ee.visible){const de=C(E,ee,I,k);E.onBeforeShadow(i,E,d,S,G,de,W),i.renderBufferDirect(S,null,G,de,E,W),E.onAfterShadow(i,E,d,S,G,de,W)}}}else if(H.visible){const J=C(E,H,I,k);E.onBeforeShadow(i,E,d,S,G,J,null),i.renderBufferDirect(S,null,G,J,E,null),E.onAfterShadow(i,E,d,S,G,J,null)}}const L=E.children;for(let G=0,H=L.length;G<H;G++)T(L[G],d,S,I,R,k)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const I=c[S],R=E.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Bm(i,e){function t(){let A=!1;const Y=new ct;let te=null;const ae=new ct(0,0,0,0);return{setMask:function(ce){te!==ce&&!A&&(i.colorMask(ce,ce,ce,ce),te=ce)},setLocked:function(ce){A=ce},setClear:function(ce,fe,De,ne,Fe){Fe===!0&&(ce*=ne,fe*=ne,De*=ne),Y.set(ce,fe,De,ne),ae.equals(Y)===!1&&(i.clearColor(ce,fe,De,ne),ae.copy(Y))},reset:function(){A=!1,te=null,ae.set(-1,0,0,0)}}}function n(){let A=!1,Y=!1,te=null,ae=null,ce=null;return{setReversed:function(fe){if(Y!==fe){const De=e.get("EXT_clip_control");fe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Y=fe;const ne=ce;ce=null,this.setClear(ne)}},getReversed:function(){return Y},setTest:function(fe){fe?he(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(fe){te!==fe&&!A&&(i.depthMask(fe),te=fe)},setFunc:function(fe){if(Y&&(fe=cu[fe]),ae!==fe){switch(fe){case Hs:i.depthFunc(i.NEVER);break;case Vs:i.depthFunc(i.ALWAYS);break;case Ws:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Xs:i.depthFunc(i.EQUAL);break;case qs:i.depthFunc(i.GEQUAL);break;case Ks:i.depthFunc(i.GREATER);break;case Ys:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=fe}},setLocked:function(fe){A=fe},setClear:function(fe){ce!==fe&&(ce=fe,Y&&(fe=1-fe),i.clearDepth(fe))},reset:function(){A=!1,te=null,ae=null,ce=null,Y=!1}}}function a(){let A=!1,Y=null,te=null,ae=null,ce=null,fe=null,De=null,ne=null,Fe=null;return{setTest:function(we){A||(we?he(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(we){Y!==we&&!A&&(i.stencilMask(we),Y=we)},setFunc:function(we,pe,Be){(te!==we||ae!==pe||ce!==Be)&&(i.stencilFunc(we,pe,Be),te=we,ae=pe,ce=Be)},setOp:function(we,pe,Be){(fe!==we||De!==pe||ne!==Be)&&(i.stencilOp(we,pe,Be),fe=we,De=pe,ne=Be)},setLocked:function(we){A=we},setClear:function(we){Fe!==we&&(i.clearStencil(we),Fe=we)},reset:function(){A=!1,Y=null,te=null,ae=null,ce=null,fe=null,De=null,ne=null,Fe=null}}}const s=new t,r=new n,o=new a;let l={};const c=new WeakMap;let h={},m={},u={},g=new WeakMap,_=[],M=null,p=!1,f=null,b=null,C=null,T=null,w=null,E=null,d=null,S=new We(0,0,0),I=0,R=!1,k=null,F=null,L=null,G=null,H=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Q>=2);let ee=null,de={};const Me=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Z=new ct().fromArray(Me),ue=new ct().fromArray(Oe);function ye(A,Y,te,ae){const ce=new Uint8Array(4),fe=i.createTexture();i.bindTexture(A,fe),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<te;De++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Y+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return fe}const Pe={};Pe[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),he(i.DEPTH_TEST),r.setFunc(Ji),at(!1),kt(uo),he(i.CULL_FACE),ut(Ei);function he(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function ke(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function ot(A,Y){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[A]===Y?!1:(i.bindFramebuffer(A,Y),u[A]=Y,!0)}function Le(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function $e(A,Y){let te=_,ae=!1;if(A){te=g.get(Y),te===void 0&&(te=[],g.set(Y,te));const ce=A.textures;if(te.length!==ce.length||te[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,De=ce.length;fe<De;fe++)te[fe]=i.COLOR_ATTACHMENT0+fe;te.length=ce.length,ae=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ae=!0);ae&&i.drawBuffers(te)}function tt(A){return M!==A?(i.useProgram(A),M=A,!0):!1}const Ge={[yi]:i.FUNC_ADD,[Lc]:i.FUNC_SUBTRACT,[Dc]:i.FUNC_REVERSE_SUBTRACT};Ge[Ic]=i.MIN,Ge[kc]=i.MAX;const dt={[Nc]:i.ZERO,[Uc]:i.ONE,[Fc]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[Vc]:i.SRC_ALPHA_SATURATE,[Gc]:i.DST_COLOR,[Bc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[zc]:i.ONE_MINUS_DST_ALPHA,[Wc]:i.CONSTANT_COLOR,[Xc]:i.ONE_MINUS_CONSTANT_COLOR,[qc]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(A,Y,te,ae,ce,fe,De,ne,Fe,we){if(A===Ei){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(he(i.BLEND),p=!0),A!==Pc){if(A!==f||we!==R){if((b!==yi||w!==yi)&&(i.blendEquation(i.FUNC_ADD),b=yi,w=yi),we)switch(A){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",A);break}else switch(A){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fo:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case po:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",A);break}C=null,T=null,E=null,d=null,S.set(0,0,0),I=0,f=A,R=we}return}ce=ce||Y,fe=fe||te,De=De||ae,(Y!==b||ce!==w)&&(i.blendEquationSeparate(Ge[Y],Ge[ce]),b=Y,w=ce),(te!==C||ae!==T||fe!==E||De!==d)&&(i.blendFuncSeparate(dt[te],dt[ae],dt[fe],dt[De]),C=te,T=ae,E=fe,d=De),(ne.equals(S)===!1||Fe!==I)&&(i.blendColor(ne.r,ne.g,ne.b,Fe),S.copy(ne),I=Fe),f=A,R=!1}function It(A,Y){A.side===cn?ke(i.CULL_FACE):he(i.CULL_FACE);let te=A.side===zt;Y&&(te=!te),at(te),A.blending===Yi&&A.transparent===!1?ut(Ei):ut(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),s.setMask(A.colorWrite);const ae=A.stencilWrite;o.setTest(ae),ae&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Nt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(A){k!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),k=A)}function kt(A){A!==wc?(he(i.CULL_FACE),A!==F&&(A===uo?i.cullFace(i.BACK):A===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),F=A}function mt(A){A!==L&&(O&&i.lineWidth(A),L=A)}function Nt(A,Y,te){A?(he(i.POLYGON_OFFSET_FILL),(G!==Y||H!==te)&&(G=Y,H=te,r.getReversed()&&(Y=-Y,te=-te),i.polygonOffset(Y,te))):ke(i.POLYGON_OFFSET_FILL)}function Tt(A){A?he(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Ut(A){A===void 0&&(A=i.TEXTURE0+J-1),ee!==A&&(i.activeTexture(A),ee=A)}function D(A,Y,te){te===void 0&&(ee===null?te=i.TEXTURE0+J-1:te=ee);let ae=de[te];ae===void 0&&(ae={type:void 0,texture:void 0},de[te]=ae),(ae.type!==A||ae.texture!==Y)&&(ee!==te&&(i.activeTexture(te),ee=te),i.bindTexture(A,Y||Pe[A]),ae.type=A,ae.texture=Y)}function Ft(){const A=de[ee];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function q(){try{i.texSubImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function Re(){try{i.texSubImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function y(){try{i.texStorage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function x(){try{i.texStorage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function N(){try{i.texImage2D(...arguments)}catch(A){Qe("WebGLState:",A)}}function j(){try{i.texImage3D(...arguments)}catch(A){Qe("WebGLState:",A)}}function $(A){return m[A]!==void 0?m[A]:i.getParameter(A)}function ie(A,Y){m[A]!==Y&&(i.pixelStorei(A,Y),m[A]=Y)}function se(A){Z.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),Z.copy(A))}function X(A){ue.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),ue.copy(A))}function K(A,Y){let te=c.get(Y);te===void 0&&(te=new WeakMap,c.set(Y,te));let ae=te.get(A);ae===void 0&&(ae=i.getUniformBlockIndex(Y,A.name),i.uniformBlockBinding(Y,ae,ae),te.set(A,ae))}function re(A,Y,te){const ce=c.get(Y).get(A);l[ce]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,te),l[ce]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},ee=null,de={},u={},l={},g=new WeakMap,_=[],M=null,p=!1,f=null,b=null,C=null,T=null,w=null,E=null,d=null,S=new We(0,0,0),I=0,R=!1,k=null,F=null,L=null,G=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:he,disable:ke,bindFramebuffer:ot,getBoundFramebuffer:Le,drawBuffers:$e,useProgram:tt,setBlending:ut,setMaterial:It,setFlipSided:at,setCullFace:kt,setLineWidth:mt,setPolygonOffset:Nt,setScissorTest:Tt,activeTexture:Ut,bindTexture:D,unbindTexture:Ft,compressedTexImage2D:st,compressedTexImage3D:nt,texImage2D:N,texImage3D:j,pixelStorei:ie,getParameter:$,updateUBOMapping:K,uniformBlockBinding:re,texStorage2D:y,texStorage3D:x,texSubImage2D:q,texSubImage3D:Re,compressedTexSubImage2D:xe,compressedTexSubImage3D:ve,scissor:se,viewport:X,reset:Se}}function zm(i,e,t,n,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,m=new Set;let u;const g=new WeakMap,_=new Set,M=new FinalizationRegistry(y=>_.delete(y));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(y,x){return p?new OffscreenCanvas(y,x):Ya("canvas")}function b(y,x,N){let j=1;const $=ve(y);if(($.width>N||$.height>N)&&(j=N/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const ie=Math.floor(j*$.width),se=Math.floor(j*$.height);u===void 0&&(u=f(ie,se));const X=x?f(ie,se):u;return X.width=ie,X.height=se,X.getContext("2d").drawImage(y,0,0,ie,se),Ne("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ie+"x"+se+")."),X}else return"data"in y&&Ne("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function C(y){return y.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function T(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,x,N,j,$,ie=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let se;j&&(se=e.get("EXT_texture_norm16"),se||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8),N===i.UNSIGNED_SHORT&&se&&(X=se.R16_EXT),N===i.SHORT&&se&&(X=se.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),x===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8),N===i.UNSIGNED_SHORT&&se&&(X=se.RG16_EXT),N===i.SHORT&&se&&(X=se.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&se&&(X=se.RGB16_EXT),N===i.SHORT&&se&&(X=se.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){const K=ie?Ka:Ke.getTransfer($);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=K===et?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&se&&(X=se.RGBA16_EXT),N===i.SHORT&&se&&(X=se.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function d(y,x){let N;return y?x===null||x===Mn||x===Ci?N=i.DEPTH24_STENCIL8:x===un?N=i.DEPTH32F_STENCIL8:x===ji&&(N=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Mn||x===Ci?N=i.DEPTH_COMPONENT24:x===un?N=i.DEPTH_COMPONENT32F:x===ji&&(N=i.DEPTH_COMPONENT16),N}function S(y,x){return C(y)===!0||y.isFramebufferTexture&&y.minFilter!==pt&&y.minFilter!==Xt?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function I(y){const x=new WeakRef(y);n.get(y).__ref=x,_.add(x),M.register(y,x,x)}function R(y){const x=n.get(y).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function k(y){L(y.target)}function F(y){G(y.target)}function L(y){y.removeEventListener("dispose",k),R(y),J(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&m.delete(y)}function G(y){y.removeEventListener("dispose",F),R(y),Q(y)}function H(){for(const y of _){const x=y.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):L(x))}_.clear(),m.clear()}function J(y){const x=n.get(y);if(x.__webglInit===void 0)return;const N=y.source,j=g.get(N);if(j){const $=j[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(y),Object.keys(j).length===0&&g.delete(N)}n.remove(y)}function O(y){const x=n.get(y);i.deleteTexture(x.__webglTexture);const N=y.source,j=g.get(N);delete j[x.__cacheKey],r.memory.textures--}function Q(y){const x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();const N=y.depthTexture;if(N&&N.renderTarget===y&&L(N),y.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ie=0;ie<x.__webglFramebuffer[$].length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[$][ie]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const j=y.textures;for(let $=0,ie=j.length;$<ie;$++){const se=n.get(j[$]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),r.memory.textures--),n.remove(j[$])}n.remove(y)}let W=0;function ee(){W=0}function de(){return W}function Me(y){W=y}function Oe(){const y=W;return y>=a.maxTextures&&Ne("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+a.maxTextures),W+=1,y}function Z(y){const x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function ue(y,x){const N=n.get(y);if(y.isVideoTexture&&Re(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&N.__version!==y.version){const j=y.image;if(j===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(N,y,x);return}}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function ye(y,x){const N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){ut(N,y,x);return}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Pe(y,x){const N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){ut(N,y,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function he(y,x){const N=n.get(y);if(y.version>0&&N.__version!==y.version){It(N,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const ke={[si]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[$s]:i.MIRRORED_REPEAT},ot={[pt]:i.NEAREST,[os]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Le={[eu]:i.NEVER,[Bl]:i.ALWAYS,[tu]:i.LESS,[Fl]:i.LEQUAL,[nu]:i.EQUAL,[Ol]:i.GEQUAL,[iu]:i.GREATER,[au]:i.NOTEQUAL};function $e(y,x){let N=x.magFilter,j=x.minFilter;if(x.type===un&&x.format!==In&&x.format!==Rn&&e.has("OES_texture_float_linear")===!1&&((N!==pt||j!==pt&&j!==os)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=pt,j=j!==pt&&j!==Xt&&x.mipmaps.length>0?os:pt),i.texParameteri(y,i.TEXTURE_WRAP_S,ke[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ke[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ke[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ot[N]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ot[j]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pt||x.minFilter!==mo&&x.minFilter!==Ri||x.type===un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(y,x){let N=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",k),I(x));const j=x.source;let $=g.get(j);$===void 0&&($={},g.set(j,$));const ie=Z(x);if(ie!==y.__cacheKey){$[ie]===void 0&&($[ie]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),$[ie].usedTimes++;const se=$[y.__cacheKey];se!==void 0&&($[y.__cacheKey].usedTimes--,se.usedTimes===0&&O(x)),y.__cacheKey=ie,y.__webglTexture=$[ie].texture}return N}function Ge(y,x,N){return Math.floor(Math.floor(y/N)/x)}function dt(y,x,N,j){const ie=y.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,j,x.data);else{ie.sort((Se,A)=>Se.start-A.start);let se=0;for(let Se=1;Se<ie.length;Se++){const A=ie[se],Y=ie[Se],te=A.start+A.count,ae=Ge(Y.start,x.width,4),ce=Ge(A.start,x.width,4);Y.start<=te+1&&ae===ce&&Ge(Y.start+Y.count-1,x.width,4)===ae?A.count=Math.max(A.count,Y.start+Y.count-A.start):(++se,ie[se]=Y)}ie.length=se+1;const X=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Se=0,A=ie.length;Se<A;Se++){const Y=ie[Se],te=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),ce=te%x.width,fe=Math.floor(te/x.width),De=ae,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,ce,fe,De,ne,N,j,x.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function ut(y,x,N){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);const $=tt(y,x),ie=x.source;t.bindTexture(j,y.__webglTexture,i.TEXTURE0+N);const se=n.get(ie);if(ie.version!==se.__version||$===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ne=Ke.getPrimaries(Ke.workingColorSpace),Fe=x.colorSpace===Gn?null:Ke.getPrimaries(x.colorSpace),we=x.colorSpace===Gn||ne===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=b(x.image,!1,a.maxTextureSize);K=xe(x,K);const re=s.convert(x.format,x.colorSpace),Se=s.convert(x.type);let A=E(x.internalFormat,re,Se,x.normalized,x.colorSpace,x.isVideoTexture);$e(j,x);let Y;const te=x.mipmaps,ae=x.isVideoTexture!==!0,ce=se.__version===void 0||$===!0,fe=ie.dataReady,De=S(x,K);if(x.isDepthTexture)A=d(x.format===Rn,x.type),ce&&(ae?t.texStorage2D(i.TEXTURE_2D,1,A,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,A,K.width,K.height,0,re,Se,null));else if(x.isDataTexture)if(te.length>0){ae&&ce&&t.texStorage2D(i.TEXTURE_2D,De,A,te[0].width,te[0].height);for(let ne=0,Fe=te.length;ne<Fe;ne++)Y=te[ne],ae?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,re,Se,Y.data):t.texImage2D(i.TEXTURE_2D,ne,A,Y.width,Y.height,0,re,Se,Y.data);x.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(i.TEXTURE_2D,De,A,K.width,K.height),fe&&dt(x,K,re,Se)):t.texImage2D(i.TEXTURE_2D,0,A,K.width,K.height,0,re,Se,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,A,te[0].width,te[0].height,K.depth);for(let ne=0,Fe=te.length;ne<Fe;ne++)if(Y=te[ne],x.format!==vn)if(re!==null)if(ae){if(fe)if(x.layerUpdates.size>0){const we=Wo(Y.width,Y.height,x.format,x.type);for(const pe of x.layerUpdates){const Be=Y.data.subarray(pe*we/Y.data.BYTES_PER_ELEMENT,(pe+1)*we/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,Y.width,Y.height,1,re,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,K.depth,re,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,A,Y.width,Y.height,K.depth,0,Y.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,K.depth,re,Se,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,A,Y.width,Y.height,K.depth,0,re,Se,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(i.TEXTURE_2D,De,A,te[0].width,te[0].height);for(let ne=0,Fe=te.length;ne<Fe;ne++)Y=te[ne],x.format!==vn?re!==null?ae?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,re,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,A,Y.width,Y.height,0,Y.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,re,Se,Y.data):t.texImage2D(i.TEXTURE_2D,ne,A,Y.width,Y.height,0,re,Se,Y.data)}else if(x.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,A,K.width,K.height,K.depth),fe)if(x.layerUpdates.size>0){const ne=Wo(K.width,K.height,x.format,x.type);for(const Fe of x.layerUpdates){const we=K.data.subarray(Fe*ne/K.data.BYTES_PER_ELEMENT,(Fe+1)*ne/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,K.width,K.height,1,re,Se,we)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,Se,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,A,K.width,K.height,K.depth,0,re,Se,K.data);else if(x.isData3DTexture)ae?(ce&&t.texStorage3D(i.TEXTURE_3D,De,A,K.width,K.height,K.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,Se,K.data)):t.texImage3D(i.TEXTURE_3D,0,A,K.width,K.height,K.depth,0,re,Se,K.data);else if(x.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(i.TEXTURE_2D,De,A,K.width,K.height);else{let ne=K.width,Fe=K.height;for(let we=0;we<De;we++)t.texImage2D(i.TEXTURE_2D,we,A,ne,Fe,0,re,Se,null),ne>>=1,Fe>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ne){ne.appendChild(K),m.add(x),ne.onpaint=Be=>{const gt=Be.changedElements;for(const tn of m)gt.includes(tn.image)&&(tn.needsUpdate=!0)},ne.requestPaint();return}let Fe;try{Fe=ne.getElementImageDefaultSize(K)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;ne.requestPaint();return}const we=Math.ceil(Fe.width),pe=Math.ceil(Fe.height);if(we===0||pe===0)return;(ce||y.__width!==we||y.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=we,y.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:we,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&ce){const ne=ve(te[0]);t.texStorage2D(i.TEXTURE_2D,De,A,ne.width,ne.height)}for(let ne=0,Fe=te.length;ne<Fe;ne++)Y=te[ne],ae?fe&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,re,Se,Y):t.texImage2D(i.TEXTURE_2D,ne,A,re,Se,Y);x.generateMipmaps=!1}else if(ae){if(ce){const ne=ve(K);t.texStorage2D(i.TEXTURE_2D,De,A,ne.width,ne.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Se,K)}else t.texImage2D(i.TEXTURE_2D,0,A,re,Se,K);C(x)&&x.mipmapsAutoUpdate===!0&&T(j),se.__version=ie.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function It(y,x,N){if(x.image.length!==6)return;const j=tt(y,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+N);const ie=n.get($);if($.version!==ie.__version||j===!0){t.activeTexture(i.TEXTURE0+N);const se=Ke.getPrimaries(Ke.workingColorSpace),X=x.colorSpace===Gn?null:Ke.getPrimaries(x.colorSpace),K=x.colorSpace===Gn||se===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=x.isCompressedTexture||x.image[0].isCompressedTexture,Se=x.image[0]&&x.image[0].isDataTexture,A=[];for(let pe=0;pe<6;pe++)!re&&!Se?A[pe]=b(x.image[pe],!0,a.maxCubemapSize):A[pe]=Se?x.image[pe].image:x.image[pe],A[pe]=xe(x,A[pe]);const Y=A[0],te=s.convert(x.format,x.colorSpace),ae=s.convert(x.type);let ce=E(x.internalFormat,te,ae,x.normalized,x.colorSpace);const fe=x.isVideoTexture!==!0,De=ie.__version===void 0||j===!0,ne=$.dataReady;let Fe=S(x,Y);$e(i.TEXTURE_CUBE_MAP,x);let we;if(x.isDepthTexture){if(ce=d(x.format===Rn,x.type),De)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,Y.width,Y.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ce,Y.width,Y.height,0,te,ae,null)}else if(re){fe&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ce,Y.width,Y.height);for(let pe=0;pe<6;pe++){we=A[pe].mipmaps;for(let Be=0;Be<we.length;Be++){const gt=we[Be];x.format!==vn?te!==null?fe?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be,0,0,gt.width,gt.height,te,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be,ce,gt.width,gt.height,0,gt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be,0,0,gt.width,gt.height,te,ae,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be,ce,gt.width,gt.height,0,te,ae,gt.data)}}}else{if(we=x.mipmaps,fe&&De){we.length>0&&Fe++;const pe=ve(A[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ce,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Se){fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,A[pe].width,A[pe].height,te,ae,A[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ce,A[pe].width,A[pe].height,0,te,ae,A[pe].data);for(let Be=0;Be<we.length;Be++){const tn=we[Be].image[pe].image;fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be+1,0,0,tn.width,tn.height,te,ae,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be+1,ce,tn.width,tn.height,0,te,ae,tn.data)}}else{fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,te,ae,A[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ce,te,ae,A[pe]);for(let Be=0;Be<we.length;Be++){const gt=we[Be];fe?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be+1,0,0,te,ae,gt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be+1,ce,te,ae,gt.image[pe])}}}C(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ie.__version=$.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function at(y,x,N,j,$,ie){const se=s.convert(N.format,N.colorSpace),X=s.convert(N.type),K=E(N.internalFormat,se,X,N.normalized,N.colorSpace),re=n.get(x),Se=n.get(N);if(Se.__renderTarget=x,!re.__hasExternalTextures){const A=Math.max(1,x.width>>ie),Y=Math.max(1,x.height>>ie);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ie,K,A,Y,x.depth,0,se,X,null):t.texImage2D($,ie,K,A,Y,0,se,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,Se.__webglTexture,0,nt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,Se.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(y,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){const j=x.depthTexture,$=j&&j.isDepthTexture?j.type:null,ie=d(x.stencilBuffer,$),se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(x),ie,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(x),ie,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ie,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,y)}else{const j=x.textures;for(let $=0;$<j.length;$++){const ie=j[$],se=s.convert(ie.format,ie.colorSpace),X=s.convert(ie.type),K=E(ie.internalFormat,se,X,ie.normalized,ie.colorSpace);q(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(x),K,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(y,x,N){const j=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(x.depthTexture);$.__renderTarget=x;const ie=j?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ie.width!==x.width||ie.height!==x.height)&&(ie.width=x.width,ie.height=x.height,x.depthTexture.needsUpdate=!0),j?he(x.depthTexture,0):ue(x.depthTexture,0);const se=$.__webglTexture,X=nt(x),K=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,re=x.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===In)q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,se,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,se,0);else if(x.depthTexture.format===Rn)q(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,K,se,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,re,K,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(y){const x=n.get(y),N=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){const j=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=j}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)mt(x.__webglFramebuffer[j],y,j);else y.texture.mipmaps.length>0?mt(x.__webglFramebuffer[0],y,0):mt(x.__webglFramebuffer,y,0);else if(N){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),kt(x.__webglDepthbuffer[j],y,!1);else{const $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),kt(x.__webglDepthbuffer,y,!1);else{const $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(y,x,N){const j=n.get(y);x!==void 0&&at(j.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Nt(y)}function Ut(y){const x=y.texture,N=n.get(y),j=n.get(x);y.addEventListener("dispose",F),I(y);const $=y.textures,ie=y.isWebGLCubeRenderTarget===!0,se=$.length>1;if(se||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,r.memory.textures++),ie){N.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){N.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)N.__webglFramebuffer[X][K]=i.createFramebuffer()}else N.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)N.__webglFramebuffer[X]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(se)for(let X=0,K=$.length;X<K;X++){const re=n.get($[X]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),r.memory.textures++)}if(y.samples>0&&q(y)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let X=0;X<$.length;X++){const K=$[X];N.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[X]);const re=s.convert(K.format,K.colorSpace),Se=s.convert(K.type),A=E(K.internalFormat,re,Se,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),Y=nt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,A,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,N.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(N.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),$e(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)at(N.__webglFramebuffer[X][K],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else at(N.__webglFramebuffer[X],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);C(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(se){for(let X=0,K=$.length;X<K;X++){const re=$[X],Se=n.get(re);let A=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(A=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(A,Se.__webglTexture),$e(A,re),at(N.__webglFramebuffer,y,re,i.COLOR_ATTACHMENT0+X,A,0),C(re)&&T(A)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,j.__webglTexture),$e(X,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)at(N.__webglFramebuffer[K],y,x,i.COLOR_ATTACHMENT0,X,K);else at(N.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,X,0);C(x)?T(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Nt(y)}function D(y){const x=y.textures;for(let N=0,j=x.length;N<j;N++){const $=x[N];if(C($)&&$.mipmapsAutoUpdate===!0){const ie=w(y),se=n.get($).__webglTexture;t.bindTexture(ie,se),T(ie),t.unbindTexture()}}}const Ft=[];function st(y){if(y.samples>0){if(q(y)===!1){const x=y.textures,N=y.width,j=y.height;let $=i.COLOR_BUFFER_BIT;const ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(y),X=x.length>1;if(X)for(let re=0;re<x.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let re=0;re<x.length;re++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const Se=n.get(x[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,$,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+re),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ft.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let re=0;re<x.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,se.__webglColorRenderbuffer[re]);const Se=n.get(x[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){const x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function nt(y){return Math.min(a.maxSamples,y.samples)}function q(y){const x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Re(y){const x=r.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function xe(y,x){const N=y.colorSpace,j=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||N!==qa&&N!==Gn&&(Ke.getTransfer(N)===et?(j!==vn||$!==Jt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",N)),x}function ve(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=ee,this.getTextureUnits=de,this.setTextureUnits=Me,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=he,this.rebindTextures=Tt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=q,this.dispose=H}function Gm(i,e){function t(n,a=Gn){let s;const r=Ke.getTransfer(a);if(n===Jt)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ur)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===kr)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Nl)return i.RGB;if(n===vn)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Fr)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===Or)return i.RG_INTEGER;if(n===Br)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===Ga)if(r===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zs||n===Js||n===js||n===Qs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Js)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===js)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===er||n===tr||n===nr||n===ir||n===ar||n===Wa||n===sr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===er||n===tr)return r===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ir)return s.COMPRESSED_R11_EAC;if(n===ar)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return s.COMPRESSED_RG11_EAC;if(n===sr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rr||n===or||n===lr||n===cr||n===ur||n===hr||n===dr||n===fr||n===pr||n===mr||n===gr||n===_r||n===xr||n===vr)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===or)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ur)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_r)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vr)return r===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===Mr||n===yr)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sr)return r===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===br||n===Er||n===Xa||n===Tr)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===br)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Er)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vm=`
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

}`;class Wm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new li({vertexShader:Hm,fragmentShader:Vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xm extends ci{constructor(e,t){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,_=null;const M=typeof XRWebGLBinding<"u",p=new Wm,f={},b=t.getContextAttributes();let C=null,T=null;const w=[],E=[],d=new Ve;let S=null,I=null;const R=new Zt;R.viewport=new ct;const k=new Zt;k.viewport=new ct;const F=[R,k],L=new Ju;let G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=w[Z];return ue===void 0&&(ue=new xs,w[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=w[Z];return ue===void 0&&(ue=new xs,w[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=w[Z];return ue===void 0&&(ue=new xs,w[Z]=ue),ue.getHandSpace()};function J(Z){const ue=E.indexOf(Z.inputSource);if(ue===-1)return;const ye=w[ue];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||r),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){a.removeEventListener("select",J),a.removeEventListener("selectstart",J),a.removeEventListener("selectend",J),a.removeEventListener("squeeze",J),a.removeEventListener("squeezestart",J),a.removeEventListener("squeezeend",J),a.removeEventListener("end",O),a.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<w.length;Z++){const ue=E[Z];ue!==null&&(E[Z]=null,w[Z].disconnect(ue))}G=null,H=null,p.reset();for(const Z in f)delete f[Z];if(e.setRenderTarget(C),g=null,u=null,m=null,a=null,T=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),I!==null){const Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(a,t)),m},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(C=e.getRenderTarget(),a.addEventListener("select",J),a.addEventListener("selectstart",J),a.addEventListener("selectend",J),a.addEventListener("squeeze",J),a.addEventListener("squeezestart",J),a.addEventListener("squeezeend",J),a.addEventListener("end",O),a.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?Rn:In,Pe=b.stencil?Ci:Mn);const ke={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};m=this.getBinding(),u=m.createProjectionLayer(ke),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Sn(u.textureWidth,u.textureHeight,{format:vn,type:Jt,depthTexture:new Pi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(a,t,ye),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Sn(g.framebufferWidth,g.framebufferHeight,{format:vn,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Oe.setContext(a),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Z){for(let ue=0;ue<Z.removed.length;ue++){const ye=Z.removed[ue],Pe=E.indexOf(ye);Pe>=0&&(E[Pe]=null,w[Pe].disconnect(ye))}for(let ue=0;ue<Z.added.length;ue++){const ye=Z.added[ue];let Pe=E.indexOf(ye);if(Pe===-1){for(let ke=0;ke<w.length;ke++)if(ke>=E.length){E.push(ye),Pe=ke;break}else if(E[ke]===null){E[ke]=ye,Pe=ke;break}if(Pe===-1)break}const he=w[Pe];he&&he.connect(ye)}}function W(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ue=Z.near,ye=Z.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),L.near=k.near=R.near=ue,L.far=k.far=R.far=ye,(G!==L.near||H!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,k.layers.mask=L.layers.mask&-3;const Pe=Z.parent,he=L.cameras;W(L,Pe);for(let ke=0;ke<he.length;ke++)W(he[ke],Pe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,L,Pe)};function ee(Z,ue,ye){ye===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let de=null;function Me(Z,ue){if(h=ue.getViewerPose(c||r),_=ue,h!==null){const ye=h.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Pe=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Le=0;Le<ye.length;Le++){const $e=ye[Le];let tt=null;if(g!==null)tt=g.getViewport($e);else{const dt=m.getViewSubImage(u,$e);tt=dt.viewport,Le===0&&(e.setRenderTargetTextures(T,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(T))}let Ge=F[Le];Ge===void 0&&(Ge=new Zt,Ge.layers.enable(Le),Ge.viewport=new ct,F[Le]=Ge),Ge.matrix.fromArray($e.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray($e.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(tt.x,tt.y,tt.width,tt.height),Le===0&&(L.matrix.copy(Ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Ge)}const he=a.enabledFeatures;if(he&&he.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){m=n.getBinding();const Le=m.getDepthInformation(ye[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,a.renderState)}if(he&&he.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let Le=0;Le<ye.length;Le++){const $e=ye[Le].camera;if($e){let tt=f[$e];tt||(tt=new Zl,f[$e]=tt);const Ge=m.getCameraImage($e);tt.sourceTexture=Ge}}}}for(let ye=0;ye<w.length;ye++){const Pe=E[ye],he=w[ye];Pe!==null&&he!==void 0&&he.update(Pe,ue,c||r)}de&&de(Z,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),_=null}const Oe=new ec;Oe.setAnimationLoop(Me),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}}const qm=new ht,hc=new Ue;hc.set(-1,0,0,0,1,0,0,0,1);function Km(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Jl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function a(p,f,b,C,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(p,f):f.isMeshLambertMaterial?(s(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(p,f),m(p,f)):f.isMeshPhongMaterial?(s(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,T)):f.isMeshMatcapMaterial?(s(p,f),_(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),M(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,b,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===zt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===zt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const b=e.get(f),C=b.envMap,T=b.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hc),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,b,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=C*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,b){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){const b=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Ym(i,e,t,n){let a={},s={};function r(b,C){const T=C.program;n.uniformBlockBinding(b,T,a[b.id])}function o(b,C){let T=a[b.id];T===void 0&&(_(b),T=l(b),a[b.id]=T,b.addEventListener("dispose",p));const w=C.program;n.updateUBOMapping(b,w);const E=e.render.frame;s[b.id]!==E&&(c(b),s[b.id]=E)}function l(b){const C=i.createBuffer(),T=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(b){const C=a[b.id],T=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,d=T.length;E<d;E++){const S=T[E];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],E,I,w);else h(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,C,T,w){if(u(b,C,T,w)===!0){const E=b.__offset,d=b.value;if(Array.isArray(d)){let S=0;for(let I=0;I<d.length;I++){const R=d[I],k=M(R,!0);m(R,b.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function m(b,C,T){typeof b=="number"||typeof b=="boolean"?C[T]=b:b.isMatrix3?(C[T]=b.elements[0],C[T+1]=b.elements[1],C[T+2]=b.elements[2],C[T+3]=0,C[T+4]=b.elements[3],C[T+5]=b.elements[4],C[T+6]=b.elements[5],C[T+7]=0,C[T+8]=b.elements[6],C[T+9]=b.elements[7],C[T+10]=b.elements[8],C[T+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-T),T):b.toArray(C,T)}function u(b,C,T,w){const E=b.value,d=C+"_"+T;if(Array.isArray(E)){w[d]===void 0&&(w[d]=[]);const S=w[d];let I=!1;for(let R=0;R<E.length;R++)g(E[R],S,R)===!0&&(I=!0);return I}return g(E,w,d)}function g(b,C,T){if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:ArrayBuffer.isView(b)?C[T]=b.slice():C[T]=b.clone(),!0;{const w=C[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return C[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function _(b){const C=b.uniforms;let T=0;const w=16;for(let d=0,S=C.length;d<S;d++){const I=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,k=I.length;R<k;R++){const F=I[R],L=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(C[d])||Array.isArray(F.value);let H=T;for(let O=0,Q=L.length;O<Q;O++){const W=L[O],ee=M(W,G),de=T%w,Me=de%ee.boundary,Oe=de+Me;T+=Me,Oe!==0&&w-Oe<ee.storage&&(T+=w-Oe),O===0&&(H=T),T+=ee.storage}const J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((T-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}const E=T%w;return E>0&&(T+=w-E),b.__size=T,b.__cache={},this}function M(b,C){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(b){const C=b.target;C.removeEventListener("dispose",p),i.deleteBuffer(a[C.id]),delete a[C.id],delete s[C.id]}function f(){for(const b in a)i.deleteBuffer(a[b]);a={},s={}}return{bind:r,update:o,dispose:f}}const $m=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function Zm(){return gn===null&&(gn=new Uu($m,16,16,ri,yn),gn.name="DFG_LUT",gn.minFilter=Xt,gn.magFilter=Xt,gn.wrapS=Cn,gn.wrapT=Cn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class Jm{constructor(e={}){const{canvas:t=ou(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Jt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;const M=g,p=new Set([Br,Or,Fr]),f=new Set([Jt,Mn,ji,Ci,Nr,Ur]),b=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,E=null;const d=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let k=!1,F=null,L=null,G=null,H=null;this._outputColorSpace=yt;let J=0,O=0,Q=null,W=-1,ee=null;const de=new ct,Me=new ct;let Oe=null;const Z=new We(0);let ue=0,ye=t.width,Pe=t.height,he=1,ke=null,ot=null;const Le=new ct(0,0,ye,Pe),$e=new ct(0,0,ye,Pe);let tt=!1;const Ge=new ea,dt=new Vr;let ut=!1,It=!1;const at=new ht,kt=new z,mt=new ct,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Ut(){return Q===null?he:1}let D=n;function Ft(v,P){return t.getContext(v,P)}let st,nt,q,Re,xe,ve,y,x,N,j,$,ie,se,X,K,re,Se,A,Y,te,ae,ce,fe;try{const v={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dr}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",pe,!1),D===null){const P="webgl2";if(D=Ft(P,v),D===null)throw Ft(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(v){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Qe("WebGLRenderer: "+v.message),v}function De(){st=new ep(D),st.init(),ae=new Gm(D,st),nt=new Vf(D,st,e,ae),q=new Bm(D,st),nt.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),L=D.createFramebuffer(),G=D.createFramebuffer(),H=D.createFramebuffer(),Re=new ip(D),xe=new Tm,ve=new zm(D,st,q,xe,nt,ae,Re),y=new Qf(R),x=new eh(D),ce=new Gf(D,x),N=new tp(D,x,Re,ce),j=new sp(D,N,x,ce,Re),A=new ap(D,nt,ve),K=new Wf(xe),$=new Em(R,y,st,nt,ce,K),ie=new Km(R,xe),se=new wm,X=new Im(st),Se=new zf(R,y,q,j,_,l),re=new Om(R,j,nt),fe=new Ym(D,Re,nt,q),Y=new Hf(D,st,Re),te=new np(D,st,Re),Re.programs=$.programs,R.capabilities=nt,R.extensions=st,R.properties=xe,R.renderLists=se,R.shadowMap=re,R.state=q,R.info=Re}M!==Jt&&(I=new op(M,t.width,t.height,o,a,s));const ne=new Xm(R,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const v=st.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=st.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(v){v===void 0||v===he||(he=v,this.setSize(ye,Pe,!1))},this.getSize=function(v){return v.set(ye,Pe)},this.setSize=function(v,P,V=!0){if(ne.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,Pe=P,t.width=Math.floor(v*he),t.height=Math.floor(P*he),V===!0&&(t.style.width=v+"px",t.style.height=P+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ye*he,Pe*he).floor()},this.setDrawingBufferSize=function(v,P,V){ye=v,Pe=P,he=V,t.width=Math.floor(v*V),t.height=Math.floor(P*V),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(M===Jt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(de)},this.getViewport=function(v){return v.copy(Le)},this.setViewport=function(v,P,V,U){v.isVector4?Le.set(v.x,v.y,v.z,v.w):Le.set(v,P,V,U),q.viewport(de.copy(Le).multiplyScalar(Ut()).round())},this.getScissor=function(v){return v.copy($e)},this.setScissor=function(v,P,V,U){v.isVector4?$e.set(v.x,v.y,v.z,v.w):$e.set(v,P,V,U),q.scissor(Me.copy($e).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(v){q.setScissorTest(tt=v)},this.setOpaqueSort=function(v){ke=v},this.setTransparentSort=function(v){ot=v},this.getClearColor=function(v){return v.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,V=!0){let U=0;if(v){let B=!1;if(Q!==null){const oe=Q.texture.format;B=p.has(oe)}if(B){const oe=Q.texture.type,Ee=f.has(oe),le=Se.getClearColor(),_e=Se.getClearAlpha(),Ce=le.r,Ie=le.g,Xe=le.b;Ee?(b[0]=Ce,b[1]=Ie,b[2]=Xe,b[3]=_e,D.clearBufferuiv(D.COLOR,0,b)):(C[0]=Ce,C[1]=Ie,C[2]=Xe,C[3]=_e,D.clearBufferiv(D.COLOR,0,C))}else U|=D.COLOR_BUFFER_BIT}P&&(U|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(U|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&D.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),I!==null&&I.dispose(),Se.dispose(),se.dispose(),X.dispose(),ve.dispose(),xe.dispose(),y.dispose(),j.dispose(),N.dispose(),ce.dispose(),fe.dispose(),$.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",eo),ne.removeEventListener("sessionend",to),Kn.stop()};function Fe(v){v.preventDefault(),xo("WebGLRenderer: Context Lost."),k=!0}function we(){xo("WebGLRenderer: Context Restored."),k=!1;const v=Re.autoReset,P=re.enabled,V=re.autoUpdate,U=re.needsUpdate,B=re.type;De(),Re.autoReset=v,re.enabled=P,re.autoUpdate=V,re.needsUpdate=U,re.type=B}function pe(v){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Be(v){const P=v.target;P.removeEventListener("dispose",Be),gt(P)}function gt(v){tn(v),xe.remove(v)}function tn(v){const P=xe.get(v).programs;P!==void 0&&(P.forEach(function(V){$.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,V,U,B,oe){P===null&&(P=Nt);const Ee=B.isMesh&&B.matrixWorld.determinantAffine()<0,le=yc(v,P,V,U,B);q.setMaterial(U,Ee);let _e=V.index,Ce=1;if(U.wireframe===!0){if(_e=N.getWireframeAttribute(V),_e===void 0)return;Ce=2}const Ie=V.drawRange,Xe=V.attributes.position;let Ae=Ie.start*Ce,He=(Ie.start+Ie.count)*Ce;oe!==null&&(Ae=Math.max(Ae,oe.start*Ce),He=Math.min(He,(oe.start+oe.count)*Ce)),_e!==null?(Ae=Math.max(Ae,0),He=Math.min(He,_e.count)):Xe!=null&&(Ae=Math.max(Ae,0),He=Math.min(He,Xe.count));const ft=He-Ae;if(ft<0||ft===1/0)return;ce.setup(B,U,le,V,_e);let rt,it=Y;if(_e!==null&&(rt=x.get(_e),it=te,it.setIndex(rt)),B.isMesh)U.wireframe===!0?(q.setLineWidth(U.wireframeLinewidth*Ut()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(B.isLine){let At=U.linewidth;At===void 0&&(At=1),q.setLineWidth(At*Ut()),B.isLineSegments?it.setMode(D.LINES):B.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else B.isPoints?it.setMode(D.POINTS):B.isSprite&&it.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(st.get("WEBGL_multi_draw"))it.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,Te=B._multiDrawCounts,Ot=B._multiDrawCount,je=_e?x.get(_e).bytesPerElement:1,Yn=xe.get(U).currentProgram.getUniforms();for(let wt=0;wt<Ot;wt++)Yn.setValue(D,"_gl_DrawID",wt),it.render(At[wt]/je,Te[wt])}else if(B.isInstancedMesh)it.renderInstances(Ae,ft,B.count);else if(V.isInstancedBufferGeometry){const At=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Te=Math.min(V.instanceCount,At);it.renderInstances(Ae,ft,Te)}else it.render(Ae,ft)};function Qr(v,P,V,U){F!==null&&v.isNodeMaterial&&F.setObject(U,v),ut===!0&&K.setState(v,V,!1),v.transparent===!0&&v.side===cn&&v.forceSinglePass===!1?(v.side=zt,v.needsUpdate=!0,Bi(v,P,U),v.side=ii,v.needsUpdate=!0,Bi(v,P,U),v.side=cn):Bi(v,P,U)}this.compile=function(v,P,V=null){V===null&&(V=v),F!==null&&F.renderStart(v,P,V),E=X.get(V),E.init(P),S.push(E),V.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),v!==V&&v.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),It=this.localClippingEnabled,ut=K.init(this.clippingPlanes,It),ut===!0&&K.setGlobalState(this.clippingPlanes,P),F!==null&&re.render(E.state.shadowsArray,V,P);const U=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let Ee=0;Ee<oe.length;Ee++){const le=oe[Ee];Qr(le,V,P,B),U.add(le)}else Qr(oe,V,P,B),U.add(oe)}),E=S.pop(),F!==null&&F.renderEnd(),U},this.compileAsync=function(v,P,V=null){const U=this.compile(v,P,V);return new Promise(B=>{function oe(){if(U.forEach(function(Ee){const _e=xe.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&U.delete(Ee)}),U.size===0){B(v);return}setTimeout(oe,10)}st.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ss=null;function Sc(v){ss&&ss(v)}function eo(){Kn.stop()}function to(){Kn.start()}const Kn=new ec;Kn.setAnimationLoop(Sc),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(v){ss=v,ne.setAnimationLoop(v),v===null?Kn.stop():Kn.start()},ne.addEventListener("sessionstart",eo),ne.addEventListener("sessionend",to),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;F!==null&&F.renderStart(v,P);const V=ne.enabled===!0&&ne.isPresenting===!0,U=I!==null&&(Q===null||V)&&I.begin(R,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,Q),E=X.get(v,S.length),E.init(P),E.state.textureUnits=ve.getTextureUnits(),S.push(E),at.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?dt.setFromArrayCamera(P):Ge.setFromProjectionMatrix(at,hn,P.reversedDepth),It=this.localClippingEnabled,ut=K.init(this.clippingPlanes,It),w=se.get(v,d.length),w.init(),d.push(w),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&rs(Ee,P,-1/0,R.sortObjects)}rs(v,P,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(ke,ot),Tt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Tt&&Se.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();const B=E.state.shadowsArray;if(re.render(B,v,P),ut===!0&&K.endShadows(),(U&&I.hasRenderPass())===!1){const Ee=w.opaque,le=w.transmissive;if(E.setupLights(),P.isArrayCamera){const _e=P.cameras;if(le.length>0)for(let Ce=0,Ie=_e.length;Ce<Ie;Ce++){const Xe=_e[Ce];io(Ee,le,v,Xe)}Tt&&Se.render(v);for(let Ce=0,Ie=_e.length;Ce<Ie;Ce++){const Xe=_e[Ce];no(w,v,Xe,Xe.viewport)}}else le.length>0&&io(Ee,le,v,P),Tt&&Se.render(v),no(w,v,P)}Q!==null&&O===0&&(ve.updateMultisampleRenderTarget(Q),ve.updateRenderTargetMipmap(Q)),U&&I.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),ce.resetDefaultState(),W=-1,ee=null,S.pop(),S.length>0?(E=S[S.length-1],ve.setTextureUnits(E.state.textureUnits),ut===!0&&K.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,F!==null&&F.renderEnd()};function rs(v,P,V,U){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){const Ee=P.isArrayCamera?dt:Ge;if(!v.frustumCulled||v.intersectsFrustum(Ee)){U&&mt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(at);const le=j.update(v),_e=v.material;_e.visible&&w.push(v,le,_e,V,mt.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){const Ee=P.isArrayCamera?dt:Ge;if(!v.frustumCulled||v.intersectsFrustum(Ee)){const le=j.update(v),_e=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),mt.copy(v.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),mt.copy(le.boundingSphere.center)),mt.applyMatrix4(v.matrixWorld).applyMatrix4(at)),Array.isArray(_e)){const Ce=le.groups;for(let Ie=0,Xe=Ce.length;Ie<Xe;Ie++){const Ae=Ce[Ie],He=_e[Ae.materialIndex];He&&He.visible&&w.push(v,le,He,V,mt.z,Ae,P)}}else _e.visible&&w.push(v,le,_e,V,mt.z,null,P)}}}const oe=v.children;for(let Ee=0,le=oe.length;Ee<le;Ee++)rs(oe[Ee],P,V,U)}function no(v,P,V,U){const{opaque:B,transmissive:oe,transparent:Ee}=v;E.setupLightsView(V),ut===!0&&K.setGlobalState(R.clippingPlanes,V),U&&q.viewport(de.copy(U)),B.length>0&&sa(B,P,V),oe.length>0&&sa(oe,P,V),Ee.length>0&&sa(Ee,P,V),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function io(v,P,V,U){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){const Ae=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new Sn(1,1,{generateMipmaps:!0,type:Ae?yn:Jt,minFilter:Ri,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const oe=E.state.transmissionRenderTarget[U.id],Ee=U.viewport||de;oe.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);const le=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(oe),R.getClearColor(Z),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&Se.render(V);const Ie=R.toneMapping;R.toneMapping=Ln;const Xe=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),ut===!0&&K.setGlobalState(R.clippingPlanes,U),sa(v,V,U),ve.updateMultisampleRenderTarget(oe),ve.updateRenderTargetMipmap(oe),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let He=0,ft=P.length;He<ft;He++){const rt=P[He],{object:it,geometry:At,material:Te,group:Ot}=rt;if(Te.side===cn&&it.layers.test(U.layers)){const je=Te.side;Te.side=zt,Te.needsUpdate=!0,ao(it,V,U,At,Te,Ot),Te.side=je,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(ve.updateMultisampleRenderTarget(oe),ve.updateRenderTargetMipmap(oe))}R.setRenderTarget(le,_e,Ce),R.setClearColor(Z,ue),Xe!==void 0&&(U.viewport=Xe),R.toneMapping=Ie}function sa(v,P,V){const U=P.isScene===!0?P.overrideMaterial:null;for(let B=0,oe=v.length;B<oe;B++){const Ee=v[B],{object:le,geometry:_e,group:Ce}=Ee;let Ie=Ee.material;Ie.allowOverride===!0&&U!==null&&(Ie=U),le.layers.test(V.layers)&&ao(le,P,V,_e,Ie,Ce)}}function ao(v,P,V,U,B,oe){F!==null&&B.isNodeMaterial&&F.setObject(v,B),v.onBeforeRender(R,P,V,U,B,oe),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(R,P,V,U,v,oe),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=zt,B.needsUpdate=!0,R.renderBufferDirect(V,P,U,B,v,oe),B.side=ii,B.needsUpdate=!0,R.renderBufferDirect(V,P,U,B,v,oe),B.side=cn):R.renderBufferDirect(V,P,U,B,v,oe),v.onAfterRender(R,P,V,U,B,oe)}function so(v){let P=0;for(const V of v)V.texture!==null&&P++;return P}function Bi(v,P,V){P.isScene!==!0&&(P=Nt);const U=xe.get(v),B=E.state.lights,oe=E.state.shadowsArray,Ee=B.state.version,le=$.getParameters(v,B.state,oe,P,V,E.state.lightProbeGridArray),_e=$.getProgramCacheKey(le);let Ce=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,U.fog=P.fog;const Ie=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=y.get(v.envMap||U.environment,Ie),U.envMapRotation=U.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ce===void 0&&(v.addEventListener("dispose",Be),Ce=new Map,U.programs=Ce,U.programVariants=new Map);let Xe=Ce.get(_e);if(Xe!==void 0){if(U.currentProgram===Xe&&U.lightsStateVersion===Ee)return oo(v,le),Xe}else le.uniforms=$.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,V,le),v.onBeforeCompile(le,R),Xe=$.acquireProgram(le,_e),Ce.set(_e,Xe),U.uniforms=le.uniforms;const Ae=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=K.uniform),oo(v,le),U.needsLights=Ec(v),U.lightsStateVersion=Ee,U.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.sunLights.value=B.state.sun,Ae.sunLightShadows.value=B.state.sunShadow,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.sunShadowMatrix.value=B.state.sunShadowMatrix,Ae.sunShadowCascade.value=B.state.sunShadowCascade,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),U.numLightProbeGrids=so(E.state.lightProbeGridArray),U.currentProgram=Xe,U.uniformsList=null,Xe}function Mc(v,P,V,U,B){const oe=xe.get(v),Ee=oe.currentProgram.id+","+U+","+B;let le=oe.programVariants.get(Ee);return le===void 0?(le=Bi(v,P,V),oe.programVariants.set(Ee,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=U,oe.toneMapping=B),le}function ro(v){if(v.uniformsList===null){const P=v.currentProgram.getUniforms();v.uniformsList=Ha.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function oo(v,P){const V=xe.get(v);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function yc(v,P,V,U,B){P.isScene!==!0&&(P=Nt),ve.resetTextureUnits();const oe=P.fog,Ee=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?P.environment:null,le=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ke.workingColorSpace,_e=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Ce=y.get(U.envMap||Ee,_e),Ie=U.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xe=!!V.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Ae=!!V.morphAttributes.position,He=!!V.morphAttributes.normal,ft=!!V.morphAttributes.color;let rt=Ln;U.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(rt=R.toneMapping);const it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,At=it!==void 0?it.length:0,Te=xe.get(U),Ot=E.state.lights;if(ut===!0&&(It===!0||v!==ee)){const lt=v===ee&&U.id===W;K.setState(U,v,lt)}let je=!1,Yn=!1;U.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Ot.state.version||B.isBatchedMesh&&Te.batching===!1||!B.isBatchedMesh&&Te.batching===!0||B.isBatchedMesh&&Te.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Te.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Te.instancing===!1||!B.isInstancedMesh&&Te.instancing===!0||B.isSkinnedMesh&&Te.skinning===!1||!B.isSkinnedMesh&&Te.skinning===!0||B.isInstancedMesh&&Te.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Te.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Te.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Te.instancingMorph===!1&&B.morphTexture!==null||Te.envMap!==Ce||U.fog===!0&&Te.fog!==oe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==K.numPlanes||Te.numIntersection!==K.numIntersection)||Te.vertexAlphas!==Ie||Te.vertexTangents!==Xe||Te.morphTargets!==Ae||Te.morphNormals!==He||Te.morphColors!==ft||Te.morphTargetsCount!==At||Te.numLightProbeGrids!==so(E.state.lightProbeGridArray)?je=!0:(Te.outputColorSpace!==le||Te.toneMapping!==rt)&&(Yn=!0):(je=!0,Te.__version=U.version);let wt=Te.currentProgram;(je===!0||Yn===!0)&&(wt=Yn===!0?Mc(U,P,B,le,rt):Bi(U,P,B),F&&U.isNodeMaterial&&F.onUpdateProgram(U,wt,Te));let ra=!1,Nn=!1,$n=!1;const Ye=wt.getUniforms(),Mt=Te.uniforms;if(q.useProgram(wt.program)&&(ra=!0,Nn=!0,$n=!0),U.id!==W&&(W=U.id,Nn=!0),ra||ee!==v){q.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ye.setValue(D,"projectionMatrix",v.projectionMatrix),Ye.setValue(D,"viewMatrix",v.matrixWorldInverse);const xt=Ye.map.cameraPosition;xt!==void 0&&xt.setValue(D,kt.setFromMatrixPosition(v.matrixWorld)),nt.logarithmicDepthBuffer&&Ye.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Ye.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),ee!==v&&(ee=v,Nn=!0,$n=!0)}if(Te.needsLights&&(Ot.state.sunShadowMap.length>0&&Ye.setValue(D,"sunShadowMap",Ot.state.sunShadowMap,ve),Ot.state.directionalShadowMap.length>0&&Ye.setValue(D,"directionalShadowMap",Ot.state.directionalShadowMap,ve),Ot.state.spotShadowMap.length>0&&Ye.setValue(D,"spotShadowMap",Ot.state.spotShadowMap,ve),Ot.state.pointShadowMap.length>0&&Ye.setValue(D,"pointShadowMap",Ot.state.pointShadowMap,ve)),B.isSkinnedMesh){Ye.setOptional(D,B,"bindMatrix"),Ye.setOptional(D,B,"bindMatrixInverse");const lt=B.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Ye.setValue(D,"boneTexture",lt.boneTexture,ve))}B.isBatchedMesh&&(Ye.setOptional(D,B,"batchingTexture"),Ye.setValue(D,"batchingTexture",B._matricesTexture,ve),Ye.setOptional(D,B,"batchingIdTexture"),Ye.setValue(D,"batchingIdTexture",B._indirectTexture,ve),Ye.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(D,"batchingColorTexture",B._colorsTexture,ve));const nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&A.update(B,V,wt),(Nn||Te.receiveShadow!==B.receiveShadow)&&(Te.receiveShadow=B.receiveShadow,Ye.setValue(D,"receiveShadow",B.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&P.environment!==null&&(Mt.envMapIntensity.value=P.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=Zm()),Nn){if(Ye.setValue(D,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&bc(Mt,$n),oe&&U.fog===!0&&ie.refreshFogUniforms(Mt,oe),ie.refreshMaterialUniforms(Mt,U,he,Pe,E.state.transmissionRenderTarget[v.id]),Te.needsLights&&Te.numLightProbeGrids>0){const lt=T;let xt=0;for(const fn of E.state.lightProbeGridArray)fn.texture!==null&&(lt.textures[xt]=fn.texture,lt.min[xt]=fn.boundingBox.min,lt.max[xt]=fn.boundingBox.max,lt.resolution[xt]=fn.resolution,lt.intensity[xt]=fn.intensity,xt++);for(const fn in lt)lt[fn].length=xt;Mt.probesSH.value=lt.textures,Mt.probesMin.value=lt.min,Mt.probesMax.value=lt.max,Mt.probesResolution.value=lt.resolution,Mt.probesIntensity.value=lt.intensity}Ha.upload(D,ro(Te),Mt,ve)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ha.upload(D,ro(Te),Mt,ve),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Ye.setValue(D,"center",B.center),Ye.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(D,"normalMatrix",B.normalMatrix),Ye.setValue(D,"modelMatrix",B.matrixWorld),U.uniformsGroups!==void 0){const lt=U.uniformsGroups;for(let xt=0,fn=lt.length;xt<fn;xt++){const co=lt[xt];fe.update(co,wt),fe.bind(co,wt)}}return wt}function bc(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Ec(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,P,V){const U=xe.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),xe.get(v.texture).__webglTexture=P,xe.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:V,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){const V=xe.get(v);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,V=0){Q=v,J=P,O=V;let U=null,B=!1,oe=!1;if(v){const le=xe.get(v);if(le.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(D.FRAMEBUFFER,le.__webglFramebuffer),de.copy(v.viewport),Me.copy(v.scissor),Oe=v.scissorTest,q.viewport(de),q.scissor(Me),q.setScissorTest(Oe),W=-1;return}else if(le.__webglFramebuffer===void 0)ve.setupRenderTarget(v);else if(le.__hasExternalTextures)ve.rebindTextures(v,xe.get(v.texture).__webglTexture,xe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ie=v.depthTexture;if(le.__boundDepthTexture!==Ie){if(Ie!==null&&xe.has(Ie)&&(v.width!==Ie.image.width||v.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(v)}}const _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(oe=!0);const Ce=xe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?U=Ce[P][V]:U=Ce[P],B=!0):v.samples>0&&ve.useMultisampledRTT(v)===!1?U=xe.get(v).__webglMultisampledFramebuffer:Array.isArray(Ce)?U=Ce[V]:U=Ce,de.copy(v.viewport),Me.copy(v.scissor),Oe=v.scissorTest}else de.copy(Le).multiplyScalar(he).round(),Me.copy($e).multiplyScalar(he).round(),Oe=tt;if(V!==0&&(U=L),q.bindFramebuffer(D.FRAMEBUFFER,U)&&q.drawBuffers(v,U),q.viewport(de),q.scissor(Me),q.setScissorTest(Oe),B){const le=xe.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,le.__webglTexture,V)}else if(oe){const le=P;for(let _e=0;_e<v.textures.length;_e++){const Ce=xe.get(v.textures[_e]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_e,Ce.__webglTexture,V,le)}}else if(v!==null&&V!==0){const le=xe.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,le.__webglTexture,V)}W=-1};function lo(v){const P=xe.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=nt.textureFormatReadable(v.format),P.__typeReadable=nt.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,V,U,B,oe,Ee,le=0){if(!(v&&v.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=xe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e){const Ce=q.getBoundFramebuffer(D.READ_FRAMEBUFFER);q.bindFramebuffer(D.READ_FRAMEBUFFER,_e);try{const Ie=v.textures[le],Xe=Ie.format,Ae=Ie.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);const He=lo(Ie);if(He.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-U&&V>=0&&V<=v.height-B&&D.readPixels(P,V,U,B,ae.convert(Xe),ae.convert(Ae),oe)}finally{q.bindFramebuffer(D.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(v,P,V,U,B,oe,Ee,le=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=xe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e)if(P>=0&&P<=v.width-U&&V>=0&&V<=v.height-B){const Ce=q.getBoundFramebuffer(D.READ_FRAMEBUFFER);q.bindFramebuffer(D.READ_FRAMEBUFFER,_e);const Ie=v.textures[le],Xe=Ie.format,Ae=Ie.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);const He=lo(Ie);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),D.readPixels(P,V,U,B,ae.convert(Xe),ae.convert(Ae),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(D.READ_FRAMEBUFFER,Ce);const rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await lu(D,rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ft),D.deleteSync(rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,V=0){const U=Math.pow(2,-V),B=Math.floor(v.image.width*U),oe=Math.floor(v.image.height*U),Ee=P!==null?P.x:0,le=P!==null?P.y:0;ve.setTexture2D(v,0),q.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Ee,le,B,oe),q.unbindTexture()},this.copyTextureToTexture=function(v,P,V=null,U=null,B=0,oe=0){let Ee,le,_e,Ce,Ie,Xe,Ae,He,ft;const rt=v.isCompressedTexture?v.mipmaps[oe]:v.image;if(V!==null)Ee=V.max.x-V.min.x,le=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ce=V.min.x,Ie=V.min.y,Xe=V.isBox3?V.min.z:0;else{const Ye=Math.pow(2,-B);Ee=Math.floor(v.width*Ye),le=Math.floor(v.height*Ye),v.isDataArrayTexture?_e=rt.depth:v.isData3DTexture?_e=Math.floor(rt.depth*Ye):_e=1,Ce=0,Ie=0,Xe=0}U!==null?(Ae=U.x,He=U.y,ft=U.z):(Ae=0,He=0,ft=0);const it=ae.convert(P.format),At=ae.convert(P.type);let Te;P.isData3DTexture?(ve.setTexture3D(P,0),Te=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ve.setTexture2DArray(P,0),Te=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(P,0),Te=D.TEXTURE_2D),q.activeTexture(D.TEXTURE0),q.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),q.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),q.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);const Ot=q.getParameter(D.UNPACK_ROW_LENGTH),je=q.getParameter(D.UNPACK_IMAGE_HEIGHT),Yn=q.getParameter(D.UNPACK_SKIP_PIXELS),wt=q.getParameter(D.UNPACK_SKIP_ROWS),ra=q.getParameter(D.UNPACK_SKIP_IMAGES);q.pixelStorei(D.UNPACK_ROW_LENGTH,rt.width),q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt.height),q.pixelStorei(D.UNPACK_SKIP_PIXELS,Ce),q.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),q.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);const Nn=v.isDataArrayTexture||v.isData3DTexture,$n=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){const Ye=xe.get(v),Mt=xe.get(P),nn=xe.get(Ye.__renderTarget),lt=xe.get(Mt.__renderTarget);q.bindFramebuffer(D.READ_FRAMEBUFFER,nn.__webglFramebuffer),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let xt=0;xt<_e;xt++)Nn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(v).__webglTexture,B,Xe+xt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,oe,ft+xt)),D.blitFramebuffer(Ce,Ie,Ce+Ee,Ie+le,Ae,He,Ae+Ee,He+le,D.DEPTH_BUFFER_BIT,D.NEAREST);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||xe.has(v)){const Ye=xe.get(v),Mt=xe.get(P);q.bindFramebuffer(D.READ_FRAMEBUFFER,G),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let nn=0;nn<_e;nn++)Nn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,B,Xe+nn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,B),$n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,oe,ft+nn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,oe),B!==0?D.blitFramebuffer(Ce,Ie,Ce+Ee,Ie+le,Ae,He,Ae+Ee,He+le,D.COLOR_BUFFER_BIT,D.NEAREST):$n?D.copyTexSubImage3D(Te,oe,Ae,He,ft+nn,Ce,Ie,Ee,le):D.copyTexSubImage2D(Te,oe,Ae,He,Ce,Ie,Ee,le);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Te,oe,Ae,He,ft,Ee,le,_e,it,At,rt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,oe,Ae,He,ft,rt.width,rt.height,_e,it,rt.data):D.texSubImage3D(Te,oe,Ae,He,ft,Ee,le,_e,it,At,rt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Ae,He,Ee,le,it,At,rt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Ae,He,rt.width,rt.height,it,rt.data):D.texSubImage2D(D.TEXTURE_2D,oe,Ae,He,Ee,le,it,At,rt);q.pixelStorei(D.UNPACK_ROW_LENGTH,Ot),q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),q.pixelStorei(D.UNPACK_SKIP_PIXELS,Yn),q.pixelStorei(D.UNPACK_SKIP_ROWS,wt),q.pixelStorei(D.UNPACK_SKIP_IMAGES,ra),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Te),q.unbindTexture()},this.initRenderTarget=function(v){xe.get(v).__webglFramebuffer===void 0&&ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ve.setTextureCube(v,0):v.isData3DTexture?ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ve.setTexture2DArray(v,0):ve.setTexture2D(v,0),q.unbindTexture()},this.resetState=function(){J=0,O=0,Q=null,q.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const dc="stasiun-adaptive-v1",Us={skillLevel:3,stealthStreak:0,carStreak:0,mistakeStreak:0,avgReactionMs:1450,reactionSamples:0,carsClearedTotal:0,runsPlayed:0,runsWon:0,bestLevel:3,lastAdjustment:"steady"};function jm(){try{const i=JSON.parse(localStorage.getItem(dc)||"null");return!i||typeof i!="object"?{...Us}:{...Us,...i,skillLevel:bi(Number(i.skillLevel)||3,1,10)}}catch{return{...Us}}}function Ai(i){try{localStorage.setItem(dc,JSON.stringify(i))}catch{}}function bi(i,e,t){return Math.max(e,Math.min(t,i))}function ka(i,e,t){let n=i.skillLevel;e==="ekspres"&&(n=bi(n+2,4,10)),e==="pengamat"&&(n=bi(n-2,1,5));const a=Math.min(2,Math.floor((t-1)/2)),s=bi(n+a*.45,1,10),r={bateraiStabil:i.carStreak>=2,napasPanjang:i.stealthStreak>=3,indraRel:i.carStreak>=4||i.stealthStreak>=5},o=2.95-(s-1)*.17,l=Number((o+(r.indraRel?.55:0)+(e==="pengamat"?.65:0)).toFixed(2)),c=Math.max(6.2,14.5-s*.78),h=Math.max(c+3.5,20.5-s*.95),m=Number((2.6+s*.14).toFixed(2)),u=t===1?1:t<=4?2:s>=6?3:2,g=s>=7?4:s>=4?3:2,_=e==="pengamat"?.08:bi(.1+(s-2)*.06,.08,.55),M=(r.napasPanjang?14:19)+(s-1)*.6,p=r.napasPanjang?28:21;return{effectiveLevel:Math.round(s),entityIntervalSec:[c,h],telegraphSec:l,passDurationSec:m,fusesPerCar:u,tapsPerFuse:g,blackoutChance:_,breathDrainPerSec:M,breathRegenPerSec:p,showExtraHint:i.skillLevel<=3||i.mistakeStreak>=1||e==="pengamat",perks:r}}function dl(i,e){const t={napasPanjang:i.stealthStreak>=3,indraRel:i.carStreak>=4||i.stealthStreak>=5},n=Math.min(20,i.reactionSamples+1),a=Math.round((i.avgReactionMs*i.reactionSamples+bi(e,200,4e3))/n),s={...i,stealthStreak:i.stealthStreak+1,mistakeStreak:0,avgReactionMs:a,reactionSamples:n,lastAdjustment:"steady"};let r=null;s.stealthStreak>=3&&s.stealthStreak%3===0&&e<1550&&s.skillLevel<10&&(s.skillLevel+=1,s.bestLevel=Math.max(s.bestLevel,s.skillLevel),s.lastAdjustment="up",r="up");let o=null;return!t.napasPanjang&&s.stealthStreak>=3?o="Napas Panjang (+35% Tahan Napas)":!t.indraRel&&s.stealthStreak>=5&&(o="Indra Rel (Peringatan Lebih Awal)"),Ai(s),{state:s,event:r,perkUnlocked:o}}function Qm(i,e){const t=i.carStreak>=2,n=i.carStreak>=4||i.stealthStreak>=5,a={...i,carsClearedTotal:i.carsClearedTotal+1,carStreak:e?i.carStreak+1:0,mistakeStreak:e?0:i.mistakeStreak,lastAdjustment:"steady"};let s=null;e&&a.carStreak>=2&&a.carStreak%2===0&&a.skillLevel<10&&(a.skillLevel+=1,a.bestLevel=Math.max(a.bestLevel,a.skillLevel),a.lastAdjustment="up",s="up");let r=null;return!t&&a.carStreak>=2?r="Baterai Stabil (Senter Lebih Terang)":!n&&a.carStreak>=4&&(r="Indra Rel (Peringatan Lebih Awal)"),Ai(a),{state:a,event:s,perkUnlocked:r}}function Fs(i,e=!1){const t={...i,stealthStreak:0,carStreak:0,mistakeStreak:i.mistakeStreak+1,lastAdjustment:"steady"};let n=null;return(t.mistakeStreak>=2||e)&&t.skillLevel>1&&(t.skillLevel-=1,t.mistakeStreak=0,t.lastAdjustment="down",n="down"),Ai(t),{state:t,event:n}}class eg{constructor(){me(this,"ctx",null);me(this,"master",null);me(this,"filter",null);me(this,"humGain",null);me(this,"windGain",null);me(this,"muted",!1);me(this,"running",!1);me(this,"clackTimer",0);me(this,"heartTimer",0)}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=14e3,this.filter=n;const a=t.createGain();a.gain.value=this.muted?0:.42,this.master=a,n.connect(a),a.connect(t.destination);const s=t.createOscillator();s.type="sawtooth",s.frequency.value=100;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=180,r.Q.value=4;const o=t.createGain();o.gain.value=.028,s.connect(r),r.connect(o),o.connect(n),s.start(),this.humGain=o;const l=t.sampleRate*2,c=t.createBuffer(1,l,t.sampleRate),h=c.getChannelData(0);let m=0;for(let M=0;M<l;M++){const p=Math.random()*2-1;m=(m+.03*p)/1.03,h[M]=m*3.2}const u=t.createBufferSource();u.buffer=c,u.loop=!0;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=135,g.Q.value=1.2;const _=t.createGain();_.gain.value=.14,u.connect(g),g.connect(_),_.connect(n),u.start(),this.windGain=_,this.running=!0}catch{}}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.06)}isMuted(){return this.muted}update(e,t,n,a,s){if(!this.ctx||!this.running||this.muted)return;const r=this.ctx.currentTime;if(this.filter){const o=a?460:12e3;this.filter.frequency.setTargetAtTime(o,r,.09)}this.humGain&&this.humGain.gain.setTargetAtTime(.014+s*.025,r,.08),this.windGain&&this.windGain.gain.setTargetAtTime(.06+t*.12+n*.08,r,.12),t>.15&&(this.clackTimer-=e*(.7+t*.9),this.clackTimer<=0&&(this.playClack(),this.clackTimer=1.45)),n>.25&&(this.heartTimer-=e,this.heartTimer<=0&&(this.playHeartbeat(n),this.heartTimer=Math.max(.38,1.05-n*.58)))}playClack(){if(!this.ctx||!this.filter)return;const e=this.ctx.currentTime;[0,.16].forEach((t,n)=>{if(!this.ctx||!this.filter)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(n===0?74:62,e+t),a.frequency.exponentialRampToValueAtTime(28,e+t+.09),s.gain.setValueAtTime(.11,e+t),s.gain.exponentialRampToValueAtTime(.001,e+t+.1),a.connect(s),s.connect(this.filter),a.start(e+t),a.stop(e+t+.11)})}playHeartbeat(e){if(!this.ctx||!this.master)return;const t=this.ctx.currentTime;[0,.17].forEach((n,a)=>{if(!this.ctx||!this.master)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(a===0?58:48,t+n),s.frequency.exponentialRampToValueAtTime(26,t+n+.13);const o=(a===0?.24:.16)*Math.min(1,e);r.gain.setValueAtTime(o,t+n),r.gain.exponentialRampToValueAtTime(.001,t+n+.15),s.connect(r),r.connect(this.master),s.start(t+n),s.stop(t+n+.16)})}playWhisperCue(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=.85,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*t),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*Math.sin(l/a.length*Math.PI);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1400,e),r.frequency.exponentialRampToValueAtTime(620,e+t),r.Q.value=6;const o=this.ctx.createGain();o.gain.setValueAtTime(.18,e),o.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(r),r.connect(o),o.connect(this.master),s.start(e)}playFuseClick(e,t){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type=t?"triangle":"square";const r=t?520:240+e*75;a.frequency.setValueAtTime(r,n),a.frequency.exponentialRampToValueAtTime(t?780:r*1.35,n+.08),s.gain.setValueAtTime(t?.18:.12,n),s.gain.exponentialRampToValueAtTime(.001,n+(t?.24:.09)),a.connect(s),s.connect(this.master),a.start(n),a.stop(n+(t?.26:.1))}playSpark(){if(!this.ctx||!this.filter||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.14),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*(1-l/a.length);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=2600;const o=this.ctx.createGain();o.gain.value=.12,s.connect(r),r.connect(o),o.connect(this.filter),s.start(e)}playReliefChime(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime;[392,493.88,587.33].forEach((t,n)=>{if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,e+n*.07),s.gain.setValueAtTime(.11,e+n*.07),s.gain.exponentialRampToValueAtTime(.001,e+n*.07+.55),a.connect(s),s.connect(this.master),a.start(e+n*.07),a.stop(e+n*.07+.58)})}playDoorSlide(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=.45,n=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*t),this.ctx.sampleRate),a=n.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*Math.sin(l/a.length*Math.PI);const s=this.ctx.createBufferSource();s.buffer=n;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(900,e),r.frequency.linearRampToValueAtTime(340,e+t);const o=this.ctx.createGain();o.gain.value=.16,s.connect(r),r.connect(o),o.connect(this.master),s.start(e)}playHitShock(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(34,e+.42),n.gain.setValueAtTime(.32,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.46)}playStep(){if(!this.ctx||!this.filter||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(95+Math.random()*18,e),t.frequency.exponentialRampToValueAtTime(38,e+.06),n.gain.setValueAtTime(.07,e),n.gain.exponentialRampToValueAtTime(.001,e+.065),t.connect(n),n.connect(this.filter),t.start(e),t.stop(e+.07)}panOut(e,t){if(!this.ctx||!this.master)return;const n=this.ctx.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,t)),e.connect(n),n.connect(this.master)}playGhostSting(e,t=0){if(!this.ctx||!this.master||this.muted)return;const n=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type=e==="whisper"?"sine":"sawtooth";const r=e==="crawler"?90:e==="hands"?210:e==="hanger"?160:280;a.frequency.setValueAtTime(r,n),a.frequency.exponentialRampToValueAtTime(e==="whisper"?140:48,n+.55),s.gain.setValueAtTime(.22,n),s.gain.exponentialRampToValueAtTime(.001,n+.58),a.connect(s),this.panOut(s,t),a.start(n),a.stop(n+.6),(e==="whisper"||e==="seated")&&this.playWhisperCue(),e==="hands"&&this.playGlassKnock(t)}playGlassKnock(e=0){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;[0,.12,.26].forEach(n=>{if(!this.ctx||!this.master)return;const a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(420,t+n),a.frequency.exponentialRampToValueAtTime(180,t+n+.08),s.gain.setValueAtTime(.16,t+n),s.gain.exponentialRampToValueAtTime(.001,t+n+.09),a.connect(s),this.panOut(s,e),a.start(t+n),a.stop(t+n+.1)})}playBreathBehind(e=0){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime,a=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.7),this.ctx.sampleRate),s=a.getChannelData(0);for(let c=0;c<s.length;c++){const h=Math.sin(c/s.length*Math.PI);s[c]=(Math.random()*2-1)*h*.7}const r=this.ctx.createBufferSource();r.buffer=a;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=700,o.Q.value=2.4;const l=this.ctx.createGain();l.gain.value=.2,r.connect(o),o.connect(l),this.panOut(l,e),r.start(t)}playFuseBuzz(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(118,e),t.frequency.linearRampToValueAtTime(132,e+.18),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.2),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.21)}playPowerClunk(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(70,e),t.frequency.exponentialRampToValueAtTime(28,e+.28),n.gain.setValueAtTime(.34,e),n.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.34),[.08,.16,.24,.32].forEach((a,s)=>{if(!this.ctx||!this.master)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.value=240+s*80,o.gain.setValueAtTime(.12,e+a),o.gain.exponentialRampToValueAtTime(.001,e+a+.1),r.connect(o),o.connect(this.master),r.start(e+a),r.stop(e+a+.11)})}playShockFail(){this.playHitShock(),this.playSpark()}playJumpScare(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(420,e),t.frequency.exponentialRampToValueAtTime(70,e+.38),n.gain.setValueAtTime(.38,e),n.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.44),this.playHitShock()}playDoorCreak(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(180,e),t.frequency.linearRampToValueAtTime(90,e+.45),n.gain.setValueAtTime(.12,e),n.gain.exponentialRampToValueAtTime(.001,e+.48),t.connect(n),n.connect(this.master),t.start(e),t.stop(e+.5)}}const fc=[{id:"merah",label:"Merah",hex:"#e24b4b"},{id:"kuning",label:"Kuning",hex:"#e2b13a"},{id:"biru",label:"Biru",hex:"#3aa0e2"},{id:"hijau",label:"Hijau",hex:"#3ad48a"},{id:"putih",label:"Putih",hex:"#e8eef2"}];function fl(i){const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function tg(i,e){return Math.max(2,Math.min(5,e+(i>=4?1:0)))}function ng(i){return Math.max(10,20-i*1.35)}function ig(i){return i<=2?1:i<=4?2:3}function ag(i,e,t){const n=tg(e,t),a=fl(fc.map(o=>o.id)).slice(0,n),s=ng(e),r=ig(e);return{fuseId:i,colors:a,tray:fl(a),placed:Array.from({length:n},()=>null),timeLeft:s,timeTotal:s,interruptions:r,interruptionLeft:0,nextInterruptAt:s*.62,interruptActive:!1,interruptNeedBreath:!0,status:"playing",failReason:"",selected:null}}function pl(i){return fc.find(e=>e.id===i)}const ml=new Map;function Di(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function sg(i){const[e,t]=Di(512,512),[n,a]=Di(512,512),s=i==="pocong"?"#3a424c":i==="crawler"?"#343c36":"#3a443c",r=i==="kuntilanak"?"#2a3340":"#2c2824";t.fillStyle=s,t.fillRect(0,0,512,512);const o=t.createRadialGradient(256,230,40,256,260,250);o.addColorStop(0,"rgba(58,68,62,0.12)"),o.addColorStop(.55,"rgba(22,26,24,0.42)"),o.addColorStop(1,"rgba(8,9,8,0.82)"),t.fillStyle=o,t.fillRect(0,0,512,512),t.fillStyle=r,t.globalAlpha=.7,t.beginPath(),t.ellipse(168,214,62,48,-.2,0,Math.PI*2),t.ellipse(344,214,62,48,.2,0,Math.PI*2),t.fill(),t.globalAlpha=1;const l=u=>{const g=t.createRadialGradient(u,208,6,u,214,46);g.addColorStop(0,"#020303"),g.addColorStop(.55,"#070908"),g.addColorStop(1,"rgba(20,24,22,0)"),t.fillStyle=g,t.beginPath(),t.ellipse(u,214,40,50,0,0,Math.PI*2),t.fill()};l(176),l(336),t.fillStyle="#5c6658",t.beginPath(),t.arc(178,216,3.2,0,Math.PI*2),t.arc(334,216,3.2,0,Math.PI*2),t.fill(),t.fillStyle="#2c342e",t.beginPath(),t.moveTo(256,230),t.lineTo(238,292),t.lineTo(274,292),t.closePath(),t.fill(),i==="pocong"?(t.fillStyle="#6a624c",t.beginPath(),t.ellipse(244,300,9,7,0,0,Math.PI*2),t.ellipse(268,300,9,7,0,0,Math.PI*2),t.fill(),t.fillStyle="#3e3a30",t.fillRect(240,296,8,3),t.fillRect(264,296,8,3)):(t.fillStyle="#0a0c0b",t.beginPath(),t.ellipse(244,300,8,6,.2,0,Math.PI*2),t.ellipse(268,300,8,6,-.2,0,Math.PI*2),t.fill()),t.fillStyle="#120c0c",t.beginPath(),t.ellipse(256,392,58,78,0,0,Math.PI*2),t.fill(),t.fillStyle="#2a1214",t.beginPath(),t.ellipse(256,400,40,58,0,0,Math.PI*2),t.fill(),t.strokeStyle="#4a2428",t.lineWidth=5,t.beginPath(),t.ellipse(256,368,62,28,0,Math.PI*1.05,Math.PI*1.95),t.stroke(),t.strokeStyle="#6a3034",t.lineWidth=2;for(let u=0;u<7;u++){const g=210+u*14;t.beginPath(),t.moveTo(g,352),t.lineTo(g+4,366),t.stroke()}t.strokeStyle="rgba(48, 42, 62, 0.7)",t.lineWidth=1.4,[[150,160,190,250,170,310],[360,150,330,240,350,320],[256,140,248,190,262,230],[200,330,180,380,210,430],[310,330,340,390,300,440]].forEach(([u,g,_,M,p,f])=>{t.beginPath(),t.moveTo(u,g),t.quadraticCurveTo(_,M,p,f),t.stroke()});for(let u=0;u<18;u++){const g=120+Math.random()*270,_=150+Math.random()*280;t.strokeStyle=u%3===0?"rgba(78, 28, 30, 0.55)":"rgba(28, 26, 22, 0.4)",t.lineWidth=1+Math.random()*2.5,t.beginPath(),t.moveTo(g,_),t.lineTo(g+(Math.random()-.5)*16,_+18+Math.random()*40),t.stroke()}a.fillStyle="#808080",a.fillRect(0,0,512,512),a.fillStyle="#202020",a.beginPath(),a.ellipse(176,214,38,48,0,0,Math.PI*2),a.ellipse(336,214,38,48,0,0,Math.PI*2),a.ellipse(256,392,54,74,0,0,Math.PI*2),a.fill(),a.fillStyle="#b0b0b0",a.beginPath(),a.ellipse(176,168,48,16,0,0,Math.PI*2),a.ellipse(336,168,48,16,0,0,Math.PI*2),a.fill();const h=new oi(e);h.colorSpace=yt;const m=new oi(n);return{map:h,bump:m}}function rg(i){const e=ml.get(i);if(e)return e;const t=sg(i);return ml.set(i,t),t}function Os(){const[i,e]=Di(256,512);e.fillStyle="#4a3c28",e.fillRect(0,0,256,512);for(let n=0;n<48;n++)e.fillStyle=n%3===0?"rgba(28, 20, 12, 0.5)":n%3===1?"rgba(72, 52, 28, 0.32)":"rgba(58, 28, 22, 0.28)",e.beginPath(),e.ellipse(Math.random()*256,Math.random()*512,18+Math.random()*40,10+Math.random()*24,Math.random(),0,Math.PI*2),e.fill();e.strokeStyle="rgba(70, 28, 24, 0.45)",e.lineWidth=3;for(let n=0;n<8;n++)e.beginPath(),e.moveTo(20+n*28,40),e.lineTo(10+n*30,480),e.stroke();const t=new oi(i);return t.colorSpace=yt,t.wrapS=si,t.wrapT=si,t}function Pr(){const[i,e]=Di(256,512);e.fillStyle="#121014",e.fillRect(0,0,256,512);for(let n=0;n<36;n++)e.fillStyle=n%2?"rgba(42, 22, 24, 0.34)":"rgba(18, 16, 14, 0.4)",e.fillRect(Math.random()*256,Math.random()*512,20+Math.random()*50,8+Math.random()*30);e.fillStyle="rgba(20, 18, 16, 0.5)";for(let n=0;n<512;n+=7)e.fillRect(0,n,256,1);const t=new oi(i);return t.colorSpace=yt,t}function og(){const[i,e]=Di(64,256);e.clearRect(0,0,64,256);for(let n=0;n<9;n++){const a=6+n*6;e.strokeStyle=n%2?"rgba(8,6,7,0.95)":"rgba(18,12,14,0.8)",e.lineWidth=1.4,e.beginPath(),e.moveTo(a,0),e.bezierCurveTo(a+4,80,a-5,160,a+2,256),e.stroke()}const t=new oi(i);return t.colorSpace=yt,t}function lg(){const[i,e]=Di(720,1280);e.fillStyle="#070605",e.fillRect(0,0,720,1280);const t=e.createRadialGradient(360,560,40,360,640,420);t.addColorStop(0,"#4a554c"),t.addColorStop(.45,"#343e38"),t.addColorStop(1,"#161a18"),e.fillStyle=t,e.beginPath(),e.ellipse(360,620,250,340,0,0,Math.PI*2),e.fill(),e.fillStyle="#1c2430",e.globalAlpha=.55,e.beginPath(),e.ellipse(250,500,90,70,-.15,0,Math.PI*2),e.ellipse(470,500,90,70,.15,0,Math.PI*2),e.fill(),e.globalAlpha=1;const n=s=>{const r=e.createRadialGradient(s,510,8,s,518,78);r.addColorStop(0,"#010202"),r.addColorStop(.6,"#070808"),r.addColorStop(1,"rgba(18,20,18,0)"),e.fillStyle=r,e.beginPath(),e.ellipse(s,518,62,78,0,0,Math.PI*2),e.fill()};n(248),n(472),e.fillStyle="#4a5448",e.beginPath(),e.arc(252,522,4,0,Math.PI*2),e.arc(468,522,4,0,Math.PI*2),e.fill(),e.fillStyle="#1a201c",e.beginPath(),e.moveTo(360,540),e.lineTo(328,650),e.lineTo(392,650),e.closePath(),e.fill(),e.fillStyle="#050606",e.beginPath(),e.ellipse(342,662,12,9,.2,0,Math.PI*2),e.ellipse(378,662,12,9,-.2,0,Math.PI*2),e.fill(),e.fillStyle="#0c0808",e.beginPath(),e.ellipse(360,860,92,130,0,0,Math.PI*2),e.fill(),e.fillStyle="#2a1014",e.beginPath(),e.ellipse(360,878,64,96,0,0,Math.PI*2),e.fill(),e.strokeStyle="#4a2428",e.lineWidth=8,e.beginPath(),e.ellipse(360,800,98,42,0,Math.PI*1.05,Math.PI*1.95),e.stroke(),e.strokeStyle="rgba(36, 32, 52, 0.75)",e.lineWidth=2,[[210,400,250,560,230,700],[510,390,470,540,500,690],[360,360,348,460,372,530]].forEach(([s,r,o,l,c,h])=>{e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(o,l,c,h),e.stroke()});for(let s=0;s<28;s++){const r=180+Math.random()*360,o=380+Math.random()*520;e.strokeStyle=s%3===0?"rgba(72, 22, 24, 0.6)":"rgba(16, 14, 12, 0.45)",e.lineWidth=1.5+Math.random()*3,e.beginPath(),e.moveTo(r,o),e.lineTo(r+(Math.random()-.5)*18,o+24+Math.random()*50),e.stroke()}e.strokeStyle="rgba(8,6,7,0.92)",e.lineWidth=3;for(let s=0;s<26;s++){const r=90+s*22;e.beginPath(),e.moveTo(r,0),e.bezierCurveTo(r+18,280,r-24,620,r+8,1280),e.stroke()}const a=e.createRadialGradient(360,640,180,360,640,620);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.55)"),e.fillStyle=a,e.fillRect(0,0,720,1280),i.toDataURL("image/png")}const cg=1975842,ug=460038;function ni(i=.92){return new Je({color:cg,emissive:526857,emissiveIntensity:.02,roughness:.94,metalness:.02,transparent:!0,opacity:i})}function Bs(){return new Je({color:1317400,emissive:329478,emissiveIntensity:.01,roughness:.96,metalness:.01,transparent:!0,opacity:.96})}function wi(i,e,t=.94){return new Je({color:i,map:e??void 0,emissive:526086,emissiveIntensity:.015,roughness:.96,transparent:!0,opacity:t,side:cn})}function gl(i){const e=rg(i);return new Je({map:e.map,bumpMap:e.bump,bumpScale:.045,color:6976108,emissive:461064,emissiveIntensity:.015,roughness:.9,metalness:.03})}function hg(i,e,t){const n=og(),a=new Je({map:n,transparent:!0,alphaTest:.2,color:657417,roughness:.45,metalness:.15,side:cn,emissive:328710,emissiveIntensity:.04}),s=t?22:10;for(let o=0;o<s;o++){const l=new be(new Yt(.045*e,(.95+o%5*.08)*e),a),c=t?-.16*e+o*.015*e:-.15*e+o%5*.07*e,h=t?.15*e:-.02*e,m=t&&o>=11&&o<=15;l.position.set(m?c+.11*e:c,-.38*e,m?h-.05*e:h),m&&(l.visible=o!==13),l.rotation.y=(o-s/2)*.04,l.rotation.z=(o-s/2)*.02,t&&o===16&&(l.position.x+=.05*e),i.add(l)}const r=new be(new kn(.175*e,14,10),new Je({color:ug,roughness:.4,metalness:.12}));r.position.set(0,.08*e,-.03*e),r.scale.set(1.02,.78,1),i.add(r)}function ns(i,e,t,n=1,a="kuntilanak",s=!0){const r=new Pt;r.name="head",r.position.set(0,e,t);const o=new be(new kn(.17*n,28,22),gl(a));o.scale.set(.82,1.28,.9),o.rotation.y=-Math.PI/2,r.add(o);const l=new be(new kn(.09*n,16,12),gl(a));return l.position.set(0,-.2*n,.03*n),l.scale.set(.78,1.15,.7),l.rotation.y=-Math.PI/2,r.add(l),s&&hg(r,n,a==="kuntilanak"),i.add(r),r}function _l(i,e,t,n,a=.15){const s=new Pt,r=new be(new Et(.022,.016,n*.55,6),ni());r.position.y=-n*.22;const o=new be(new Et(.015,.01,n*.62,6),ni());o.position.set(e*.02,-n*.72,.04),o.rotation.z=e*a,s.add(r,o);const l=new Je({color:2761760,roughness:.4});for(let c=0;c<4;c++){const h=new be(new Et(.006,.0035,.2,4),ni());h.position.set(e*.03+(c-1.5)*.016,-n*1.08,.06),h.rotation.x=.4;const m=new be(new Wr(.005,.035,4),l);m.position.set(e*.03+(c-1.5)*.016,-n*1.2,.1),m.rotation.x=.8,s.add(h,m)}return s.position.set(e*.18,t,.02),s.rotation.z=e*.08,i.add(s),s}function is(i,e){const t=new $i(9085080,.7,2.4);t.position.set(.22,e+.15,-.42),i.add(t);const n=new $i(2765358,.06,1.4);n.position.set(0,e-.15,.35),i.add(n)}function as(i){i.traverse(e=>{const t=e;t.isMesh&&t.material&&!Array.isArray(t.material)&&(t.material.transparent=!0)})}function ta(){const i=new Pt;i.name="kuntilanak";const e=new be(new Et(.11,.34,1.48,12),wi(1709078,Pr(),.96));e.position.y=.78,i.add(e);const t=new be(new Et(.34,.38,.16,12),wi(1183248,Pr(),.94));return t.position.y=.08,i.add(t),ns(i,1.62,.03,1.08,"kuntilanak",!0),_l(i,-1,1.4,1.05,.28),_l(i,1,1.4,1.08,.22),is(i,1.55),i.scale.setScalar(1.08),as(i),i}function dg(){const i=new Pt;i.name="pocong";const e=new be(new Et(.17,.27,1.52,14),wi(5128236,Os(),.97));e.position.y=.8,i.add(e);const t=new be(new kn(.08,10,8),wi(4076066,Os(),.98));t.position.set(.01,1.66,-.01),t.scale.set(.75,1.35,.7),i.add(t);const n=new be(new kn(.09,10,8),wi(3418652,Os(),.98));return n.position.set(0,.07,0),i.add(n),ns(i,1.4,.13,.86,"pocong",!1).scale.setScalar(.9),is(i,1.4),as(i),i}function fg(){const i=new Pt;i.name="crawler";const e=new be(new Et(.09,.12,.72,8),wi(2761760,Pr(),.94));e.rotation.x=Math.PI/2,e.position.set(0,.22,0),i.add(e);const t=new be(new kn(.08,8,8),ni());t.position.set(0,.28,-.05),t.scale.set(1.1,.6,1.4),i.add(t);const n=ns(i,.34,.42,.95,"crawler",!1);n.rotation.x=-.95,n.rotation.z=.08;const a=(s,r,o)=>{const l=new Pt,c=new be(new Et(.025,.018,.38,5),ni());c.position.y=-.12,c.rotation.x=o?.9:-.7;const h=new be(new Et(.016,.01,.4,5),ni());h.position.set(0,-.28,o?-.12:.14),h.rotation.x=o?-1.15:1.05,l.add(c,h);for(let m=0;m<3;m++){const u=new be(new Et(.006,.003,.12,4),ni());u.position.set((m-1)*.02,-.46,o?-.16:.2),l.add(u)}l.position.set(s,.28,r),i.add(l)};return a(-.16,.22,!1),a(.16,.22,!1),a(-.14,-.28,!0),a(.14,-.28,!0),is(i,.4),i.scale.setScalar(1.2),as(i),i}function pg(){const i=new Pt;i.name="hands",[-1,1].forEach(t=>{const n=new be(new Ze(.11,.14,.03),Bs());n.position.set(t*.14,0,0),i.add(n);for(let s=0;s<4;s++){const r=new be(new Et(.01,.006,.28,5),Bs());r.position.set(t*.14-.04+s*.026,.18,.01),r.rotation.x=-.15,i.add(r)}const a=new be(new Et(.01,.006,.14,5),Bs());a.position.set(t*.22,.02,.02),a.rotation.z=t*.9,i.add(a)});const e=ns(i,-.08,-.16,.95,"kuntilanak",!0);return e.position.z=-.18,is(i,.1),i.scale.setScalar(1.25),as(i),i}function mg(){const i=ta();return i.name="hanger",i.position.y=.15,i}function Lr(i){return i==="crawler"?fg():i==="hands"?pg():i==="pocong"||i==="flickerCloser"||i==="windowRunner"?dg():i==="hanger"?mg():ta()}const xl=["kuntilanak","endFigure","seated","pocong","windowRunner","hands","hanger","flickerCloser","crawler","whisper"];function pc(i){return Math.min(10,4+i)}function gg(i){const e=pc(i),t=[];for(let n=0;n<e;n++)t.push(xl[(n+i-1)%xl.length]);return t.includes("kuntilanak")||(t[0]="kuntilanak"),t.includes("endFigure")||(t[Math.min(1,t.length-1)]="endFigure"),i>=2&&!t.includes("pocong")&&(t[Math.min(2,t.length-1)]="pocong"),i>=3&&!t.includes("crawler")&&(t[Math.min(3,t.length-1)]="crawler"),i>=2&&!t.includes("seated")&&(t[Math.min(4,t.length-1)]="seated"),i>=3&&!t.includes("hands")&&(t[Math.min(5,t.length-1)]="hands"),t}function zs(i,e){return e?i==="hands"?"TANGAN DI KACA — TAHAN NAPAS & MATIKAN SENTER!":i==="crawler"?"PERAYAP DI BAWAH KURSI — TAHAN NAPAS!":i==="flickerCloser"||i==="pocong"?"POCONG MENDEKAT — TAHAN NAPAS!":i==="hanger"?"KUNTILANAK DI PEGANGAN — TAHAN NAPAS!":i==="kuntilanak"||i==="endFigure"?"KUNTILANAK — TAHAN NAPAS!":"SOSOK DEKAT — TAHAN NAPAS!":i==="endFigure"||i==="kuntilanak"?"KUNTILANAK DI UJUNG GERBONG":i==="seated"?"SOSOK DUDUK DI KURSI...":i==="windowRunner"?"POCONG MELOMPAT DI LUAR JENDELA":i==="whisper"?"BISIKAN DI TELINGA":i==="hands"?"TANGAN KURUS MENEKAN KACA":i==="hanger"?"SOSOK BERGANTUNG DI PEGANGAN":i==="crawler"?"GERAKAN DI BAWAH KURSI":i==="flickerCloser"||i==="pocong"?"POCONG MUNCUL SAAT LAMPU PADAM":"ADA YANG MENGINTAI"}function _g(i,e,t){const n=Lr(i),a=e%2===0?-1:1,s=7.4-e*(14.2/Math.max(1,pc(t)-.2)),r=i==="hands"||i==="crawler"||i==="flickerCloser"||i==="hanger"||i==="pocong"||t>=3&&(i==="seated"||i==="kuntilanak"),o=i==="pocong"||i==="flickerCloser"||i==="whisper"||i==="crawler",l=i==="hands"||i==="crawler"||i==="kuntilanak"||i==="flickerCloser";i==="endFigure"||i==="kuntilanak"?(n.position.set(.06,i==="kuntilanak"?.12:0,-8),n.rotation.y=0):i==="seated"?(n.position.set(a*.9,.05,s),n.rotation.y=a===1?-1.05:1.05,n.scale.multiplyScalar(.92)):i==="windowRunner"?(n.position.set(a*1.55,.05,s+1.2),n.rotation.y=a===1?-Math.PI/2:Math.PI/2):i==="hands"?(n.position.set(a*1.38,1.42,s),n.rotation.y=a===1?-Math.PI/2:Math.PI/2):i==="hanger"?(n.position.set(a*.22,.35,s),n.rotation.y=a>0?-.2:.2):i==="crawler"?(n.position.set(a*.62,0,s),n.rotation.y=a===1?-1.15:1.15):i==="flickerCloser"||i==="pocong"?(n.position.set(.05,0,i==="flickerCloser"?s-4.8:s),n.rotation.y=0):(n.position.set(a*.55,.1,s),n.rotation.y=a>0?-.45:.45);const c=n.getObjectByName("head")??null;return n.visible=i==="endFigure"||i==="kuntilanak",{id:`${t}-${e}-${i}`,kind:i,group:n,head:c,triggerZ:s,side:a,requiresBreath:r,movesOnlyInDark:o,jumpScare:l,started:i==="endFigure"||i==="kuntilanak",done:!1,hitArmed:!1,timer:0,duration:i==="windowRunner"?2.6:i==="flickerCloser"||i==="pocong"?4.8:3.4,flickerStep:0,baseZ:n.position.z,stingPlayed:!1,twitch:0}}function xg(i,e){return gg(e).map((t,n)=>{const a=_g(t,n,e);return i.add(a.group),a})}function vg(i,e){const t=.62+Math.abs(Math.sin(e*17))*.28;i.traverse(n=>{const a=n;if(!a.isMesh||!a.material||Array.isArray(a.material))return;const s=a.material;s.opacity!==void 0&&s.transparent&&(s.opacity=Math.min(.95,t))})}function Sg(i,e){const t=Math.floor(e*7);if(t===i.twitch)return;i.twitch=t;const n=t*17%9-4;i.group.rotation.z=n*.025,i.head&&(i.head.rotation.z=n*.04,i.head.rotation.x+=n%2===0?.08:-.05)}function Mg(i,e,t,n,a,s,r){let o=!1,l=!1,c=!1,h=!1;if(!i.started&&t<i.triggerZ+2.4&&(i.started=!0,i.group.visible=!0,i.timer=i.duration,o=!0,h=i.jumpScare),!i.started||i.done)return{justStarted:o,shouldHit:l,justFinished:c,jump:h};i.timer-=e;const m=i.duration-i.timer,g=!(s&&a)&&(!i.movesOnlyInDark||!a);if(vg(i.group,m),Sg(i,m),i.head&&s){const _=Math.floor(m*6)%2===0?.55:-.15;i.head.rotation.z=_,i.head.rotation.y=i.side*.2}if(i.kind==="endFigure"||i.kind==="kuntilanak")i.group.position.y=(i.kind==="kuntilanak"?.16:.02)+Math.sin(m*1.6)*.04,g&&a&&s&&t<i.group.position.z+7.2&&m>1.4&&(i.group.visible=!1,i.done=!0,c=!0);else if(i.kind==="seated"){if(i.head){const _=s?.9:.1;i.head.rotation.y=_*i.side}i.timer<=0&&t<i.triggerZ-2.2&&(i.done=!0,i.group.visible=!1,c=!0)}else if(i.kind==="windowRunner"){if(g){const _=Math.min(1,m/i.duration);i.group.position.z=i.triggerZ+3.4-_*8.2,i.group.position.y=.08+Math.floor(m*6)%2*.12}i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0)}else if(i.kind==="hands"){i.group.position.z=t-1.45;const _=.03+Math.floor(m*8)%2*.04;i.group.position.x=i.side*(1.42-_),i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0)}else if(i.kind==="hanger")i.group.rotation.z=(Math.floor(m*5)%5-2)*.05,i.group.position.y=.32+Math.sin(m*2.2)*.05,i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0);else if(i.kind==="crawler"){if(g){const _=Math.min(1,m/1.6);i.group.position.x=i.side*(.95-_*.5),i.group.position.z=i.triggerZ+(Math.floor(m*9)%3-1)*.05,i.group.rotation.x=Math.floor(m*9)%2*.08}i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0)}else if(i.kind==="flickerCloser"||i.kind==="pocong"){if(g){const _=Math.min(5,Math.floor(m/.7));i.flickerStep=_,i.group.position.z=i.baseZ+_*.85,i.group.position.y=_%2*.16}i.group.visible=!a||Math.sin(m*16)>-.15,i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0)}else if(i.kind==="whisper"){const _=Math.abs(r)>2.2;i.group.position.z=_?t-1.3:t+1.15,i.group.position.x=i.side*.45,i.group.visible=_||!a,i.timer<=0&&(i.done=!0,i.group.visible=!1,c=!0)}return i.requiresBreath&&i.started&&!i.done&&!n&&(i.hitArmed=!0,m>.7&&(l=!0)),{justStarted:o,shouldHit:l,justFinished:c,jump:h}}function Fi(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function Oi(i,e=1,t=1){const n=new oi(i);return n.colorSpace=yt,n.wrapS=si,n.wrapT=si,n.repeat.set(e,t),n}function yg(){const[i,e]=Fi(512,512);e.fillStyle="#182026",e.fillRect(0,0,512,512);for(let t=0;t<512;t+=32)e.fillStyle=t%64===0?"#1b252c":"#151c22",e.fillRect(0,t,512,30),e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(0,t+30,512,2);e.fillStyle="rgba(180,210,220,0.06)";for(let t=16;t<512;t+=32)for(let n=16;n<512;n+=32)e.beginPath(),e.arc(t,n,4,0,Math.PI*2),e.fill();for(let t=0;t<60;t++)e.fillStyle=t%2===0?"rgba(5,10,14,0.18)":"rgba(120,185,180,0.04)",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,18+Math.random()*44,10+Math.random()*28,0,0,Math.PI*2),e.fill();e.fillStyle="#c9952b",e.fillRect(8,0,14,512),e.fillRect(490,0,14,512),e.fillStyle="#182026";for(let t=0;t<512;t+=32)e.fillRect(8,t,14,8),e.fillRect(490,t,14,8);return Oi(i,1,7)}function bg(){const[i,e]=Fi(512,512),t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#24333b"),t.addColorStop(.55,"#1b272e"),t.addColorStop(1,"#131b20"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let n=0;n<512;n+=2)e.fillStyle=n%4===0?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.04)",e.fillRect(0,n,512,1);e.strokeStyle="rgba(0,0,0,0.45)",e.lineWidth=3,e.strokeRect(4,4,248,504),e.strokeRect(260,4,248,504),e.fillStyle="#2b5e63",e.fillRect(0,295,512,18),e.fillStyle="#d9923b",e.fillRect(0,315,512,6);for(let n=0;n<14;n++){const a=Math.random()*512,s=40+Math.random()*140,r=e.createLinearGradient(a,0,a,s);r.addColorStop(0,"rgba(85,48,26,0.22)"),r.addColorStop(1,"rgba(85,48,26,0)"),e.fillStyle=r,e.fillRect(a,30+Math.random()*260,4+Math.random()*8,s)}return Oi(i,5,1)}function Eg(){const[i,e]=Fi(512,512);e.fillStyle="#0a0e12",e.fillRect(0,0,512,512);for(let t=0;t<512;t+=64)e.fillStyle="#151d24",e.fillRect(t,0,14,512),e.fillStyle="#070a0d",e.fillRect(t+14,0,6,512);return e.fillStyle="#1d2730",e.fillRect(0,180,512,10),e.fillRect(0,205,512,6),e.fillRect(0,340,512,12),Oi(i,10,1)}function Tg(i){const[e,t]=Fi(512,128);t.fillStyle="#0a1116",t.fillRect(0,0,512,128),t.strokeStyle="#48747a",t.lineWidth=4,t.strokeRect(4,4,504,120),t.fillStyle="#88d9c8",t.font="bold 18px monospace",t.fillText("JALUR TENGAH MALAM · 00:00",22,32);const n=["KOTA LAMA","TEROWONGAN 0","BARAT","PERON SUNYI","GUDANG REL","TERAKHIR"];return t.strokeStyle="#35585e",t.lineWidth=5,t.beginPath(),t.moveTo(42,74),t.lineTo(470,74),t.stroke(),n.forEach((a,s)=>{const r=42+s*85.6,o=s+1<i,l=s+1===i;t.beginPath(),t.arc(r,74,l?10:7,0,Math.PI*2),t.fillStyle=l?"#ff9d3b":o?"#52c49b":"#22363d",t.fill(),t.strokeStyle="#d9f2ec",t.lineWidth=2,t.stroke(),t.fillStyle=l?"#ffd28a":"#9db8bc",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText(a,r,105)}),t.textAlign="left",Oi(e,1,1)}function Ag(i){const[e,t]=Fi(256,360),n=i===0?"#18242a":i===1?"#241918":"#16201f";t.fillStyle=n,t.fillRect(0,0,256,360),t.strokeStyle=i===1?"#d46348":"#7ec4b4",t.lineWidth=6,t.strokeRect(10,10,236,340),t.textAlign="center",t.fillStyle=i===1?"#ff9d3b":"#9de3d2",t.font="bold 20px monospace";const a=["PERINGATAN","KERETA 00:00","PROTOKOL REL"];return t.fillText(a[i%3],128,58),t.strokeStyle="#e8f0ec",t.lineWidth=3,i===0?(t.beginPath(),t.ellipse(128,155,62,34,0,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(128,155,16,0,Math.PI*2),t.fillStyle="#ff9d3b",t.fill()):i===1?(t.strokeRect(72,112,112,82),t.fillStyle="#c8453a",t.fillRect(88,128,34,34),t.fillRect(134,128,34,34)):(t.beginPath(),t.moveTo(128,105),t.lineTo(175,195),t.lineTo(81,195),t.closePath(),t.stroke(),t.fillStyle="#ff9d3b",t.font="bold 44px sans-serif",t.fillText("!",128,182)),t.fillStyle="#d9e4e2",t.font="bold 16px sans-serif",(i===0?["JANGAN TATAP","JENDELA SAAT","LAMPU BERKEDIP"]:i===1?["MATIKAN SENTER","& TAHAN NAPAS","SAAT SOSOK LEWAT"]:["PERBAIKI SEKRING","UNTUK MEMBUKA","PINTU GERBONG"]).forEach((r,o)=>t.fillText(r,128,245+o*26)),Oi(e,1,1)}function wg(i){const[e,t]=Fi(512,128);return t.fillStyle="#0e1920",t.fillRect(0,0,512,128),t.fillStyle="#d48a2e",t.fillRect(0,0,512,14),t.fillRect(0,114,512,14),t.fillStyle="#e8f2ef",t.font="bold 36px monospace",t.textAlign="center",t.fillText(i.toUpperCase(),256,76),Oi(e,1,1)}const ti=["Stasiun Kota Lama","Terowongan 0","Persimpangan Barat","Peron Sunyi","Gudang Rel","Stasiun Terakhir"];function Rg(){const i=document.createElement("canvas");i.width=128,i.height=32;const e=i.getContext("2d");e.fillStyle="#d9922b",e.fillRect(0,0,128,32),e.fillStyle="#14181c";for(let n=-32;n<160;n+=24)e.beginPath(),e.moveTo(n,32),e.lineTo(n+12,32),e.lineTo(n+28,0),e.lineTo(n+16,0),e.closePath(),e.fill();const t=new oi(i);return t.colorSpace=yt,t}function Cg(i,e,t){const n=new Pt,a=[],s=q=>(a.push(q),q),r=24,o=1.65,l=2.75,c=s(yg()),h=s(bg()),m=s(Eg()),u=s(Tg(i)),g=s(wg(ti[(i-1)%ti.length])),_=s(Rg()),M=s(new Je({map:c,roughness:.52,metalness:.22})),p=s(new Je({map:h,roughness:.48,metalness:.38})),f=s(new Je({color:1911603,roughness:.42,metalness:.65})),b=s(new Je({color:11979988,roughness:.22,metalness:.88})),C=s(new Je({color:i%2===0?5383473:1920340,roughness:.78,metalness:.08})),T=s(new Je({color:1255475,roughness:.14,metalness:.25,transparent:!0,opacity:.24})),w=new be(s(new Yt(o*2,r)),M);w.rotation.x=-Math.PI/2,n.add(w);const E=s(new Je({color:5879976,emissive:2914414,emissiveIntensity:.65}));[-.58,.58].forEach(q=>{const Re=new be(s(new Yt(.035,r-3)),E);Re.rotation.x=-Math.PI/2,Re.position.set(q,.004,0),n.add(Re)});const d=s(new Je({color:2372668,roughness:.55,metalness:.28})),S=new be(s(new Yt(o*2,r)),d);S.rotation.x=Math.PI/2,S.position.y=l,n.add(S);for(let q=-10.5;q<=10.5;q+=3){const Re=new be(s(new Ze(o*2,.09,.14)),f);Re.position.set(0,l-.04,q),n.add(Re)}const I=s(new Je({color:16761200,emissive:16749358,emissiveIntensity:1.5}));[-1,1].forEach(q=>{const Re=q*o,xe=new be(s(new Ze(.12,1.02,r)),p);xe.position.set(Re,.51,0),n.add(xe);const ve=new be(s(new Ze(.12,.68,r)),p);ve.position.set(Re,l-.34,0),n.add(ve);const y=new be(s(new Ze(.16,.05,r-.4)),b);y.position.set(Re-q*.03,1.03,0),n.add(y);for(let j=-11.5;j<=11.5;j+=3.83){const $=new be(s(new Ze(.18,1.15,.62)),f);if($.position.set(Re-q*.03,1.56,j),n.add($),Math.abs(j)<9){const ie=new be(s(new Ze(.05,.14,.07)),I);ie.position.set(Re-q*.12,2.02,j),n.add(ie)}}const x=new be(s(new Yt(r-1,1.08)),T);x.position.set(Re-q*.02,1.56,0),x.rotation.y=q===1?-Math.PI/2:Math.PI/2,n.add(x),[-6.6,0,6.6].forEach(j=>{const $=new be(s(new Ze(.52,.44,4.4)),C);$.position.set(Re-q*.31,.22,j),n.add($);const ie=new be(s(new Ze(.12,.54,4.4)),C);ie.position.set(Re-q*.11,.67,j),n.add(ie),[-2.15,2.15].forEach(se=>{const X=new be(s(new Ze(.46,.04,.06)),b);X.position.set(Re-q*.31,.56,j+se),n.add(X)})});const N=new be(s(new Et(.022,.022,r-2,8)),b);N.rotation.x=Math.PI/2,N.position.set(q*.86,2.28,0),n.add(N)});const R=[],k=s(new Je({color:2965319,roughness:.6})),F=s(new Je({color:14477542,roughness:.35,metalness:.25}));[-1,1].forEach(q=>{for(let Re=-8.5;Re<=8.5;Re+=2.35){const xe=new Pt;xe.position.set(q*.86,2.28,Re);const ve=new be(s(new Ze(.032,.27,.016)),k);ve.position.y=-.135;const y=new be(s(new Xr(.072,.015,6,14)),F);y.position.y=-.31,y.rotation.y=Math.PI/2,xe.add(ve,y),n.add(xe),R.push(xe)}});for(let q=-7.5;q<=7.5;q+=5)[-.95,.95].forEach(Re=>{const xe=new be(s(new Et(.028,.028,l,10)),b);xe.position.set(Re,l/2,q),n.add(xe)});for(let q=0;q<3;q++){const Re=s(Ag(q)),xe=s(new Je({map:Re,roughness:.45,emissive:1451046,emissiveMap:Re,emissiveIntensity:.35})),ve=new be(s(new Yt(.46,.64)),xe),y=q%2===0?-1:1;ve.position.set(y*(o-.13),1.58,-7.65+q*7.66),ve.rotation.y=y===1?-Math.PI/2:Math.PI/2,n.add(ve)}const L=s(new Je({map:u,emissive:5413262,emissiveMap:u,emissiveIntensity:1.05})),G=new be(s(new Yt(1.85,.44)),L);G.position.set(0,2.38,-11.71),n.add(G);const H=new be(s(new Ze(o*2,l,.25)),f);H.position.set(0,l/2,11.85),n.add(H);const J=-11.65,O=new be(s(new Ze(1.05,l,.25)),f);O.position.set(-1.15,l/2,-11.85);const Q=new be(s(new Ze(1.05,l,.25)),f);Q.position.set(1.15,l/2,-11.85);const W=new be(s(new Ze(1.3,.65,.25)),f);W.position.set(0,l-.32,-11.85),n.add(O,Q,W);const ee=s(new Je({color:3097421,roughness:.38,metalness:.62})),de=new be(s(new Ze(.62,2.1,.09)),ee);de.position.set(-.31,1.05,-11.78);const Me=new be(s(new Ze(.62,2.1,.09)),ee);Me.position.set(.31,1.05,-11.78),n.add(de,Me);const Oe=s(new Je({color:15221571,emissive:15221571,emissiveIntensity:1.9})),Z=new be(s(new Ze(.76,.09,.08)),Oe);Z.position.set(0,2.12,-11.7),n.add(Z);const ue=new $i(15221571,1.8,6.5);ue.position.set(0,2.05,-11.2),n.add(ue);const ye=[];for(let q=0;q<5;q++){const Re=-8.6+q*4.3,xe=new be(s(new Ze(.44,.08,1.7)),f);xe.position.set(0,l-.04,Re),n.add(xe);const ve=s(new Je({color:14286838,emissive:10152154,emissiveIntensity:1.45})),y=new be(s(new Ze(.24,.04,1.55)),ve);y.position.set(0,l-.08,Re),n.add(y);const x=new $i(10414809,3.3,11.5,1.5);x.position.set(0,l-.25,Re),n.add(x),ye.push({tubeMat:ve,light:x,baseIntensity:3.3})}const Pe=s(new Je({map:_,roughness:.45})),he=[[-1,3.83],[1,-3.83],[-1,-7.66]],ke=[];for(let q=0;q<e;q++){const[Re,xe]=he[q%he.length],ve=new Pt,y=Re*(o-.13);ve.position.set(y,1.4,xe),ve.rotation.y=Re===1?-Math.PI/2:Math.PI/2;const x=new be(s(new Ze(.42,.54,.12)),f);ve.add(x);const N=new be(s(new Yt(.38,.065)),Pe);N.position.set(0,.21,.064),ve.add(N);const j=new be(s(new Ze(.34,.34,.03)),s(new Je({color:725526,roughness:.75})));j.position.set(0,-.02,.055),ve.add(j);const $=[];for(let K=0;K<3;K++){const re=new be(s(new Ze(.035,.14,.02)),b);re.position.set(-.095+K*.095,-.03,.072),ve.add(re);const Se=new be(s(new Ze(.044,.09,.045)),s(new Je({color:15900472,emissive:9193997,emissiveIntensity:.75,metalness:.35})));Se.position.set(-.095+K*.095,-.04,.088),Se.rotation.x=.5,ve.add(Se),$.push(Se)}const ie=s(new Je({color:16749619,emissive:16740378,emissiveIntensity:2.1})),se=new be(s(new kn(.046,12,12)),ie);se.position.set(0,.32,.05),ve.add(se);const X=new $i(16745515,2.1,4.8);X.position.set(0,.25,.38),ve.add(X),n.add(ve),ke.push({id:q+1,group:ve,position:new z(y,1.4,xe),beacon:se,beaconMat:ie,beaconLight:X,levers:$,repaired:!1,progress:0,requiredTaps:t,sparkTimer:Math.random()*1.4})}const ot=new Pt,Le=s(new Je({map:m,roughness:.88,side:zt})),$e=new be(s(new Ze(9.4,5.2,80)),Le);$e.position.set(0,1.8,0),ot.add($e);const tt=[],Ge=s(new Je({color:16765058,emissive:16752435,emissiveIntensity:2.4}));for(let q=-34;q<=34;q+=10)[-4.3,4.3].forEach(Re=>{const xe=new be(s(new Ze(.18,.34,.72)),Ge);xe.position.set(Re,2.25,q),ot.add(xe),tt.push(xe)});n.add(ot);const dt=new Pt,ut=s(new Je({color:1780531,roughness:.85})),It=new be(s(new Ze(3.2,.8,28)),ut);It.position.set(3.45,.25,0),dt.add(It);const at=s(new Je({map:g,emissive:7034416,emissiveMap:g,emissiveIntensity:1})),kt=new be(s(new Yt(3.2,.8)),at);kt.position.set(4.15,2.1,-2),kt.rotation.y=-Math.PI/2,dt.add(kt),dt.visible=!1,n.add(dt);const mt=ta(),Nt=s(new Je({color:9280134,emissive:1713180,emissiveIntensity:.22,roughness:.92,transparent:!0,opacity:.86}));mt.visible=!1,n.add(mt);const Tt=36,Ut=new Float32Array(Tt*3),D=new Float32Array(Tt*3);for(let q=0;q<Tt;q++)Ut[q*3+1]=-99;const Ft=s(new en);Ft.setAttribute("position",new Vn(Ut,3));const st=s(new Kl({color:16764016,size:.06,transparent:!0,opacity:.92})),nt=new Ou(Ft,st);return n.add(nt),{root:n,straps:R,ceilingLights:ye,fuseBoxes:ke,doorLeft:de,doorRight:Me,doorLedMat:Oe,doorLight:ue,doorZ:J,tunnelGroup:ot,tunnelLamps:tt,platformGroup:dt,entity:{group:mt,eyes:[],bodyMat:Nt},sparks:nt,sparkVelocities:D,dispose:()=>{a.forEach(q=>q.dispose())}}}class Pg{constructor(e,t,n){me(this,"canvas");me(this,"renderer");me(this,"scene");me(this,"camera");me(this,"flashlight");me(this,"flashTarget");me(this,"world",null);me(this,"audio",new eg);me(this,"screen","title");me(this,"mode","rute");me(this,"carIndex",1);me(this,"totalCars",6);me(this,"lives",3);me(this,"maxLives",3);me(this,"carHitTaken",!1);me(this,"stealthDodges",0);me(this,"adaptive",jm());me(this,"params",ka(this.adaptive,"rute",1));me(this,"playerZ",9.4);me(this,"playerX",0);me(this,"yaw",0);me(this,"pitch",-.02);me(this,"walking",!1);me(this,"walkingBack",!1);me(this,"holdingBreath",!1);me(this,"breath",100);me(this,"breathExhausted",!1);me(this,"stepAccum",0);me(this,"entityPhase","idle");me(this,"entityKind","window");me(this,"entitySide",1);me(this,"entityTimer",9);me(this,"telegraphStartedAt",0);me(this,"reactionCapturedMs",null);me(this,"exposedTime",0);me(this,"graceTimer",0);me(this,"blackoutTimer",0);me(this,"shakeTime",0);me(this,"doorOpenAnim",0);me(this,"transitioning",!1);me(this,"toast",null);me(this,"toastTimer",0);me(this,"ghosts",[]);me(this,"fusePuzzle",null);me(this,"powerOnTimer",0);me(this,"powerGhost",null);me(this,"fuseBuzzTimer",0);me(this,"ghostHint",null);me(this,"debugHoldGhost",!1);me(this,"jumpGhost",null);me(this,"jumpScareTimer",0);me(this,"glanceGhost",null);me(this,"levelJumpDone",!1);me(this,"windowFace",null);me(this,"windowFaceShown",!1);me(this,"dragging",!1);me(this,"lastPtrX",0);me(this,"lastPtrY",0);me(this,"activePtrId",null);me(this,"clock",new ju);me(this,"elapsed",0);me(this,"onHud");me(this,"onFinish");me(this,"lastHudPush",0);me(this,"loop",()=>{requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta());this.elapsed+=e,this.updateWorld(e),this.renderer.render(this.scene,this.camera),this.elapsed-this.lastHudPush>.09&&this.pushHud(!1)});this.canvas=e,this.onHud=t,this.onFinish=n,this.renderer=new Jm({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ir,this.renderer.toneMappingExposure=1.3,this.scene=new Au,this.scene.background=new We(330512),this.scene.fog=new Hr(396563,.036),this.camera=new Zt(68,window.innerWidth/window.innerHeight,.1,70),this.scene.add(this.camera);const a=new qu(7317160,1450537,1.05);this.scene.add(a),this.flashlight=new Yu(16773590,6.2,24,Math.PI/4.8,.5,1.2),this.flashTarget=new Gt,this.scene.add(this.flashlight),this.scene.add(this.flashTarget),this.flashlight.target=this.flashTarget,this.loadCar(1),this.bindEvents(),this.pushHud(!0),this.loop()}loadCar(e){this.world&&(this.scene.remove(this.world.root),this.world.dispose()),this.carIndex=e,this.carHitTaken=!1,this.params=ka(this.adaptive,this.mode,e),this.world=Cg(e,this.params.fusesPerCar,this.params.tapsPerFuse),this.scene.add(this.world.root),this.ghosts=xg(this.world.root,e),this.fusePuzzle=null,this.powerOnTimer=0,this.ghostHint=null,this.debugHoldGhost=!1,this.powerGhost&&(this.scene.remove(this.powerGhost),this.powerGhost=null),this.jumpGhost&&(this.scene.remove(this.jumpGhost),this.jumpGhost=null),this.glanceGhost&&(this.scene.remove(this.glanceGhost),this.glanceGhost=null),this.jumpScareTimer=0,this.levelJumpDone=!1,this.windowFaceShown=!1,this.windowFace&&(this.scene.remove(this.windowFace),this.windowFace=null);const t=document.getElementById("jumpscare");t&&(t.hidden=!0),this.playerZ=9.4,this.playerX=0,this.yaw=0,this.pitch=-.02,this.doorOpenAnim=0,this.entityPhase="idle",this.exposedTime=0,this.graceTimer=1.2;const[n,a]=this.params.entityIntervalSec;this.entityTimer=n+Math.random()*(a-n)*.6,this.world.platformGroup&&(this.world.platformGroup.visible=e%2===0)}startGame(e){this.audio.init(),this.mode=e,this.screen="playing",this.lives=this.maxLives,this.breath=100,this.breathExhausted=!1,this.stealthDodges=0,this.holdingBreath=!1,this.walking=!1,this.adaptive.runsPlayed+=1,Ai(this.adaptive),this.loadCar(1),this.showToast(`Gerbong 1 · ${ti[0]}`,"info"),this.pushHud(!0)}returnToTitle(){this.screen="title",this.walking=!1,this.holdingBreath=!1,this.loadCar(1),this.pushHud(!0)}setWalking(e){this.screen!=="playing"||this.fusePuzzle||(this.audio.init(),this.walking=e,e&&this.holdingBreath&&(this.holdingBreath=!1))}setHoldingBreath(e){this.screen==="playing"&&(this.audio.init(),!(e&&this.breathExhausted)&&(e&&!this.holdingBreath&&this.entityPhase==="telegraph"&&this.reactionCapturedMs===null&&(this.reactionCapturedMs=performance.now()-this.telegraphStartedAt),this.holdingBreath=e,e&&(this.walking=!1)))}toggleMute(){const e=!this.audio.isMuted();return this.audio.setMuted(e),this.pushHud(!0),e}triggerAction(){if(this.screen!=="playing"||!this.world||this.transitioning||(this.audio.init(),this.fusePuzzle))return;const e=this.findNearestFuse();if(e&&!e.repaired){this.openFusePuzzle(e);return}this.isNearDoor()&&this.allFusesRepaired()&&this.advanceCar()}advanceCar(){if(this.transitioning)return;this.transitioning=!0,this.audio.playDoorSlide();const e=document.getElementById("fade");e&&e.classList.add("on");const t=Qm(this.adaptive,!this.carHitTaken);this.adaptive=t.state,t.event==="up"?this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`,"up"):t.perkUnlocked&&this.showToast(`⚡ PERK AKTIF: ${t.perkUnlocked}`,"perk"),window.setTimeout(()=>{if(this.carIndex>=this.totalCars){this.screen="won",this.adaptive.runsWon+=1,Ai(this.adaptive),this.transitioning=!1,e&&e.classList.remove("on"),this.pushHud(!0),this.onFinish(!0,this.carIndex,this.mode);return}this.loadCar(this.carIndex+1),this.toast||this.showToast(`Gerbong ${this.carIndex} · ${ti[(this.carIndex-1)%ti.length]}`,"info"),this.transitioning=!1,e&&e.classList.remove("on"),this.pushHud(!0)},460)}showToast(e,t){this.toast={text:e,tone:t},this.toastTimer=3.2}allFusesRepaired(){return!!this.world&&this.world.fuseBoxes.every(e=>e.repaired)}openFusePuzzle(e){this.walking=!1,this.ghostHint=null,this.fusePuzzle=ag(e.id,this.carIndex,e.requiredTaps),this.audio.playDoorCreak(),this.audio.playFuseBuzz(),this.showToast("Panel sekring terbuka — pasang sesuai warna","info"),this.pushHud(!0)}selectFuse(e){!this.fusePuzzle||this.fusePuzzle.status!=="playing"||(this.fusePuzzle.selected=this.fusePuzzle.selected===e?null:e,this.pushHud(!0))}placeFuse(e,t){const n=this.fusePuzzle;if(!n||n.status!=="playing"||n.interruptActive)return;const a=t??n.selected;if(a&&!n.placed[e]){if(n.colors[e]!==a){this.failFuse("Salah warna! Panel menyetrum");return}if(n.placed[e]=a,n.tray=n.tray.filter(s=>s!==a),n.selected=null,this.audio.playFuseClick(e+1,n.placed.every(Boolean)),n.placed.every(Boolean)){this.succeedFuse();return}this.pushHud(!0)}}retryFuse(){if(!this.world||!this.fusePuzzle)return;const e=this.world.fuseBoxes.find(t=>t.id===this.fusePuzzle.fuseId);e&&this.openFusePuzzle(e)}closeFusePuzzle(){this.fusePuzzle=null,this.pushHud(!0)}succeedFuse(){if(!this.world||!this.fusePuzzle)return;const e=this.world.fuseBoxes.find(t=>t.id===this.fusePuzzle.fuseId);e&&(e.repaired=!0,e.progress=e.requiredTaps,e.levers.forEach(t=>{t.rotation.x=-.48}),e.beaconMat.color.setHex(5103784),e.beaconMat.emissive.setHex(2668674),e.beaconLight.color.setHex(3856796),e.beaconLight.intensity=1.4,this.fusePuzzle.status="success",this.powerOnTimer=2.4,this.audio.playPowerClunk(),this.revealPowerGhost(),this.allFusesRepaired()?(this.world.doorLedMat.color.setHex(5103784),this.world.doorLedMat.emissive.setHex(3856796),this.world.doorLight.color.setHex(5103784),this.showToast("Listrik pulih! Sosok tersingkap lalu lenyap","perk")):this.showToast(`Sekring #${e.id} aktif!`,"info"),window.setTimeout(()=>{this.fusePuzzle=null,this.pushHud(!0)},900),this.pushHud(!0))}failFuse(e){this.fusePuzzle&&(this.fusePuzzle.status="fail",this.fusePuzzle.failReason=e,this.shakeTime=.6,this.audio.playShockFail(),this.lives=Math.max(0,this.lives-(this.carIndex>=4?1:0)),this.lives<=0&&(this.screen="lost",this.fusePuzzle=null,this.onFinish(!1,this.carIndex,this.mode)),this.pushHud(!0))}revealPowerGhost(){var t,n;this.powerGhost&&this.scene.remove(this.powerGhost);const e=((t=this.ghosts[0])==null?void 0:t.group.clone())??((n=this.world)==null?void 0:n.entity.group.clone());e&&(e.visible=!0,e.position.set(.05,0,this.playerZ-2.7),e.rotation.y=0,e.scale.multiplyScalar(1.15),this.scene.add(e),this.powerGhost=e,this.audio.playGhostSting("endFigure",0))}findNearestFuse(){if(!this.world)return null;let e=null,t=2.65;for(const n of this.world.fuseBoxes){if(n.repaired)continue;const a=Math.hypot(this.playerX-n.position.x,this.playerZ-n.position.z);a<t&&(t=a,e=n)}return e}isNearDoor(){return!!this.world&&Math.abs(this.playerZ-this.world.doorZ)<2.65}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),this.canvas.addEventListener("pointerdown",t=>{this.screen==="playing"&&(this.audio.init(),this.dragging=!0,this.activePtrId=t.pointerId,this.lastPtrX=t.clientX,this.lastPtrY=t.clientY)}),window.addEventListener("pointermove",t=>{if(!this.dragging||t.pointerId!==this.activePtrId)return;const n=t.clientX-this.lastPtrX,a=t.clientY-this.lastPtrY;this.lastPtrX=t.clientX,this.lastPtrY=t.clientY,this.yaw-=n*.0052,this.pitch=Math.max(-.52,Math.min(.45,this.pitch-a*.0042))});const e=t=>{t.pointerId===this.activePtrId&&(this.dragging=!1,this.activePtrId=null)};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("keydown",t=>{this.screen==="playing"&&((t.code==="KeyW"||t.code==="ArrowUp")&&this.setWalking(!0),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.walkingBack=!0),t.code==="Space"&&(t.preventDefault(),this.setHoldingBreath(!0)),(t.code==="KeyE"||t.code==="Enter")&&this.triggerAction(),(t.code==="KeyA"||t.code==="ArrowLeft")&&(this.yaw+=.14),(t.code==="KeyD"||t.code==="ArrowRight")&&(this.yaw-=.14))}),window.addEventListener("keyup",t=>{(t.code==="KeyW"||t.code==="ArrowUp")&&this.setWalking(!1),(t.code==="KeyS"||t.code==="ArrowDown")&&(this.walkingBack=!1),t.code==="Space"&&this.setHoldingBreath(!1)})}updateWorld(e){var b;if(!this.world)return;const t=this.elapsed,n=Math.sin(t*1.65)*.016+Math.sin(t*3.9)*.004,a=Math.sin(t*7.8)*.008;this.world.straps.forEach((C,T)=>{C.rotation.z=n*6.5+Math.sin(t*2.4+T*.6)*.09});const s=this.mode==="ekspres"?26:19;if(this.world.tunnelLamps.forEach(C=>{C.position.z+=s*e,C.position.z>36&&(C.position.z-=72)}),this.updateSparks(e),this.screen==="title"){this.camera.position.set(Math.sin(t*.35)*.18,1.52+a,6.4),this.camera.rotation.set(.04,Math.sin(t*.24)*.08,n*.7,"YXZ"),this.flashlight.intensity=5.4,this.flashlight.position.copy(this.camera.position),this.flashTarget.position.set(Math.sin(t*.24)*1.2,1.4,-6),this.world.entity.group.visible=!0,this.world.entity.group.position.set(.28+Math.sin(t*.7)*.08,0,-4.6),this.world.entity.group.rotation.y=0,this.updateCeilingLights(e,.12);return}if(this.screen!=="playing"){this.updateCeilingLights(e,.1);return}this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&(this.toast=null)),this.graceTimer>0&&(this.graceTimer-=e),this.shakeTime>0&&(this.shakeTime-=e),this.blackoutTimer>0&&(this.blackoutTimer-=e),this.powerOnTimer>0&&(this.powerOnTimer-=e,this.powerGhost&&(this.powerGhost.visible=this.powerOnTimer>.35,this.powerOnTimer<=0&&(this.scene.remove(this.powerGhost),this.powerGhost=null))),this.updateFusePuzzle(e),this.updateGhosts(e);const r=(this.walking?1:0)-(this.walkingBack?1:0);if(r!==0&&!this.holdingBreath&&!this.transitioning&&!this.fusePuzzle){const T=-Math.sin(this.yaw)*r,w=-Math.cos(this.yaw)*r;this.playerX=Math.max(-.88,Math.min(.88,this.playerX+T*3.25*e)),this.playerZ=Math.max(-10.55,Math.min(10.5,this.playerZ+w*3.25*e)),this.stepAccum+=e*3.25,this.stepAccum>1.25&&(this.stepAccum=0,this.audio.playStep())}this.holdingBreath?(this.breath=Math.max(0,this.breath-this.params.breathDrainPerSec*e),this.breath<=1&&(this.holdingBreath=!1,this.breathExhausted=!0,this.showToast("Napas habis! Tarik napas sejenak","down"))):(this.breath=Math.min(100,this.breath+this.params.breathRegenPerSec*e),this.breathExhausted&&this.breath>=28&&(this.breathExhausted=!1)),this.fusePuzzle||this.updateEntity(e),this.allFusesRepaired()&&(this.doorOpenAnim=Math.min(1,this.doorOpenAnim+e*1.4),this.world.doorLeft.position.x=-.31-this.doorOpenAnim*.42,this.world.doorRight.position.x=.31+this.doorOpenAnim*.42);const o=this.holdingBreath?-.22:0,l=r!==0&&!this.holdingBreath?Math.sin(t*9.5)*.045:0,c=this.shakeTime>0?(Math.random()-.5)*.14:0,h=this.shakeTime>0?(Math.random()-.5)*.14:0,m=(b=this.fusePuzzle)!=null&&b.interruptActive?Math.PI:0;this.camera.position.set(this.playerX+c,1.58+o+a+l+h,this.playerZ),this.camera.rotation.set(this.pitch,this.yaw+m,n*.85,"YXZ");const u=this.holdingBreath?.08:this.params.perks.bateraiStabil?7.2:5.8;this.flashlight.intensity+=(u-this.flashlight.intensity)*Math.min(1,e*12),this.flashlight.angle=this.params.perks.bateraiStabil?Math.PI/4.2:Math.PI/4.8,this.flashlight.position.copy(this.camera.position);const g=new z(0,0,-1).applyEuler(this.camera.rotation);this.flashTarget.position.copy(this.camera.position).add(g.multiplyScalar(6));const _=this.ghosts.some(C=>C.started&&!C.done)?.55:0,M=this.entityPhase==="passing"?1:this.entityPhase==="telegraph"?.65:_;this.updateCeilingLights(e,this.fusePuzzle||this.powerOnTimer>0?.85:M),this.audio.update(e,1,M,this.holdingBreath,this.blackoutTimer>0?1:M);const p=document.getElementById("frost");p&&(p.style.opacity=this.holdingBreath?"0.75":M>.5?"0.42":"0");const f=document.getElementById("vignette");f&&f.classList.toggle("danger",this.shakeTime>0||this.entityPhase==="passing"&&!this.holdingBreath)}updateCeilingLights(e,t){if(!this.world)return;const n=this.allFusesRepaired(),a=this.elapsed;this.world.ceilingLights.forEach((s,r)=>{let o=n?1.25:.9;if(this.powerOnTimer>0)o=this.powerOnTimer<2.4-r*.28?1.85:.12;else if(this.blackoutTimer>0)o=.14;else if(t>.3){const l=Math.sin(a*(26+r*7))>-.25?.72:.22;o*=l}else!n&&r%2===1&&(o*=.8+Math.sin(a*12+r*2)*.18);s.light.intensity=s.baseIntensity*o,s.tubeMat.emissiveIntensity=1.35*o}),this.world.fuseBoxes.forEach(s=>{if(!s.repaired){const r=1.3+Math.sin(a*6+s.id)*.75;s.beaconMat.emissiveIntensity=r,s.beaconLight.intensity=r*1.1}})}updateSparks(e){if(!this.world)return;const t=this.world.sparks.geometry.attributes.position,n=this.world.sparkVelocities;for(let a=0;a<t.count;a++){let s=t.getY(a);s>-50&&(t.setX(a,t.getX(a)+n[a*3]*e),s+=n[a*3+1]*e,n[a*3+1]-=4.2*e,t.setY(a,s<0?-99:s),t.setZ(a,t.getZ(a)+n[a*3+2]*e))}for(const a of this.world.fuseBoxes)if(!a.repaired&&(a.sparkTimer-=e,a.sparkTimer<=0)){a.sparkTimer=1.1+Math.random()*2,this.screen==="playing"&&Math.abs(this.playerZ-a.position.z)<6&&this.audio.playSpark();for(let s=0;s<6;s++){const r=Math.floor(Math.random()*t.count);t.setXYZ(r,a.position.x*.92,a.position.y,a.position.z),n[r*3]=(Math.random()-.5)*1.4,n[r*3+1]=.6+Math.random()*1.3,n[r*3+2]=(Math.random()-.5)*1.4}}t.needsUpdate=!0}updateEntity(e){if(!this.world)return;if(this.entityTimer-=e,this.entityPhase==="idle"){if(this.world.entity.group.visible=!1,this.entityTimer<=0&&!this.transitioning){this.entityPhase="telegraph";const n=this.carIndex>=3?["window","aisle","platform"]:["window","aisle"];this.entityKind=n[Math.floor(Math.random()*n.length)],this.entitySide=Math.random()<.5?-1:1,this.entityTimer=this.params.telegraphSec,this.telegraphStartedAt=performance.now(),this.reactionCapturedMs=this.holdingBreath?250:null,this.exposedTime=0,this.audio.playWhisperCue(),Math.random()<this.params.blackoutChance&&(this.blackoutTimer=1.25),this.pushHud(!0)}return}if(this.entityPhase==="telegraph"){this.world.entity.group.visible=!0,this.entityKind==="aisle"?(this.world.entity.group.position.set(0,0,-6.2),this.world.entity.group.rotation.y=0):(this.world.entity.group.position.set(this.entitySide*1.95,.25,this.playerZ-4.5),this.world.entity.group.rotation.y=this.entitySide===1?-Math.PI/2:Math.PI/2),this.entityTimer<=0&&(this.entityPhase="passing",this.entityTimer=this.params.passDurationSec,this.pushHud(!0));return}this.world.entity.group.visible=!0;const t=1-Math.max(0,this.entityTimer)/this.params.passDurationSec;if(this.entityKind==="aisle"){const n=-6.2+t*(this.playerZ+8);this.world.entity.group.position.set(Math.sin(t*8)*.14,0,n),this.world.entity.group.rotation.y=0}else if(this.entityKind==="platform")this.world.entity.group.position.set(2,.22,this.playerZ+(t-.5)*4),this.world.entity.group.rotation.y=-Math.PI/2;else{const n=this.playerZ-5+t*10;this.world.entity.group.position.set(this.entitySide*1.95,.26,n),this.world.entity.group.rotation.y=this.entitySide===1?-Math.PI/2:Math.PI/2}if(!this.holdingBreath&&this.graceTimer<=0&&(this.exposedTime+=e,this.exposedTime>.45)){this.takeHit();return}if(this.entityTimer<=0){this.entityPhase="idle",this.world.entity.group.visible=!1;const[n,a]=this.params.entityIntervalSec;this.entityTimer=n+Math.random()*(a-n),this.stealthDodges+=1;const s=this.reactionCapturedMs??1200,r=dl(this.adaptive,s);this.adaptive=r.state,this.params=ka(this.adaptive,this.mode,this.carIndex),this.audio.playReliefChime(),r.event==="up"?this.showToast(`▲ KETEGANGAN NAIK · LV ${this.adaptive.skillLevel}`,"up"):r.perkUnlocked?this.showToast(`⚡ PERK AKTIF: ${r.perkUnlocked}`,"perk"):this.showToast("Sosok berlalu... Aman.","info"),this.pushHud(!0)}}updateFusePuzzle(e){const t=this.fusePuzzle;if(!(!t||t.status!=="playing")){if(t.timeLeft-=e,this.fuseBuzzTimer-=e,this.fuseBuzzTimer<=0&&(this.fuseBuzzTimer=.55,this.audio.playFuseBuzz(),this.audio.playSpark()),!t.interruptActive&&t.interruptions>0&&t.timeLeft<=t.nextInterruptAt&&(t.interruptActive=!0,t.interruptNeedBreath=!0,t.interruptionLeft=2.3,t.interruptions-=1,t.nextInterruptAt=t.timeLeft*.45,this.audio.playBreathBehind(.7),this.audio.playStep(),this.revealPowerGhost(),this.showToast("Ada yang mendekat dari belakang!","down"),this.pushHud(!0)),t.interruptActive){if(t.interruptionLeft-=e,this.holdingBreath)t.interruptActive=!1,t.interruptionLeft=0,this.powerGhost&&(this.scene.remove(this.powerGhost),this.powerGhost=null),this.showToast("Sosok berlalu... lanjutkan sekring","info"),this.pushHud(!0);else if(t.interruptionLeft<=0){this.failFuse("Sosok menangkapmu saat memperbaiki sekring");return}}t.timeLeft<=0&&this.failFuse("Waktu habis! Panel meledak")}}updateGhosts(e){if(this.fusePuzzle||this.debugHoldGhost)return;this.ghostHint=null;const t=!this.holdingBreath,n=new z(0,0,-1).applyEuler(this.camera.rotation);for(const s of this.ghosts){const r=s.group.position.clone().sub(this.camera.position).normalize(),o=n.dot(r)>.72,l=Mg(s,e,this.playerZ,this.holdingBreath,t,o,this.yaw);if(l.justStarted){const c=s.side*.7;this.audio.playGhostSting(s.kind,c),s.kind==="whisper"&&this.audio.playBreathBehind(c),this.ghostHint=zs(s.kind,s.requiresBreath),(l.jump||!this.levelJumpDone)&&this.triggerJumpScare(),this.pushHud(!0)}else s.started&&!s.done&&(this.ghostHint=zs(s.kind,s.requiresBreath));if(l.shouldHit&&this.graceTimer<=0){this.takeHit(),s.done=!0,s.group.visible=!1;return}}this.updateJumpScare(e),this.updateGlanceGhost(),this.updateWindowFace();const a=this.ghosts.some(s=>s.started&&!s.done&&Math.abs(s.group.position.z-this.playerZ)<3.2);this.canvas.classList.toggle("haunt",a||this.jumpScareTimer>0),document.body.classList.toggle("haunt-shift",a),a&&Math.random()<.02&&this.audio.playBreathBehind(.4)}updateWindowFace(){if(this.windowFaceShown||this.playerZ>6.2)return;this.windowFaceShown=!0;const e=Lr("hands");e.position.set(1.42,1.35,this.playerZ-.4),e.rotation.y=-Math.PI/2,this.scene.add(e),this.windowFace=e,this.audio.playGlassKnock(.8),this.audio.playJumpScare(),window.setTimeout(()=>{this.windowFace&&(this.scene.remove(this.windowFace),this.windowFace=null)},900)}triggerJumpScare(){if(this.jumpScareTimer>0)return;this.levelJumpDone=!0,this.jumpGhost&&this.scene.remove(this.jumpGhost);const e=ta();e.scale.setScalar(1.7),this.scene.add(e),this.jumpGhost=e,this.jumpScareTimer=.7,this.shakeTime=.45,this.audio.playJumpScare(),this.audio.playBreathBehind(0);const t=document.getElementById("jumpscare");t&&(t.hidden=!1,t.style.backgroundImage=`url(${lg()})`)}updateJumpScare(e){if(!this.jumpGhost)return;this.jumpScareTimer-=e;const t=new z(0,0,-1).applyEuler(this.camera.rotation);if(this.jumpGhost.position.copy(this.camera.position).add(t.multiplyScalar(.62)),this.jumpGhost.position.y-=1.35,this.jumpGhost.rotation.y=this.yaw+Math.PI,this.jumpGhost.visible=this.jumpScareTimer>0,this.jumpScareTimer<=0){this.scene.remove(this.jumpGhost),this.jumpGhost=null;const n=document.getElementById("jumpscare");n&&(n.hidden=!0)}}updateGlanceGhost(){if(!(Math.abs(this.yaw)>2.15)){this.glanceGhost&&(this.glanceGhost.visible=!1);return}this.glanceGhost||(this.glanceGhost=ta(),this.scene.add(this.glanceGhost),this.audio.playBreathBehind(0)),this.glanceGhost.visible=!0,this.glanceGhost.position.set(this.playerX,.1,this.playerZ+1.35),this.glanceGhost.rotation.y=Math.PI}takeHit(){this.lives-=1,this.carHitTaken=!0,this.shakeTime=.55,this.graceTimer=2,this.entityPhase="idle",this.world&&(this.world.entity.group.visible=!1);const[e,t]=this.params.entityIntervalSec;this.entityTimer=e+2.5+Math.random()*(t-e),this.audio.playHitShock();const n=this.lives<=0&&this.carIndex<=2,a=Fs(this.adaptive,n);if(this.adaptive=a.state,this.params=ka(this.adaptive,this.mode,this.carIndex),this.lives<=0){this.screen="lost",this.walking=!1,this.holdingBreath=!1,this.pushHud(!0),this.onFinish(!1,this.carIndex,this.mode);return}a.event==="down"?this.showToast(`▼ RITME MELAMBAT · LV ${this.adaptive.skillLevel} (Petunjuk diperjelas)`,"down"):this.showToast("Terlihat sosok! Tahan Napas saat lampu berkedip","down"),this.pushHud(!0)}getDebugApi(){return{getSnapshot:()=>this.buildSnapshot(),triggerEntityNow:(e="aisle")=>{this.entityKind=e,this.entitySide=1,this.entityPhase="telegraph",this.entityTimer=1.6,this.telegraphStartedAt=performance.now(),this.pushHud(!0)},jumpToCar:e=>{this.screen="playing",this.debugHoldGhost=!1,this.loadCar(Math.max(1,Math.min(6,e))),this.pushHud(!0)},showJumpScare:()=>{this.levelJumpDone=!1,this.triggerJumpScare(),this.pushHud(!0)},poseGhost:e=>{let t=this.ghosts.find(n=>n.kind===e);if(!t&&this.world){const n=Lr(e);n.position.set(.05,e==="crawler"?0:.08,this.playerZ-2.8),this.world.root.add(n),t={id:`debug-${e}`,kind:e,group:n,head:n.getObjectByName("head")??null,triggerZ:n.position.z,side:1,requiresBreath:!1,movesOnlyInDark:!1,jumpScare:!1,started:!0,done:!1,hitArmed:!1,timer:4,duration:4,flickerStep:0,baseZ:n.position.z,stingPlayed:!0,twitch:0},this.ghosts.push(t)}return t?(this.debugHoldGhost=!0,this.ghosts.forEach(n=>{n!==t&&(n.group.visible=!1)}),t.started=!0,t.done=!1,t.group.visible=!0,t.timer=Math.max(t.timer,t.duration),this.playerX=0,this.yaw=0,this.pitch=-.04,t.kind==="endFigure"||t.kind==="flickerCloser"?(this.playerZ=t.group.position.z+2.15,this.pitch=.08):t.kind==="hanger"?(this.playerZ=t.group.position.z+1.7,this.pitch=.18):t.kind==="crawler"?(this.playerZ=t.group.position.z+1.55,this.playerX=t.side*-.15,this.yaw=t.side===1?-.42:.42,this.pitch=-.32):t.kind==="seated"?(this.playerZ=t.group.position.z+2.2,this.yaw=t.side===1?-.55:.55,this.pitch=-.08):t.kind==="hands"||t.kind==="windowRunner"?(this.playerZ=t.group.position.z+1.15,this.playerX=t.side*-.25,this.yaw=t.side===1?-1.15:1.15,this.pitch=t.kind==="hands"?.02:-.02):t.kind==="pocong"||t.kind==="kuntilanak"||t.kind==="whisper"?(this.playerZ=t.group.position.z+2.05,this.pitch=.12):(this.playerZ=t.group.position.z+2.5,this.yaw=t.side===1?-.35:.35),this.ghostHint=zs(t.kind,t.requiresBreath),this.pushHud(!0),{ok:!0,kind:t.kind,car:this.carIndex,z:t.group.position.z}):{ok:!1,kind:e,car:this.carIndex}},selectFuse:e=>this.selectFuse(e),placeFuse:(e,t)=>this.placeFuse(e,t),retryFuse:()=>this.retryFuse(),openFuseNow:()=>{var t;const e=(t=this.world)==null?void 0:t.fuseBoxes.find(n=>!n.repaired);e&&(this.playerZ=e.position.z+1.4,this.playerX=e.position.x*.2,this.openFusePuzzle(e))},solveFuseNow:()=>{this.fusePuzzle||this.getDebugApi().openFuseNow();const e=this.fusePuzzle;e&&(e.interruptActive=!1,e.colors.forEach((t,n)=>{e.placed[n]=t}),e.tray=[],this.succeedFuse())},forcePowerOn:()=>{this.powerOnTimer=2.2,this.revealPowerGhost(),this.audio.playPowerClunk(),this.pushHud(!0)},setPose:(e,t=0,n=-.02)=>{this.playerZ=e,this.yaw=t,this.pitch=n,this.pushHud(!0)},frameGameplayShowcase:()=>{var t;const e=(t=this.world)==null?void 0:t.fuseBoxes.find(n=>!n.repaired);e&&(this.playerZ=e.position.z+1.65,this.playerX=.18,this.yaw=.22,this.pitch=-.02,this.toast=null,this.toastTimer=0,this.pushHud(!0))},testAdaptiveUpAndDown:()=>{const e=this.adaptive.skillLevel;let t={...this.adaptive,stealthStreak:0,mistakeStreak:0};for(let s=0;s<3;s++)t=dl(t,780).state;const n=t.skillLevel;t=Fs(t,!1).state,t=Fs(t,!1).state;const a=t.skillLevel;return Ai(this.adaptive),{startLv:e,afterUp:n,afterDown:a}}}}buildSnapshot(){var s,r,o;const e=((s=this.world)==null?void 0:s.fuseBoxes)||[],t=this.findNearestFuse();let n=null;this.entityPhase==="telegraph"?n=this.entityKind==="aisle"?"BAYANGAN DI LORONG — TAHAN NAPAS!":this.entityKind==="platform"?"PENJAGA PERON DI LUAR — MATIKAN SENTER!":`SOSOK DI JENDELA ${this.entitySide===1?"KANAN":"KIRI"} — TAHAN NAPAS!`:this.entityPhase==="passing"?n=this.holdingBreath?"DIAM... SOSOK SEDANG MELINTAS":"BAHAYA! TAHAN NAPAS SEKARANG!":(r=this.fusePuzzle)!=null&&r.interruptActive?n=this.holdingBreath?"DIAM... SOSOK DI BELAKANG":"LIHAT KE BELAKANG — TAHAN NAPAS!":this.ghostHint&&(n=this.ghostHint);let a=null;if(this.params.showExtraHint&&!this.allFusesRepaired()){const l=e.find(c=>!c.repaired);l&&(a=`Sekring berikutnya di ${l.position.x<0?"dinding kiri":"dinding kanan"}`)}return{screen:this.screen,mode:this.mode,carIndex:this.carIndex,totalCars:this.totalCars,stationName:ti[(this.carIndex-1)%ti.length],lives:this.lives,maxLives:this.maxLives,fusesDone:e.filter(l=>l.repaired).length,fusesTotal:e.length,breath:Math.round(this.breath),holdingBreath:this.holdingBreath,walking:this.walking,doorUnlocked:this.allFusesRepaired(),nearFuse:t?{id:t.id,progress:t.progress,required:t.requiredTaps}:null,nearDoor:this.isNearDoor()&&this.allFusesRepaired(),warningText:n,warningUrgent:this.entityPhase==="passing"&&!this.holdingBreath||!!((o=this.fusePuzzle)!=null&&o.interruptActive)&&!this.holdingBreath||this.ghosts.some(l=>l.requiresBreath&&l.started&&!l.done&&!this.holdingBreath),entityPhase:this.entityPhase,adaptive:this.adaptive,params:this.params,toast:this.toast,stealthDodges:this.stealthDodges,muted:this.audio.isMuted(),nextFuseHint:a,fusePuzzle:this.fusePuzzle?{...this.fusePuzzle,placed:[...this.fusePuzzle.placed],tray:[...this.fusePuzzle.tray],colors:[...this.fusePuzzle.colors]}:null,powerOn:this.powerOnTimer>0,ghostHint:this.ghostHint}}pushHud(e){(e||this.elapsed-this.lastHudPush>.09)&&(this.lastHudPush=this.elapsed,this.onHud(this.buildSnapshot()))}}const Lg=JSON.parse(`[{"id":1,"title":"The Stand","author":"Stephen King","year":1978,"genre":"Horor Apokaliptik","summary":"Wabah flu super bernama Captain Trips melenyapkan hampir seluruh populasi dunia dalam hitungan minggu. Para penyintas yang tersisa ditarik oleh dua mimpi berlawanan menuju pertarungan terakhir antara harapan di Boulder dan kegelapan di Las Vegas.","chapters":[{"title":"Gerbang Laboratorium Terbuka","text":"Satu kebocoran mikroskopis di fasilitas militer gurun mengubah malam biasa menjadi awal keheningan global. Virus menyebar lewat jalan raya, terminal, dan gerbong kereta sebelum siapa pun sempat menutup perbatasan."},{"title":"Kota-Kota yang Membisu","text":"Lampu lalu lintas tetap berganti warna di persimpangan kosong. Para penyintas seperti Stu Redman dan Fran Goldsmith menyadari bahwa bahaya terbesar bukan hanya penyakit, melainkan sunyi yang menggerogoti kewarasan."},{"title":"Dua Mimpi di Tengah Malam","text":"Di sela tidur gelisah, para penyintas mulai melihat figur yang sama: Ibu Abagail di ladang jagung Nebraska yang memanggil dengan kehangatan, serta Pria Berjalan di jalanan gelap yang menjanjikan kekuasaan."},{"title":"Perjalanan Melintasi Terowongan Lincoln","text":"Larry Underwood harus menyeberangi terowongan gelap penuh mobil terbengkalai di New York. Setiap langkah di kegelapan bawah tanah menguji batas ketakutan manusia saat cahaya senter hampir padam."},{"title":"Zona Bebas dan Benteng Barat","text":"Di Boulder, para penyintas membangun kembali listrik, hukum, dan kepercayaan. Sementara di Las Vegas, Randall Flagg mengumpulkan mereka yang terpesona oleh ketertiban besi dan teror."},{"title":"Ujian Akhir di Gurun","text":"Empat utusan berjalan tanpa senjata menuju jantung kekuasaan Flagg. Kemenangan datang bukan dari kekuatan fisik, melainkan keberanian menghadapi kegelapan tanpa menyerahkan nurani."}]},{"id":2,"title":"'Salem's Lot","author":"Stephen King","year":1975,"genre":"Horor Gotik Modern","summary":"Penulis Ben Mears kembali ke kota kecil Jerusalem's Lot untuk menghadapi trauma masa kecil di Rumah Marsten. Namun rumah tua di puncak bukit itu baru saja dihuni tamu asing yang perlahan mengubah seluruh kota menjadi sarang malam.","chapters":[{"title":"Kepulangan ke Rumah Marsten","text":"Ben Mears kembali ke kota kecil di Maine yang dulu menyisakan mimpi buruk masa kanak-kanak. Rumah Marsten di atas bukit masih berdiri, menatap lembah seperti mata yang tak pernah terpejam."},{"title":"Toko Antik di Jalan Utama","text":"Richard Straker membuka toko antik yang mencurigakan bersama rekan bisnisnya, Kurt Barlow, yang tak pernah terlihat di siang hari. Sebuah peti kayu besar diantar ke bukit tepat sebelum senja."},{"title":"Ketukan di Kaca Jendela","text":"Seorang anak laki-laki menghilang di hutan berkabut, lalu adiknya mendengar ketukan pelan di jendela lantai dua. Di balik tirai, wajah pucat yang melayang meminta izin untuk masuk."},{"title":"Kota yang Menutup Tirai","text":"Satu per satu warga mulai tertidur di siang hari dan terbangun dengan dahaga asing saat matahari tenggelam. Guru bahasa Matt Burke dan bocah cerdas Mark Petrie mulai menyatukan kepingan mengerikan itu."},{"title":"Penggerebekan di Ruang Bawah Tanah","text":"Berbekal keyakinan, salib kayu, dan senter, kelompok kecil Ben turun ke ruang bawah tanah yang lembap. Barlow bukan sekadar legenda tua, melainkan pemangsa sabar yang telah menyiapkan jebakan."},{"title":"Api di Bukit Terakhir","text":"Ketika seluruh kota akhirnya jatuh ke dalam malam abadi, hanya keberanian untuk kembali dan menyalakan api pembersih yang mampu memutus kutukan Jerusalem's Lot."}]},{"id":3,"title":"Carrie","author":"Stephen King","year":1974,"genre":"Horor Psikologis","summary":"Carrie White tumbuh di bawah tekanan ibunya yang fanatik dan ejekan kejam teman-teman sekolahnya. Di balik sikap pemalu itu, tersembunyi kekuatan telekinesis yang bangkit tepat pada malam pesta dansa sekolah.","chapters":[{"title":"Ruang Ganti dan Lemari Doa","text":"Carrie tidak pernah diajari memahami tubuhnya sendiri maupun dunia luar. Ejekan di sekolah dan hukuman kurungan di rumah menumpuk bara emosi yang tak terlihat oleh siapa pun."},{"title":"Benda-Benda yang Bergetar","text":"Bola lampu pecah tanpa disentuh dan cermin retak saat Carrie marah. Ia mulai melatih kekuatan telekinesisnya secara diam-diam di perpustakaan dan kamarnya."},{"title":"Undangan yang Tampak Tulus","text":"Merasa bersalah, Sue Snell meminta kekasihnya Tommy Ross mengajak Carrie ke pesta prom. Untuk pertama kalinya, Carrie menjahit gaun sendiri dan merasakan harapan menjadi remaja biasa."},{"title":"Rencana Kejam di Balik Panggung","text":"Chris Hargensen yang dendam menyusun jebakan mengerikan di atas balok langit-langit aula. Sementara semua siswa sibuk memilih ratu prom, tali tersembunyi sudah siap ditarik."},{"title":"Malam Pesta yang Membara","text":"Di puncak kebahagiaan Carrie di atas panggung, tawa meledak bersamaan dengan jatuhnya ember jebakan. Pintu-pintu aula terkunci rapat oleh kekuatan pikiran yang tak terbendung lagi."},{"title":"Sisa Abu Chamberlain","text":"Diceritakan melalui potongan berita, kesaksian, dan laporan komisi, tragedi Carrie menjadi pengingat pahit tentang bagaimana kekejaman kecil yang dibiarkan bisa melahirkan bencana besar."}]},{"id":4,"title":"Doctor Sleep","author":"Stephen King","year":2013,"genre":"Horor Supernatural","summary":"Puluhan tahun setelah selamat dari Hotel Overlook, Dan Torrance berjuang meredam trauma masa lalunya sambil bekerja di panti perawatan. Kemampuannya kembali dibutuhkan ketika seorang gadis berbakat bernama Abra diburu kelompok pengembara abadi bernama True Knot.","chapters":[{"title":"Kotak-Kotak di Dalam Pikiran","text":"Sejak kecil, Dan belajar mengunci bayangan kelam dari masa lalunya ke dalam peti mental. Namun ingatan dan rasa takut tetap mengejarnya hingga dewasa."},{"title":"Kota Kecil dan Kucing Azzie","text":"Di New Hampshire, Dan menemukan tujuan baru sebagai perawat malam yang menenangkan pasien di ambang kematian, hingga dijuluki Doctor Sleep."},{"title":"Pesan di Papan Tulis","text":"Dari jarak ratusan kilometer, seorang anak bernama Abra Stone mulai menulis pesan telepati di dinding kamar Dan. Pancaran bakatnya jauh lebih terang daripada siapa pun yang pernah ditemui Dan."},{"title":"Kafilah True Knot","text":"Dipimpin Rose the Hat, kelompok pengembara berkendara karavan melintasi Amerika untuk memburu 'uap' kehidupan dari anak-anak berbakat. Abra tanpa sengaja menyaksikan ritual mereka."},{"title":"Perangkap di Jalur Hutan","text":"Dan, Billy Freeman, dan Abra menyusun jebakan balik agar True Knot terpancing keluar dari persembunyian. Pertarungan pikiran berlangsung sengit di antara realitas dan dunia batin."},{"title":"Kembali ke Reruntuhan Overlook","text":"Pertarungan penentuan membawa mereka ke lokasi bekas Hotel Overlook di pegunungan. Kali ini, Dan membuka peti mental terakhirnya untuk mengubah hantu masa lalu menjadi senjata pelindung."}]},{"id":5,"title":"The Road","author":"Cormac McCarthy","year":2006,"genre":"Thriller Pasca-Apokalips","summary":"Seorang ayah dan anak lelakinya berjalan menyusuri jalan raya kelabu yang tertutup abu menuju pantai selatan. Di dunia tanpa matahari dan makanan, mereka menjaga satu hal yang tak boleh padam: api kemanusiaan di dalam diri.","chapters":[{"title":"Hutan Abu dan Kereta Belanja","text":"Setiap pagi dimulai di bawah langit kelabu tanpa burung. Sang ayah mendorong kereta belanja berisi selimut dan beberapa kaleng makanan sambil mengawasi jalanan lewat cermin kecil."},{"title":"Rumah Tua dengan Pintu Bawah Tanah","text":"Kelaparan memaksa mereka memeriksa sebuah rumah besar di pinggir ladang. Di balik gembok ruang bawah tanah, mereka menemukan kengerian yang membuat sang ayah sadar betapa berharganya nyawa mereka."},{"title":"Bunker Rahasia di Kebun","text":"Di ambang keputusasaan, sepatu sang ayah mengetuk pintu besi tersembunyi di bawah tanah. Untuk beberapa malam, mereka menikmati kehangatan, air bersih, dan lampu minyak sebelum bahaya memaksa mereka pergi."},{"title":"Bayangan di Sepanjang Jalan","text":"Langkah kaki asing di kejauhan dan asap api unggun selalu menjadi tanda bahaya. Sang ayah mengajarkan anaknya kapan harus bersembunyi diam dan kapan harus terus melangkah."},{"title":"Pantai Selatan yang Dingin","text":"Samudra yang mereka impikan ternyata kelabu dan dingin, namun kapal karam di tepi pantai memberi suar dan harapan tipis. Di sana, sang anak tetap bersikeras menolong orang lain meski ayahnya waspada."},{"title":"Membawa Api","text":"Saat tubuh sang ayah akhirnya menyerah oleh batuk dan dingin, ia mewariskan keyakinan bahwa api kebaikan ada di dalam dada sang anak—cukup terang untuk menuntunnya menemukan keluarga baru."}]},{"id":6,"title":"House of Leaves","author":"Mark Z. Danielewski","year":2000,"genre":"Horor Eksperimental","summary":"Johnny Truant menemukan naskah kuno milik lelaki tua buta yang mengulas sebuah film dokumenter misterius tentang rumah keluarga Navidson—sebuah rumah yang ukuran bagian dalamnya seperempat inci lebih besar daripada bagian luarnya.","chapters":[{"title":"Catatan Kaki dari Apartemen Gelap","text":"Johnny Truant membawa pulang peti penuh catatan, kliping, dan analisis tentang 'The Navidson Record'—sebuah film yang tampaknya tidak pernah ada di dunia nyata."},{"title":"Seperempat Inci yang Mustahil","text":"Fotografer Will Navidson mengukur dinding ruang tamunya di Ash Tree Lane. Pengukuran laser membuktikan bagian dalam rumah lebih lebar daripada dinding luarnya."},{"title":"Lorong Lima Setengah Menit","text":"Sebuah pintu hitam muncul di dinding yang sebelumnya polos. Di baliknya terbentang lorong gelap dingin tanpa jendela yang berubah panjang setiap kali dimasuki."},{"title":"Tangga Spiral Tanpa Dasar","text":"Tim ekspedisi turun menuruni tangga raksasa yang suaranya bergema seperti geraman binatang jauh di kegelapan. Kompas berputar liar dan waktu berhenti bekerja secara normal."},{"title":"Labirin yang Menyesuaikan Diri","text":"Tata letak teks dan halaman buku ikut berputar, menyempit, dan membalik seperti lorong rumah itu sendiri. Ketakutan mulai merembes dari film ke dalam kehidupan nyata Johnny."},{"title":"Pencarian di Ruang Kosong","text":"Ketika Will terjebak sendirian di kedalaman gelap, hanya cinta dan keberanian istrinya Karen yang mampu menembus rumah yang terus membesar untuk membawanya pulang."}]},{"id":7,"title":"The Woman in Black","author":"Susan Hill","year":1983,"genre":"Horor Gotik Klasik","summary":"Pengacara muda Arthur Kipps dikirim ke rumah terpencil Eel Marsh House di tengah rawa pasang surut untuk mengurus surat warisan. Di balik kabut laut dan lonceng pemakaman, sosok wanita bergaun hitam membawa kutukan sunyi.","chapters":[{"title":"Kereta Menuju Crythin Gifford","text":"Arthur meninggalkan kabut London menuju kota pesisir sepi demi tugas rutin mengurus arsip mendiang Nyonya Drablow. Penduduk lokal langsung terdiam setiap kali nama rumah itu disebut."},{"title":"Sosok di Pemakaman","text":"Saat menghadiri pemakaman yang nyaris tanpa pelayat, Arthur melihat wanita kurus berpakaian duka hitam menatap tajam dari balik batu nisan—lalu lenyap begitu saja."},{"title":"Jalan Setapak di Tengah Rawa","text":"Eel Marsh House berdiri di pulau kecil yang hanya bisa dilewati saat air laut surut. Ketika pasang naik, rumah tua itu terisolasi total oleh rawa berkabut."},{"title":"Jeritan dari Rawa Kabut","text":"Di tengah malam, Arthur mendengar derap kuda dan jeritan kereta kuda yang tenggelam ke dalam rawa—padahal jalan di luar benar-benar kosong dan sunyi."},{"title":"Kamar Anak yang Terkunci","text":"Pintu kamar di lantai atas terbuka sendiri dan kursi goyang bergerak pelan di kegelapan. Dari tumpukan surat lama, Arthur menyingkap rahasia duka dan amarah Jennet Humfrye."},{"title":"Gema yang Tak Pernah Usai","text":"Meski Arthur berhasil keluar dari rawa hidup-hidup, bayangan wanita bergaun hitam mengajarkan bahwa sebagian kisah hantu tidak pernah benar-benar berakhir di tempat asalnya."}]},{"id":8,"title":"The Terror","author":"Dan Simmons","year":2007,"genre":"Horor Sejarah & Survival","summary":"Dua kapal ekspedisi Arktik Inggris, HMS Erebus dan HMS Terror, terjebak total dalam lautan es abadi tahun 1847. Di tengah suhu minus lima puluh derajat dan kelaparan, makhluk putih raksasa mulai memburu kru di kegelapan kutub.","chapters":[{"title":"Terjepit di Lautan Es","text":"Musim panas tak pernah datang ke Kutub Utara. Kedua kapal kayu terjebak bagai serangga dalam balok es raksasa, jauh dari jalur penyelamatan mana pun."},{"title":"Malam Kutub Tanpa Matahari","text":"Kegelapan berlangsung berbulan-bulan. Lampu minyak redup, kaleng makanan mulai rusak, dan para pelaut mendengar langkah berat mengitari lambung kapal di luar."},{"title":"Bayangan di Atas Salju","text":"Sesuatu yang jauh lebih besar dan cerdas daripada beruang kutub mengintai penjaga dek. Ia menyerang tanpa suara di tengah badai salju yang membutakan."},{"title":"Kepemimpinan Kapten Crozier","text":"Setelah Sir John Franklin gugur, Kapten Francis Crozier memikul beban terberat: menjaga kewarasan ratusan awak saat persediaan menipis dan pemberontakan mulai tumbuh."},{"title":"Meninggalkan Kapal","text":"Para penyintas menarik perahu berat melintasi daratan es tak berujung demi mencari perairan terbuka. Setiap perkemahan malam menjadi pertaruhan hidup dan mati."},{"title":"Pelajaran dari Tanah Es","text":"Di ujung batas kekuatan manusia, Crozier menemukan bahwa bertahan hidup di Arktik bukan tentang menaklukkan alam, melainkan memahami dan menghormati dunia es yang sunyi."}]},{"id":9,"title":"The Ruins","author":"Scott Smith","year":2006,"genre":"Horor Survival","summary":"Empat wisatawan muda di Meksiko mengikuti jejak arkeolog yang hilang menuju bukit reruntuhan Maya tersembunyi di tengah hutan. Begitu menginjak puncak bukit, mereka menyadari penduduk lokal tak ingin siapa pun keluar hidup-hidup.","chapters":[{"title":"Jejak di Peta Tangan","text":"Liburan santai di pantai berubah menjadi petualangan nekat saat Mathias mengajak Jeff, Amy, Eric, dan Stacy mencari kakaknya yang hilang di situs kuno tak terdaftar."},{"title":"Lingkaran Penjaga di Kaki Bukit","text":"Penduduk desa setempat langsung mengepung kaki bukit begitu para wisatawan melangkah ke reruntuhan. Mereka tidak menyerang—mereka hanya memastikan tak ada yang turun kembali."},{"title":"Lubang Gelap di Puncak","text":"Di tengah reruntuhan terdapat sumur batu tua tempat telepon berdering samar dari kedalaman. Turun ke dalamnya menjadi keputusan yang mengubah nasib seluruh rombongan."},{"title":"Sulur yang Mendengar","text":"Tanaman merambat merah gelap yang menyelimuti bukit ternyata tidak diam. Ia merayap pelan, meniru suara tawa dan dering ponsel untuk memancing mangsanya mendekat."},{"title":"Retaknya Kepercayaan","text":"Kehausan, luka, dan rasa curiga menguji persahabatan mereka. Tanpa air bersih dan di bawah terik matahari, setiap kesalahan kecil berujung fatal."},{"title":"Sunyi di Atas Bukit","text":"Kisah ini menjadi studi menegangkan tentang klaustrofobia di ruang terbuka—ketika ancaman paling menakutkan justru tumbuh tenang di bawah kaki kita sendiri."}]},{"id":10,"title":"The Ritual","author":"Adam Nevill","year":2011,"genre":"Horor Hutan & Folklor","summary":"Empat sahabat lama melakukan pendakian reuni di belantara Lingkar Arktik Swedia. Ketika mengambil jalan pintas menembus hutan purba tak terpetakan, mereka menemukan pondok kuno dengan altar tulang dan sosok bertanduk yang mengintai di balik pepohonan.","chapters":[{"title":"Jalan Pintas Menuju Hutan Purba","text":"Luke dan ketiga temannya ingin mempercepat perjalanan pulang setelah salah satu dari mereka cedera lutut. Pohon-pohon pinus kuno menutup langit seperti katedral gelap."},{"title":"Bangkai di Atas Cabang","text":"Mereka menemukan rusa tergantung tinggi di antara dahan dengan simbol aneh terukir di kulit kayu. Tidak ada jejak pemburu biasa di hutan seluas ini."},{"title":"Pondok di Tengah Kabut","text":"Hujan deras memaksa mereka bermalam di rumah kayu tua yang ditinggalkan. Di lotengnya berdiri patung ranting dan tulang yang membuat semua orang terjaga dalam mimpi buruk."},{"title":"Langkah Berat di Balik Pohon","text":"Kompas tidak membantu dan jarak antar pohon terasa berputar balik. Di sela kabut, siluet tinggi bertanduk melangkah pelan mengikuti arah lari mereka."},{"title":"Rumah di Ujung Lembah","text":"Saat akhirnya menemukan peradaban kecil di tepi hutan, Luke mendapati para penghuninya bukan penyelamat—melainkan pemuja tradisi kelam yang memanggil entitas hutan itu."},{"title":"Melawan Gelap dengan Api","text":"Terpojok sendirian tanpa jalan mundur, Luke harus melepaskan ketakutannya dan berhadapan langsung dengan sang penguasa hutan purba sebelum fajar tiba."}]},{"id":11,"title":"We Have Always Lived in the Castle","author":"Shirley Jackson","year":1962,"genre":"Thriller Gotik Psikologis","summary":"Merricat Blackwood tinggal terasing bersama kakaknya Constance dan Paman Julian di rumah megah keluarga setelah tragedi keracunan arsenik enam tahun silam. Ketenangan aneh mereka retak saat sepupu tamak Charles tiba mengincar harta keluarga.","chapters":[{"title":"Ritual Kecil Merricat","text":"Setiap Selasa dan Jumat, Merricat berjalan ke desa menghadapi tatapan dingin warga sambil memaku jimat dan mengubur benda kecil di halaman untuk melindungi rumah Blackwood."},{"title":"Meja Makan dan Gula Beracun","text":"Enam tahun lalu, empat anggota keluarga Blackwood tewas setelah makan malam beracun. Constance dibebaskan pengadilan, namun warga desa tak pernah berhenti berbisik."},{"title":"Tamu Tak Diundang","text":"Sepupu Charles datang dengan senyum manis dan jam saku emas. Ia cepat merebut perhatian Constance, namun Merricat mencium niat serakah di balik kesopanannya."},{"title":"Perang Dingin di Dalam Rumah","text":"Merricat membalas gangguan Charles dengan cara-cara ganjil yang membuat sang sepupu kehilangan kesabaran. Di balik ketenangan rumah besar itu, rahasia sebenarnya mulai tersibak."},{"title":"Malam Kebakaran","text":"Sebuah pipa menyala di kamar atas memicu api yang mengundang warga desa datang—bukan sekadar memadamkan, melainkan melampiaskan kebencian bertahun-tahun pada rumah Blackwood."},{"title":"Istana di Balik Reruntuhan","text":"Meski lantai atas tinggal puing, Merricat dan Constance menutup jendela, merapikan dapur, dan memilih hidup tenang dalam dunia kecil mereka sendiri yang tak tersentuh luar."}]},{"id":12,"title":"Ring","author":"Koji Suzuki","year":1991,"genre":"Horor Misteri Jepang","summary":"Empat remaja di Tokyo meninggal serentak akibat gagal jantung dengan ekspresi ketakutan luar biasa. Jurnalis Kazuyuki Asakawa melacak jejak mereka hingga ke sebuah vila pegunungan dan kaset video tanpa label yang memberi batas waktu tujuh hari.","chapters":[{"title":"Empat Kematian di Menit yang Sama","text":"Keponakan Asakawa meninggal mendadak di saat bersamaan dengan tiga temannya di kota berbeda. Satu-satunya benang merah adalah liburan akhir pekan mereka di penginapan Izu."},{"title":"Kaset Tanpa Label di Kabin B-4","text":"Di rak vila tempat para remaja menginap, Asakawa menemukan kaset VHS aneh berisi rangkaian gambar ganjil, sumur tua, dan pesan peringatan: yang menontonnya akan mati dalam tujuh hari."},{"title":"Pacuan Melawan Jam","text":"Setelah menonton kaset itu, Asakawa meminta bantuan sahabat eksentriknya, Ryuji Takayama. Keduanya harus memecahkan teka-teki rekaman sebelum hari ketujuh berakhir."},{"title":"Jejak Sadako di Pulau Oshima","text":"Penyelidikan membawa mereka menelusuri masa lalu seorang wanita berkemampuan psikis di Pulau Oshima dan tragedi mengerikan yang disembunyikan selama puluhan tahun."},{"title":"Dasar Sumur di Bawah Vila","text":"Asakawa dan Ryuji membongkar lantai bawah kabin dan menimba air gelap dari sumur kuno. Mereka mengira penemuan jasad Sadako akan mematahkan kutukan."},{"title":"Rahasia Siklus yang Tak Putus","text":"Ketika bahaya ternyata belum selesai pada hari ketujuh, Asakawa menyadari sifat sejati kutukan itu—seperti virus yang hanya berhenti jika terus disalin dan diteruskan."}]},{"id":13,"title":"Dark Matter","author":"Blake Crouch","year":2016,"genre":"Thriller Fiksi Ilmiah","summary":"Profesor fisika Jason Dessen diculik pria bertopeng di jalanan Chicago dan terbangun di laboratorium asing—tempat istrinya bukan lagi istrinya, anaknya tak pernah lahir, dan ia adalah ilmuwan jenius yang menciptakan kotak penembus realitas.","chapters":[{"title":"Apakah Kamu Bahagia dengan Hidupmu?","text":"Dalam perjalanan pulang membeli es krim untuk keluarga, Jason ditodong pria bertopeng yang menanyakan satu kalimat aneh sebelum menyuntiknya hingga tak sadarkan diri."},{"title":"Dunia yang Hampir Sama","text":"Jason terbangun di Chicago yang tampak akrab tetapi serba ganjil. Semua orang memujinya atas penemuan mustahil yang tak pernah ia ingat, sementara istrinya Daniela adalah seniman terkenal yang tak mengenalnya."},{"title":"Kotak Gelap dan Koridor Tak Terbatas","text":"Bersama Amanda, Jason menemukan kotak kubus raksasa yang membuka lorong tak berujung berisi jutaan pintu—setiap pintu mengarah ke cabang kehidupan alternatif dari setiap pilihan manusia."},{"title":"Pencarian Jalan Pulang","text":"Jason menyadari pintu mana yang terbuka ditentukan oleh kondisi emosi dan pikiran saat memegangnya. Mereka melintasi dunia beku, kota wabah, dan Chicago yang runtuh demi mencari rumah sejati."},{"title":"Bayangan Diri Sendiri","text":"Saat akhirnya menapakkan kaki kembali di dunianya yang asli, Jason menemukan ancaman yang paling tak terduga: bukan hanya satu, melainkan puluhan versi dirinya yang juga berjuang pulang."},{"title":"Pilihan yang Mendefinisikan Kita","text":"Di tengah kekacauan di rumah tepi danau, Daniela dan Jason membuktikan bahwa yang membuat seseorang 'asli' bukanlah persamaan fisika, melainkan pilihan cinta yang dibuat berulang kali."}]},{"id":14,"title":"The Thirteenth Tale","author":"Diane Setterfield","year":2006,"genre":"Misteri Gotik","summary":"Penulis terkenal penuh rahasia Vida Winter mengundang pustakawati muda Margaret Lea untuk menulis biografi sejatinya sebelum meninggal. Di balik rumah tua Angelfield, tersembunyi kisah si kembar misterius dan cerita ketiga belas yang hilang.","chapters":[{"title":"Surat dari Penulis Misterius","text":"Selama puluhan tahun Vida Winter mengarang cerita bohong tentang masa lalunya. Kini ia memilih Margaret Lea, putri pemilik toko buku antik, untuk mendengarkan kebenaran untuk pertama kalinya."},{"title":"Rumah Tua Angelfield","text":"Melalui suara serak Vida di depan perapian, Margaret dibawa ke masa lalu rumah besar Angelfield yang dingin, liar, dan dipenuhi rahasia keluarga March."},{"title":"Adeline dan Emmeline","text":"Si kembar tumbuh tanpa aturan seperti dua sisi bayangan yang saling terikat. Pengasuh dan dokter berusaha memisahkan perilaku aneh mereka, namun sesuatu yang lebih dalam terus mengintai."},{"title":"Hantu di Kebun Berkabut","text":"Di sela penulisan biografi, Margaret menemukan sosok bayangan di taman dan catatan harian dokter tua yang memperlihatkan celah dalam cerita Vida."},{"title":"Kebakaran dan Anak Ketiga","text":"Ketika Margaret mengunjungi reruntuhan Angelfield yang hangus, ia menyadari teka-teki terbesar bukan tentang dua anak kembar, melainkan siapa sebenarnya yang selamat dari api malam itu."},{"title":"Kisah Ketiga Belas yang Utuh","text":"Dengan menyingkap rahasia Vida Winter, Margaret sekaligus berdamai dengan luka kembarannya sendiri—membuktikan bahwa setiap kisah yang jujur memiliki daya penyembuh."}]},{"id":15,"title":"The Shadow of the Wind","author":"Carlos Ruiz Zafón","year":2001,"genre":"Misteri Gotik Barcelona","summary":"Di Barcelona pascaperang, Daniel Sempere yang berusia sepuluh tahun dibawa ayahnya ke Pemakaman Buku-Buku yang Terlupakan dan memilih novel karya Julián Carax. Ia segera mendapati seseorang bertopeng api sedang membakar semua salinan buku itu.","chapters":[{"title":"Pemakaman Buku yang Terlupakan","text":"Pada subuh berkabut tahun 1945, Daniel melangkah ke labirin perpustakaan rahasia di jantung Barcelona. Tradisi mengatakan setiap pengunjung baru memilih satu buku untuk dilindungi seumur hidup."},{"title":"Pria Berwajah Hangus","text":"Novel 'Bayangan Angin' memikat Daniel sejak halaman pertama. Namun di jalanan gelap kota, seorang pria misterius bernama Laín Coubert—sama dengan nama tokoh iblis dalam novel itu—mengancam akan membakar buku terakhir tersebut."},{"title":"Fermín dan Toko Buku Sempere","text":"Dibantu sahabat setianya Fermín Romero de Torres yang jenaka namun tajam, Daniel melacak jejak pengarang Julián Carax yang menghilang secara misterius di Paris."},{"title":"Rumah Tua Keluarga Aldaya","text":"Setiap saksi yang ditemui Daniel mengungkap kisah cinta terlarang antara Julián dan Penélope Aldaya, serta pengkhianatan keluarga yang berujung tragedi di ruang bawah tanah."},{"title":"Inspektur Fumero di Tengah Hujan","text":"Inspektur polisi kejam Javier Fumero mengejar Daniel dan Fermín di lorong-lorong gelap Barcelona. Masa lalu Carax ternyata beririsan langsung dengan bahaya yang mengancam orang-orang terdekat Daniel."},{"title":"Buku yang Menyelamatkan Pengarangnya","text":"Di rumah kosong penuh debu dan bayangan, Daniel akhirnya berhadapan dengan kebenaran tentang Coubert—dan memberi akhir baru bagi kisah yang hampir lenyap ditelan api."}]},{"id":16,"title":"The Historian","author":"Elizabeth Kostova","year":2005,"genre":"Thriller Misteri & Arsip","summary":"Seorang gadis muda menemukan buku kuno bersampul kulit kosong dengan ukiran naga dan setumpuk surat berawal 'Untuk penerusku yang malang' di perpustakaan ayahnya. Penelusurannya membuka perburuan lintas Eropa mencari makam asli Vlad the Impaler.","chapters":[{"title":"Buku Naga di Perpustakaan Ayah","text":"Di Amsterdam tahun 1972, sang narator membuka buku tua aneh tanpa tulisan selain gambar naga di halaman tengah. Ayahnya yang biasanya tenang langsung pucat melihat buku itu."},{"title":"Hilangnya Profesor Rossi","text":"Melalui kisah ayahnya Paul, terungkap bagaimana mentornya Profesor Rossi pernah menemukan buku serupa di meja kerjanya sebelum menghilang secara misterius dari universitas."},{"title":"Arsip Kuno di Istanbul","text":"Paul dan Helen Rossi—putri sang profesor—berkelana ke perpustakaan rahasia di Istanbul dan Budapest. Setiap arsip tua yang mereka sentuh seolah diikuti mata gelap dari lorong malam."},{"title":"Kereta Malam Melintasi Eropa Timur","text":"Perjalanan mereka membawa pembaca melintasi biara terpencil, kereta malam berkabut di Bulgaria, hingga pegunungan Rumania yang menyimpan jejak sejarah Vlad III."},{"title":"Biara di Tengah Pegunungan","text":"Ketika ayahnya ikut menghilang puluhan tahun kemudian, sang gadis melanjutkan jejak surat-surat lama itu hingga ke biara kuno tempat para penjaga arsip menyembunyikan rahasia terbesar."},{"title":"Sejarah yang Tak Pernah Tidur","text":"Perburuan berakhir dengan kesadaran bahwa ketakutan terbesar dari legenda bukan hanya taring di kegelapan, melainkan obsesi manusia untuk menyimpan dan melupakan sejarah."}]},{"id":17,"title":"The Alienist","author":"Caleb Carr","year":1994,"genre":"Thriller Kriminal Sejarah","summary":"Di New York tahun 1896 yang kelam, psikolog kriminal Dr. Laszlo Kreizler bekerja diam-diam bersama jurnalis John Moore, sekretaris cerdas Sara Howard, dan Komisaris Polisi Theodore Roosevelt untuk memburu pembunuh berantai pertama dengan metode profil psikologis.","chapters":[{"title":"Mayat di Jembatan Williamsburg","text":"Malam musim dingin New York diguncang pembunuhan mengerikan di atas menara jembatan yang belum selesai. Polisi lama enggan menyelidiki, namun Roosevelt memanggil sahabatnya Dr. Kreizler."},{"title":"Tim Rahasia di Jalan Broadway","text":"Di era ketika ilmu psikologi masih dianggap aneh, Kreizler membentuk tim kecil bersama ilustrator John Moore, Sara Howard, serta dua detektif ahli sidik jari Isaacson bersaudara."},{"title":"Membaca Pikiran Pemburu","text":"Alih-alih hanya mencari saksi mata, Kreizler memetakan pola tempat kejadian, kebiasaan korban, dan trauma masa kecil pelaku untuk membangun profil psikologis sang pembunuh."},{"title":"Gang Gelap dan Musuh di Dalam","text":"Penyelidikan mereka memancing amarah geng jalanan dan pejabat korup New York. Ancaman pembunuhan dan surat ejekan dari sang pelaku mulai mengarah langsung ke markas tim."},{"title":"Jejak di Rumah Sakit Jiwa Lama","text":"Arsip lama di pedalaman New York mengungkap nama asli pelaku dan alasan obsesinya terhadap ketinggian serta air—menuntun tim menuju lokasi target berikutnya."},{"title":"Pengejaran di Penampungan Air","text":"Di tengah kegelapan reservoir raksasa kota, Kreizler membuktikan bahwa memahami kegelapan dalam jiwa manusia adalah satu-satunya cara menghentikannya."}]},{"id":18,"title":"The Talented Mr. Ripley","author":"Patricia Highsmith","year":1955,"genre":"Thriller Psikologis Klasik","summary":"Tom Ripley, pemuda cerdas yang hidup pas-pasan di New York, dibayar seorang pengusaha kaya untuk membujuk putranya Dickie Greenleaf pulang dari Italia. Namun pesona hidup mewah Dickie membangkitkan obsesi berbahaya dalam diri Tom.","chapters":[{"title":"Tawaran di Bar Manhattan","text":"Herbert Greenleaf mengira Tom adalah sahabat dekat putranya dan menawari perjalanan gratis ke pesisir Italia. Bagi Tom yang ahli meniru tanda tangan dan suara, ini tiket menuju hidup baru."},{"title":"Musim Panas di Mongibello","text":"Di desa pantai yang cerah, Tom terpikat oleh gaya hidup bebas Dickie dan kekasihnya Marge. Ia belajar melukis, berbahasa Italia, dan diam-diam menghafal setiap gerak-gerik Dickie."},{"title":"Perahu di Teluk San Remo","text":"Ketika Dickie mulai bosan dan ingin menjauh, Tom merancang perjalanan perahu berdua. Di tengah laut yang sunyi, keputusan dingin mengubah selamanya siapa Tom Ripley."},{"title":"Hidup dengan Nama Orang Lain","text":"Tom mengenakan cincin, paspor, dan gaya bicara Dickie. Ia memindahkan rekening bank, menulis surat atas nama Dickie, dan meluncur mulus dari Roma ke Venesia."},{"title":"Tamu yang Terlalu Tajam","text":"Freddie Miles dan Marge mulai mencium kejanggalan di balik hilangnya Dickie. Polisi Italia datang mengetuk pintu apartemen, memaksa Tom memainkan dua identitas sekaligus dengan ketenangan es."},{"title":"Bayangan di Setiap Dermaga","text":"Saat kapal merapat di Yunani dan surat wasiat palsu lolos pemeriksaan, Tom mendapatkan semua yang ia inginkan—namun ia tahu mulai hari itu, ia harus selalu menoleh ke belakang setiap kali mendengar langkah kaki."}]}]`),qn=Lg,mc="stasiun-pustaka-v1";function Dg(){try{const i=JSON.parse(localStorage.getItem(mc)||"[]");return Array.isArray(i)?Array.from(new Set(i.filter(e=>typeof e=="number"&&e>=1&&e<=qn.length))):[]}catch{return[]}}function gc(i){try{localStorage.setItem(mc,JSON.stringify(Array.from(new Set(i))))}catch{}}function _c(i,e){const t=qn.filter(a=>!i.includes(a.id)),n=[];for(;n.length<e&&t.length>0;){const a=Math.floor(Math.random()*t.length);n.push(t.splice(a,1)[0])}return n}function ln(i){return i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}const xc="/stasiun-terakhir/";function vc(i,e=!1){return`<button class="book-card${e?" is-locked":""}" ${e?"disabled":`data-open-book="${i.id}"`}>
    <div class="cover${e?" locked":""}">
      ${e?'<div class="cover-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span>TERKUNCI</span></div>':`<img class="cover-img" src="${xc}covers/${String(i.id).padStart(2,"0")}.jpg" alt="Sampul ${ln(i.title)}" decoding="async" draggable="false" />`}
    </div>
    <div class="cover-cap">
      <b>${e?"Arsip Terkunci":ln(i.title)}</b>
      <small>${e?"Selesaikan rute untuk membuka":ln(i.author)}</small>
    </div>
  </button>`}function Ig(i,e=0){const t=i.chapters[e]||i.chapters[0];return`<div class="reader-wrap" data-close-reader>
    <div class="reader" role="dialog" aria-label="${ln(i.title)}">
      <div class="reader-head">
        <img class="reader-thumb" src="${xc}covers/${String(i.id).padStart(2,"0")}.jpg" alt="Sampul ${ln(i.title)}" />
        <div class="reader-meta">
          <div class="reader-genre">${ln(i.genre)} · ${i.year}</div>
          <h3>${ln(i.title)}</h3>
          <div class="reader-author">${ln(i.author)}</div>
        </div>
        <button class="icon-btn" data-close-reader aria-label="Tutup">✕</button>
      </div>
      <div class="reader-summary">${ln(i.summary)}</div>
      <div class="chapter-tabs">
        ${i.chapters.map((n,a)=>`<button class="ch-tab${a===e?" active":""}" data-book-ch="${i.id}:${a}">Bab ${a+1}</button>`).join("")}
      </div>
      <div class="chapter-body">
        <h4>Bab ${e+1}: ${ln(t.title)}</h4>
        <p>${ln(t.text)}</p>
      </div>
    </div>
  </div>`}const na=document.getElementById("ui"),kg=document.getElementById("gl");let Lt=Dg(),dn=!1,$t=null,Ki=[],Va=null,Qt=null,Ht="",Gs="";const Vt=new Pg(kg,i=>{Qt=i,!dn&&!$t&&xn()},(i,e,t)=>{Va={won:i,carReached:e,mode:t};const a=_c(Lt,i?t==="ekspres"?3:t==="pengamat"?1:2:1);a.length>0&&(Lt=[...Lt,...a.map(s=>s.id)],gc(Lt)),Ki=a,Ht="",xn()});window.__stasiun={...Vt.getDebugApi(),openShelf:()=>{dn=!0,Ht="",xn()},closeShelf:()=>{dn=!1,Ht="",xn()},unlockSample:i=>{const e=_c(Lt,i);Lt=[...Lt,...e.map(t=>t.id)],gc(Lt),Ht="",xn()}};function Ng(){return'<a class="brand-badge" href="https://semuaide.github.io/" target="_blank" rel="noopener noreferrer">SEMUAIDE GITHUB</a>'}function Ug(){return'<a class="portal-btn" href="https://semuaide.github.io/" target="_blank" rel="noopener noreferrer">Kembali ke Portal</a>'}function Fg(i){return`<div class="title-wrap">
    <div class="top-row">
      ${Ng()}
      <button class="pill-btn" data-open-shelf>📚 Arsip (${Lt.length}/${qn.length})</button>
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
    ${Ug()}
  </div>`}function Og(){return`<div class="hud">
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
  </div>`}function vl(i){var M,p;const e=document.getElementById("h-car");if(!e)return;e.textContent=`G${i.carIndex}/${i.totalCars}`;const t=document.getElementById("h-fuses");t&&(t.textContent=`⚡ ${i.fusesDone}/${i.fusesTotal}`);const n=document.getElementById("h-lv");n&&(n.textContent=`LV ${i.adaptive.skillLevel}`);const a=document.getElementById("h-lives");a&&(a.innerHTML=Array.from({length:i.maxLives},(f,b)=>`<span class="life-dot${b<i.lives?" on":""}"></span>`).join(""));const s=document.getElementById("h-mute");s&&(s.textContent=i.muted?"🔇":"🔊");const r=document.getElementById("h-obj");r&&(r.textContent=i.doorUnlocked?"Pintu terbuka — jalan ke ujung depan gerbong":`Perbaiki sekring (${i.fusesDone}/${i.fusesTotal}) · ${i.stationName}`);const o=document.getElementById("h-perks");if(o){const f=[];i.params.perks.bateraiStabil&&f.push("🔦 Baterai"),i.params.perks.napasPanjang&&f.push("🫁 Napas+"),i.params.perks.indraRel&&f.push("👁 Indra"),o.innerHTML=f.map(b=>`<span>${b}</span>`).join(""),o.hidden=f.length===0}const l=document.getElementById("h-warn");l&&(i.warningText?(l.hidden=!1,l.textContent=i.warningText,l.classList.toggle("urgent",i.warningUrgent)):l.hidden=!0);const c=document.getElementById("h-toast");c&&(i.toast&&!i.warningText?(c.hidden=!1,c.textContent=i.toast.text,c.className=`toast ${i.toast.tone}`):c.hidden=!0);const h=document.getElementById("h-act");h&&(i.fusePuzzle?h.hidden=!0:i.nearFuse?(h.hidden=!1,h.className="act-btn fuse",h.textContent="⚡ PERBAIKI SEKRING"):i.nearDoor?(h.hidden=!1,h.className="act-btn door",h.textContent=`🚪 BUKA PINTU → GERBONG ${i.carIndex<i.totalCars?i.carIndex+1:"AKHIR"}`):h.hidden=!0);const m=document.getElementById("h-breath-label");m&&(m.textContent=`NAPAS & SENTER ${i.holdingBreath?"(TERSEMBUNYI)":"(TERANG)"}`);const u=document.getElementById("h-breath-fill");u&&(u.style.width=`${i.breath}%`,u.classList.toggle("holding",i.holdingBreath)),(M=document.getElementById("h-walk"))==null||M.classList.toggle("active",i.walking),(p=document.getElementById("h-breath"))==null||p.classList.toggle("active",i.holdingBreath);const g=document.getElementById("h-fuse");if(g)if(i.fusePuzzle&&i.fusePuzzle.status!=="success"){g.hidden=!1;const f=[i.fusePuzzle.fuseId,i.fusePuzzle.status,i.fusePuzzle.selected??"",i.fusePuzzle.interruptActive?"1":"0",i.fusePuzzle.placed.map(b=>b??"-").join(","),i.fusePuzzle.tray.join(","),i.fusePuzzle.failReason].join("|");if(f!==Gs)Gs=f,g.innerHTML=Bg(i);else{const b=g.querySelector(".fuse-timer");b&&(b.textContent=`${Math.max(0,i.fusePuzzle.timeLeft).toFixed(1)} dtk`,b.classList.toggle("urgent",i.fusePuzzle.timeLeft<5))}g.classList.toggle("interrupt",i.fusePuzzle.interruptActive)}else g.hidden=!0,g.innerHTML="",Gs="";const _=document.getElementById("h-power");_&&(_.hidden=!i.powerOn)}function Bg(i){const e=i.fusePuzzle,t=Math.max(0,e.timeLeft).toFixed(1),n=e.colors.map((s,r)=>{const o=e.placed[r],l=pl(s);return`<button class="fuse-slot${o?" filled":""}" data-fuse-slot="${r}" style="--fuse:${l.hex}">
        <i class="ceramic ${o?"in":""}"></i>
        <span>${l.label}</span>
        <b>${o?"TERPASANG":"KOSONG"}</b>
      </button>`}).join(""),a=e.tray.map(s=>{const r=pl(s);return`<button class="fuse-piece${e.selected===s?" selected":""}" data-fuse-color="${s}" style="--fuse:${r.hex}"><i class="ceramic"></i>${r.label}</button>`}).join("");return e.status==="fail"?`<div class="fuse-box fail">
      <div class="fuse-door open"></div>
      <div class="fuse-kicker">TERSENGAT</div>
      <h3>Kotak sekring meledak</h3>
      <p>${e.failReason}</p>
      <button class="act-btn fuse" data-fuse-retry>COBA LAGI</button>
    </div>`:`<div class="fuse-box">
    <div class="fuse-door open" aria-hidden="true"></div>
    <div class="fuse-sparks" aria-hidden="true"></div>
    <div class="fuse-head">
      <div>
        <div class="fuse-kicker">KOTAK SEKRING #${e.fuseId}</div>
        <b>Seret sekring keramik ke slotnya</b>
      </div>
      <div class="fuse-timer${e.timeLeft<5?" urgent":""}">${t} dtk</div>
    </div>
    <div class="fuse-well">
      <div class="fuse-wires" aria-hidden="true"></div>
      <div class="fuse-slots">${n}</div>
    </div>
    <div class="fuse-tray">${a}</div>
    <p class="fuse-help">Seret tabung keramik ke lubang yang warnanya sama. Kalau wajah muncul di pantulan, tahan napas.</p>
    ${e.interruptActive?'<div class="fuse-reflect" aria-hidden="true"><span></span></div><div class="fuse-hand" aria-hidden="true"></div><div class="fuse-interrupt">WAJAH DI PANTULAN — TAHAN NAPAS!</div>':""}
  </div>`}function zg(i){const e=i.screen==="won",t=(Va==null?void 0:Va.carReached)??i.carIndex,n=e?`Hadiah Arsip Baru (+${Ki.length})`:Ki.length>0?"Hadiah Penghibur Arsip (+1)":"Semua 18 Buku Arsip Sudah Terbuka!";return`<div class="end-wrap">
    <div class="end-card">
      <div class="end-badge ${e?"win":"loss"}">${e?"SELAMAT SAMPAI STASIUN TERAKHIR":`TERHENTI DI GERBONG ${t}`}</div>
      <h2>${e?"Kereta Berhenti di Fajar":"Lampu Gerbong Padam"}</h2>
      <p class="end-sub">${e?`Kamu melewati 6 gerbong dengan ${i.stealthDodges} penghindaran sunyi. Mesin adaptif kini di Level ${i.adaptive.skillLevel}/10.`:`Jangan menyerah—mesin adaptif menyesuaikan ritme ke Level ${i.adaptive.skillLevel}/10 agar percobaan berikutnya lebih seimbang.`}</p>

      <div class="reward-box">
        <div class="reward-head">${n}</div>
        ${Ki.length>0?`<div class="reward-grid">${Ki.map(a=>vc(a,!1)).join("")}</div>`:'<div class="reward-empty">Buka Rak Arsip untuk membaca 18 koleksi buku horor &amp; thriller.</div>'}
      </div>

      <div class="end-actions">
        <button class="mode-btn primary" data-start="${i.mode}"><span>MAIN LAGI →</span></button>
        <div class="end-row">
          <button class="pill-btn" data-open-shelf>📚 Rak Arsip (${Lt.length}/${qn.length})</button>
          <button class="pill-btn" data-to-title>Menu Utama</button>
        </div>
      </div>
    </div>
  </div>`}function Gg(){return`<div class="shelf-wrap">
    <div class="shelf-head">
      <div>
        <div class="eyebrow">PUSTAKA STASIUN TERAKHIR</div>
        <h2>Arsip Horor &amp; Thriller (${Lt.length}/${qn.length})</h2>
      </div>
      <button class="icon-btn" data-close-shelf aria-label="Tutup">✕</button>
    </div>
    <div class="shelf-grid">
      ${[...qn].sort((i,e)=>Number(Lt.includes(e.id))-Number(Lt.includes(i.id))).map(i=>vc(i,!Lt.includes(i.id))).join("")}
    </div>
  </div>`}function xn(){if(!Qt)return;const i=$t?`reader:${$t.book.id}:${$t.chapter}:${dn}`:dn?`shelf:${Lt.length}`:Qt.screen==="playing"?"playing":`${Qt.screen}:${Lt.length}:${Qt.adaptive.skillLevel}`;if(i==="playing"&&Ht==="playing"){vl(Qt);return}if(i!==Ht){Ht=i;let e="";dn?e=Gg():Qt.screen==="title"?e=Fg(Qt):Qt.screen==="playing"?e=Og():e=zg(Qt),$t&&(e+=Ig($t.book,$t.chapter)),na.innerHTML=e,Qt.screen==="playing"&&!dn&&!$t&&(Hg(),vl(Qt))}}function Hg(){const i=na.querySelector("[data-hold-walk]");if(i){const t=a=>{a.preventDefault(),Vt.setWalking(!0)},n=a=>{a.preventDefault(),Vt.setWalking(!1)};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n),i.addEventListener("pointercancel",n)}const e=na.querySelector("[data-hold-breath]");if(e){const t=a=>{a.preventDefault(),Vt.setHoldingBreath(!0)},n=a=>{a.preventDefault(),Vt.setHoldingBreath(!1)};e.addEventListener("pointerdown",t),e.addEventListener("pointerup",n),e.addEventListener("pointerleave",n),e.addEventListener("pointercancel",n)}}na.addEventListener("click",i=>{const e=i.target,t=e.closest("[data-book-ch]");if(t){const[o,l]=(t.dataset.bookCh||"").split(":").map(Number),c=qn.find(h=>h.id===o);c&&($t={book:c,chapter:l||0},Ht="",xn());return}if(e.closest("[data-close-reader]")&&(e.hasAttribute("data-close-reader")||e.closest(".icon-btn"))){$t=null,Ht="",xn();return}const n=e.closest("[data-open-book]");if(n){const o=Number(n.dataset.openBook),l=qn.find(c=>c.id===o);l&&($t={book:l,chapter:0},Ht="",xn());return}const a=e.closest("[data-start]");if(a){dn=!1,$t=null,Ht="",Vt.startGame(a.dataset.start||"rute");return}if(e.closest("[data-open-shelf]")){dn=!0,Ht="",xn();return}if(e.closest("[data-close-shelf]")){dn=!1,Ht="",xn();return}if(e.closest("[data-to-title]")){dn=!1,$t=null,Ht="",Vt.returnToTitle();return}if(e.closest("[data-toggle-mute]")){Vt.toggleMute();return}if(e.closest("[data-action]")){Vt.triggerAction();return}const s=e.closest("[data-fuse-color]");if(s!=null&&s.dataset.fuseColor){Vt.selectFuse(s.dataset.fuseColor);return}const r=e.closest("[data-fuse-slot]");if(r!=null&&r.dataset.fuseSlot){Vt.placeFuse(Number(r.dataset.fuseSlot));return}e.closest("[data-fuse-retry]")&&Vt.retryFuse()});let Zi=null,Wt=null;na.addEventListener("pointerdown",i=>{const e=i.target.closest("[data-fuse-color]");e!=null&&e.dataset.fuseColor&&(Zi=e.dataset.fuseColor,Wt=document.createElement("div"),Wt.className="fuse-drag",Wt.style.setProperty("--fuse",e.style.getPropertyValue("--fuse")||"#fff"),Wt.textContent=e.textContent,Wt.style.left=`${i.clientX}px`,Wt.style.top=`${i.clientY}px`,document.body.appendChild(Wt),Vt.selectFuse(Zi))});window.addEventListener("pointermove",i=>{Wt&&(Wt.style.left=`${i.clientX}px`,Wt.style.top=`${i.clientY}px`)});window.addEventListener("pointerup",i=>{var t;if(!Zi)return;const e=(t=document.elementFromPoint(i.clientX,i.clientY))==null?void 0:t.closest("[data-fuse-slot]");e!=null&&e.dataset.fuseSlot&&Vt.placeFuse(Number(e.dataset.fuseSlot),Zi),Wt==null||Wt.remove(),Wt=null,Zi=null});
