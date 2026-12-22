(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var yd={exports:{}},cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gv;function tE(){if(gv)return cl;gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return cl.Fragment=e,cl.jsx=i,cl.jsxs=i,cl}var _v;function eE(){return _v||(_v=1,yd.exports=tE()),yd.exports}var pt=eE(),xd={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vv;function nE(){if(vv)return se;vv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(C){return C===null||typeof C!="object"?null:(C=M&&C[M]||C["@@iterator"],typeof C=="function"?C:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function P(C,j,mt){this.props=C,this.context=j,this.refs=y,this.updater=mt||A}P.prototype.isReactComponent={},P.prototype.setState=function(C,j){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,j,"setState")},P.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function z(){}z.prototype=P.prototype;function U(C,j,mt){this.props=C,this.context=j,this.refs=y,this.updater=mt||A}var Y=U.prototype=new z;Y.constructor=U,x(Y,P.prototype),Y.isPureReactComponent=!0;var G=Array.isArray;function O(){}var H={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(C,j,mt){var et=mt.ref;return{$$typeof:o,type:C,key:j,ref:et!==void 0?et:null,props:mt}}function F(C,j){return w(C.type,j,C.props)}function st(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function at(C){var j={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(mt){return j[mt]})}var ht=/\/+/g;function ct(C,j){return typeof C=="object"&&C!==null&&C.key!=null?at(""+C.key):j.toString(36)}function X(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(O,O):(C.status="pending",C.then(function(j){C.status==="pending"&&(C.status="fulfilled",C.value=j)},function(j){C.status==="pending"&&(C.status="rejected",C.reason=j)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function rt(C,j,mt,et,Tt){var Xt=typeof C;(Xt==="undefined"||Xt==="boolean")&&(C=null);var Ct=!1;if(C===null)Ct=!0;else switch(Xt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(C.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=C._init,rt(Ct(C._payload),j,mt,et,Tt)}}if(Ct)return Tt=Tt(C),Ct=et===""?"."+ct(C,0):et,G(Tt)?(mt="",Ct!=null&&(mt=Ct.replace(ht,"$&/")+"/"),rt(Tt,j,mt,"",function(re){return re})):Tt!=null&&(st(Tt)&&(Tt=F(Tt,mt+(Tt.key==null||C&&C.key===Tt.key?"":(""+Tt.key).replace(ht,"$&/")+"/")+Ct)),j.push(Tt)),1;Ct=0;var bt=et===""?".":et+":";if(G(C))for(var Bt=0;Bt<C.length;Bt++)et=C[Bt],Xt=bt+ct(et,Bt),Ct+=rt(et,j,mt,Xt,Tt);else if(Bt=T(C),typeof Bt=="function")for(C=Bt.call(C),Bt=0;!(et=C.next()).done;)et=et.value,Xt=bt+ct(et,Bt++),Ct+=rt(et,j,mt,Xt,Tt);else if(Xt==="object"){if(typeof C.then=="function")return rt(X(C),j,mt,et,Tt);throw j=String(C),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function K(C,j,mt){if(C==null)return C;var et=[],Tt=0;return rt(C,et,"","",function(Xt){return j.call(mt,Xt,Tt++)}),et}function xt(C){if(C._status===-1){var j=C._result,mt=j();mt.then(function(et){(C._status===0||C._status===-1)&&(C._status=1,C._result=et,mt.status===void 0&&(mt.status="fulfilled",mt.value=et))},function(et){(C._status===0||C._status===-1)&&(C._status=2,C._result=et,mt.status===void 0&&(mt.status="rejected",mt.reason=et))}),C._status===-1&&(C._status=0,C._result=mt)}if(C._status===1)return C._result.default;throw C._result}var St=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Ft(C){var j=H.T,mt={};mt.types=j!==null?j.types:null,H.T=mt;try{var et=C(),Tt=H.S;Tt!==null&&Tt(mt,et),typeof et=="object"&&et!==null&&typeof et.then=="function"&&et.then(O,St)}catch(Xt){St(Xt)}finally{j!==null&&mt.types!==null&&(j.types=mt.types),H.T=j}}function Yt(C){var j=H.T;if(j!==null){var mt=j.types;mt===null?j.types=[C]:mt.indexOf(C)===-1&&mt.push(C)}else Ft(Yt.bind(null,C))}var Kt={map:K,forEach:function(C,j,mt){K(C,function(){j.apply(this,arguments)},mt)},count:function(C){var j=0;return K(C,function(){j++}),j},toArray:function(C){return K(C,function(j){return j})||[]},only:function(C){if(!st(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return se.Activity=m,se.Children=Kt,se.Component=P,se.Fragment=i,se.Profiler=l,se.PureComponent=U,se.StrictMode=s,se.Suspense=p,se.ViewTransition=S,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,se.__COMPILER_RUNTIME={__proto__:null,c:function(C){return H.H.useMemoCache(C)}},se.addTransitionType=Yt,se.cache=function(C){return function(){return C.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(C,j,mt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var et=x({},C.props),Tt=C.key;if(j!=null)for(Xt in j.key!==void 0&&(Tt=""+j.key),j)!D.call(j,Xt)||Xt==="key"||Xt==="__self"||Xt==="__source"||Xt==="ref"&&j.ref===void 0||(et[Xt]=j[Xt]);var Xt=arguments.length-2;if(Xt===1)et.children=mt;else if(1<Xt){for(var Ct=Array(Xt),bt=0;bt<Xt;bt++)Ct[bt]=arguments[bt+2];et.children=Ct}return w(C.type,Tt,et)},se.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},se.createElement=function(C,j,mt){var et,Tt={},Xt=null;if(j!=null)for(et in j.key!==void 0&&(Xt=""+j.key),j)D.call(j,et)&&et!=="key"&&et!=="__self"&&et!=="__source"&&(Tt[et]=j[et]);var Ct=arguments.length-2;if(Ct===1)Tt.children=mt;else if(1<Ct){for(var bt=Array(Ct),Bt=0;Bt<Ct;Bt++)bt[Bt]=arguments[Bt+2];Tt.children=bt}if(C&&C.defaultProps)for(et in Ct=C.defaultProps,Ct)Tt[et]===void 0&&(Tt[et]=Ct[et]);return w(C,Xt,Tt)},se.createRef=function(){return{current:null}},se.forwardRef=function(C){return{$$typeof:d,render:C}},se.isValidElement=st,se.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:xt}},se.memo=function(C,j){return{$$typeof:_,type:C,compare:j===void 0?null:j}},se.startTransition=Ft,se.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},se.use=function(C){return H.H.use(C)},se.useActionState=function(C,j,mt){return H.H.useActionState(C,j,mt)},se.useCallback=function(C,j){return H.H.useCallback(C,j)},se.useContext=function(C){return H.H.useContext(C)},se.useDebugValue=function(){},se.useDeferredValue=function(C,j){return H.H.useDeferredValue(C,j)},se.useEffect=function(C,j){return H.H.useEffect(C,j)},se.useEffectEvent=function(C){return H.H.useEffectEvent(C)},se.useId=function(){return H.H.useId()},se.useImperativeHandle=function(C,j,mt){return H.H.useImperativeHandle(C,j,mt)},se.useInsertionEffect=function(C,j){return H.H.useInsertionEffect(C,j)},se.useLayoutEffect=function(C,j){return H.H.useLayoutEffect(C,j)},se.useMemo=function(C,j){return H.H.useMemo(C,j)},se.useOptimistic=function(C,j){return H.H.useOptimistic(C,j)},se.useReducer=function(C,j,mt){return H.H.useReducer(C,j,mt)},se.useRef=function(C){return H.H.useRef(C)},se.useState=function(C){return H.H.useState(C)},se.useSyncExternalStore=function(C,j,mt){return H.H.useSyncExternalStore(C,j,mt)},se.useTransition=function(){return H.H.useTransition()},se.version="19.3.1",se}var yv;function Zp(){return yv||(yv=1,xd.exports=nE()),xd.exports}var en=Zp(),Sd={exports:{}},fl={},Md={exports:{}},Ed={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xv;function iE(){return xv||(xv=1,(function(o){function e(X,rt){var K=X.length;X.push(rt);t:for(;0<K;){var xt=K-1>>>1,St=X[xt];if(0<l(St,rt))X[xt]=rt,X[K]=St,K=xt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var rt=X[0],K=X.pop();if(K!==rt){X[0]=K;t:for(var xt=0,St=X.length,Ft=St>>>1;xt<Ft;){var Yt=2*(xt+1)-1,Kt=X[Yt],C=Yt+1,j=X[C];if(0>l(Kt,K))C<St&&0>l(j,Kt)?(X[xt]=j,X[C]=K,xt=C):(X[xt]=Kt,X[Yt]=K,xt=Yt);else if(C<St&&0>l(j,K))X[xt]=j,X[C]=K,xt=C;else break t}}return rt}function l(X,rt){var K=X.sortIndex-rt.sortIndex;return K!==0?K:X.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,S=3,M=!1,T=!1,A=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function U(X){for(var rt=i(_);rt!==null;){if(rt.callback===null)s(_);else if(rt.startTime<=X)s(_),rt.sortIndex=rt.expirationTime,e(p,rt);else break;rt=i(_)}}function Y(X){if(A=!1,U(X),!T)if(i(p)!==null)T=!0,G||(G=!0,st());else{var rt=i(_);rt!==null&&ct(Y,rt.startTime-X)}}var G=!1,O=-1,H=5,D=-1;function w(){return x?!0:!(o.unstable_now()-D<H)}function F(){if(x=!1,G){var X=o.unstable_now();D=X;var rt=!0;try{t:{T=!1,A&&(A=!1,P(O),O=-1),M=!0;var K=S;try{e:{for(U(X),m=i(p);m!==null&&!(m.expirationTime>X&&w());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,S=m.priorityLevel;var St=xt(m.expirationTime<=X);if(X=o.unstable_now(),typeof St=="function"){m.callback=St,U(X),rt=!0;break e}m===i(p)&&s(p),U(X)}else s(p);m=i(p)}if(m!==null)rt=!0;else{var Ft=i(_);Ft!==null&&ct(Y,Ft.startTime-X),rt=!1}}break t}finally{m=null,S=K,M=!1}rt=void 0}}finally{rt?st():G=!1}}}var st;if(typeof z=="function")st=function(){z(F)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,ht=at.port2;at.port1.onmessage=F,st=function(){ht.postMessage(null)}}else st=function(){y(F,0)};function ct(X,rt){O=y(function(){X(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(X){switch(S){case 1:case 2:case 3:var rt=3;break;default:rt=S}var K=S;S=rt;try{return X()}finally{S=K}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(X,rt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var K=S;S=X;try{return rt()}finally{S=K}},o.unstable_scheduleCallback=function(X,rt,K){var xt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?xt+K:xt):K=xt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=K+St,X={id:v++,callback:rt,priorityLevel:X,startTime:K,expirationTime:St,sortIndex:-1},K>xt?(X.sortIndex=K,e(_,X),i(p)===null&&X===i(_)&&(A?(P(O),O=-1):A=!0,ct(Y,K-xt))):(X.sortIndex=St,e(p,X),T||M||(T=!0,G||(G=!0,st()))),X},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(X){var rt=S;return function(){var K=S;S=rt;try{return X.apply(this,arguments)}finally{S=K}}}})(Ed)),Ed}var Sv;function aE(){return Sv||(Sv=1,Md.exports=iE()),Md.exports}var Td={exports:{}},zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mv;function rE(){if(Mv)return zn;Mv=1;var o=Zp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(v){return{$$typeof:f,_reason:v}},zn.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},zn.flushSync=function(v){var m=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=S,s.d.f()}},zn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},zn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},zn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=_(S,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:A}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},zn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=_(S,m.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zn.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},zn.requestFormReset=function(v){s.d.r(v)},zn.unstable_batchedUpdates=function(v,m){return v(m)},zn.useFormState=function(v,m,S){return p.H.useFormState(v,m,S)},zn.useFormStatus=function(){return p.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var Ev;function sE(){if(Ev)return Td.exports;Ev=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Td.exports=rE(),Td.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tv;function oE(){if(Tv)return fl;Tv=1;var o=aE(),e=Zp(),i=sE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var g=!1,E=u.child;E;){if(E===a){g=!0,a=u,r=c;break}if(E===r){g=!0,r=u,a=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===a){g=!0,a=c,r=u;break}if(E===r){g=!0,r=c,a=u;break}E=E.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=S(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,P=null;function z(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(y=t),!0):!1}function Y(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,H=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),Yt=Symbol.for("react.legacy_hidden"),Kt=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),mt=Symbol.iterator;function et(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case at:return"Profiler";case st:return"StrictMode";case rt:return"Suspense";case K:return"SuspenseList";case Ft:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ct:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Xt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Xt(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},I=[],nn=-1;function te(t){return{current:t}}function Wt(t){0>nn||(t.current=I[nn],I[nn]=null,nn--)}function At(t,n){nn++,I[nn]=t.current,t.current=n}var he=te(null),Gt=te(null),N=te(null),b=te(null);function nt(t,n){switch(At(N,n),At(Gt,t),At(he,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?b_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=b_(n),t=A_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Wt(he),At(he,t)}function _t(){Wt(he),Wt(Gt),Wt(N)}function yt(t){var n=t.memoizedState;n!==null&&(Fs._currentValue=n.memoizedState,At(b,t)),n=he.current;var a=A_(n,t.type);n!==a&&(At(Gt,t),At(he,a))}function gt(t){Gt.current===t&&(Wt(he),Wt(Gt)),b.current===t&&(Wt(b),Fs._currentValue=re)}var jt,Lt;function zt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Lt}var _e=!1;function Et(t,n){if(!t||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(Dt){var k=Dt}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(Dt){k=Dt}dt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){k=Dt}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(Dt){if(Dt&&k&&typeof Dt.stack=="string")return[Dt.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var L=g.split(`
`),W=E.split(`
`);for(u=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;u<W.length&&!W[u].includes("DetermineComponentFrameRoot");)u++;if(r===L.length||u===W.length)for(r=L.length-1,u=W.length-1;1<=r&&0<=u&&L[r]!==W[u];)u--;for(;1<=r&&0<=u;r--,u--)if(L[r]!==W[u]){if(r!==1||u!==1)do if(r--,u--,0>u||L[r]!==W[u]){var it=`
`+L[r].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=r&&0<=u);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ie=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,le=o.unstable_shouldYield,Be=o.unstable_requestPaint,V=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,It=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Qe=o.log,xn=o.unstable_setDisableYieldValue,Te=null,je=null;function Sn(t){if(typeof Qe=="function"&&xn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(Te,t)}catch{}}var Pn=Math.clz32?Math.clz32:yo,Nl=Math.log,$i=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(Nl(t)/$i|0)|0}var yr=256,xr=262144,ta=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?u=Pi(r):(g&=E,g!==0?u=Pi(g):a||(a=E&~t,a!==0&&(u=Pi(a))))):(E=r&~c,E!==0?u=Pi(E):g!==0?u=Pi(g):a||(a=r&~t,a!==0&&(u=Pi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function xo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Pn(a),u=1<<r;n|=t[r],a&=~u}return n}function qc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Sr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Wc(t,n,a,r,u,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,W=t.hiddenUpdates;for(a=g&~a;0<a;){var it=31-Pn(a),dt=1<<it;E[it]=0,L[it]=-1;var k=W[it];if(k!==null)for(W[it]=null,it=0;it<k.length;it++){var $=k[it];$!==null&&($.lane&=-536870913)}a&=~dt}r!==0&&Ol(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function Ol(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Pn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Pn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Q(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:uv(t.type))}function Mt(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var wt=Math.random().toString(36).slice(2),Rt="__reactFiber$"+wt,Ut="__reactProps$"+wt,$t="__reactContainer$"+wt,ae="__reactEvents$"+wt,Jt="__reactListeners$"+wt,be="__reactHandles$"+wt,De="__reactResources$"+wt,Ye="__reactMarker$"+wt,Ve="__reactLoad$"+wt;function ve(t){delete t[Rt],delete t[Ut],delete t[Jt],delete t[be]}function Zt(t){var n;if(n=t[Rt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Rt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=X_(t);t!==null;){if(a=t[Rt])return a;t=X_(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Rt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Se(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Ye]=!0}function In(t){t[Ve]=void 0}var Na=new Set,Xe={};function un(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},ns={};function na(t){return ie.call(ns,t)?!0:ie.call(Cn,t)?!1:wn.test(t)?ns[t]=!0:(Cn[t]=!0,!1)}var Ue=!1;function fm(){var t=Ue;return Ue=!1,t}function zl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function hm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function xx(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function jc(t){if(!t._valueTracker){var n=hm(t)?"checked":"value";t._valueTracker=xx(t,n,""+t[n])}}function dm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=hm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Sx=/[\n"\\]/g;function ci(t){return t.replace(Sx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Zc(t,n,a,r,u,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Kc(t,ti(t.value)):Kc(t,ti(n)):a!=null?Kc(t,ti(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ti(E):t.removeAttribute("name")}function pm(t,n,a,r,u,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){jc(t);return}a=a!=null?""+ti(a):"",n=n!=null?""+ti(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),jc(t)}function Kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function is(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ti(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function mm(t,n,a){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ti(a):""}function gm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ti(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),jc(t)}function as(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Mx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _m(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Mx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function vm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(_m(t,u,r),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&_m(t,c,n[c])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ex=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return Tx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var Jc=null;function $c(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rs=null,ss=null;function ym(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(Zc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Ut]||null;if(!u)throw Error(s(90));Zc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&dm(r)}break t;case"textarea":mm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&is(t,!!a.multiple,n,!1)}}}var tf=!1;function xm(t,n,a){if(tf)return t(n,a);tf=!0;try{var r=t(n);return r}finally{if(tf=!1,(rs!==null||ss!==null)&&(Iu(),rs&&(n=rs,t=ss,ss=rs=null,ym(n),t)))for(n=0;n<t.length;n++)ym(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ut]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ef=!1;if(aa)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){ef=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{ef=!1}var La=null,nf=null,Bl=null;function Sm(){if(Bl)return Bl;var t,n=nf,a=n.length,r,u="value"in La?La.value:La.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===u[c-r];r++);return Bl=u.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Mm(){return!1}function Gn(t){function n(a,r,u,c,g){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Hl:Mm,this.isPropagationStopped=Mm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Gn(Oa),To=O({},Oa,{view:0,detail:0}),bx=Gn(To),af,rf,bo,Vl=O({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:of,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(af=t.screenX-bo.screenX,rf=t.screenY-bo.screenY):rf=af=0,bo=t),af)},movementY:function(t){return"movementY"in t?t.movementY:rf}}),Em=Gn(Vl),Ax=O({},Vl,{dataTransfer:0}),Rx=Gn(Ax),wx=O({},To,{relatedTarget:0}),sf=Gn(wx),Cx=O({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Dx=Gn(Cx),Ux=O({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Nx=Gn(Ux),Lx=O({},Oa,{data:0}),Tm=Gn(Lx),Ox={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Px={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ix(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Px[t])?!!n[t]:!1}function of(){return Ix}var Bx=O({},To,{key:function(t){if(t.key){var n=Ox[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?zx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:of,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fx=Gn(Bx),Hx=O({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bm=Gn(Hx),Gx=O({},Oa,{submitter:0}),Vx=Gn(Gx),Xx=O({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:of}),kx=Gn(Xx),Yx=O({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),qx=Gn(Yx),Wx=O({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jx=Gn(Wx),Zx=O({},Oa,{newState:0,oldState:0,source:0}),Kx=Gn(Zx),Qx=[9,13,27,32],lf=aa&&"CompositionEvent"in window,Ao=null;aa&&"documentMode"in document&&(Ao=document.documentMode);var Jx=aa&&"TextEvent"in window&&!Ao,Am=aa&&(!lf||Ao&&8<Ao&&11>=Ao),Rm=" ",wm=!1;function Cm(t,n){switch(t){case"keyup":return Qx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var os=!1;function $x(t,n){switch(t){case"compositionend":return Dm(n);case"keypress":return n.which!==32?null:(wm=!0,Rm);case"textInput":return t=n.data,t===Rm&&wm?null:t;default:return null}}function tS(t,n){if(os)return t==="compositionend"||!lf&&Cm(t,n)?(t=Sm(),Bl=nf=La=null,os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Am&&n.locale!=="ko"?null:n.data;default:return null}}var eS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!eS[t.type]:n==="textarea"}function Nm(t,n,a,r){rs?ss?ss.push(r):ss=[r]:rs=r,n=Xu(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ro=null,wo=null;function nS(t){y_(t,0)}function Xl(t){var n=Se(t);if(dm(n))return t}function Lm(t,n){if(t==="change")return n}var Om=!1;if(aa){var uf;if(aa){var cf="oninput"in document;if(!cf){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),cf=typeof zm.oninput=="function"}uf=cf}else uf=!1;Om=uf&&(!document.documentMode||9<document.documentMode)}function Pm(){Ro&&(Ro.detachEvent("onpropertychange",Im),wo=Ro=null)}function Im(t){if(t.propertyName==="value"&&Xl(wo)){var n=[];Nm(n,wo,t,$c(t)),xm(nS,n)}}function iS(t,n,a){t==="focusin"?(Pm(),Ro=n,wo=a,Ro.attachEvent("onpropertychange",Im)):t==="focusout"&&Pm()}function aS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(wo)}function rS(t,n){if(t==="click")return Xl(n)}function sS(t,n){if(t==="input"||t==="change")return Xl(n)}function oS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:oS;function Co(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ie.call(n,u)||!ei(t[u],n[u]))return!1}return!0}function ff(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Bm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Fm(t,n){var a=Bm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Bm(a)}}function Hm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Hm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ff(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ff(t.document)}return n}function hf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var lS=aa&&"documentMode"in document&&11>=document.documentMode,ls=null,df=null,Do=null,pf=!1;function Vm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;pf||ls==null||ls!==ff(r)||(r=ls,"selectionStart"in r&&hf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Do&&Co(Do,r)||(Do=r,r=Xu(df,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ls)))}function Mr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var us={animationend:Mr("Animation","AnimationEnd"),animationiteration:Mr("Animation","AnimationIteration"),animationstart:Mr("Animation","AnimationStart"),transitionrun:Mr("Transition","TransitionRun"),transitionstart:Mr("Transition","TransitionStart"),transitioncancel:Mr("Transition","TransitionCancel"),transitionend:Mr("Transition","TransitionEnd")},mf={},Xm={};aa&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete us.animationend.animation,delete us.animationiteration.animation,delete us.animationstart.animation),"TransitionEvent"in window||delete us.transitionend.transition);function Er(t){if(mf[t])return mf[t];if(!us[t])return t;var n=us[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xm)return mf[t]=n[a];return t}var km=Er("animationend"),Ym=Er("animationiteration"),qm=Er("animationstart"),uS=Er("transitionrun"),cS=Er("transitionstart"),fS=Er("transitioncancel"),Wm=Er("transitionend"),jm=new Map,gf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gf.push("scrollEnd");function Ti(t,n){jm.set(t,n),un(n,[t])}var hS=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=hS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Cs;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function sa(t,n){return t=Zm(t),n=Zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fi=[],cs=0,_f=0;function Yl(){for(var t=cs,n=_f=cs=0;n<t;){var a=fi[n];fi[n++]=null;var r=fi[n];fi[n++]=null;var u=fi[n];fi[n++]=null;var c=fi[n];if(fi[n++]=null,r!==null&&u!==null){var g=r.pending;g===null?u.next=u:(u.next=g.next,g.next=u),r.pending=u}c!==0&&Km(a,u,c)}}function ql(t,n,a,r){fi[cs++]=t,fi[cs++]=n,fi[cs++]=a,fi[cs++]=r,_f|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function vf(t,n,a,r){return ql(t,n,a,r),Wl(t)}function Tr(t,n){return ql(t,null,null,n),Wl(t)}function Km(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Pn(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function Wl(t){if(50<Jo)throw Jo=0,Pu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var fs={};function dS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,r){return new dS(t,n,a,r)}function yf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Qm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,u,c){var g=0;if(r=t,typeof r=="function")yf(r)&&(g=1);else if(typeof r=="string")g=GM(t,a,he.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ft:return t=jn(31,a,n,u),t.elementType=Ft,t.lanes=c,t;case F:return br(a.children,u,c,n);case st:g=8,u|=24;break;case at:return t=jn(12,a,n,u|2),t.elementType=at,t.lanes=c,t;case rt:return t=jn(13,a,n,u),t.elementType=rt,t.lanes=c,t;case K:return t=jn(19,a,n,u),t.elementType=K,t.lanes=c,t;case Yt:case C:return t=u|32,t=jn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:g=10;break t;case ht:g=9;break t;case X:g=11;break t;case xt:g=14;break t;case St:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=jn(g,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function br(t,n,a,r){return t=jn(7,t,r,n),t.lanes=a,t}function xf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function Jm(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Sf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var $m=new WeakMap;function hi(t,n){if(typeof t=="object"&&t!==null){var a=$m.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},$m.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var hs=[],ds=0,Zl=null,Uo=0,di=[],pi=0,za=null,Bi=1,Fi="";function la(t,n){hs[ds++]=Uo,hs[ds++]=Zl,Zl=t,Uo=n}function tg(t,n,a){di[pi++]=Bi,di[pi++]=Fi,di[pi++]=za,za=t;var r=Bi;t=Fi;var u=32-Pn(r)-1;r&=~(1<<u),a+=1;var c=32-Pn(n)+u;if(30<c){var g=u-u%5;c=(r&(1<<g)-1).toString(32),r>>=g,u-=g,Bi=1<<32-Pn(n)+u|a<<u|r,Fi=c+t}else Bi=1<<c|a<<u|r,Fi=t}function Kl(t){t.return!==null&&(la(t,1),tg(t,1,0))}function Mf(t){for(;t===Zl;)Zl=hs[--ds],hs[ds]=null,Uo=hs[--ds],hs[ds]=null;for(;t===za;)za=di[--pi],di[pi]=null,Fi=di[--pi],di[pi]=null,Bi=di[--pi],di[pi]=null}function eg(t,n){di[pi++]=Bi,di[pi++]=Fi,di[pi++]=za,Bi=n.id,Fi=n.overflow,za=t}var En=null,qe=null,pe=!1,Pa=null,mi=!1,Ef=Error(s(519));function Ia(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(hi(n,t)),Ef}function ng(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Rt]=t,n[Ut]=r,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)xe(tl[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),pm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),gm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||E_(n.textContent,a)?(r.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),r.onScroll!=null&&xe("scroll",n),r.onScrollEnd!=null&&xe("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Ia(t,!0)}function Ql(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:En=En.return}}function ps(t){if(t!==En)return!1;if(!pe)return Ql(t),pe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||$h(t.type,t.memoizedProps)),a=!a),a&&qe&&Ia(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=V_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=V_(t)}else n===27?(n=qe,$a(t.type)?(t=ld,ld=null,qe=t):qe=n):qe=En?_i(t.stateNode.nextSibling):null;return!0}function Ar(){qe=En=null,pe=!1}function Tf(){var t=Pa;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Pa=null),t}function No(t){Pa===null?Pa=[t]:Pa.push(t)}var bf=te(null),Rr=null,ua=null;function Ba(t,n,a){At(bf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=bf.current,Wt(bf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Af(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var L=0;L<n.length;L++)if(E.context===n[L]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Jl(c.return,a,t),r||(g=null);break t}c=E.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Jl(g,a,t),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),Jl(u.return,a,t),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===t){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function wr(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=u.type;ei(u.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(g=u.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Fs):t=[Fs])}u=u.return}return t!==null&&Af(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Cr(t){Rr=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Dn(t){return ig(Rr,t)}function tu(t,n){return Rr===null&&Cr(t),ig(t,n)}function ig(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var pS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},mS=o.unstable_scheduleCallback,gS=o.unstable_NormalPriority,cn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rf(){return{controller:new pS,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&mS(gS,function(){t.controller.abort()})}function ag(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Oo=null;function _S(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,wf=0,Dr=0,ms=null;function vS(t,n){if(zo===null){var a=zo=[];wf=0,Dr=kh(),ms={status:"pending",value:void 0,then:function(r){a.push(r)}}}return wf++,n.then(rg,rg),n}function rg(){if(--wf===0&&(Oo=null,zo!==null)){ms!==null&&(ms.status="fulfilled");var t=zo;zo=null,Dr=0,ms=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function yS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var sg=bt.S;bt.S=function(t,n){if(J0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&vS(t,n),Oo!==null)for(var a=Ls;a!==null;)ag(a,Oo),a=a.next;if(a=t.types,a!==null){for(var r=Ls;r!==null;)ag(r,a),r=r.next;if(Dr!==0){r=Oo,r===null&&(r=Oo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}sg!==null&&sg(t,n)};var Ur=te(null);function Cf(){var t=Ur.current;return t!==null?t:ke.pooledCache}function eu(t,n){n===null?At(Ur,Ur.current):At(Ur,n.pool)}function og(){var t=Cf();return t===null?null:{parent:cn._currentValue,pool:t}}var gs=Error(s(460)),Df=Error(s(474)),nu=Error(s(542)),iu={then:function(){}};function lg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ug(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,fg(t),t}throw Lr=n,gs}}function Nr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Lr=a,gs):a}}var Lr=null;function cg(){if(Lr===null)throw Error(s(459));var t=Lr;return Lr=null,t}function fg(t){if(t===gs||t===nu)throw Error(s(483))}var _s=null,Po=0;function au(t){var n=Po;return Po+=1,_s===null&&(_s=[]),ug(_s,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ru(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function hg(t){function n(q,B){if(t){var J=q.deletions;J===null?(q.deletions=[B],q.flags|=16):J.push(B)}}function a(q,B){if(!t)return null;for(;B!==null;)n(q,B),B=B.sibling;return null}function r(q){for(var B=new Map;q!==null;)q.key===null?B.set(q.index,q):B.set(q.key,q),q=q.sibling;return B}function u(q,B){return q=oa(q,B),q.index=0,q.sibling=null,q}function c(q,B,J){return q.index=J,t?(J=q.alternate,J!==null?(J=J.index,J<B?(q.flags|=2,B):J):(q.flags|=134217730,B)):(q.flags|=1048576,B)}function g(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function E(q,B,J,ft){return B===null||B.tag!==6?(B=xf(J,q.mode,ft),B.return=q,B):(B=u(B,J),B.return=q,B)}function L(q,B,J,ft){var Ht=J.type;return Ht===F?(q=it(q,B,J.props.children,ft,J.key),Fa(q,J),q):B!==null&&(B.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Nr(Ht)===B.type)?(B=u(B,J.props),Fa(B,J),B.return=q,B):(B=jl(J.type,J.key,J.props,null,q.mode,ft),Fa(B,J),B.return=q,B)}function W(q,B,J,ft){return B===null||B.tag!==4||B.stateNode.containerInfo!==J.containerInfo||B.stateNode.implementation!==J.implementation?(B=Sf(J,q.mode,ft),B.return=q,B):(B=u(B,J.children||[]),B.return=q,B)}function it(q,B,J,ft,Ht){return B===null||B.tag!==7?(B=br(J,q.mode,ft,Ht),B.return=q,B):(B=u(B,J),B.return=q,B)}function dt(q,B,J){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=xf(""+B,q.mode,J),B.return=q,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case D:return J=jl(B.type,B.key,B.props,null,q.mode,J),Fa(J,B),J.return=q,J;case w:return B=Sf(B,q.mode,J),B.return=q,B;case St:return B=Nr(B),dt(q,B,J)}if(Ct(B)||et(B))return B=br(B,q.mode,J,null),B.return=q,B;if(typeof B.then=="function")return dt(q,au(B),J);if(B.$$typeof===ct)return dt(q,tu(q,B),J);ru(q,B)}return null}function k(q,B,J,ft){var Ht=B!==null?B.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:E(q,B,""+J,ft);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===Ht?L(q,B,J,ft):null;case w:return J.key===Ht?W(q,B,J,ft):null;case St:return J=Nr(J),k(q,B,J,ft)}if(Ct(J)||et(J))return Ht!==null?null:it(q,B,J,ft,null);if(typeof J.then=="function")return k(q,B,au(J),ft);if(J.$$typeof===ct)return k(q,B,tu(q,J),ft);ru(q,J)}return null}function $(q,B,J,ft,Ht){if(typeof ft=="string"&&ft!==""||typeof ft=="number"||typeof ft=="bigint")return q=q.get(J)||null,E(B,q,""+ft,Ht);if(typeof ft=="object"&&ft!==null){switch(ft.$$typeof){case D:return q=q.get(ft.key===null?J:ft.key)||null,L(B,q,ft,Ht);case w:return q=q.get(ft.key===null?J:ft.key)||null,W(B,q,ft,Ht);case St:return ft=Nr(ft),$(q,B,J,ft,Ht)}if(Ct(ft)||et(ft))return q=q.get(J)||null,it(B,q,ft,Ht,null);if(typeof ft.then=="function")return $(q,B,J,au(ft),Ht);if(ft.$$typeof===ct)return $(q,B,J,tu(B,ft),Ht);ru(B,ft)}return null}function Dt(q,B,J,ft){for(var Ht=null,Ee=null,Qt=B,ne=B=0,dn=null;Qt!==null&&ne<J.length;ne++){Qt.index>ne?(dn=Qt,Qt=null):dn=Qt.sibling;var Re=k(q,Qt,J[ne],ft);if(Re===null){Qt===null&&(Qt=dn);break}t&&Qt&&Re.alternate===null&&n(q,Qt),B=c(Re,B,ne),Ee===null?Ht=Re:Ee.sibling=Re,Ee=Re,Qt=dn}if(ne===J.length)return a(q,Qt),pe&&la(q,ne),Ht;if(Qt===null){for(;ne<J.length;ne++)Qt=dt(q,J[ne],ft),Qt!==null&&(B=c(Qt,B,ne),Ee===null?Ht=Qt:Ee.sibling=Qt,Ee=Qt);return pe&&la(q,ne),Ht}for(Qt=r(Qt);ne<J.length;ne++)dn=$(Qt,q,ne,J[ne],ft),dn!==null&&(t&&(Re=dn.alternate,Re!==null&&Qt.delete(Re.key===null?ne:Re.key)),B=c(dn,B,ne),Ee===null?Ht=dn:Ee.sibling=dn,Ee=dn);return t&&Qt.forEach(function(ar){return n(q,ar)}),pe&&la(q,ne),Ht}function qt(q,B,J,ft){if(J==null)throw Error(s(151));for(var Ht=null,Ee=null,Qt=B,ne=B=0,dn=null,Re=J.next();Qt!==null&&!Re.done;ne++,Re=J.next()){Qt.index>ne?(dn=Qt,Qt=null):dn=Qt.sibling;var ar=k(q,Qt,Re.value,ft);if(ar===null){Qt===null&&(Qt=dn);break}t&&Qt&&ar.alternate===null&&n(q,Qt),B=c(ar,B,ne),Ee===null?Ht=ar:Ee.sibling=ar,Ee=ar,Qt=dn}if(Re.done)return a(q,Qt),pe&&la(q,ne),Ht;if(Qt===null){for(;!Re.done;ne++,Re=J.next())Re=dt(q,Re.value,ft),Re!==null&&(B=c(Re,B,ne),Ee===null?Ht=Re:Ee.sibling=Re,Ee=Re);return pe&&la(q,ne),Ht}for(Qt=r(Qt);!Re.done;ne++,Re=J.next())Re=$(Qt,q,ne,Re.value,ft),Re!==null&&(t&&(dn=Re.alternate,dn!==null&&Qt.delete(dn.key===null?ne:dn.key)),B=c(Re,B,ne),Ee===null?Ht=Re:Ee.sibling=Re,Ee=Re);return t&&Qt.forEach(function($M){return n(q,$M)}),pe&&la(q,ne),Ht}function ce(q,B,J,ft){if(typeof J=="object"&&J!==null&&J.type===F&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:t:{for(var Ht=J.key;B!==null;){if(B.key===Ht){if(Ht=J.type,Ht===F){if(B.tag===7){a(q,B.sibling),ft=u(B,J.props.children),Fa(ft,J),ft.return=q,q=ft;break t}}else if(B.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Nr(Ht)===B.type){a(q,B.sibling),ft=u(B,J.props),Fa(ft,J),ft.return=q,q=ft;break t}a(q,B);break}else n(q,B);B=B.sibling}J.type===F?(ft=br(J.props.children,q.mode,ft,J.key),Fa(ft,J),ft.return=q,q=ft):(ft=jl(J.type,J.key,J.props,null,q.mode,ft),Fa(ft,J),ft.return=q,q=ft)}return g(q);case w:t:{for(Ht=J.key;B!==null;){if(B.key===Ht)if(B.tag===4&&B.stateNode.containerInfo===J.containerInfo&&B.stateNode.implementation===J.implementation){a(q,B.sibling),ft=u(B,J.children||[]),ft.return=q,q=ft;break t}else{a(q,B);break}else n(q,B);B=B.sibling}ft=Sf(J,q.mode,ft),ft.return=q,q=ft}return g(q);case St:return J=Nr(J),ce(q,B,J,ft)}if(Ct(J))return Dt(q,B,J,ft);if(et(J)){if(Ht=et(J),typeof Ht!="function")throw Error(s(150));return J=Ht.call(J),qt(q,B,J,ft)}if(typeof J.then=="function")return ce(q,B,au(J),ft);if(J.$$typeof===ct)return ce(q,B,tu(q,J),ft);ru(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,B!==null&&B.tag===6?(a(q,B.sibling),ft=u(B,J),ft.return=q,q=ft):(a(q,B),ft=xf(J,q.mode,ft),ft.return=q,q=ft),g(q)):a(q,B)}return function(q,B,J,ft){try{Po=0;var Ht=ce(q,B,J,ft);return _s=null,Ht}catch(Qt){if(Qt===gs||Qt===nu)throw Qt;var Ee=jn(29,Qt,null,q.mode);return Ee.lanes=ft,Ee.return=q,Ee}finally{}}}var Or=hg(!0),dg=hg(!1),Ha=!1;function Uf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Nf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Wl(t),Km(t,null,a),n}return ql(t,r,n,a),Wl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}function Lf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Of=!1;function Bo(){if(Of){var t=ms;if(t!==null)throw t}}function Fo(t,n,a,r){Of=!1;var u=t.updateQueue;Ha=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var L=E,W=L.next;L.next=null,g===null?c=W:g.next=W,g=L;var it=t.alternate;it!==null&&(it=it.updateQueue,E=it.lastBaseUpdate,E!==g&&(E===null?it.firstBaseUpdate=W:E.next=W,it.lastBaseUpdate=L))}if(c!==null){var dt=u.baseState;g=0,it=W=L=null,E=c;do{var k=E.lane&-536870913,$=k!==E.lane;if($?(Me&k)===k:(r&k)===k){k!==0&&k===Dr&&(Of=!0),it!==null&&(it=it.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,qt=E;k=n;var ce=a;switch(qt.tag){case 1:if(Dt=qt.payload,typeof Dt=="function"){dt=Dt.call(ce,dt,k);break t}dt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=qt.payload,k=typeof Dt=="function"?Dt.call(ce,dt,k):Dt,k==null)break t;dt=O({},dt,k);break t;case 2:Ha=!0}}k=E.callback,k!==null&&(t.flags|=64,$&&(t.flags|=8192),$=u.callbacks,$===null?u.callbacks=[k]:$.push(k))}else $={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},it===null?(W=it=$,L=dt):it=it.next=$,g|=k;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;$=E,E=$.next,$.next=null,u.lastBaseUpdate=$,u.shared.pending=null}}while(!0);it===null&&(L=dt),u.baseState=L,u.firstBaseUpdate=W,u.lastBaseUpdate=it,c===null&&(u.shared.lanes=0),Za|=g,t.lanes=g,t.memoizedState=dt}}function pg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function mg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)pg(a[t],n)}var Xa=te(null),su=te(0);function gg(t,n){t=ma,At(su,t),At(Xa,n),ma=t|n.baseLanes}function zf(){At(su,ma),At(Xa,Xa.current)}function Pf(){ma=su.current,Wt(Xa),Wt(su)}var Un=te(null),Bn=null;function ka(t){var n=t.alternate;At(Nn,Nn.current&1),At(Un,t),Bn===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Bn=t)}function If(t){At(Nn,Nn.current),At(Un,t),Bn===null&&(Bn=t)}function _g(t){t.tag===22?(At(Nn,Nn.current),At(Un,t),Bn===null&&(Bn=t)):Ya()}function Ya(){At(Nn,Nn.current),At(Un,Un.current)}function ni(t){Wt(Un),Bn===t&&(Bn=null),Wt(Nn)}var Nn=te(0);function Ho(t,n){At(Un,Un.current),At(Nn,n)}function Bf(t){Wt(Nn),Wt(Un),Bn===t&&(Bn=null)}function ou(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sd(a)||od(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,ue=null,Fe=null,fn=null,lu=!1,vs=!1,zr=!1,uu=0,Go=0,ys=null,xS=0;function an(){throw Error(s(321))}function Ff(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ei(t[a],n[a]))return!1;return!0}function Hf(t,n,a,r,u,c){return fa=c,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?t0:e0,zr=!1,c=a(r,u),zr=!1,vs&&(c=yg(n,a,r,u)),vg(t),c}function vg(t){bt.H=gu;var n=Fe!==null&&Fe.next!==null;if(fa=0,fn=Fe=ue=null,lu=!1,Go=0,ys=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&$l(t)&&(hn=!0))}function yg(t,n,a,r){ue=t;var u=0;do{if(vs&&(ys=null),Go=0,vs=!1,25<=u)throw Error(s(301));if(u+=1,fn=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}bt.H=wS,c=n(a,r)}while(vs);return c}function SS(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Gf(){var t=uu!==0;return uu=0,t}function Vf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Xf(t){if(lu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lu=!1}fa=0,fn=Fe=ue=null,vs=!1,Go=uu=0,ys=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ue.memoizedState=fn=t:fn=fn.next=t,fn}function on(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=fn===null?ue.memoizedState:fn.next;if(n!==null)fn=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},fn===null?ue.memoizedState=fn=t:fn=fn.next=t}return fn}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,ys===null&&(ys=[]),t=ug(ys,t,n),n=ue,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?t0:e0),t}function fu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===j)return;if(t.$$typeof===ct)return Dn(t)}throw Error(s(438,String(t)))}function kf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cu(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Kt;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=on();return Yf(n,Fe,t)}function Yf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=g=null,L=null,W=n,it=!1;do{var dt=W.lane&-536870913;if(dt!==W.lane?(Me&dt)===dt:(fa&dt)===dt){var k=W.revertLane;if(k===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),dt===Dr&&(it=!0);else if((fa&k)===k){W=W.next,k===Dr&&(it=!0);continue}else dt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},L===null?(E=L=dt,g=c):L=L.next=dt,ue.lanes|=k,Za|=k;dt=W.action,zr&&a(c,dt),c=W.hasEagerState?W.eagerState:a(c,dt)}else k={lane:dt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},L===null?(E=L=k,g=c):L=L.next=k,ue.lanes|=dt,Za|=dt;W=W.next}while(W!==null&&W!==n);if(L===null?g=c:L.next=E,!ei(c,t.memoizedState)&&(hn=!0,it&&(a=ms,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=L,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function qf(t){var n=on(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=t(c,g.action),g=g.next;while(g!==u);ei(c,n.memoizedState)||(hn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function xg(t,n,a){var r=ue,u=on(),c=pe;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ei((Fe||u).memoizedState,a);if(g&&(u.memoizedState=a,hn=!0),u=u.queue,Zf(Eg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||g||fn!==null&&(fn.memoizedState.tag&1)!==0,xs(t?9:8,{destroy:void 0},Mg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(fa&127)!==0||Sg(r,n,a)}return a}function Sg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=cu(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Mg(t,n,a,r){n.value=a,n.getSnapshot=r,Tg(n)&&bg(t)}function Eg(t,n,a){return a(function(){Tg(n)&&bg(t)})}function Tg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ei(t,a)}catch{return!0}}function bg(t){var n=Tr(t,2);n!==null&&Jn(n,t,2)}function Wf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),zr){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function Ag(t,n,a,r){return t.baseState=a,Yf(t,Fe,typeof r=="function"?r:ha)}function MS(t,n,a,r,u){if(mu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};bt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Rg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Rg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=bt.T,g={};g.types=c!==null?c.types:null,bt.T=g;try{var E=a(u,r),L=bt.S;L!==null&&L(g,E),wg(t,n,E)}catch(W){jf(t,n,W)}finally{c!==null&&g.types!==null&&(c.types=g.types),bt.T=c}}else try{c=a(u,r),wg(t,n,c)}catch(W){jf(t,n,W)}}function wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Cg(t,n,r)},function(r){return jf(t,n,r)}):Cg(t,n,a)}function Cg(t,n,a){n.status="fulfilled",n.value=a,Dg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Rg(t,a)))}function jf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Dg(n),n=n.next;while(n!==r)}t.action=null}function Dg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ug(t,n){return n}function Ng(t,n){if(pe){var a=ke.formState;if(a!==null){t:{var r=ue;if(pe){if(qe){e:{for(var u=qe,c=mi;u.nodeType!==8;){if(!c){u=null;break e}if(u=_i(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){qe=_i(u.nextSibling),r=u.data==="F!";break t}}Ia(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ug,lastRenderedState:n},a.queue=r,a=Qg.bind(null,ue,r),r.dispatch=a,r=Wf(!1),c=th.bind(null,ue,!1,r.queue),r=Vn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=MS.bind(null,ue,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Lg(t){var n=on();return Og(n,Fe,t)}function Og(t,n,a){if(n=Yf(t,n,Ug)[0],t=hu(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vo(n)}catch(g){throw g===gs?nu:g}else r=n;n=on();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,xs(9,{destroy:void 0},ES.bind(null,u,a),null)),[r,c,t]}function ES(t,n){t.action=n}function zg(t){var n=on(),a=Fe;if(a!==null)return Og(n,a,t);on(),n=n.memoizedState,a=on();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function xs(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=cu(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Pg(){return on().memoizedState}function du(t,n,a,r){var u=Vn();ue.flags|=t,u.memoizedState=xs(1|n,{destroy:void 0},a,r===void 0?null:r)}function pu(t,n,a,r){var u=on();r=r===void 0?null:r;var c=u.memoizedState.inst;Fe!==null&&r!==null&&Ff(r,Fe.memoizedState.deps)?u.memoizedState=xs(n,c,a,r):(ue.flags|=t,u.memoizedState=xs(1|n,c,a,r))}function Ig(t,n){du(8390656,8,t,n)}function Zf(t,n){pu(2048,8,t,n)}function TS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=cu(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Bg(t){var n=on().memoizedState;return TS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return pu(4,2,t,n)}function Hg(t,n){return pu(4,4,t,n)}function Gg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Vg(t,n,a){a=a!=null?a.concat([t]):null,pu(4,4,Gg.bind(null,n,t),a)}function Kf(){}function Xg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Ff(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function kg(t,n){var a=on();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Ff(n,r[1]))return r[0];if(r=t(),zr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Qf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=t_(),ue.lanes|=t,Za|=t,a)}function Yg(t,n,a,r){return ei(a,n)?a:Xa.current!==null?(t=Qf(t,a,r),ei(t,n)||(hn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Me&261930)===0?(hn=!0,t.memoizedState=a):(t=t_(),ue.lanes|=t,Za|=t,n)}function qg(t,n,a,r,u){var c=Bt.p;Bt.p=c!==0&&8>c?c:8;var g=bt.T,E={};E.types=g!==null?g.types:null,bt.T=E,th(t,!1,n,a);try{var L=u(),W=bt.S;if(W!==null&&W(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var it=yS(L,r);Xo(t,n,it,si(t))}else Xo(t,n,r,si(t))}catch(dt){Xo(t,n,{then:function(){},status:"rejected",reason:dt},si())}finally{Bt.p=c,g!==null&&E.types!==null&&(g.types=E.types),bt.T=g}}function bS(){}function Jf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=Wg(t).queue;qg(t,u,n,re,a===null?bS:function(){return jg(t),a(r)})}function Wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function jg(t){var n=Wg(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},si())}function $f(){return Dn(Fs)}function Zg(){return on().memoizedState}function Kg(){return on().memoizedState}function AS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ga(a);var r=Va(n,t,a);r!==null&&(Jn(r,n,a),Io(r,n,a)),n={cache:Rf()},t.payload=n;return}n=n.return}}function RS(t,n,a){var r=si();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)?Jg(n,a):(a=vf(t,n,a,r),a!==null&&(Jn(a,t,r),$g(a,n,r)))}function Qg(t,n,a){var r=si();Xo(t,n,a,r)}function Xo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mu(t))Jg(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,E=c(g,a);if(u.hasEagerState=!0,u.eagerState=E,ei(E,g))return ql(t,n,u,0),ke===null&&Yl(),!1}catch{}finally{}if(a=vf(t,n,u,r),a!==null)return Jn(a,t,r),$g(a,n,r),!0}return!1}function th(t,n,a,r){if(r={lane:2,revertLane:kh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(n)throw Error(s(479))}else n=vf(t,a,r,2),n!==null&&Jn(n,t,2)}function mu(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function Jg(t,n){vs=lu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function $g(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}var gu={readContext:Dn,use:fu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},t0={readContext:Dn,use:fu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Dn,useEffect:Ig,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,du(4194308,4,Gg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return du(4194308,4,t,n)},useInsertionEffect:function(t,n){du(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(zr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var u=a(n);if(zr){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=RS.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Wf(t);var n=t.queue,a=Qg.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Kf,useDeferredValue:function(t,n){var a=Vn();return Qf(a,t,n)},useTransition:function(){var t=Wf(!1);return t=qg.bind(null,ue,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ue,u=Vn();if(pe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Me&127)!==0||Sg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Ig(Eg.bind(null,r,c,t),[t]),r.flags|=2048,xs(9,{destroy:void 0},Mg.bind(null,r,c,a,n),null),a},useId:function(){var t=Vn(),n=ke.identifierPrefix;if(pe){var a=Fi,r=Bi;a=(r&~(1<<32-Pn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=xS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:$f,useFormState:Ng,useActionState:Ng,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=th.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return Vn().memoizedState=AS.bind(null,ue)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},e0={readContext:Dn,use:fu,useCallback:Xg,useContext:Dn,useEffect:Zf,useImperativeHandle:Vg,useInsertionEffect:Fg,useLayoutEffect:Hg,useMemo:kg,useReducer:hu,useRef:Pg,useState:function(){return hu(ha)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=on();return Yg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=hu(ha)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:xg,useId:Zg,useHostTransitionStatus:$f,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=on();return Ag(a,Fe,t,n)},useMemoCache:kf,useCacheRefresh:Kg,useEffectEvent:Bg},wS={readContext:Dn,use:fu,useCallback:Xg,useContext:Dn,useEffect:Zf,useImperativeHandle:Vg,useInsertionEffect:Fg,useLayoutEffect:Hg,useMemo:kg,useReducer:qf,useRef:Pg,useState:function(){return qf(ha)},useDebugValue:Kf,useDeferredValue:function(t,n){var a=on();return Fe===null?Qf(a,t,n):Yg(a,Fe.memoizedState,t,n)},useTransition:function(){var t=qf(ha)[0],n=on().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:xg,useId:Zg,useHostTransitionStatus:$f,useFormState:zg,useActionState:zg,useOptimistic:function(t,n){var a=on();return Fe!==null?Ag(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:Kg,useEffectEvent:Bg};function eh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var nh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=si(),u=Ga(r);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&(Jn(n,t,r),Io(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=si(),u=Ga(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&(Jn(n,t,r),Io(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&(Jn(n,t,a),Io(n,t,a))}};function n0(t,n,a,r,u,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(u,c):!0}function i0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&nh.enqueueReplaceState(n,n.state,null)}function Pr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function a0(t){kl(t)}function r0(t){console.error(t)}function s0(t){kl(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function o0(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ih(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function l0(t){return t=Ga(t),t.tag=3,t}function u0(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){o0(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){o0(n,a,r),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function CS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&wr(n,a,u,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Bu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Gh(t,r,u)),!1;case 22:return a.flags|=65536,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Gh(t,r,u)),!1}throw Error(s(435,a.tag))}return Gh(t,r,u),Bu(),!1}if(pe)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Ef&&(t=Error(s(422),{cause:r}),No(hi(t,a)))):(r!==Ef&&(n=Error(s(423),{cause:r}),No(hi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=hi(r,a),u=ih(t.stateNode,r,u),Lf(t,u),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=hi(c,a),Qo===null?Qo=[c]:Qo.push(c),rn!==4&&(rn=2),n===null)return!0;r=hi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ih(a.stateNode,r,t),Lf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=l0(u),u0(u,t,a,r),Lf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ah=Error(s(461)),hn=!1;function gn(t,n,a,r){n.child=t===null?dg(n,null,a,r):Or(n,t.child,a,r)}function c0(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Cr(n),r=Hf(t,n,a,g,c,u),E=Gf(),t!==null&&!hn?(Vf(t,n,u),da(t,n,u)):(pe&&E&&Kl(n),n.flags|=1,gn(t,n,r,u),n.child)}function f0(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!yf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,h0(t,n,c,r,u)):(t=jl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!hh(t,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(c,r),t.ref=n.ref,t.return=n,n.child=t}function h0(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Co(c,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=c,hh(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,da(t,n,u)}return rh(t,n,a,r,u)}function d0(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return p0(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,c!==null?c.cachePool:null),c!==null?gg(n,c):zf(),_g(n);else return r=n.lanes=536870912,p0(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(eu(n,c.cachePool),gg(n,c),Ya(),n.memoizedState=null):(t!==null&&eu(n,null),zf(),Ya());return gn(t,n,u,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function p0(t,n,a,r,u){var c=Cf();return c=c===null?null:{parent:cn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&eu(n,null),zf(),_g(n),t!==null&&wr(t,n,r,!0),n.childLanes=u,null}function vu(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function m0(t,n,a){return Or(n,t.child,null,a),t=vu(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function DS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(r.mode==="hidden")return t=vu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(If(n),(t=qe)?(t=G_(t,mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,En=n,qe=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return vu(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(If(n),u)if(n.flags&256)n.flags&=-257,n=m0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||wr(t,n,a,!1),u=(a&t.childLanes)!==0,hn||u){if(Xa.current===null){if(r=ke,r!==null&&(g=Z(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Tr(t,g),Jn(r,t,g),ah;Bu()}n=m0(t,n,a)}else t=c.treeContext,qe=_i(g.nextSibling),En=n,pe=!0,Pa=null,mi=!1,t!==null&&eg(n,t),n=vu(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ss(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function rh(t,n,a,r,u){return Cr(n),a=Hf(t,n,a,r,void 0,u),r=Gf(),t!==null&&!hn?(Vf(t,n,u),da(t,n,u)):(pe&&r&&Kl(n),n.flags|=1,gn(t,n,a,u),n.child)}function g0(t,n,a,r,u,c){return Cr(n),n.updateQueue=null,a=yg(n,r,a,u),vg(t),r=Gf(),t!==null&&!hn?(Vf(t,n,c),da(t,n,c)):(pe&&r&&Kl(n),n.flags|=1,gn(t,n,a,c),n.child)}function _0(t,n,a,r,u){if(Cr(n),n.stateNode===null){var c=fs,g=a.contextType;typeof g=="object"&&g!==null&&(c=Dn(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=nh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Uf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Dn(g):fs,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(eh(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&nh.enqueueReplaceState(c,c.state,null),Fo(n,r,c,u),Bo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,L=Pr(a,E);c.props=L;var W=c.context,it=a.contextType;g=fs,typeof it=="object"&&it!==null&&(g=Dn(it));var dt=a.getDerivedStateFromProps;it=typeof dt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||W!==g)&&i0(n,c,r,g),Ha=!1;var k=n.memoizedState;c.state=k,Fo(n,r,c,u),Bo(),W=n.memoizedState,E||k!==W||Ha?(typeof dt=="function"&&(eh(n,a,dt,r),W=n.memoizedState),(L=Ha||n0(n,a,L,r,k,W,g))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),c.props=r,c.state=W,c.context=g,r=L):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Nf(t,n),g=n.memoizedProps,it=Pr(a,g),c.props=it,dt=n.pendingProps,k=c.context,W=a.contextType,L=fs,typeof W=="object"&&W!==null&&(L=Dn(W)),E=a.getDerivedStateFromProps,(W=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==dt||k!==L)&&i0(n,c,r,L),Ha=!1,k=n.memoizedState,c.state=k,Fo(n,r,c,u),Bo();var $=n.memoizedState;g!==dt||k!==$||Ha||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof E=="function"&&(eh(n,a,E,r),$=n.memoizedState),(it=Ha||n0(n,a,it,r,k,$,L)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,L)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=$),c.props=r,c.state=$,c.context=L,r=it):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Ss(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Or(n,t.child,null,u),n.child=Or(n,null,a,u)):gn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=da(t,n,u),t}function v0(t,n,a,r){return Ar(),n.flags|=256,gn(t,n,a,r),n.child}var sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function oh(t){return{baseLanes:t,cachePool:og()}}function lh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function y0(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(u?ka(n):Ya(),(t=qe)?(t=G_(t,mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:za!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Jm(t),a.return=n,n.child=a,En=n,qe=null)):t=null,t===null)throw Ia(n);return od(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Ya(),u=n.mode,c=yu({mode:"hidden",children:c},u),r=br(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=oh(a),r.childLanes=lh(t,g,a),n.memoizedState=sh,ko(null,r)):(ka(n),uh(n,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return US(t,n,c,g,r,L,E,a)}return u?(Ya(),u=r.fallback,c=n.mode,E=t.child,L=E.sibling,r=oa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,L!==null?u=oa(L,u):(u=br(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ko(null,r),r=n.child,u=t.child.memoizedState,u===null?u=oh(a):(c=u.cachePool,c!==null?(E=cn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=og(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=lh(t,g,a),n.memoizedState=sh,ko(t.child,r)):(ka(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function uh(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return Or(n,t.child,null,a),t=uh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function US(t,n,a,r,u,c,g,E){if(a)return n.flags&256?(ka(n),n.flags&=-257,xu(t,n,E)):n.memoizedState!==null?(Ya(),n.child=t.child,n.flags|=128,null):(Ya(),c=u.fallback,g=n.mode,u=yu({mode:"visible",children:u.children},g),c=br(c,g,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Or(n,t.child,null,E),u=n.child,u.memoizedState=oh(E),u.childLanes=lh(t,r,E),n.memoizedState=sh,ko(null,u));if(ka(n),od(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,No({value:u,source:null,stack:null})),xu(t,n,E)}if(hn||wr(t,n,E,!1),r=(E&t.childLanes)!==0,hn||r){if(Xa.current!==null)return xu(t,n,E);if(r=ke,r!==null&&(u=Z(r,E),u!==0&&u!==g.retryLane))throw g.retryLane=u,Tr(t,u),Jn(r,t,u),ah;return sd(c)||Bu(),xu(t,n,E)}return sd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,qe=_i(c.nextSibling),En=n,pe=!0,Pa=null,mi=!1,t!==null&&eg(n,t),n=uh(n,u.children),n.flags|=134221824,n)}function x0(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function S0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ou(a)===null&&(n=t),t=t.sibling}return n}function Su(t,n,a,r,u,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function ch(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function fh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var g=Nn.current;if(n.flags&128)return Ho(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Ho(n,g),u==="backwards"&&t!==null?(ch(t),gn(t,n,r,a),ch(t)):gn(t,n,r,a),r=pe?Uo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&x0(t,a,n);else if(t.tag===19)x0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=S0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ch(n)),Su(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&ou(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Su(n,!0,a,null,c,r);break;case"together":Su(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=S0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Su(n,!1,u,a,c,r)}return n.child}function M0(t,n,a){var r=n.pendingProps;return Ba(n,n.type,r.value),gn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(wr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function hh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function NS(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ba(n,cn,t.memoizedState.cache),Ar();break;case 27:case 5:yt(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ka(n),n.flags|=128,null;r=wr(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?y0(t,n,a):(ka(n),t=da(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return fh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(wr(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return fh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ho(n,Nn.current),r)break;return null;case 22:return n.lanes=0,d0(t,n,a,n.pendingProps);case 24:Ba(n,cn,t.memoizedState.cache)}return da(t,n,a)}function E0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!hh(t,a)&&(n.flags&128)===0)return hn=!1,NS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,pe&&(n.flags&1048576)!==0&&tg(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Nr(n.elementType),n.type=t,typeof t=="function")yf(t)?(r=Pr(t,r),n.tag=1,n=_0(null,n,t,r,a)):(n.tag=0,n=rh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===X){n.tag=11,n=c0(null,n,t,r,a);break t}else if(u===xt){n.tag=14,n=f0(null,n,t,r,a);break t}else if(u===ct){n.tag=10,n.type=t,n=M0(null,n,a);break t}}throw n=Xt(t)||t,Error(s(306,n,""))}}return n;case 0:return rh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Pr(r,n.pendingProps),_0(t,n,r,u,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Nf(t,n),Fo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Ba(n,cn,r),r!==c.cache&&Af(n,[cn],a,!0),Bo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=v0(t,n,r,a);break t}else if(r!==u){u=hi(Error(s(424)),n),No(u),n=v0(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=_i(t.firstChild),En=n,pe=!0,Pa=null,mi=!0,a=dg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ar(),r===u){n=da(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return Ss(t,n),t===null?(a=j_(n.type,null,n.pendingProps,null))?n.memoizedState=a:pe||(n.stateNode=R_(n.type,n.pendingProps,N.current,n)):n.memoizedState=j_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&pe&&(r=n.stateNode=k_(n.type,n.pendingProps,N.current),En=n,mi=!0,u=qe,$a(n.type)?(ld=u,qe=_i(r.firstChild)):qe=u),gn(t,n,n.pendingProps.children,a),Ss(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((u=r=qe)&&(r=AM(r,n.type,n.pendingProps,mi),r!==null?(n.stateNode=r,En=n,qe=_i(r.firstChild),mi=!1,u=!0):u=!1),u||Ia(n)),yt(n),u=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,$h(u,c)?r=null:g!==null&&$h(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=Hf(t,n,SS,null,null,a),Fs._currentValue=u),Ss(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&pe&&((t=a=qe)&&(a=RM(a,n.pendingProps,mi),a!==null?(n.stateNode=a,En=n,qe=null,t=!0):t=!1),t||Ia(n)),null;case 13:return y0(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Or(n,null,r,a):gn(t,n,r,a),n.child;case 11:return c0(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ss(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return M0(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Cr(n),u=Dn(u),r=r(u),n.flags|=1,gn(t,n,r,a),n.child;case 14:return f0(t,n,n.type,n.pendingProps,a);case 15:return h0(t,n,n.type,n.pendingProps,a);case 19:return fh(t,n,a);case 31:return DS(t,n,a);case 22:return d0(t,n,a,n.pendingProps);case 24:return Cr(n),r=Dn(cn),t===null?(u=Cf(),u===null&&(u=ke,c=Rf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Uf(n),Ba(n,cn,u)):((t.lanes&a)!==0&&(Nf(t,n),Fo(n,null,null,a),Bo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ba(n,cn,r)):(r=c.cache,Ba(n,cn,r),r!==u.cache&&Af(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Ss(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function dh(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?J_(n,r):J_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(a_())t.flags|=8192;else throw Lr=iu,Df}else t.flags&=-16777217}function T0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$_(n))if(a_())t.flags|=8192;else throw Lr=iu,Df}function Mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,As|=n)}function Yo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function LS(t,n,a){var r=n.pendingProps;switch(Mf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(cn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ps(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Tf())),We(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(pa(n),c!==null?(We(n),T0(n,c)):(We(n),dh(n,u,null,r,a))):c?c!==t.memoizedState?(pa(n),We(n),T0(n,c)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),We(n),dh(n,u,t,r,a)),null;case 27:if(gt(n),a=N.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}t=he.current,ps(n)?ng(n):(t=k_(u,r,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),n.subtreeFlags&=-33554433,null}if(c=he.current,ps(n))ng(n);else{var g=nl(N.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(u,{is:r.is}):g.createElement(u)}}c[Rt]=n,c[Ut]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(On(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,dh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,ps(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Rt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||E_(t.nodeValue,a)),t||Ia(n,!0)}else t=nl(t).createTextNode(r),t[Rt]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=ps(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Rt]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=Tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ps(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Rt]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=Tf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mu(n,n.updateQueue),We(n),null);case 4:return _t(),t===null&&jh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ca(n.type),We(n),null;case 19:if(Bf(n),r=n.memoizedState,r===null)return We(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)Yo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=ou(t),c!==null){for(n.flags|=128,Yo(r,!1),t=c.updateQueue,n.updateQueue=t,Mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Qm(a,t),a=a.sibling;return Ho(n,Nn.current&1|2),pe&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&V()>Ou&&(n.flags|=128,u=!0,Yo(r,!1),n.lanes=4194304)}else{if(!u)if(t=ou(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Mu(n,t),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!pe)return We(n),null}else 2*V()-r.renderingStartTime>Ou&&a!==536870912&&(n.flags|=128,u=!0,Yo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=Nn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||pe?Ho(n,c):(a=c,At(Un,n),At(Nn,a),Bn===null&&(Bn=n)),pe&&la(n,r.treeForkCount),t}return We(n),null;case 22:case 23:return ni(n),Pf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&Mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Wt(Ur),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(cn),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(s(156,n.tag))}function OS(t,n){switch(Mf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(cn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));Ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ar()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return ca(n.type),null;case 22:case 23:return ni(n),Pf(),t!==null&&Wt(Ur),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(cn),null;case 25:return null;default:return null}}function b0(t,n){switch(Mf(n),n.tag){case 3:ca(cn),_t();break;case 26:case 27:case 5:gt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Bf(n);break;case 10:ca(n.type);break;case 22:case 23:ni(n),Pf(),t!==null&&Wt(Ur);break;case 24:ca(cn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==u)}}catch(E){Pe(n,n.return,E)}}function qa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,u=n;var L=a,W=E;try{W()}catch(it){Pe(u,L,it)}}}r=r.next}while(r!==c)}}catch(it){Pe(n,n.return,it)}}function A0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{mg(n,a)}catch(r){Pe(t,t.return,r)}}}function R0(t,n,a){a.props=Pr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Pe(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=ra(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=O_(c)),r=u.ref;break;case 7:if(t.stateNode===null){var g=new oi(t);m(t.child,!1,TM,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Pe(t,n,E)}}function Ln(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Pe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Pe(t,n,u)}else a.current=null}function Eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)H_(t.stateNode,n[a])}function w0(t){for(var n=t.return;n!==null&&(mh(n)&&H_(t.stateNode,n.stateNode),!ph(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(mh(n)&&bM(t.stateNode,n.stateNode),!ph(n));)n=n.return}function ph(t){return t.tag===5||t.tag===3||t.tag===27}function mh(t){return t&&t.tag===7&&t.stateNode!==null}function gh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Pe(t,t.return,u)}}function _h(t,n,a){try{var r=t.stateNode;sM(r,t.type,a,n),r[Ut]=n}catch(u){Pe(t,t.return,u)}}function C0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function vh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||C0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function yh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),Eu(t,r),Ue=!0;else if(u!==4&&(u===27&&(Eu(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(yh(t,n,a,r),t=t.sibling;t!==null;)yh(t,n,a,r),t=t.sibling}function Tu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Eu(t,r),Ue=!0;else if(u!==4&&(u===27&&(Eu(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tu(t,n,a,r),t=t.sibling;t!==null;)Tu(t,n,a,r),t=t.sibling}function D0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);On(n,r,a),n[Rt]=t,n[Ut]=a}catch(c){Pe(t,t.return,c)}}var bu=!1,ii=null;function U0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bu=!0)}var Gi=null;function N0(){var t=Gi;return Gi=null,t}var Zn=0;function Ms(t,n,a,r,u){return Zn=0,L0(t.child,n,a,r,u)}function L0(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=nd(g);r.push(E),E.view&&(c=!0)}else c||nd(g).view&&(c=!0);bu=!0,N_(g,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||L0(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function Vi(t,n){for(;t!==null;)t.tag===5?L_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=sa(n.default,n.share),n!=="none"&&(Ms(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function xh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=ra(r,a),c=sa(r.default,a.paired?r.share:r.enter);c!=="none"?Ms(t,u,c,null,!1)?(Au(t),a.paired||n||Ds(t,r.onEnter)):Vi(t.child,!1):Au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t,n),t=t.sibling;else Au(t)}function Sh(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=sa(a.default,a.share);if(c!=="none"&&(Ms(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Ds(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}Sh(t)}t=t.sibling}}}function Mh(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),r=ii!==null?ii.get(a):void 0,u=sa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Ms(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,ii.delete(a),Ds(t,n.onShare)):Ds(t,n.onExit):Vi(t.child,!1)),ii!==null&&Sh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mh(t),t=t.sibling;else ii!==null&&Sh(t)}function O0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&Ms(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}function Eh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}Eh(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),Eh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else Eh(t)}function z0(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&z0(t),t=t.sibling}function Th(t,n,a,r,u,c,g){for(var E=!1;n!==null;){if(n.tag===5){var L=n.stateNode;if(c!==null&&Zn<c.length){var W=c[Zn],it=nd(L);(W.view||it.view)&&(E=!0);var dt;if(dt=(t.flags&4)===0)if(it.clip)dt=!0;else{dt=W.rect;var k=it.rect;dt=dt.y!==k.y||dt.x!==k.x||dt.height!==k.height||dt.width!==k.width}dt&&(t.flags|=4),it.abs?it=!W.abs:(W=W.rect,it=it.rect,it=W.height!==it.height||W.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&N_(L,Zn===0?a:a+"_"+Zn,u),E&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(L,Zn===0?r:r+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Th(t,n.child,a,r,u,c,g)&&(E=!0));n=n.sibling}return E}function P0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=ra(a,r),c=sa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Zn=0,u=Th(r,E,u,u,c,g,!1),(t.flags&4)!==0&&u&&Ds(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&P0(t);t=t.sibling}}var Tn=!1,Oe=!1,Xi=!1,bh=!1,I0=typeof WeakSet=="function"?WeakSet:Set,bn=null,ki=!1,jo=!1,wu=!1,Ah=!1;function zS(t,n,a){if(t=t.containerInfo,Qh=Hs,t=Gm(t),hf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,L=-1,W=-1,it=0,dt=0,k=t,$=null;e:for(;;){for(var Dt;k!==r||c!==0&&k.nodeType!==3||(L=E+c),k!==g||u!==0&&k.nodeType!==3||(W=E+u),k.nodeType===3&&(E+=k.nodeValue.length),(Dt=k.firstChild)!==null;)$=k,k=Dt;for(;;){if(k===t)break e;if($===r&&++it===c&&(L=E),$===g&&++dt===u&&(W=E),(Dt=k.nextSibling)!==null)break;k=$,$=k.parentNode}k=Dt}r=L===-1||W===-1?null:{start:L,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(Jh={focusedElem:t,selectionRange:r},Hs=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Mh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&U0(t),Cu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Mh(r),Cu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&U0(t),Cu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&O0(t),Cu(a))}}ii=null}function Cu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Pr(n.type,u);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Pe(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)rd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":rd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ra(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=sa(u.default,u.update),u!=="none"&&Ms(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function B0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),r&4&&qo(5,a);break;case 1:if(Yi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Pe(a,a.return,g)}else{var u=Pr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Pe(a,a.return,g)}}r&64&&A0(a),r&512&&Hi(a,a.return);break;case 3:if(Yi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{mg(t,n)}catch(g){Pe(a,a.return,g)}}break;case 27:n===null&&r&4&&D0(a);case 26:case 5:Yi(t,a),n===null&&r&4&&gh(a),r&512&&Hi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),r&4&&V0(t,a);break;case 13:Yi(t,a),r&4&&X0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=WS.bind(null,a),wM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var c=n!==null&&n.memoizedState!==null||Oe;n=Tn,u=Oe,Tn=r,(Oe=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ri(t,a,r)):Yi(t,a),Tn=n,Oe=u}break;case 30:Yi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:Yi(t,a)}}function Rh(t,n){for(t=t.child;t!==null;)F0(t,n),t=t.sibling}function F0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(L){Pe(t,t.return,L)}wh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(L){Pe(t,t.return,L)}break;case 18:try{var E=t.stateNode;n?U_(E,!0):U_(t.stateNode,!1)}catch(L){Pe(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&Rh(t,n);break;default:Rh(t,n)}}function wh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:F0(a,r);break t;case 22:a.memoizedState===null&&wh(a,r);break t;default:wh(a,r)}}t=t.sibling}}function H0(t){var n=t.alternate;n!==null&&(t.alternate=null,H0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Kn=!1;function bi(t,n,a){for(a=a.child;a!==null;)G0(t,n,a),a=a.sibling}function G0(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:Oe||Ln(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Ln(a,n),Wo(a);var r=$e,u=Kn;$a(a.type)&&($e=a.stateNode,Kn=!1),bi(t,n,a),Y_(a.stateNode,a.type,a.memoizedProps),$e=r,Kn=u;break;case 5:Oe||Ln(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),r=$e,u=Kn,$e=null,bi(t,n,a),$e=r,Kn=u,$e!==null)if(Kn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ue=!0}catch(c){Pe(a,n,c)}else try{$e.removeChild(a.stateNode),Ue=!0}catch(c){Pe(a,n,c)}break;case 18:$e!==null&&(Kn?(t=$e,D_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Gs(t)):D_($e,a.stateNode));break;case 4:r=$e,u=Kn,$e=a.stateNode.containerInfo,Kn=!0,bi(t,n,a),$e=r,Kn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Oe||qa(4,a,n),bi(t,n,a);break;case 1:Oe||(Ln(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&R0(a,n,r)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Oe=(r=Oe)||a.memoizedState!==null,bi(t,n,a),Oe=r;break;case 30:Ln(a,n),bi(t,n,a);break;case 7:Oe||Ln(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function V0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Gs(t)}catch(a){Pe(n,n.return,a)}}}function X0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Gs(t)}catch(a){Pe(n,n.return,a)}}function PS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new I0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new I0),n;default:throw Error(s(435,t.tag))}}function Du(t,n){var a=PS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=jS.bind(null,t,r);r.then(u,u)}})}function Xn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],g=t,E=n,L=E;t:for(;L!==null;){switch(L.tag){case 27:if($a(L.type)){$e=L.stateNode,Kn=!1;break t}break;case 5:$e=L.stateNode,Kn=!1;break t;case 3:case 4:$e=L.stateNode.containerInfo,Kn=!0;break t}L=L.return}if($e===null)throw Error(s(160));G0(g,E,c),$e=null,Kn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)k0(n,t,a),n=n.sibling}var Ai=null;function k0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Xn(n,t,a),kn(t),u&4&&(qa(3,t,t.return),qo(3,t),qa(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),u&512&&(Oe||r===null||Ln(r,r.return)),u&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ai,Xn(n,t,a),kn(t),u&512&&(Oe||r===null||Ln(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=R_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ye]||r[Rt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),On(r,n,a),r[Rt]=t,Ze(r),n=r;break t;case"link":if(c=Q_("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}r=u.createElement(n),On(r,n,a),u.head.appendChild(r);break;case"meta":if(c=Q_("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}r=u.createElement(n),On(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Rt]=t,Ze(r),n=r}t.stateNode=n}else Tn||hd(c,t.type,t.stateNode);else t.stateNode=K_(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):u.count--,a===null?Tn||hd(c,t.type,t.stateNode):K_(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&_h(t,t.memoizedProps,r.memoizedProps);break;case 27:Xn(n,t,a),kn(t),u&512&&(Oe||r===null||Ln(r,r.return)),r!==null&&u&4&&_h(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Xi,Xi=!1,Xn(n,t,a),Xi=c,kn(t),u&512&&(Oe||r===null||Ln(r,r.return)),t.flags&32){n=t.stateNode;try{as(n,""),Ue=!0}catch(it){Pe(t,t.return,it)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,_h(t,n,r!==null?r.memoizedProps:n)),u&1024&&(bh=!0);break;case 6:if(Xn(n,t,a),kn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(it){Pe(t,t.return,it)}}break;case 3:if(Ue=!1,Yu=null,c=Ai,Ai=il(n.containerInfo),Xn(n,t,a),Ai=c,kn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Gs(n.containerInfo)}catch(it){Pe(t,t.return,it)}bh&&(bh=!1,Y0(t)),Ue=!1;break;case 4:u=Xi,Xi=Tn,r=fm(),c=Ai,Ai=il(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Ai=c,Ue&&jo&&(wu=!0),Ue=r,Xi=u;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lu=V()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=Tn,L=Oe,W=Xi;Tn=E||c,Xi=W||c,Oe=L||g,Xn(n,t,a),Oe=L,Xi=W,Tn=E,kn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||Tn||Oe||(n=g||Oe,a=Tn,r=Oe,Tn=c||Tn,Oe=n,Wa(t,2),Tn=a,Oe=r),!c&&Xi||Rh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Xn(n,t,a),kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:u&512&&(Oe||r===null||Ln(r,r.return)),u=fm(),c=jo,g=(a&335544064)===a,E=t.memoizedProps,jo=g&&sa(E.default,E.update)!=="none",Xn(n,t,a),kn(t),g&&r!==null&&Ue&&(t.flags|=4),jo=c,Ue=u;break;case 21:break;case 7:u&512&&(Oe||r===null||Ln(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(C0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(mh(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(ph(u))break;u=u.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,L=vh(t);Tu(t,L,E,g);break;case 5:var W=a.stateNode;a.flags&32&&(as(W,""),a.flags&=-33);var it=vh(t);Tu(t,it,W,g);break;case 3:case 4:var dt=a.stateNode.containerInfo,k=vh(t);yh(t,k,dt,g);break;default:throw Error(s(161))}}catch($){Pe(t,t.return,$)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Y0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Hs=!0,n.reset(),Hs=!1),t=t.sibling}}function Es(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)q0(n,t),n=n.sibling;else P0(n)}function q0(t,n){var a=t.alternate;if(a===null)xh(t,!1);else switch(t.tag){case 3:if(Ah=ki=!1,N0(),Es(n,t),!ki&&!wu){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];L_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ah=!0}Gi=null;break;case 5:Es(n,t);break;case 4:r=ki,ki=!1,Es(n,t),ki&&(wu=!0),ki=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xh(t,!1):Es(n,t));break;case 30:r=ki,u=N0(),ki=!1,Es(n,t),ki&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ra(c,g),g=ra(a.memoizedProps,g);var E=sa(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=Th(t,a,n,g,E,c,!0),Zn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ds(t,t.memoizedProps.onUpdate),Gi=u):u!==null&&(u.push.apply(u,Gi),Gi=u),ki=(t.flags&32)!==0?!0:r;break;default:Es(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)B0(t,n.alternate,n),n=n.sibling}function Wa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),Wa(a,r);break;case 1:Ln(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&R0(a,a.return,u),Wa(a,r);break;case 27:(r&2)!==0&&Y_(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),Wa(a,r);break;case 6:Wo(a);break;case 26:Ln(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Oe||u.parentNode.removeChild(u),Wa(a,r);break;case 22:a.memoizedState===null&&Wa(a,r);break;case 30:Ln(a,a.return),Wa(a,r);break;case 7:Ln(a,a.return);default:Wa(a,r)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,g=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ri(u,c,a),qo(4,c);break;case 1:if(Ri(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(it){Pe(r,r.return,it)}if(r=c,u=r.updateQueue,u!==null){var L=r.stateNode;try{var W=u.shared.hiddenCallbacks;if(W!==null)for(u.shared.hiddenCallbacks=null,u=0;u<W.length;u++)pg(W[u],L)}catch(it){Pe(r,r.return,it)}}E&&g&64&&A0(c),Hi(c,c.return);break;case 27:(a&2)!==0&&D0(c);case 5:c.tag!==5&&c.tag!==27||w0(c),Ri(u,c,a),E&&r===null&&g&4&&gh(c),Hi(c,c.return);break;case 6:w0(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Tn||hd(il(L.ownerDocument),c.type,L),Ri(u,c,a),E&&r===null&&g&4&&gh(c),Hi(c,c.return);break;case 12:Ri(u,c,a);break;case 31:Ri(u,c,a),E&&g&4&&V0(u,c);break;case 13:Ri(u,c,a),E&&g&4&&X0(u,c);break;case 22:c.memoizedState===null&&Ri(u,c,a),Hi(c,c.return);break;case 30:Ri(u,c,a),Hi(c,c.return);break;case 7:Hi(c,c.return);default:Ri(u,c,a)}n=n.sibling}}function Ch(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Dh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function gi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)W0(t,n,a,r),n=n.sibling;else u&&z0(n)}function W0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:gi(t,n,a,r),c&2048&&qo(9,n);break;case 1:gi(t,n,a,r);break;case 3:gi(t,n,a,r),u&&Ah&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Lo(c)));break;case 12:if(c&2048){gi(t,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,E=g.id,L=g.onPostCommit;typeof L=="function"&&L(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){Pe(n,n.return,W)}}else gi(t,n,a,r);break;case 31:gi(t,n,a,r);break;case 13:gi(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Ru(E),g._visibility&2?gi(t,n,a,r):Zo(t,n)):(u&&E!==null&&E.memoizedState!==null&&Ru(n),g._visibility&2?gi(t,n,a,r):(g._visibility|=2,Ts(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Ch(E,n);break;case 24:gi(t,n,a,r),c&2048&&Dh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Vi(c.child,!0),Vi(n.child,!0))),gi(t,n,a,r);break;default:gi(t,n,a,r)}}function Ts(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,E=a,L=r,W=g.flags;switch(g.tag){case 0:case 11:case 15:Ts(c,g,E,L,u),qo(8,g);break;case 23:break;case 22:var it=g.stateNode;g.memoizedState!==null?it._visibility&2?Ts(c,g,E,L,u):Zo(c,g):(it._visibility|=2,Ts(c,g,E,L,u)),u&&W&2048&&Ch(g.alternate,g);break;case 24:Ts(c,g,E,L,u),u&&W&2048&&Dh(g.alternate,g);break;default:Ts(c,g,E,L,u)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Zo(a,r),u&2048&&Ch(r.alternate,r);break;case 24:Zo(a,r),u&2048&&Dh(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Ir=8192;function Br(t,n,a){if(t.subtreeFlags&Ir)for(t=t.child;t!==null;)j0(t,n,a),t=t.sibling}function j0(t,n,a){switch(t.tag){case 26:Br(t,n,a),t.flags&Ir&&(t.memoizedState!==null?VM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&ev(a,t)));break;case 5:Br(t,n,a),t.flags&Ir&&(t=t.stateNode,(n&335544128)===n&&ev(a,t));break;case 3:case 4:var r=Ai;Ai=il(t.stateNode.containerInfo),Br(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ir,Ir=16777216,Br(t,n,a),Ir=r):Br(t,n,a));break;case 30:if((t.flags&Ir)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,ii===null&&(ii=new Map),ii.set(r,u)}Br(t,n,a);break;default:Br(t,n,a)}}function Z0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Q0(r,t)}Z0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)K0(t),t=t.sibling}function K0(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&qa(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):Ko(t);break;default:Ko(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Q0(r,t)}Z0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function Q0(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,c=r.return;if(H0(r),r===a){bn=null;break t}if(u!==null){u.return=c,bn=u;break t}bn=c}}}var IS={getCacheForType:function(t){var n=Dn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Dn(cn).controller.signal}},BS=typeof WeakMap=="function"?WeakMap:Map,Le=0,ke=null,ye=null,Me=0,ze=0,ai=null,ja=!1,bs=!1,Uh=!1,ma=0,rn=0,Za=0,Fr=0,Nu=0,ri=0,As=0,Qo=null,Qn=null,Nh=!1,Lu=0,J0=0,Ou=1/0,zu=null,Ka=null,tn=0,wi=null,Hr=null,qi=0,Lh=0,Oh=null,$0=null,Rs=null,ws=null,Cs=null,Jo=0,Pu=null;function si(){return(Le&2)!==0&&Me!==0?Me&-Me:bt.T!==null?kh():Q()}function t_(){if(ri===0)if((Me&536870912)===0||pe){var t=xr;xr<<=1,(xr&3932160)===0&&(xr=262144),ri=t}else ri=536870912;return t=Un.current,t!==null&&(t.flags|=32),ri}function Ds(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=O_(ra(t.memoizedProps,a))),ws===null&&(ws=[]),ws.push(n.bind(null,r))}}function Jn(t,n,a){(t===ke&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(Us(t,0),Qa(t,Me,ri,!1)),Sr(t,a),((Le&2)===0||t!==ke)&&(t===ke&&((Le&2)===0&&(Fr|=a),rn===4&&Qa(t,Me,ri,!1)),Wi(t))}function e_(t,n,a){if((Le&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),u=r?GS(t,n):Ph(t,n,!0),c=r;do{if(u===0){bs&&!r&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!FS(a)){u=Ph(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;u=Qo;var L=E.current.memoizedState.isDehydrated;if(L&&(Us(E,g).flags|=256),g=Ph(E,g,!1),g!==2&&g!==6){if(Uh&&!L){E.errorRecoveryDisabledLanes|=c,Fr|=c,u=4;break t}c=Qn,Qn=u,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Us(t,0),Qa(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(r,n,ri,!ja);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Lu+300-V(),10<u)){if(Qa(r,n,ri,!ja),ea(r,0,!0)!==0)break t;qi=n,r.timeoutHandle=ed(n_.bind(null,r,a,Qn,zu,Nh,n,ri,Fr,As,ja,c,"Throttled",-0,0),u);break t}n_(r,a,Qn,zu,Nh,n,ri,Fr,As,ja,c,null,-0,0)}}break}while(!0);Wi(t)}function n_(t,n,a,r,u,c,g,E,L,W,it,dt,k,$){t.timeoutHandle=-1;var Dt=n.subtreeFlags,qt=(c&335544064)===c;if(dt=null,(qt||Dt&8192||(Dt&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ii=null,j0(n,c,dt),qt&&(Dt=dt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=sl.bind(Dt),qt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?Lu-V():(c&4194048)===c?J0-V():0,Dt=XM(dt,Dt),Dt!==null)){qi=c,t.cancelPendingCommit=Dt(c_.bind(null,t,n,c,a,r,u,g,E,L,W,it,dt,null,k,$)),Qa(t,c,g,!W);return}c_(t,n,c,a,r,u,g,E,L,W,it,dt)}function FS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ei(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,r){n=xo(t,n),n&=~Nu,n&=~Fr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-Pn(u),g=1<<c;r[c]=-1,u&=~g}a!==0&&Ol(t,a,n)}function Iu(){return(Le&6)===0?($o(0),!1):!0}function zh(){if(ye!==null){if(ze===0)var t=ye.return;else t=ye,ua=Rr=null,Xf(t),_s=null,Po=0,t=ye;for(;t!==null;)b0(t.alternate,t),t=t.return;ye=null}}function Us(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,uM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,zh(),ke=t,ye=a=oa(t.current,null),Me=n,ze=0,ai=null,ja=!1,bs=Ua(t,n),Uh=!1,As=ri=Nu=Fr=Za=rn=0,Qn=Qo=null,Nh=!1,ma=xo(t,n),Yl(),a}function i_(t,n){ue=null,bt.H=gu,n===gs||n===nu?(n=cg(),ze=3):n===Df?(n=cg(),ze=4):ze=n===ah?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,ye===null&&(rn=1,_u(t,hi(n,t.current)))}function a_(){var t=Un.current;return t===null?!0:(Me&4194048)===Me?Bn===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Bn:!1}function r_(){var t=bt.H;return bt.H=gu,t===null?gu:t}function s_(){var t=bt.A;return bt.A=IS,t}function Bu(){rn=4,ja||(Me&4194048)!==Me&&Un.current!==null||(bs=!0),(Za&134217727)===0&&(Fr&134217727)===0||ke===null||Qa(ke,Me,ri,!1)}function Ph(t,n,a){var r=Le;Le|=2;var u=r_(),c=s_();(ke!==t||Me!==n)&&(zu=null,Us(t,n)),n=!1;var g=rn;t:do try{if(ze!==0&&ye!==null){var E=ye,L=ai;switch(ze){case 8:zh(),g=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var W=ze;if(ze=0,ai=null,Ns(t,E,L,W),a&&bs){g=0;break t}break;default:W=ze,ze=0,ai=null,Ns(t,E,L,W)}}HS(),g=rn;break}catch(it){i_(t,it)}while(!0);return n&&t.shellSuspendCounter++,ua=Rr=null,Le=r,bt.H=u,bt.A=c,ye===null&&(ke=null,Me=0,Yl()),g}function HS(){for(;ye!==null;)o_(ye)}function GS(t,n){var a=Le;Le|=2;var r=r_(),u=s_();ke!==t||Me!==n?(zu=null,Ou=V()+500,Us(t,n)):bs=Ua(t,n);t:do try{if(ze!==0&&ye!==null){n=ye;var c=ai;e:switch(ze){case 1:ze=0,ai=null,Ns(t,n,c,1);break;case 2:case 9:if(lg(c)){ze=0,ai=null,l_(n);break}n=function(){ze!==2&&ze!==9||ke!==t||(ze=7),Wi(t)},c.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:lg(c)?(ze=0,ai=null,l_(n)):(ze=0,ai=null,Ns(t,n,c,7));break;case 5:var g=null;switch(ye.tag){case 26:g=ye.memoizedState;case 5:case 27:var E=ye;if(g?$_(g):E.stateNode.complete){ze=0,ai=null;var L=E.sibling;if(L!==null)ye=L;else{var W=E.return;W!==null?(ye=W,Fu(W)):ye=null}break e}}ze=0,ai=null,Ns(t,n,c,5);break;case 6:ze=0,ai=null,Ns(t,n,c,6);break;case 8:zh(),rn=6;break t;default:throw Error(s(462))}}VS();break}catch(it){i_(t,it)}while(!0);return ua=Rr=null,bt.H=r,bt.A=u,Le=a,ye!==null?0:(ke=null,Me=0,Yl(),rn)}function VS(){for(;ye!==null&&!le();)o_(ye)}function o_(t){var n=E0(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Fu(t):ye=n}function l_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=g0(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=g0(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:Xf(n);var r=n;r===En&&(pe?(Ql(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Ql(r),pe=!0));default:b0(a,n),n=ye=Qm(n,ma),n=E0(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Fu(t):ye=n}function Ns(t,n,a,r){ua=Rr=null,Xf(n),_s=null,Po=0;var u=n.return;try{if(CS(t,u,n,a,Me)){rn=1,_u(t,hi(a,t.current)),ye=null;return}}catch(c){if(u!==null)throw ye=u,c;rn=1,_u(t,hi(a,t.current)),ye=null;return}n.flags&32768?(pe||r===1?t=!0:bs||(Me&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Un.current,r!==null&&r.tag===13&&(r.flags|=16384))),u_(n,t)):Fu(n)}function Fu(t){var n=t;do{if((n.flags&32768)!==0){u_(n,ja);return}t=n.return;var a=LS(n.alternate,n,ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);rn===0&&(rn=5)}function u_(t,n){do{var a=OS(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);rn=6,ye=null}function c_(t,n,a,r,u,c,g,E,L,W,it,dt){t.cancelPendingCommit=null;do Hu();while(tn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(ye=ke=null,Me=0),Hr=n,wi=t,qi=a,Oh=u,$0=r,XS(t,n,a,g,E,L,dt)}}function XS(t,n,a,r,u,c,g){var E=n.lanes|n.childLanes;if(Lh=E,E|=_f,Wc(t,a,E,r,u,c),ws=null,(a&335544064)===a?(Cs=_S(t),r=10262):(Cs=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ZS(Ot,function(){return Hh(),null})):(t.callbackNode=null,t.callbackPriority=0),bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,u=Bt.p,Bt.p=2,c=Le,Le|=4;try{zS(t,n,a)}finally{Le=c,Bt.p=u,bt.T=r}}tn=1,bu?Rs=mM(g,t.containerInfo,Cs,Ih,Bh,YS,Fh,Hh,kS):(Ih(),Bh(),Fh())}function kS(t){if(tn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function YS(){tn===3&&(tn=0,q0(Hr,wi),tn=4)}function Ih(){if(tn===1){tn=0;var t=wi,n=Hr,a=qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var u=Bt.p;Bt.p=2;var c=Le;Le|=4;try{jo=wu=!1,k0(n,t,a),a=Jh;var g=Gm(t.containerInfo),E=a.focusedElem,L=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&Hm(E.ownerDocument.documentElement,E)){if(L!==null&&hf(E)){var W=L.start,it=L.end;if(it===void 0&&(it=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(it,E.value.length);else{var dt=E.ownerDocument||document,k=dt&&dt.defaultView||window;if(k.getSelection){var $=k.getSelection(),Dt=E.textContent.length,qt=Math.min(L.start,Dt),ce=L.end===void 0?qt:Math.min(L.end,Dt);!$.extend&&qt>ce&&(g=ce,ce=qt,qt=g);var q=Fm(E,qt),B=Fm(E,ce);if(q&&B&&($.rangeCount!==1||$.anchorNode!==q.node||$.anchorOffset!==q.offset||$.focusNode!==B.node||$.focusOffset!==B.offset)){var J=dt.createRange();J.setStart(q.node,q.offset),$.removeAllRanges(),qt>ce?($.addRange(J),$.extend(B.node,B.offset)):(J.setEnd(B.node,B.offset),$.addRange(J))}}}}for(dt=[],$=E;$=$.parentNode;)$.nodeType===1&&dt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<dt.length;E++){var ft=dt[E];ft.element.scrollLeft=ft.left,ft.element.scrollTop=ft.top}}Hs=!!Qh,Jh=Qh=null}finally{Le=c,Bt.p=u,bt.T=r}}t.current=n,tn=2}}function Bh(){if(tn===2){tn=0;var t=wi,n=Hr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=Bt.p;Bt.p=2;var u=Le;Le|=4;try{B0(t,n.alternate,n)}finally{Le=u,Bt.p=r,bt.T=a}}tn=3}}function Fh(){if(tn===4||tn===3){tn=0;var t=Rs;Rs=null,Be();var n=wi,a=Hr,r=qi,u=$0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?tn=5:(tn=0,Hr=wi=null,f_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),lt(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,c=Bt.p,Bt.p=2,bt.T=null;try{for(var g=n.onRecoverableError,E=0;E<u.length;E++){var L=u[E];g(L.value,{componentStack:L.stack})}}finally{bt.T=a,Bt.p=c}}if(u=ws,g=Cs,Cs=null,u!==null&&(ws=null,g===null&&(g=[]),t!==null))for(L=0;L<u.length;L++)a=(0,u[L])(g),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&Hu(),Wi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Pu?Jo++:(Jo=0,Pu=n):(Jo=0,Pu=null),$o(0)}}function f_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Hu(){return Rs!==null&&(Rs.skipTransition(),Rs=null),Ih(),Bh(),Fh(),Hh()}function Hh(){if(tn!==5)return!1;var t=wi,n=Lh;Lh=0;var a=lt(qi),r=bt.T,u=Bt.p;try{Bt.p=32>a?32:a,bt.T=null,a=Oh,Oh=null;var c=wi,g=qi;if(tn=0,Hr=wi=null,qi=0,(Le&6)!==0)throw Error(s(331));var E=Le;if(Le|=4,K0(c.current),W0(c,c.current,g,a),Le=E,$o(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(Te,c)}catch{}return!0}finally{Bt.p=u,bt.T=r,f_(t,n)}}function h_(t,n,a){n=hi(a,n),n=ih(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(Sr(t,2),Wi(t))}function Pe(t,n,a){if(t.tag===3)h_(t,t,a);else for(;n!==null;){if(n.tag===3){h_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ka===null||!Ka.has(r))){t=hi(a,t),a=l0(2),r=Va(n,a,2),r!==null&&(u0(a,r,n,t),Sr(r,2),Wi(r));break}}n=n.return}}function Gh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new BS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Uh=!0,u.add(a),t=qS.bind(null,t,n,a),n.then(t,t))}function qS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Me&a)===a&&((rn===4||rn===3&&(Me&62914560)===Me&&300>V()-Lu)&&(Le&2)===0?Us(t,0):Nu|=a,As===Me&&(As=0)),Wi(t)}function d_(t,n){n===0&&(n=Ll()),t=Tr(t,n),t!==null&&(Sr(t,n),Wi(t))}function WS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),d_(t,a)}function jS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),d_(t,a)}function ZS(t,n){return Vt(t,n)}var Ls=null,Os=null,Vh=!1,Gu=!1,Xh=!1,Ja=0;function Wi(t){t!==Os&&t.next===null&&(Os===null?Ls=Os=t:Os=Os.next=t),Gu=!0,Vh||(Vh=!0,QS())}function $o(t,n){if(!Xh&&Gu){Xh=!0;do for(var a=!1,r=Ls;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Pn(42|t)+1)-1,c&=u&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,__(r,c))}else c=Me,c=ea(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ua(r,c)||(a=!0,__(r,c));r=r.next}while(a);Xh=!1}}function KS(){p_()}function p_(){Gu=Vh=!1;var t=0;Ja!==0&&lM()&&(t=Ja);for(var n=V(),a=null,r=Ls;r!==null;){var u=r.next,c=m_(r,n);c===0?(r.next=null,a===null?Ls=u:a.next=u,u===null&&(Os=a)):(a=r,(t!==0||(c&3)!==0)&&(Gu=!0)),r=u}tn!==0&&tn!==5||$o(t),Ja!==0&&(Ja=0)}function m_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Pn(c),E=1<<g,L=u[g];L===-1?((E&a)===0||(E&r)!==0)&&(u[g]=qc(E,n)):L<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Me,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&me(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&me(r),lt(a)){case 2:case 8:a=vt;break;case 32:a=Ot;break;case 268435456:a=oe;break;default:a=Ot}return r=g_.bind(null,t),a=Vt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&me(r),t.callbackPriority=2,t.callbackNode=null,2}function g_(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hu()&&t.callbackNode!==a)return null;var r=Me;return r=ea(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(e_(t,r,n),m_(t,V()),t.callbackNode!=null&&t.callbackNode===a?g_.bind(null,t):null)}function __(t,n){if(Hu())return null;e_(t,n,!0)}function QS(){cM(function(){(Le&6)!==0?Vt(ut,KS):p_()})}function kh(){if(Ja===0){var t=Dr;t===0&&(t=yr,yr<<=1,(yr&261888)===0&&(yr=256)),Ja=t}return Ja}function v_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function JS(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=v_((u[Ut]||null).action),g=r.submitter;g&&(n=(n=g[Ut]||null)?v_(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var E=new Gl("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var L=new FormData(u,g);Jf(a,{pending:!0,data:L,method:u.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(u,g),Jf(a,{pending:!0,data:L,method:u.method,action:c},c,L))},currentTarget:u}]})}}for(var Yh=0;Yh<gf.length;Yh++){var qh=gf[Yh],$S=qh.toLowerCase(),tM=qh[0].toUpperCase()+qh.slice(1);Ti($S,"on"+tM)}Ti(km,"onAnimationEnd"),Ti(Ym,"onAnimationIteration"),Ti(qm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(uS,"onTransitionRun"),Ti(cS,"onTransitionStart"),Ti(fS,"onTransitionCancel"),Ti(Wm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function y_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var E=r[g],L=E.instance,W=E.currentTarget;if(E=E.listener,L!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=W;try{c(u)}catch(it){kl(it)}u.currentTarget=null,c=L}else for(g=0;g<r.length;g++){if(E=r[g],L=E.instance,W=E.currentTarget,E=E.listener,L!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=W;try{c(u)}catch(it){kl(it)}u.currentTarget=null,c=L}}}}function xe(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var r=t+"__bubble";a.has(r)||(x_(n,t,2,!1),a.add(r))}function Wh(t,n,a){var r=0;n&&(r|=4),x_(a,t,r,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function jh(t){if(!t[Vu]){t[Vu]=!0,Na.forEach(function(a){a!=="selectionchange"&&(eM.has(a)||Wh(a,!1,t),Wh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,Wh("selectionchange",!1,n))}}function x_(t,n,a,r){switch(uv(n)){case 2:var u=WM;break;case 8:u=jM;break;default:u=pd}a=u.bind(null,n,a,t),u=void 0,!ef||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Zh(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===u)break;if(g===4)for(g=r.return;g!==null;){var L=g.tag;if((L===3||L===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;E!==null;){if(g=Zt(E),g===null)return;if(L=g.tag,L===5||L===6||L===26||L===27){r=c=g;continue t}E=E.parentNode}}r=r.return}xm(function(){var W=c,it=$c(a),dt=[];t:{var k=jm.get(t);if(k!==void 0){var $=Gl,Dt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":$=Fx;break;case"focusin":Dt="focus",$=sf;break;case"focusout":Dt="blur",$=sf;break;case"beforeblur":case"afterblur":$=sf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Rx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=kx;break;case km:case Ym:case qm:$=Dx;break;case Wm:$=qx;break;case"scroll":case"scrollend":$=bx;break;case"wheel":$=jx;break;case"copy":case"cut":case"paste":$=Nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=bm;break;case"submit":$=Vx;break;case"toggle":case"beforetoggle":$=Kx}var qt=(n&4)!==0,ce=!qt&&(t==="scroll"||t==="scrollend"),q=qt?k!==null?k+"Capture":null:k;qt=[];for(var B=W,J;B!==null;){var ft=B;if(J=ft.stateNode,ft=ft.tag,ft!==5&&ft!==26&&ft!==27||J===null||q===null||(ft=Mo(B,q),ft!=null&&qt.push(el(B,ft,J))),ce)break;B=B.return}0<qt.length&&(k=new $(k,Dt,null,a,it),dt.push({event:k,listeners:qt}))}}if((n&7)===0){t:{if($=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",$&&a!==Jc&&(Dt=a.relatedTarget||a.fromElement)&&(Zt(Dt)||Dt[$t]))break t;(k||$)&&(Dt=it.window===it?it:($=it.ownerDocument)?$.defaultView||$.parentWindow:window,k?($=a.relatedTarget||a.toElement,k=W,$=$?Zt($):null,$!==null&&(ce=f($),qt=$.tag,$!==ce||qt!==5&&qt!==27&&qt!==6)&&($=null)):(k=null,$=W),k!==$&&(qt=Em,ft="onMouseLeave",q="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(qt=bm,ft="onPointerLeave",q="onPointerEnter",B="pointer"),ce=k==null?Dt:Se(k),J=$==null?Dt:Se($),Dt=new qt(ft,B+"leave",k,a,it),Dt.target=ce,Dt.relatedTarget=J,ft=null,Zt(it)===W&&(qt=new qt(q,B+"enter",$,a,it),qt.target=J,qt.relatedTarget=ce,ft=qt),ce=ft,qt=k&&$?G(k,$,nM):null,k!==null&&S_(dt,Dt,k,qt,!1),$!==null&&ce!==null&&S_(dt,ce,$,qt,!0)))}t:{if(k=W?Se(W):window,$=k.nodeName&&k.nodeName.toLowerCase(),$==="select"||$==="input"&&k.type==="file")var Ht=Lm;else if(Um(k))if(Om)Ht=sS;else{Ht=aS;var Ee=iS}else $=k.nodeName,!$||$.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Qc(W.elementType)&&(Ht=Lm):Ht=rS;if(Ht&&(Ht=Ht(t,W))){Nm(dt,Ht,a,it);break t}Ee&&Ee(t,k,W)}switch(Ee=W?Se(W):window,t){case"focusin":(Um(Ee)||Ee.contentEditable==="true")&&(ls=Ee,df=W,Do=null);break;case"focusout":Do=df=ls=null;break;case"mousedown":pf=!0;break;case"contextmenu":case"mouseup":case"dragend":pf=!1,Vm(dt,a,it);break;case"selectionchange":if(lS)break;case"keydown":case"keyup":Vm(dt,a,it)}var Qt;if(lf)t:{switch(t){case"compositionstart":var ne="onCompositionStart";break t;case"compositionend":ne="onCompositionEnd";break t;case"compositionupdate":ne="onCompositionUpdate";break t}ne=void 0}else os?Cm(t,a)&&(ne="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ne="onCompositionStart");ne&&(Am&&a.locale!=="ko"&&(os||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&os&&(Qt=Sm()):(La=it,nf="value"in La?La.value:La.textContent,os=!0)),Ee=Xu(W,ne),0<Ee.length&&(ne=new Tm(ne,t,null,a,it),dt.push({event:ne,listeners:Ee}),Qt?ne.data=Qt:(Qt=Dm(a),Qt!==null&&(ne.data=Qt)))),(Qt=Jx?$x(t,a):tS(t,a))&&(ne=Xu(W,"onBeforeInput"),0<ne.length&&(Ee=new Tm("onBeforeInput","beforeinput",null,a,it),dt.push({event:Ee,listeners:ne}),Ee.data=Qt)),JS(dt,t,W,a,it)}y_(dt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Mo(t,a),u!=null&&r.unshift(el(t,u,c)),u=Mo(t,n),u!=null&&r.push(el(t,u,c))),t.tag===3)return r;t=t.return}return[]}function nM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function S_(t,n,a,r,u){for(var c=n._reactName,g=[];a!==null&&a!==r;){var E=a,L=E.alternate,W=E.stateNode;if(E=E.tag,L!==null&&L===r)break;E!==5&&E!==26&&E!==27||W===null||(L=W,u?(W=Mo(a,c),W!=null&&g.unshift(el(a,W,L))):u||(W=Mo(a,c),W!=null&&g.push(el(a,W,L)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var iM=/\r\n?/g,aM=/\u0000|\uFFFD/g;function M_(t){return(typeof t=="string"?t:""+t).replace(iM,`
`).replace(aM,"")}function E_(t,n){return n=M_(n),M_(t)===n}function Ie(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||as(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&as(t,""+r);else return;break;case"className":Pl(t,"class",r);break;case"tabIndex":Pl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,r);break;case"style":vm(t,r,c);return;case"data":if(n!=="object"){Pl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",u.name,u,null),Ie(t,n,"formEncType",u.formEncType,u,null),Ie(t,n,"formMethod",u.formMethod,u,null),Ie(t,n,"formTarget",u.formTarget,u,null)):(Ie(t,n,"encType",u.encType,u,null),Ie(t,n,"method",u.method,u,null),Ie(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":xe("beforetoggle",t),xe("toggle",t),zl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":zl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ex.get(a)||a,zl(t,a,r);else return}Ue=!0}function Kh(t,n,a,r,u,c){switch(a){case"style":vm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")as(t,r);else if(typeof r=="number"||typeof r=="bigint")as(t,""+r);else return;break;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):zl(t,a,r)}return}Ue=!0}function On(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,c,g,a,null)}}u&&Ie(t,n,"srcSet",a.srcSet,a,null),r&&Ie(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var E=c=g=u=null,L=null,W=null;for(r in a)if(a.hasOwnProperty(r)){var it=a[r];if(it!=null)switch(r){case"name":u=it;break;case"type":g=it;break;case"checked":L=it;break;case"defaultChecked":W=it;break;case"value":c=it;break;case"defaultValue":E=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:Ie(t,n,r,it,a,null)}}pm(t,c,E,L,W,g,u,!1);return;case"select":xe("invalid",t),r=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ie(t,n,u,E,a,null)}n=c,a=g,t.multiple=!!r,n!=null?is(t,!!r,n,!1):a!=null&&is(t,!!r,a,!0);return;case"textarea":xe("invalid",t),c=u=r=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ie(t,n,g,E,a,null)}gm(t,r,u,c);return;case"option":for(L in a)if(a.hasOwnProperty(L)&&(r=a[L],r!=null))switch(L){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,L,r,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(r=0;r<tl.length;r++)xe(tl[r],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(r=a[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,W,r,a,null)}return;default:if(Qc(n)){for(it in a)a.hasOwnProperty(it)&&(r=a[it],r!==void 0&&Kh(t,n,it,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ie(t,n,E,r,a,null))}var rM={};function sM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,E=null,L=null,W=null,it=null;for($ in a){var dt=a[$];if(a.hasOwnProperty($)&&dt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":L=dt;default:r.hasOwnProperty($)||Ie(t,n,$,null,r,dt)}}for(var k in r){var $=r[k];if(dt=a[k],r.hasOwnProperty(k)&&($!=null||dt!=null))switch(k){case"type":$!==dt&&(Ue=!0),c=$;break;case"name":$!==dt&&(Ue=!0),u=$;break;case"checked":$!==dt&&(Ue=!0),W=$;break;case"defaultChecked":$!==dt&&(Ue=!0),it=$;break;case"value":$!==dt&&(Ue=!0),g=$;break;case"defaultValue":$!==dt&&(Ue=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,n));break;default:$!==dt&&Ie(t,n,k,$,r,dt)}}Zc(t,g,E,L,W,it,c,u);return;case"select":$=g=E=k=null;for(c in a)if(L=a[c],a.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":$=L;default:r.hasOwnProperty(c)||Ie(t,n,c,null,r,L)}for(u in r)if(c=r[u],L=a[u],r.hasOwnProperty(u)&&(c!=null||L!=null))switch(u){case"value":c!==L&&(Ue=!0),k=c;break;case"defaultValue":c!==L&&(Ue=!0),E=c;break;case"multiple":c!==L&&(Ue=!0),g=c;default:c!==L&&Ie(t,n,u,c,r,L)}n=E,a=g,r=$,k!=null?is(t,!!a,k,!1):!!r!=!!a&&(n!=null?is(t,!!a,n,!0):is(t,!!a,a?[]:"",!1));return;case"textarea":$=k=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,r,u)}for(g in r)if(u=r[g],c=a[g],r.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(Ue=!0),k=u;break;case"defaultValue":u!==c&&(Ue=!0),$=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Ie(t,n,g,u,r,c)}mm(t,k,$);return;case"option":for(var Dt in a)if(k=a[Dt],a.hasOwnProperty(Dt)&&k!=null&&!r.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:Ie(t,n,Dt,null,r,k)}for(L in r)if(k=r[L],$=a[L],r.hasOwnProperty(L)&&k!==$&&(k!=null||$!=null))switch(L){case"selected":k!==$&&(Ue=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ie(t,n,L,k,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)k=a[qt],a.hasOwnProperty(qt)&&k!=null&&!r.hasOwnProperty(qt)&&Ie(t,n,qt,null,r,k);for(W in r)if(k=r[W],$=a[W],r.hasOwnProperty(W)&&k!==$&&(k!=null||$!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(s(137,n));break;default:Ie(t,n,W,k,r,$)}return;default:if(Qc(n)){for(var ce in a)k=a[ce],a.hasOwnProperty(ce)&&k!==void 0&&!r.hasOwnProperty(ce)&&Kh(t,n,ce,void 0,r,k);for(it in r)k=r[it],$=a[it],!r.hasOwnProperty(it)||k===$||k===void 0&&$===void 0||Kh(t,n,it,k,r,$);return}}for(var q in a)k=a[q],a.hasOwnProperty(q)&&k!=null&&!r.hasOwnProperty(q)&&Ie(t,n,q,null,r,k);for(dt in r)k=r[dt],$=a[dt],!r.hasOwnProperty(dt)||k===$||k==null&&$==null||Ie(t,n,dt,k,r,$)}function T_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,g=u.initiatorType,E=u.duration;if(c&&E&&T_(g)){for(g=0,E=u.responseEnd,r+=1;r<a.length;r++){var L=a[r],W=L.startTime;if(W>E)break;var it=L.transferSize,dt=L.initiatorType;it&&T_(dt)&&(L=L.responseEnd,g+=it*(L<E?1:(E-W)/(L-W)))}if(--r,n+=8*(c+g)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qh=null,Jh=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function b_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function A_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function R_(t,n,a,r){return a=nl(a).createElement(t),a[Rt]=r,a[Ut]=n,On(a,t,n),Ze(a),a}function $h(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var td=null;function lM(){var t=window.event;return t&&t.type==="popstate"?t===td?!1:(td=t,!0):(td=null,!1)}var ed=typeof setTimeout=="function"?setTimeout:void 0,uM=typeof clearTimeout=="function"?clearTimeout:void 0,w_=typeof Promise=="function"?Promise:void 0,C_=typeof requestAnimationFrame=="function"?requestAnimationFrame:ed,cM=typeof queueMicrotask=="function"?queueMicrotask:typeof w_<"u"?function(t){return w_.resolve(null).then(t).catch(fM)}:ed;function fM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function D_(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Gs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ud(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ud(a);for(var c=a.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&ud(t.ownerDocument.body);a=u}while(a);Gs(n)}function U_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function N_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function L_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function hM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function nd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return hM(n,a,t)}function dM(t){return t.documentElement.clientHeight}function pM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function mM(t,n,a,r,u,c,g,E,L){var W=n.nodeType===9?n:n.ownerDocument;try{var it=W.startViewTransition({update:function(){var k=W.defaultView,$=k.navigation&&k.navigation.transition,Dt=W.fonts.status;r();var qt=[];if(Dt==="loaded"&&(dM(W),W.fonts.status==="loading"&&qt.push(W.fonts.ready)),Dt=qt.length,t!==null)for(var ce=t.suspenseyImages,q=0,B=0;B<ce.length;B++){var J=ce[B];if(!J.complete){var ft=J.getBoundingClientRect();if(0<ft.bottom&&0<ft.right&&ft.top<k.innerHeight&&ft.left<k.innerWidth){if(q+=tv(J),q>qu){qt.length=Dt;break}J=new Promise(pM.bind(J)),qt.push(J)}}}if(0<qt.length)return k=Promise.race([Promise.all(qt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(u,u),($?Promise.allSettled([$.finished,k]):k).then(c,c);if(u(),$)return $.finished.then(c,c);c()},types:a});W.__reactViewTransition=it;var dt=[];return it.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),$=0;$<k.length;$++){var Dt=k[$],qt=Dt.effect,ce=qt.pseudoElement;if(ce!=null&&ce.startsWith("::view-transition")){dt.push(Dt),Dt=qt.getKeyframes();for(var q=ce=void 0,B=!0,J=0;J<Dt.length;J++){var ft=Dt[J],Ht=ft.width;if(ce===void 0)ce=Ht;else if(ce!==Ht){B=!1;break}if(Ht=ft.height,q===void 0)q=Ht;else if(q!==Ht){B=!1;break}delete ft.width,delete ft.height,ft.transform==="none"&&delete ft.transform}B&&ce!==void 0&&q!==void 0&&(qt.setKeyframes(Dt),B=getComputedStyle(qt.target,qt.pseudoElement),B.width!==ce||B.height!==q)&&(B=Dt[0],B.width=ce,B.height=q,B=Dt[Dt.length-1],B.width=ce,B.height=q,qt.setKeyframes(Dt))}}g()},function(k){W.__reactViewTransition===it&&(W.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&L(k)}finally{r(),u(),g()}}),it.finished.finally(function(){for(var k=0;k<dt.length;k++)dt[k].cancel();W.__reactViewTransition===it&&(W.__reactViewTransition=null),E()}),it}catch{return r(),u(),g(),null}}function Gr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function O_(t){return{name:t,group:new Gr("group",t),imagePair:new Gr("image-pair",t),old:new Gr("old",t),new:new Gr("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(P_(c,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(L){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,L):n.handleEvent(L)}),r!==null&&(u=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=zs(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,gM,t,E,r)}this._eventListeners=c}};function gM(t,n,a,r){return x(t).addEventListener(n,a,r),!1}oi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=P_(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=zs(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,_M,t,a,u),r.splice(n,1),c!==null&&c()}};function _M(t,n,a,r){return x(t).removeEventListener(n,a,r),!1}function zs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function z_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function P_(t,n,a,r){if(t.length===0)return-1;r=z_(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&z_(c.optionsOrUseCapture)===r)return u}return-1}oi.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,zs(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,zs(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,I_,t,void 0,void 0)};function I_(t,n){return t.tag===6?!1:(t=x(t),CM(t,n))}oi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,id,n,void 0,void 0);for(var a=n.length-1;0<=a&&!I_(n[a],t);a--);};function id(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=x(t),t=nl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,vM,t,void 0,void 0))};function vM(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,yM,t,void 0,void 0)};function yM(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,xM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function xM(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Ci=[],ad=!1;function SM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),ad||(ad=!0,DM(function(){ad=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,MM,t,void 0,void 0),t};function MM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,id,a,void 0,void 0);var r=x(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),u=x(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),L=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||EM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function EM(t,n,a,r,u){var c=Zt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=G(a,c,Y),n===null?n=!1:(m(n,!0,z,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=G(r,c,Y),n===null?n=!1:(m(n,!0,U,c,r),c=y,P=y=null,n=c!==null)),n):!1}function B_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,id,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=x(r),B_(t,a);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=x(u),B_(u,a)):x(u).scrollIntoView(t),r+=a?-1:1}};function TM(t,n){return t=x(t),F_(t,n),!1}function F_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function H_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,zs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,E=0;E<Ci.length;E++){var L=Ci[E];(L.fragmentInstance!==n||L.observer!==c||L.instance!==t)&&(Ci[g++]=L)}Ci.length=g,c.observe(t)}),F_(t,n))}function bM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,zs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?SM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function rd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rd(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function AM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function RM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=_i(t.nextSibling),t===null))return null;return t}function G_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function sd(t){return t.data==="$?"||t.data==="$~"}function od(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function wM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ld=null;function V_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return _i(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function X_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function CM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function DM(t){C_(function(){C_(function(n){return t(n)})})}function k_(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Y_(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ie(t,n,r,null,rM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),ve(t)}function ud(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var vi=new Map,q_=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=Bt.d;Bt.d={f:UM,r:NM,D:LM,C:OM,L:zM,m:PM,X:BM,S:IM,M:FM};function UM(){var t=ga.f(),n=Iu();return t||n}function NM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?jg(n):ga.r(t)}var Ps=typeof document>"u"?null:document;function W_(t,n,a){var r=Ps;if(r&&typeof n=="string"&&n){var u=ci(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),q_.has(u)||(q_.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),On(n,"link",t),Ze(n),r.head.appendChild(n)))}}function LM(t){ga.D(t),W_("dns-prefetch",t,null)}function OM(t,n){ga.C(t,n),W_("preconnect",t,n)}function zM(t,n,a){ga.L(t,n,a);var r=Ps;if(r&&t&&n){var u='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ci(a.imageSizes)+'"]')):u+='[href="'+ci(t)+'"]';var c=u;switch(n){case"style":c=Is(t);break;case"script":c=Bs(t)}if(!(vi.has(c)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),vi.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(al(c))||n==="script"&&r.querySelector(rl(c))))){var g=r.createElement("link");On(g,"link",t),n==="style"&&(g[Ve]=!0,g.onload=g.onerror=function(){In(g)}),Ze(g),r.head.appendChild(g)}}}function PM(t,n){ga.m(t,n);var a=Ps;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Bs(t)}if(!vi.has(c)&&(t=O({rel:"modulepreload",href:t},n),vi.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(c)))return}r=a.createElement("link"),On(r,"link",t),Ze(r),a.head.appendChild(r)}}}function IM(t,n,a){ga.S(t,n,a);var r=Ps;if(r&&t){var u=Mn(r).hoistableStyles,c=Is(t);n=n||"default";var g=u.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(al(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=vi.get(c))&&cd(t,a);var L=g=r.createElement("link");Ze(L),On(L,"link",t),L._p=new Promise(function(W,it){L.onload=W,L.onerror=it}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,ku(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:E},u.set(c,g)}}}function BM(t,n){ga.X(t,n);var a=Ps;if(a&&t){var r=Mn(a).hoistableScripts,u=Bs(t),c=r.get(u);c||(c=a.querySelector(rl(u)),c||(t=O({src:t,async:!0},n),(n=vi.get(u))&&fd(t,n),c=a.createElement("script"),Ze(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function FM(t,n){ga.M(t,n);var a=Ps;if(a&&t){var r=Mn(a).hoistableScripts,u=Bs(t),c=r.get(u);c||(c=a.querySelector(rl(u)),c||(t=O({src:t,async:!0,type:"module"},n),(n=vi.get(u))&&fd(t,n),c=a.createElement("script"),Ze(c),On(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function j_(t,n,a,r){var u=(u=N.current)?il(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Is(a.href),n=Mn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Is(a.href);var c=Mn(u).hoistableStyles,g=c.get(t);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=u.querySelector(al(t)))?c._p||(g.instance=c,g.state.loading=5):(c=vi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},vi.set(t,c)),HM(u,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Bs(a),n=Mn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Is(t){return'href="'+ci(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function Z_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function HM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=In.bind(null,n),On(n,"link",a),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Bs(t){return'[src="'+ci(t)+'"]'}function rl(t){return"script[async]"+t}function K_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ci(a.href)+'"]');if(r)return n.instance=r,Ze(r),r;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),On(r,"style",u),ku(r,a.precedence,t),n.instance=r;case"stylesheet":u=Is(a.href);var c=t.querySelector(al(u));if(c)return n.state.loading|=4,n.instance=c,Ze(c),c;r=Z_(a),(u=vi.get(u))&&cd(r,u),c=(t.ownerDocument||t).createElement("link"),Ze(c);var g=c;return g._p=new Promise(function(E,L){g.onload=E,g.onerror=L}),On(c,"link",r),n.state.loading|=4,ku(c,a.precedence,t),n.instance=c;case"script":return c=Bs(a.src),(u=t.querySelector(rl(c)))?(n.instance=u,Ze(u),u):(r=a,(u=vi.get(c))&&(r=O({},a),fd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ze(u),On(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ku(r,a.precedence,t));return n.instance}function ku(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function cd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function fd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yu=null;function Q_(t,n,a){if(Yu===null){var r=new Map,u=Yu=new Map;u.set(a,r)}else u=Yu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ye]||c[Rt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function hd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function GM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function J_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function $_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function tv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ev(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=tv(n),t.suspenseyImages.push(n)),t=kM.bind(t),n.decode().then(t,t))}function VM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Is(r.href),c=n.querySelector(al(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ze(c);return}c=n.ownerDocument||n,r=Z_(r),(u=vi.get(u))&&cd(r,u),c=c.createElement("link"),Ze(c);var g=c;g._p=new Promise(function(E,L){g.onload=E,g.onerror=L}),On(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qu=0;function XM(t,n){return t.stylesheets&&t.count===0&&ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&qu===0&&(qu=62500*oM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ju(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>qu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function nv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,nv(this)}function kM(){this.imgCount--,nv(this)}var Wu=null;function ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wu=new Map,n.forEach(YM,t),Wu=null,sl.call(t))}function YM(t,n){if(!(n.state.loading&4)){var a=Wu.get(t);if(a)var r=a.get(null);else{a=new Map,Wu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,u),a.set(g,u),this.count++,r=sl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Fs={$$typeof:ct,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function qM(t,n,a,r,u,c,g,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function iv(t,n,a,r,u,c,g,E,L,W,it,dt){return t=new qM(t,n,a,g,L,W,it,dt,E),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=Rf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Uf(c),t}function av(t){return t?(t=fs,t):fs}function rv(t,n,a,r,u,c){u=av(u),r.context===null?r.context=u:r.pendingContext=u,r=Ga(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Va(t,r,n),a!==null&&(Jn(a,t,n),Io(a,t,n))}function sv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dd(t,n){sv(t,n),(t=t.alternate)&&sv(t,n)}function ov(t){if(t.tag===13||t.tag===31){var n=Tr(t,67108864);n!==null&&Jn(n,t,67108864),dd(t,67108864)}}function lv(t){if(t.tag===13||t.tag===31){var n=si();n=ot(n);var a=Tr(t,n);a!==null&&Jn(a,t,n),dd(t,n)}}var Hs=!0;function WM(t,n,a,r){var u=bt.T;bt.T=null;var c=Bt.p;try{Bt.p=2,pd(t,n,a,r)}finally{Bt.p=c,bt.T=u}}function jM(t,n,a,r){var u=bt.T;bt.T=null;var c=Bt.p;try{Bt.p=8,pd(t,n,a,r)}finally{Bt.p=c,bt.T=u}}function pd(t,n,a,r){if(Hs){var u=md(r);if(u===null)Zh(t,n,r,Zu,a),cv(t,r);else if(KM(u,t,n,a,r))r.stopPropagation();else if(cv(t,r),n&4&&-1<ZM.indexOf(t)){for(;u!==null;){var c=Je(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Pi(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var L=1<<31-Pn(g);E.entanglements[1]|=L,g&=~L}Wi(c),(Le&6)===0&&(Ou=V()+500,$o(0))}}break;case 31:case 13:E=Tr(c,2),E!==null&&Jn(E,c,2),Iu(),dd(c,2)}if(c=md(r),c===null&&Zh(t,n,r,Zu,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else Zh(t,n,r,null,a)}}function md(t){return t=$c(t),gd(t)}var Zu=null;function gd(t){if(Zu=null,t=Zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zu=t,null}function uv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ut:return 2;case vt:return 8;case Ot:case It:return 32;case oe:return 268435456;default:return 32}default:return 32}}var _d=!1,tr=null,er=null,nr=null,ol=new Map,ll=new Map,ir=[],ZM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function cv(t,n){switch(t){case"focusin":case"focusout":tr=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":nr=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function ul(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Je(n),n!==null&&ov(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function KM(t,n,a,r,u){switch(n){case"focusin":return tr=ul(tr,t,n,a,r,u),!0;case"dragenter":return er=ul(er,t,n,a,r,u),!0;case"mouseover":return nr=ul(nr,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return ol.set(c,ul(ol.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,ll.set(c,ul(ll.get(c)||null,t,n,a,r,u)),!0}return!1}function fv(t){var n=Zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){lv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){lv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=md(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Jc=r,a.target.dispatchEvent(r),Jc=null}else return n=Je(a),n!==null&&ov(n),t.blockedOn=a,!1;n.shift()}return!0}function hv(t,n,a){Ku(t)&&a.delete(n)}function QM(){_d=!1,tr!==null&&Ku(tr)&&(tr=null),er!==null&&Ku(er)&&(er=null),nr!==null&&Ku(nr)&&(nr=null),ol.forEach(hv),ll.forEach(hv)}function Qu(t,n){t.blockedOn===n&&(t.blockedOn=null,_d||(_d=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,QM)))}var Ju=null;function dv(t){Ju!==t&&(Ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ju===t&&(Ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(gd(r||a)===null)continue;break}var c=Je(a);c!==null&&(t.splice(n,3),n-=3,Jf(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Gs(t){function n(L){return Qu(L,t)}tr!==null&&Qu(tr,t),er!==null&&Qu(er,t),nr!==null&&Qu(nr,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<ir.length;a++){var r=ir[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ir.length&&(a=ir[0],a.blockedOn===null);)fv(a),a.blockedOn===null&&ir.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],g=u[Ut]||null;if(typeof c=="function")g||dv(a);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Ut]||null)E=g.formAction;else if(gd(u)!==null)continue}else E=g.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),dv(a)}}}function pv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function vd(t){this._internalRoot=t}$u.prototype.render=vd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=si();rv(a,r,t,n,null,null)},$u.prototype.unmount=vd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;rv(t.current,2,null,t,null,null),Iu(),n[$t]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var n=Q();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ir.length&&n!==0&&n<ir[a].priority;a++);ir.splice(a,0,t),a===0&&fv(t)}};var mv=e.version;if(mv!=="19.3.1")throw Error(s(527,mv,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var JM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{Te=tc.inject(JM),je=tc}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=a0,c=r0,g=s0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=iv(t,1,!1,null,null,a,r,null,u,c,g,pv),t[$t]=n.current,jh(t),new vd(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=a0,g=r0,E=s0,L=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(L=a.formState)),n=iv(t,1,!0,n,a??null,r,u,L,c,g,E,pv),n.context=av(null),a=n.current,r=si(),r=ot(r),u=Ga(r),u.callback=null,Va(a,u,r),a=r,n.current.lanes=a,Sr(n,a),Wi(n),t[$t]=n.current,jh(t),new $u(n)},fl.version="19.3.1",fl}var bv;function lE(){if(bv)return Sd.exports;bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sd.exports=oE(),Sd.exports}var uE=lE();const we="./",hr={name:"Kshitij Bhagwat",title:"Kshitij Bhagwat — Video Editor & Graphic Designer",socials:[{label:"Resume",href:`${we}resume.pdf`},{label:"Email",href:"mailto:kshitij0105@gmail.com"},{label:"LinkedIn",href:"https://www.linkedin.com/in/kshitij-bhagwat-aa3462408/"},{label:"YouTube",href:"https://www.youtube.com/channel/UCfgPHtIF_3KOMyZ44jAHcqg"},{label:"Instagram",href:"https://www.instagram.com/wack_yverse.011?evlk=cjR6Z2QzemU4YXYy"}],framesLabel:"Frames",framesSubtitle:"Graphic work, airport standees, campaign flyers, and video stills."},oo=[{id:"intro",shortYear:"Hi",shortName:"Intro",plinthTitle:"KSHITIJ BHAGWAT",theme:"dark",sceneType:"intro-camera",chips:[],lead:"Video Editor, Graphic Designer & Motion Graphic Designer.",note:"I'm Kshitij Bhagwat, from Mumbai. I create reels, brand videos and campaign content, from script to final edit.",ctaLabel:"Start at 2022 ↓"},{id:"revo-motion",shortYear:"2022–25",shortName:"Motion & 3D",plinthTitle:"MOTION & 3D",theme:"light",sceneType:"clapperboard",chips:["After Effects","3D Animation","Logo Reveals","Glitch FX"],years:"2022 — 2025",role:"3D Animation Certificate · Revo Institute",about:"Built motion graphics, kinetic logo reveals, and 3D animation fundamentals alongside BBA studies at Shoolini University.",did:["Completed 3D Animation Certificate Course at Revo Institute","Created electric arc, glitch particle, and light-sweep logo reveals","Designed custom title cards and kinetic typography rigs in After Effects","Built foundational pacing and visual rhythm across short motion studies"],projects:[{label:"PUBG Electric Logo",caseId:"pubg-logo"},{label:"HORIZON Glitch Reveal",caseId:"horizon-glitch"},{label:"KB Monogram Reveal",caseId:"kb-reveal"}]},{id:"markit-care",shortYear:"2023–24",shortName:"MARKit Care",plinthTitle:"MARKIT CARE",theme:"dark",sceneType:"studio-monitor",chips:["Premiere Pro","After Effects","YouTube","Color Grading"],years:"Nov 2023 — May 2024",role:"Video Editor Intern · Vikhroli",about:"Edited high-retention long-form historical documentaries for RoadWheel Rane (1.3M+ views) and political campaign reels.",did:["Edited full-length YouTube episodes for RoadWheel Rane (1.3M+ & 977K+ views)","Cut reels for political campaigns and brand promotions","Added Marathi subtitles, map animations, and stylised recap graphics","Performed colour grading and audio sweetening for on-location vlogs"],projects:[{label:"Murud Janjira Fort (1.3M+)",caseId:"murud-janjira"},{label:"Sinhgad Fort Pt. 3 (977K+)",caseId:"sinhgad-fort"},{label:"Lohagad Fort",href:"https://www.youtube.com/watch?v=r6slUq72VqU"},{label:"Kulaba Fort",href:"https://www.youtube.com/watch?v=3LYHSZv_fGU"},{label:"Ramshej Fort",href:"https://www.youtube.com/watch?v=QAw3MSdnfLk"},{label:"Padmadurg Fort",href:"https://www.youtube.com/watch?v=1mP9Ov5bRqE"}]},{id:"virtuoweb",shortYear:"2024",shortName:"Virtuoweb",plinthTitle:"VIRTUOWEB",theme:"light",sceneType:"waveform-stage",chips:["BFSI Video","Reels & Shorts","VO Sync","Channel Ops"],years:"Jul 2024 — Oct 2024",role:"Executive Graphics Designer · Thane",about:"Produced BFSI explainer videos on loans, mortgages, and financial services, syncing clean motion visuals to voice-overs.",did:["Edited BFSI videos on loans, mortgages, and financial services","Synced motion callouts, lower thirds, and B-roll to voice-overs","Created short-form vertical cuts for Instagram Reels and YouTube Shorts","Managed company social media pages and YouTube channels"]},{id:"independent-reels",shortYear:"2024–25",shortName:"Brand & Tech",plinthTitle:"BRAND & TECH",theme:"dark",sceneType:"timeline-windows",chips:["Premiere Pro","After Effects","Claude","Gemini"],years:"2024 — 2025",role:"Independent Video Editor & Motion Designer",about:"Crafted presenter-led brand stories, Hinglish creator reels, and AI-assisted tech explainers from script to final cut.",did:["Cut presenter-led sneaker market story for Comet Shoes with light-leak transitions","Built 59s RAM & SSD price explainer with motion charts and hardware B-roll","Edited 17s Hinglish creator reel with 3D-tilted phone mockups and animated currency","Combined AI concept tools (Gemini, Claude) with Premiere Pro and After Effects"],projects:[{label:"Comet Shoes Story",caseId:"comet-shoes"},{label:"RAM & SSD Explainer",caseId:"ram-ssd"},{label:"Khushi: FB Bonus",caseId:"khushi-facebook"}]},{id:"wacky-verse",shortYear:"2025–Now",shortName:"Wacky Verse",plinthTitle:"WACKY VERSE",theme:"light",sceneType:"film-reel",chips:["YouTube Shorts","Instagram Reels","Storytelling","VFX"],years:"2025 — Now",role:"Creator & Editor · WACKYVERSE011",about:"Running my own creator channel exploring weird history, mind-blowing science facts, wild animations, and unexpected twists.",did:["Scripted, edited, and animated viral-paced vertical Shorts and Reels","Designed high-contrast hooks, kinetic captions, and retention sound effects","Published across YouTube Shorts, Instagram Reels, and Facebook"],projects:[{label:"Bridge Missed by 54 CM",caseId:"wv-bridge"},{label:"Golf Ball 2X Farther",caseId:"wv-golf"},{label:"Earth Stopped 1 Sec",caseId:"wv-earth"},{label:"Hiroo Onoda WWII",caseId:"wv-onoda"}]},{id:"mediamiles",shortYear:"2026–Now",shortName:"Mediamiles",plinthTitle:"MEDIAMILES",theme:"dark",sceneType:"color-nodes",chips:["After Effects","Premiere Pro","Higgsfield","Campaigns"],years:"Jan 2026 — Present",role:"Video Editor / Graphic Designer · Thane",about:"Handling end-to-end video production, motion graphics, and airport marketing campaigns for AllMiles and AllMiles Kaptan.",did:["Produce brand videos, reels, and campaign spots for AllMiles & AllMiles Kaptan","Handle end-to-end production: scripting, shooting, editing, and post","Create motion graphics, geometric shard transitions, and AI-assisted car shots","Manage WhatsApp Broadcast campaigns and brand presence on Explurger"],projects:[{label:"AllMiles: IPL Finals",caseId:"allmiles-ipl"},{label:"AllMiles: Mumbai Hustle",caseId:"allmiles-hustle"},{label:"AllMiles x Tokyo Drift",caseId:"allmiles-tokyo"},{label:"AllMiles: Testimonial",caseId:"allmiles-testimonial"}]},{id:"graphic-ai",shortYear:"2026",shortName:"Graphic & AI",plinthTitle:"GRAPHIC & AI",theme:"light",sceneType:"multicam-frame",chips:["Photoshop","Canva","Gemini","Google Flow"],years:"2026",role:"Marketing Collateral & AI Concept Design",about:"Designing Navi Mumbai airport standees, B2B corporate mobility flyers, WhatsApp broadcasts, and product concept ads.",did:["Designed digital airport standees for Navi Mumbai International Airport","Created B2B corporate mobility flyers and WhatsApp broadcast creatives","Built Spider-Verse-inspired sneaker product concept ad in Canva & Photoshop","Leveraged Higgsfield, Gemini, and Google Flow for rapid visual concepting"],projects:[{label:"AllMiles Navi Mumbai Standee",href:`${we}#/frames`},{label:"Corporate Mobility Flyer",href:`${we}#/frames`},{label:"Spider-Verse Sneaker Ad",href:`${we}#/frames`}]},{id:"contact",shortYear:"Now",shortName:"Contact",plinthTitle:"KSHITIJ0105@GMAIL.COM",theme:"dark",sceneType:"contact-envelopes",chips:["+91 9552948047","Mumbai","LinkedIn","YouTube"]}],Av={"comet-shoes":{id:"comet-shoes",title:"Comet Shoes: Indian Sneaker Market Story",year:"2025",role:"Editor & Motion Designer",tools:"Premiere Pro · After Effects · Gemini",posterUrl:`${we}media/vid-comet-shoes.jpg`,videoUrl:`${we}media/vid-comet-shoes.mp4`,shape:"vertical",externalLabel:"Download Resume PDF",externalUrl:`${we}resume.pdf`,lead:"Presenter-led brand story on the Indian sneaker market, with animated captions, B-roll, and warm light-leak transitions.",paragraphs:["Built as a vertical-first brand storytelling reel balancing talking-head clarity with rapid product B-roll and kinetic captions.","Warm light-leak transitions bridge studio shots and street-style sneaker cutaways without breaking narrative momentum."],accentHue:24,timecode:"00:00:58:00"},"ram-ssd":{id:"ram-ssd",title:"Memory Price Alert 2027: RAM & SSD Explainer",year:"2025",role:"Editor & Concept",tools:"Premiere Pro · Claude · Gemini",posterUrl:`${we}media/vid-ram-ssd.jpg`,videoUrl:`${we}media/vid-ram-ssd.mp4`,shape:"vertical",externalLabel:"Download Resume PDF",externalUrl:`${we}resume.pdf`,lead:"59-second talking-head tech reel on rising RAM and SSD prices, with motion graphics, hardware B-roll, and a price-increase graphic.",paragraphs:["Structured to hook viewers in the first two seconds with a clear price-alert graphic before unpacking the supply-chain story.","Layered custom callouts and hardware close-ups to keep retention high across the full 59-second runtime."],accentHue:20,timecode:"00:00:59:00"},"khushi-facebook":{id:"khushi-facebook",title:"Khushi: Facebook Performance Bonus Explained",year:"2025",role:"Editor & Motion Graphics",tools:"Premiere Pro · After Effects",posterUrl:`${we}media/vid-khushi-facebook.jpg`,videoUrl:`${we}media/vid-khushi-facebook.mp4`,shape:"vertical",externalLabel:"Download Resume PDF",externalUrl:`${we}resume.pdf`,lead:"17-second Hinglish reel explaining Facebook Performance bonus, with animated captions, an animated ₹500 note, and 3D-tilted phone mockups.",paragraphs:["Tightly paced 17-second creator breakdown combining Hinglish kinetic subtitles with custom 3D-tilted UI phone mockups."],accentHue:28,timecode:"00:00:17:00"},"murud-janjira":{id:"murud-janjira",title:"Murud Janjira Fort (1.3M+ Views)",year:"2024",role:"Video Editor · RoadWheel Rane",tools:"Premiere Pro · After Effects",youtubeId:"Trz_S47EXgY",posterUrl:"https://img.youtube.com/vi/Trz_S47EXgY/hqdefault.jpg",shape:"horizontal",externalLabel:"Watch on YouTube",externalUrl:"https://www.youtube.com/watch?v=Trz_S47EXgY",lead:"Long-form sea fort exploration with clean fade-in transitions, Marathi captions, and steady presenter pacing.",paragraphs:["Edited for RoadWheel Rane during my tenure at MARKit Care, reaching over 1.3M+ views.","Focused on clean documentary pacing, map animations, and readable Marathi captions that support on-location storytelling."],accentHue:22,timecode:"1.3M+ VIEWS"},"sinhgad-fort":{id:"sinhgad-fort",title:"Sinhgad Fort, Part 3 (977K+ Views)",year:"2024",role:"Video Editor · RoadWheel Rane",tools:"Premiere Pro · After Effects",youtubeId:"9f_4qyzpMBM",posterUrl:"https://img.youtube.com/vi/9f_4qyzpMBM/hqdefault.jpg",shape:"horizontal",externalLabel:"Watch on YouTube",externalUrl:"https://www.youtube.com/watch?v=9f_4qyzpMBM",lead:"Historical trek episode with stylised black-and-white recap graphics, storytelling pace, and Marathi subtitles.",paragraphs:["Reached 977K+ views on YouTube with custom historical recap sequences and clean archival-inspired B&W framing."],accentHue:18,timecode:"977K+ VIEWS"},"pubg-logo":{id:"pubg-logo",title:"PUBG Mobile Electric Logo Reveal",year:"2024",role:"Motion Graphic Designer",tools:"After Effects",posterUrl:`${we}media/vid-pubg-logo.jpg`,videoUrl:`${we}media/vid-pubg-logo.mp4`,shape:"horizontal",externalLabel:"View Frames Gallery",externalUrl:`${we}#/frames`,lead:"6-second logo reveal with glowing gold electric arcs tracing the PUBG MOBILE logo on a dark reflective floor.",paragraphs:["Personal motion graphics study built in After Effects using Saber-style electric arc passes and specular floor reflections."],accentHue:36,timecode:"00:00:06:00"},"horizon-glitch":{id:"horizon-glitch",title:"HORIZON: Advanced Glitch Text Reveal",year:"2024",role:"Motion Graphic Designer",tools:"After Effects",posterUrl:`${we}media/vid-horizon-glitch.jpg`,videoUrl:`${we}media/vid-horizon-glitch.mp4`,shape:"horizontal",externalLabel:"View Frames Gallery",externalUrl:`${we}#/frames`,lead:"5-second glitch title animation where digital blocks and particles assemble into a neon-green HORIZON title.",paragraphs:["Built with displacement maps, chromatic RGB splits, and particle assembly keyframes in After Effects."],accentHue:145,timecode:"00:00:05:00"},"kb-reveal":{id:"kb-reveal",title:"KB Colourful Gradient Logo Reveal",year:"2024",role:"Motion Graphic Designer",tools:"After Effects",posterUrl:`${we}media/vid-kb-reveal.jpg`,videoUrl:`${we}media/vid-kb-reveal.mp4`,shape:"horizontal",externalLabel:"View Frames Gallery",externalUrl:`${we}#/frames`,lead:"3-second logo reveal where a purple-to-blue light sweep reveals a KB monogram on a dark background.",paragraphs:["Minimalist personal brand sting designed for intro/outro bumpers across social reels."],accentHue:255,timecode:"00:00:03:00"},"allmiles-ipl":{id:"allmiles-ipl",title:"AllMiles: IPL Finals Fever Contest",year:"2026",role:"Video Editor & Motion · Mediamiles",tools:"After Effects · Premiere Pro",instagramId:"DWbgsASkYVP",shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/DWbgsASkYVP/",lead:"High-energy sports campaign reel with textured orange and navy backdrops, sharp geometric shard transitions, and kinetic typography.",paragraphs:["Created for AllMiles during the IPL Finals campaign, designed to drive contest entries with fast match-day pacing and bold brand typography."],accentHue:22,timecode:"REEL · 9:16"},"allmiles-hustle":{id:"allmiles-hustle",title:"AllMiles: Mumbai Hustle Commercial",year:"2026",role:"Video Editor & AI Visuals · Mediamiles",tools:"Premiere Pro · Higgsfield",instagramId:"DUniDFiCPdX",shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/DUniDFiCPdX/",lead:"Corporate commute spot contrasting Mumbai's fast skyline with comfortable backseat rides, motion-blurred car shots, and clear text hierarchy.",paragraphs:["Blended live-action Mumbai commute pacing with Higgsfield-assisted visual shots to position AllMiles for busy corporate travelers."],accentHue:210,timecode:"REEL · 9:16"},"allmiles-tokyo":{id:"allmiles-tokyo",title:"AllMiles x Tokyo Drift: Peak Hour Traffic",year:"2026",role:"Motion & Edit · Mediamiles",tools:"After Effects",instagramId:"DVEMYcAiLtp",shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/DVEMYcAiLtp/",lead:"Pop-culture mashup of Tokyo Drift clips and an AI-generated AllMiles sedan shot, paced for social engagement.",paragraphs:["Built around beat-synced whip cuts and meme-friendly pacing for peak-hour commuter engagement."],accentHue:18,timecode:"REEL · 9:16"},"allmiles-testimonial":{id:"allmiles-testimonial",title:"AllMiles: Happy Customer Testimonial",year:"2026",role:"Video Editor · Mediamiles",tools:"Premiere Pro · After Effects",instagramId:"DaUf_XYgOVy",shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/DaUf_XYgOVy/",lead:"Branded customer testimonial reel with an animated title card, Mumbai skyline graphics, and clean speech-bubble framing.",paragraphs:["Turned authentic rider feedback into a clean, trustworthy social proof reel with branded lower thirds."],accentHue:30,timecode:"REEL · 9:16"},"wv-bridge":{id:"wv-bridge",title:"Germany & Switzerland Built a Bridge That Missed by 54 CM!",year:"2025",role:"Creator & Editor · Wacky Verse",tools:"Premiere Pro · After Effects",youtubeId:"E5kG0ji8NsM",posterUrl:"https://img.youtube.com/vi/E5kG0ji8NsM/hqdefault.jpg",shape:"vertical",externalLabel:"Watch on YouTube Shorts",externalUrl:"https://youtube.com/shorts/E5kG0ji8NsM",lead:"High-retention YouTube Short unpacking the true engineering story of the Hochrhein bridge elevation mismatch.",paragraphs:["Part of WACKYVERSE011—fast visual storytelling with map callouts, kinetic captions, and sound design."],accentHue:22,timecode:"SHORT · 9:16"},"wv-golf":{id:"wv-golf",title:"Why Breaking a Golf Ball Makes It Fly 2X Farther!",year:"2025",role:"Creator & Editor · Wacky Verse",tools:"Premiere Pro · After Effects",youtubeId:"ksvhJzuKvyA",posterUrl:"https://img.youtube.com/vi/ksvhJzuKvyA/hqdefault.jpg",shape:"vertical",externalLabel:"Watch on YouTube Shorts",externalUrl:"https://youtube.com/shorts/ksvhJzuKvyA",lead:"Science-fact YouTube Short explaining dimple aerodynamics and why scuffed golf balls fly farther.",paragraphs:["Edited with punchy visual hooks, animated physics comparisons, and crisp subtitle pacing."],accentHue:140,timecode:"SHORT · 9:16"},"wv-earth":{id:"wv-earth",title:"What If Earth Stopped Spinning for Just 1 Second?",year:"2025",role:"Creator & Editor · Wacky Verse",tools:"Premiere Pro · After Effects",instagramId:"DgnRFOQocz0",posterUrl:`${we}media/wackyverse-banner.jpg`,shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/DgnRFOQocz0/",lead:"What-if physics Reel visualizing supersonic winds and momentum if Earth paused for one second.",paragraphs:["Produced for WACKYVERSE011 on Instagram Reels using dramatic sound risers and fast visual cutaways."],accentHue:215,timecode:"REEL · 9:16"},"wv-onoda":{id:"wv-onoda",title:"The Soldier Who Fought WWII for 29 Years | Hiroo Onoda",year:"2025",role:"Creator & Editor · Wacky Verse",tools:"Premiere Pro · After Effects",instagramId:"Dg7rA2gCgan",posterUrl:`${we}media/wackyverse-logo.jpg`,shape:"vertical",externalLabel:"Open Reel on Instagram",externalUrl:"https://www.instagram.com/reel/Dg7rA2gCgan/",lead:"Weird-history Reel telling the story of Hiroo Onoda, who held his post in the jungle for 29 years.",paragraphs:["Archival-styled storytelling with atmospheric sound design and paced historical captions."],accentHue:16,timecode:"REEL · 9:16"}},ec=["comet-shoes","ram-ssd","khushi-facebook","murud-janjira","sinhgad-fort","allmiles-ipl","allmiles-hustle","allmiles-tokyo","allmiles-testimonial","wv-bridge","wv-golf","wv-earth","wv-onoda","pubg-logo","horizon-glitch","kb-reveal"],ji=[{id:"g01",title:"AllMiles Navi Mumbai Airport Cab Standee",camera:"Gemini · Photoshop · AllMiles",ratio:.72,hue:22,imageUrl:`${we}media/allmiles-navi-mumbai-standee.jpg`},{id:"g02",title:"AllMiles Corporate Mobility B2B Flyer",camera:"Gemini · Photoshop · AllMiles",ratio:.78,hue:210,imageUrl:`${we}media/allmiles-b2b-flyer.jpg`},{id:"g03",title:"AllMiles Ride Booking WhatsApp Broadcast",camera:"Gemini · Photoshop · AllMiles",ratio:1,hue:28,imageUrl:`${we}media/allmiles-whatsapp-broadcast.jpg`},{id:"g04",title:"AllMiles Premium Cabs Airport Standee",camera:"Photoshop · AllMiles",ratio:.72,hue:200,imageUrl:`${we}media/allmiles-premium-cabs-standee.jpg`},{id:"g05",title:"Spider-Man Spider-Verse Sneaker Ad",camera:"Canva · Photoshop · Personal Concept",ratio:.85,hue:12,imageUrl:`${we}media/spiderman-shoes.jpg`},{id:"g06",title:"WACKYVERSE011 Channel Banner",camera:"Brand Identity · Wacky Verse",ratio:1.78,hue:255,imageUrl:`${we}media/wackyverse-banner.jpg`},{id:"g07",title:"Comet Shoes: Indian Sneaker Market Still",camera:"Premiere Pro · After Effects",ratio:.65,hue:24,imageUrl:`${we}media/vid-comet-shoes.jpg`},{id:"g08",title:"Memory Price Alert 2027 — Frame",camera:"Premiere Pro · Motion Graphics",ratio:.65,hue:20,imageUrl:`${we}media/vid-ram-ssd.jpg`},{id:"g09",title:"PUBG Mobile Electric Logo Reveal",camera:"After Effects · 16:9",ratio:1.78,hue:36,imageUrl:`${we}media/vid-pubg-logo.jpg`},{id:"g10",title:"HORIZON: Glitch Text Reveal",camera:"After Effects · 16:9",ratio:1.78,hue:145,imageUrl:`${we}media/vid-horizon-glitch.jpg`}];function rp(o){const e=o.width??1280,i=o.height??720,s=o.hue,l=(s+185)%360,f=o.timecode??"00:01:24:18",h=o.subtitle??"24FPS · ACEScct",d=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${i}" width="${e}" height="${i}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="hsl(${l}, 24%, 9%)"/>
        <stop offset="52%" stop-color="hsl(${s}, 38%, 14%)"/>
        <stop offset="100%" stop-color="hsl(${s}, 65%, 22%)"/>
      </linearGradient>
      <radialGradient id="glow" cx="64%" cy="42%" r="55%">
        <stop offset="0%" stop-color="hsla(${s}, 92%, 56%, 0.42)"/>
        <stop offset="55%" stop-color="hsla(${s}, 78%, 40%, 0.12)"/>
        <stop offset="100%" stop-color="transparent"/>
      </radialGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.09"/>
        </feComponentTransfer>
      </filter>
    </defs>

    <rect width="${e}" height="${i}" fill="url(#bg)"/>
    <rect width="${e}" height="${i}" fill="url(#glow)"/>

    <!-- Subtle anamorphic horizon & light streaks -->
    <line x1="0" y1="${i*.52}" x2="${e}" y2="${i*.52}" stroke="hsla(${s}, 95%, 64%, 0.25)" stroke-width="1.5"/>
    <ellipse cx="${e*.64}" cy="${i*.42}" rx="${e*.28}" ry="${i*.012}" fill="hsla(${s}, 95%, 70%, 0.28)"/>

    <!-- Technical viewfinder frame marks -->
    <g stroke="rgba(243,243,240,0.34)" stroke-width="1.2" fill="none">
      <path d="M 36 60 L 36 36 L 60 36"/>
      <path d="M ${e-60} 36 L ${e-36} 36 L ${e-36} 60"/>
      <path d="M 36 ${i-60} L 36 ${i-36} L 60 ${i-36}"/>
      <path d="M ${e-60} ${i-36} L ${e-36} ${i-36} L ${e-36} ${i-60}"/>
      <line x1="${e/2-14}" y1="${i/2}" x2="${e/2+14}" y2="${i/2}"/>
      <line x1="${e/2}" y1="${i/2-14}" x2="${e/2}" y2="${i/2+14}"/>
    </g>

    <!-- Film grain -->
    <rect width="${e}" height="${i}" filter="url(#grain)"/>

    <!-- Top-right timecode & camera spec -->
    <text x="${e-48}" y="58" text-anchor="end" font-family="monospace" font-size="14" fill="rgba(243,243,240,0.72)" letter-spacing="1.5">${f}</text>
    <text x="48" y="58" text-anchor="start" font-family="monospace" font-size="13" fill="rgba(243,243,240,0.58)" letter-spacing="1">${Rv(h)}</text>

    <!-- Subtle title watermark -->
    <text x="${e-48}" y="${i-46}" text-anchor="end" font-family="sans-serif" font-weight="700" font-size="16" fill="rgba(243,243,240,0.62)" letter-spacing="0.5">${Rv(o.title)}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(d)}`}function Rv(o){return o.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Kp({text:o,animKey:e,stepMs:i=24}){return pt.jsx("span",{"aria-label":o,children:Array.from(o).map((s,l)=>pt.jsx("span",{className:"rise-char",style:{animationDelay:`${l*i}ms`},"aria-hidden":"true",children:s===" "?" ":s},`${e}-${l}`))},e)}function cE({caseId:o,onClose:e,onSelectCase:i}){const[s,l]=en.useState(!1);if(en.useEffect(()=>{l(!1)},[o]),en.useEffect(()=>{if(!o)return;const v=m=>{m.key==="Escape"&&e()};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)},[o,e]),!o)return null;const f=Av[o];if(!f)return null;const h=ec.indexOf(o),d=ec[(h+1)%ec.length],p=Av[d],_=f.posterUrl??rp({title:f.title,subtitle:`${f.year} · ${f.tools}`,timecode:f.timecode,hue:f.accentHue,width:f.shape==="vertical"?720:1280,height:f.shape==="vertical"?1280:720});return pt.jsx("div",{className:"drawer-backdrop",role:"dialog","aria-modal":"true","aria-label":f.title,onClick:v=>{v.target===v.currentTarget&&e()},children:pt.jsxs("div",{className:"drawer-panel",children:[pt.jsxs("div",{className:"drawer-header",children:[pt.jsxs("span",{className:"drawer-meta-index",children:["Case ",h+1," / ",ec.length," · ",f.year]}),pt.jsx("button",{type:"button",className:"drawer-close",onClick:e,children:"Close ✕"})]}),pt.jsxs("div",{className:"drawer-scroll","data-case-scroll":"true",children:[pt.jsx("h2",{className:"drawer-title",children:pt.jsx(Kp,{text:f.title,animKey:f.id,stepMs:22})}),pt.jsx("div",{className:`drawer-media${f.shape==="vertical"?" is-vertical":""}`,children:s?f.videoUrl?pt.jsx("video",{src:f.videoUrl,poster:_,controls:!0,autoPlay:!0,loop:!0,playsInline:!0}):f.youtubeId?pt.jsx("iframe",{src:`https://www.youtube-nocookie.com/embed/${f.youtubeId}?autoplay=1&rel=0&playsinline=1`,title:f.title,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowFullScreen:!0}):f.instagramId?pt.jsxs("div",{className:"ig-embed-wrap",children:[pt.jsx("iframe",{src:`https://www.instagram.com/reel/${f.instagramId}/embed/captioned/`,title:f.title,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowFullScreen:!0}),pt.jsxs("div",{className:"ig-fallback-bar",children:[pt.jsx("span",{children:"Blocked by browser?"}),pt.jsx("a",{href:f.externalUrl,target:"_blank",rel:"noreferrer",children:"Open Reel ↗"})]})]}):pt.jsx("iframe",{src:`https://player.vimeo.com/video/${f.vimeoId??"76979871"}?autoplay=1&muted=1&loop=1&dnt=1&title=0&byline=0&portrait=0`,title:f.title,allow:"autoplay; fullscreen; picture-in-picture",allowFullScreen:!0}):pt.jsxs(pt.Fragment,{children:[pt.jsx("img",{src:_,alt:`${f.title} poster`}),pt.jsxs("button",{type:"button",className:"play-pill",onClick:()=>l(!0),children:[pt.jsx("span",{children:"▶"}),pt.jsx("span",{children:"Play the recording"})]})]})}),pt.jsxs("div",{className:"drawer-specs",children:[pt.jsxs("div",{children:[pt.jsx("span",{className:"spec-label",children:"Role"}),pt.jsx("span",{className:"spec-value",children:f.role})]}),pt.jsxs("div",{children:[pt.jsx("span",{className:"spec-label",children:"Year"}),pt.jsx("span",{className:"spec-value",children:f.year})]}),pt.jsxs("div",{children:[pt.jsx("span",{className:"spec-label",children:"Tools"}),pt.jsx("span",{className:"spec-value",children:f.tools})]})]}),pt.jsxs("div",{className:"drawer-body",children:[pt.jsx("p",{className:"drawer-lead",children:f.lead}),f.paragraphs.map((v,m)=>pt.jsx("p",{children:v},m))]}),pt.jsxs("div",{className:"drawer-footer",children:[pt.jsxs("a",{href:f.externalUrl,target:"_blank",rel:"noreferrer",children:[f.externalLabel," ↗"]}),p&&pt.jsxs("button",{type:"button",onClick:()=>i(p.id),children:["Next case: ",p.title," →"]})]})]})]})})}function fE({onBackToWork:o}){const[e,i]=en.useState(null);en.useEffect(()=>{if(e===null)return;const l=f=>{f.key==="Escape"?i(null):f.key==="ArrowRight"?i(h=>h===null?null:(h+1)%ji.length):f.key==="ArrowLeft"&&i(h=>h===null?null:(h-1+ji.length)%ji.length)};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[e]);const s=e!==null?ji[e]:null;return pt.jsxs("div",{className:"frames-page","data-theme":"light",children:[pt.jsxs("header",{className:"hud-top",children:[pt.jsx("button",{type:"button",className:"hud-brand",onClick:o,children:hr.name}),pt.jsxs("nav",{className:"hud-nav","aria-label":"Primary",children:[pt.jsx("button",{type:"button",className:"hud-nav-active",onClick:o,children:"Work"}),hr.socials.map(l=>pt.jsx("a",{href:l.href,target:l.href.startsWith("http")||l.href.endsWith(".pdf")?"_blank":void 0,rel:"noreferrer",children:l.label},l.label))]})]}),pt.jsxs("div",{className:"frames-intro",children:[pt.jsx("h1",{className:"frames-title",children:pt.jsx(Kp,{text:hr.framesLabel,animKey:"frames-h1",stepMs:30})}),pt.jsx("p",{className:"frames-sub",children:hr.framesSubtitle})]}),pt.jsxs("ul",{className:"frames-grid",children:[ji.map((l,f)=>{const h=l.imageUrl??rp({title:l.title,subtitle:l.camera,timecode:`REEL ${String(f+1).padStart(2,"0")}`,hue:l.hue,width:Math.round(900*l.ratio),height:900});return pt.jsx("li",{className:"frames-item",style:{"--r":l.ratio},children:pt.jsx("button",{type:"button","aria-label":`Open ${l.title}`,onClick:()=>i(f),children:pt.jsx("img",{src:h,alt:l.title,loading:"lazy"})})},l.id)}),pt.jsx("li",{className:"frames-spacer","aria-hidden":"true"})]}),s&&e!==null&&pt.jsxs("div",{className:"lightbox",role:"dialog","aria-modal":"true","aria-label":s.title,onClick:l=>{l.target===l.currentTarget&&i(null)},children:[pt.jsx("div",{className:"lightbox-stage",children:pt.jsx("img",{src:s.imageUrl??rp({title:s.title,subtitle:s.camera,timecode:`FRAME ${e+1} / ${ji.length}`,hue:s.hue,width:Math.round(1100*s.ratio),height:1100}),alt:s.title})}),pt.jsxs("div",{className:"lightbox-bar",children:[pt.jsxs("span",{children:[e+1," / ",ji.length," · ",s.title]}),pt.jsxs("div",{className:"lightbox-controls",children:[pt.jsx("button",{type:"button",onClick:()=>i((e-1+ji.length)%ji.length),children:"← Prev"}),pt.jsx("button",{type:"button",onClick:()=>i((e+1)%ji.length),children:"Next →"}),pt.jsx("button",{type:"button",onClick:()=>i(null),children:"Close"})]})]})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qp="175",hE=0,wv=1,dE=2,By=1,pE=2,Ta=3,gr=0,$n=1,ba=2,dr=0,lo=1,Cv=2,Dv=3,Uv=4,mE=5,Kr=100,gE=101,_E=102,vE=103,yE=104,xE=200,SE=201,ME=202,EE=203,sp=204,op=205,TE=206,bE=207,AE=208,RE=209,wE=210,CE=211,DE=212,UE=213,NE=214,lp=0,up=1,cp=2,co=3,fp=4,hp=5,dp=6,pp=7,Fy=0,LE=1,OE=2,pr=0,zE=1,PE=2,IE=3,BE=4,FE=5,HE=6,GE=7,Hy=300,fo=301,ho=302,mp=303,gp=304,kc=306,_p=1e3,Jr=1001,vp=1002,Oi=1003,VE=1004,nc=1005,Qi=1006,bd=1007,$r=1008,Da=1009,Gy=1010,Vy=1011,Sl=1012,Jp=1013,ts=1014,Aa=1015,Al=1016,$p=1017,tm=1018,Ml=1020,Xy=35902,ky=1021,Yy=1022,Li=1023,qy=1024,Wy=1025,El=1026,Tl=1027,jy=1028,em=1029,Zy=1030,nm=1031,im=1033,Dc=33776,Uc=33777,Nc=33778,Lc=33779,yp=35840,xp=35841,Sp=35842,Mp=35843,Ep=36196,Tp=37492,bp=37496,Ap=37808,Rp=37809,wp=37810,Cp=37811,Dp=37812,Up=37813,Np=37814,Lp=37815,Op=37816,zp=37817,Pp=37818,Ip=37819,Bp=37820,Fp=37821,Oc=36492,Hp=36494,Gp=36495,Ky=36283,Vp=36284,Xp=36285,kp=36286,XE=3200,kE=3201,Qy=0,YE=1,fr="",xi="srgb",po="srgb-linear",Ic="linear",He="srgb",Vs=7680,Nv=519,qE=512,WE=513,jE=514,Jy=515,ZE=516,KE=517,QE=518,JE=519,Yp=35044,Lv="300 es",Ra=2e3,Bc=2001;class _o{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=Math.PI/180,qp=180/Math.PI;function mr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function $E(o,e){return(o%e+e)%e}function Rd(o,e,i){return(1-i)*o+i*e}function Ki(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ge(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class ge{constructor(e=0,i=0){ge.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,s,l,f,h,d,p,_){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_)}set(e,i,s,l,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],m=s[7],S=s[2],M=s[5],T=s[8],A=l[0],x=l[3],y=l[6],P=l[1],z=l[4],U=l[7],Y=l[2],G=l[5],O=l[8];return f[0]=h*A+d*P+p*Y,f[3]=h*x+d*z+p*G,f[6]=h*y+d*U+p*O,f[1]=_*A+v*P+m*Y,f[4]=_*x+v*z+m*G,f[7]=_*y+v*U+m*O,f[2]=S*A+M*P+T*Y,f[5]=S*x+M*z+T*G,f[8]=S*y+M*U+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*p+l*f*_-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=v*h-d*_,S=d*p-v*f,M=_*f-h*p,T=i*m+s*S+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=m*A,e[1]=(l*_-v*s)*A,e[2]=(d*s-l*h)*A,e[3]=S*A,e[4]=(v*i-l*p)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(s*p-_*i)*A,e[8]=(h*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-l*_,l*p,-l*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(wd.makeScale(e,i)),this}rotate(e){return this.premultiply(wd.makeRotation(-e)),this}translate(e,i){return this.premultiply(wd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wd=new fe;function $y(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Fc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function tT(){const o=Fc("canvas");return o.style.display="block",o}const Ov={};function zc(o){o in Ov||(Ov[o]=!0,console.warn(o))}function eT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function nT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zv=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pv=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function aT(){const o={enabled:!0,workingColorSpace:po,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(l.r=Ca(l.r),l.g=Ca(l.g),l.b=Ca(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===fr?Ic:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[po]:{primaries:e,whitePoint:s,transfer:Ic,toXYZ:zv,fromXYZ:Pv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:He,toXYZ:zv,fromXYZ:Pv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Ne=aT();function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xs;class rT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Xs===void 0&&(Xs=Fc("canvas")),Xs.width=e.width,Xs.height=e.height;const l=Xs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Xs}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Fc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Ca(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ca(i[s]/255)*255):i[s]=Ca(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sT=0;class am{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Cd(l[h].image)):f.push(Cd(l[h]))}else f=Cd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Cd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let oT=0;class Wn extends _o{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Jr,l=Jr,f=Qi,h=$r,d=Li,p=Da,_=Wn.DEFAULT_ANISOTROPY,v=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=mr(),this.name="",this.source=new am(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _p:e.x=e.x-Math.floor(e.x);break;case Jr:e.x=e.x<0?0:1;break;case vp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _p:e.y=e.y-Math.floor(e.y);break;case Jr:e.y=e.y<0?0:1;break;case vp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Hy;Wn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,s=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,_=p[0],v=p[4],m=p[8],S=p[1],M=p[5],T=p[9],A=p[2],x=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(m-A)<.01&&Math.abs(T-x)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+A)<.1&&Math.abs(T+x)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(_+1)/2,U=(M+1)/2,Y=(y+1)/2,G=(v+S)/4,O=(m+A)/4,H=(T+x)/4;return z>U&&z>Y?z<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(z),l=G/s,f=O/s):U>Y?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=G/l,f=H/l):Y<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(Y),s=O/f,l=H/f),this.set(s,l,f,i),this}let P=Math.sqrt((x-T)*(x-T)+(m-A)*(m-A)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(x-T)/P,this.y=(m-A)/P,this.z=(S-v)/P,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lT extends _o{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new am(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends lT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class tx extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uT extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],_=s[l+1],v=s[l+2],m=s[l+3];const S=f[h+0],M=f[h+1],T=f[h+2],A=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=T,e[i+3]=A;return}if(m!==A||p!==S||_!==M||v!==T){let x=1-d;const y=p*S+_*M+v*T+m*A,P=y>=0?1:-1,z=1-y*y;if(z>Number.EPSILON){const Y=Math.sqrt(z),G=Math.atan2(Y,y*P);x=Math.sin(x*G)/Y,d=Math.sin(d*G)/Y}const U=d*P;if(p=p*x+S*U,_=_*x+M*U,v=v*x+T*U,m=m*x+A*U,x===1-d){const Y=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=Y,_*=Y,v*=Y,m*=Y}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],_=s[l+2],v=s[l+3],m=f[h],S=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*m+p*M-_*S,e[i+1]=p*T+v*S+_*m-d*M,e[i+2]=_*T+v*M+d*S-p*m,e[i+3]=v*T-d*m-p*S-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(l/2),m=d(f/2),S=p(s/2),M=p(l/2),T=p(f/2);switch(h){case"XYZ":this._x=S*v*m+_*M*T,this._y=_*M*m-S*v*T,this._z=_*v*T+S*M*m,this._w=_*v*m-S*M*T;break;case"YXZ":this._x=S*v*m+_*M*T,this._y=_*M*m-S*v*T,this._z=_*v*T-S*M*m,this._w=_*v*m+S*M*T;break;case"ZXY":this._x=S*v*m-_*M*T,this._y=_*M*m+S*v*T,this._z=_*v*T+S*M*m,this._w=_*v*m-S*M*T;break;case"ZYX":this._x=S*v*m-_*M*T,this._y=_*M*m+S*v*T,this._z=_*v*T-S*M*m,this._w=_*v*m+S*M*T;break;case"YZX":this._x=S*v*m+_*M*T,this._y=_*M*m+S*v*T,this._z=_*v*T-S*M*m,this._w=_*v*m-S*M*T;break;case"XZY":this._x=S*v*m-_*M*T,this._y=_*M*m-S*v*T,this._z=_*v*T+S*M*m,this._w=_*v*m+S*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],m=i[10],S=s+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+l*_-f*p,this._y=l*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-l*d,this._w=h*v-s*d-l*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-i)*v)/_,S=Math.sin(i*v)/_;return this._w=h*m+this._w*S,this._x=s*m+this._x*S,this._y=l*m+this._y*S,this._z=f*m+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,i=0,s=0){tt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Iv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Iv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*_+h*m-d*v,this.y=s+p*v+d*_-f*m,this.z=l+p*m+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Dd.copy(this).projectOnVector(e),this.sub(Dd)}reflect(e){return this.sub(Dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ae(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dd=new tt,Iv=new Rl;class wl{constructor(e=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ic.copy(s.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),ac.subVectors(this.max,hl),ks.subVectors(e.a,hl),Ys.subVectors(e.b,hl),qs.subVectors(e.c,hl),rr.subVectors(Ys,ks),sr.subVectors(qs,Ys),Vr.subVectors(ks,qs);let i=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Vr.z,Vr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Vr.z,0,-Vr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Vr.y,Vr.x,0];return!Ud(i,ks,Ys,qs,ac)||(i=[1,0,0,0,1,0,0,0,1],!Ud(i,ks,Ys,qs,ac))?!1:(rc.crossVectors(rr,sr),i=[rc.x,rc.y,rc.z],Ud(i,ks,Ys,qs,ac))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Di=new tt,ic=new wl,ks=new tt,Ys=new tt,qs=new tt,rr=new tt,sr=new tt,Vr=new tt,hl=new tt,ac=new tt,rc=new tt,Xr=new tt;function Ud(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Xr.fromArray(o,f);const d=l.x*Math.abs(Xr.x)+l.y*Math.abs(Xr.y)+l.z*Math.abs(Xr.z),p=e.dot(Xr),_=i.dot(Xr),v=s.dot(Xr);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const cT=new wl,dl=new tt,Nd=new tt;class Cl{constructor(e=new tt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):cT.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(dl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(Nd)),this.expandByPoint(dl.copy(e.center).sub(Nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new tt,Ld=new tt,sc=new tt,or=new tt,Od=new tt,oc=new tt,zd=new tt;class rm{constructor(e=new tt,i=new tt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Ld.copy(e).add(i).multiplyScalar(.5),sc.copy(i).sub(e).normalize(),or.copy(this.origin).sub(Ld);const f=e.distanceTo(i)*.5,h=-this.direction.dot(sc),d=or.dot(this.direction),p=-or.dot(sc),_=or.lengthSq(),v=Math.abs(1-h*h);let m,S,M,T;if(v>0)if(m=h*p-d,S=h*d-p,T=f*v,m>=0)if(S>=-T)if(S<=T){const A=1/v;m*=A,S*=A,M=m*(m+h*S+2*d)+S*(h*m+S+2*p)+_}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+_;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+_;else S<=-T?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+_):S<=T?(m=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+_):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+S*(S+2*p)+_);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Ld).addScaledVector(sc,S),M}intersectSphere(e,i){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),l=va.dot(va)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return _>=0?(s=(e.min.x-S.x)*_,l=(e.max.x-S.x)*_):(s=(e.max.x-S.x)*_,l=(e.min.x-S.x)*_),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,p=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,p=(e.min.z-S.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,s,l,f){Od.subVectors(i,e),oc.subVectors(s,e),zd.crossVectors(Od,oc);let h=this.direction.dot(zd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;or.subVectors(this.origin,e);const p=d*this.direction.dot(oc.crossVectors(or,oc));if(p<0)return null;const _=d*this.direction.dot(Od.cross(or));if(_<0||p+_>h)return null;const v=-d*or.dot(zd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,i,s,l,f,h,d,p,_,v,m,S,M,T,A,x){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_,v,m,S,M,T,A,x)}set(e,i,s,l,f,h,d,p,_,v,m,S,M,T,A,x){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=_,y[6]=v,y[10]=m,y[14]=S,y[3]=M,y[7]=T,y[11]=A,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Ws.setFromMatrixColumn(e,0).length(),f=1/Ws.setFromMatrixColumn(e,1).length(),h=1/Ws.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),_=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,T=d*v,A=d*m;i[0]=p*v,i[4]=-p*m,i[8]=_,i[1]=M+T*_,i[5]=S-A*_,i[9]=-d*p,i[2]=A-S*_,i[6]=T+M*_,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*m,T=_*v,A=_*m;i[0]=S+A*d,i[4]=T*d-M,i[8]=h*_,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=A+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*m,T=_*v,A=_*m;i[0]=S-A*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=A-S*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*m,T=d*v,A=d*m;i[0]=p*v,i[4]=T*_-M,i[8]=S*_+A,i[1]=p*m,i[5]=A*_+S,i[9]=M*_-T,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*_,T=d*p,A=d*_;i[0]=p*v,i[4]=A-S*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*m+T,i[10]=S-A*m}else if(e.order==="XZY"){const S=h*p,M=h*_,T=d*p,A=d*_;i[0]=p*v,i[4]=-m,i[8]=_*v,i[1]=S*m+A,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=A*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fT,e,hT)}lookAt(e,i,s){const l=this.elements;return li.subVectors(e,i),li.lengthSq()===0&&(li.z=1),li.normalize(),lr.crossVectors(s,li),lr.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),lr.crossVectors(s,li)),lr.normalize(),lc.crossVectors(li,lr),l[0]=lr.x,l[4]=lc.x,l[8]=li.x,l[1]=lr.y,l[5]=lc.y,l[9]=li.y,l[2]=lr.z,l[6]=lc.z,l[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],m=s[5],S=s[9],M=s[13],T=s[2],A=s[6],x=s[10],y=s[14],P=s[3],z=s[7],U=s[11],Y=s[15],G=l[0],O=l[4],H=l[8],D=l[12],w=l[1],F=l[5],st=l[9],at=l[13],ht=l[2],ct=l[6],X=l[10],rt=l[14],K=l[3],xt=l[7],St=l[11],Ft=l[15];return f[0]=h*G+d*w+p*ht+_*K,f[4]=h*O+d*F+p*ct+_*xt,f[8]=h*H+d*st+p*X+_*St,f[12]=h*D+d*at+p*rt+_*Ft,f[1]=v*G+m*w+S*ht+M*K,f[5]=v*O+m*F+S*ct+M*xt,f[9]=v*H+m*st+S*X+M*St,f[13]=v*D+m*at+S*rt+M*Ft,f[2]=T*G+A*w+x*ht+y*K,f[6]=T*O+A*F+x*ct+y*xt,f[10]=T*H+A*st+x*X+y*St,f[14]=T*D+A*at+x*rt+y*Ft,f[3]=P*G+z*w+U*ht+Y*K,f[7]=P*O+z*F+U*ct+Y*xt,f[11]=P*H+z*st+U*X+Y*St,f[15]=P*D+z*at+U*rt+Y*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],m=e[6],S=e[10],M=e[14],T=e[3],A=e[7],x=e[11],y=e[15];return T*(+f*p*m-l*_*m-f*d*S+s*_*S+l*d*M-s*p*M)+A*(+i*p*M-i*_*S+f*h*S-l*h*M+l*_*v-f*p*v)+x*(+i*_*m-i*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+y*(-l*d*v-i*p*m+i*d*S+l*h*m-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=e[9],S=e[10],M=e[11],T=e[12],A=e[13],x=e[14],y=e[15],P=m*x*_-A*S*_+A*p*M-d*x*M-m*p*y+d*S*y,z=T*S*_-v*x*_-T*p*M+h*x*M+v*p*y-h*S*y,U=v*A*_-T*m*_+T*d*M-h*A*M-v*d*y+h*m*y,Y=T*m*p-v*A*p-T*d*S+h*A*S+v*d*x-h*m*x,G=i*P+s*z+l*U+f*Y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/G;return e[0]=P*O,e[1]=(A*S*f-m*x*f-A*l*M+s*x*M+m*l*y-s*S*y)*O,e[2]=(d*x*f-A*p*f+A*l*_-s*x*_-d*l*y+s*p*y)*O,e[3]=(m*p*f-d*S*f-m*l*_+s*S*_+d*l*M-s*p*M)*O,e[4]=z*O,e[5]=(v*x*f-T*S*f+T*l*M-i*x*M-v*l*y+i*S*y)*O,e[6]=(T*p*f-h*x*f-T*l*_+i*x*_+h*l*y-i*p*y)*O,e[7]=(h*S*f-v*p*f+v*l*_-i*S*_-h*l*M+i*p*M)*O,e[8]=U*O,e[9]=(T*m*f-v*A*f-T*s*M+i*A*M+v*s*y-i*m*y)*O,e[10]=(h*A*f-T*d*f+T*s*_-i*A*_-h*s*y+i*d*y)*O,e[11]=(v*d*f-h*m*f-v*s*_+i*m*_+h*s*M-i*d*M)*O,e[12]=Y*O,e[13]=(v*A*l-T*m*l+T*s*S-i*A*S-v*s*x+i*m*x)*O,e[14]=(T*d*l-h*A*l-T*s*p+i*A*p+h*s*x-i*d*x)*O,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*S+i*d*S)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-l*p,_*p+l*d,0,_*d+l*p,v*d+s,v*p-l*h,0,_*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,m=d+d,S=f*_,M=f*v,T=f*m,A=h*v,x=h*m,y=d*m,P=p*_,z=p*v,U=p*m,Y=s.x,G=s.y,O=s.z;return l[0]=(1-(A+y))*Y,l[1]=(M+U)*Y,l[2]=(T-z)*Y,l[3]=0,l[4]=(M-U)*G,l[5]=(1-(S+y))*G,l[6]=(x+P)*G,l[7]=0,l[8]=(T+z)*O,l[9]=(x-P)*O,l[10]=(1-(S+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Ws.set(l[0],l[1],l[2]).length();const h=Ws.set(l[4],l[5],l[6]).length(),d=Ws.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const _=1/f,v=1/h,m=1/d;return Ui.elements[0]*=_,Ui.elements[1]*=_,Ui.elements[2]*=_,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,i.setFromRotationMatrix(Ui),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ra){const p=this.elements,_=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),S=(s+l)/(s-l);let M,T;if(d===Ra)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===Bc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ra){const p=this.elements,_=1/(i-e),v=1/(s-l),m=1/(h-f),S=(i+e)*_,M=(s+l)*v;let T,A;if(d===Ra)T=(h+f)*m,A=-2*m;else if(d===Bc)T=f*m,A=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Ws=new tt,Ui=new Ke,fT=new tt(0,0,0),hT=new tt(1,1,1),lr=new tt,lc=new tt,li=new tt,Bv=new Ke,Fv=new Rl;class Ji{constructor(e=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],_=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return Bv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Fv.setFromEuler(this),this.setFromQuaternion(Fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class ex{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dT=0;const Hv=new tt,js=new Rl,ya=new Ke,uc=new tt,pl=new tt,pT=new tt,mT=new Rl,Gv=new tt(1,0,0),Vv=new tt(0,1,0),Xv=new tt(0,0,1),kv={type:"added"},gT={type:"removed"},Zs={type:"childadded",child:null},Pd={type:"childremoved",child:null};class _n extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new tt,i=new Ji,s=new Rl,l=new tt(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ke},normalMatrix:{value:new fe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ex,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,i){return js.setFromAxisAngle(e,i),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Gv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(Xv,e)}translateOnAxis(e,i){return Hv.copy(e).applyQuaternion(this.quaternion),this.position.add(Hv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Gv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(Xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?uc.copy(e):uc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(pl,uc,this.up):ya.lookAt(uc,pl,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),js.setFromRotationMatrix(ya),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kv),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(gT),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kv),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,pT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,mT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}_n.DEFAULT_UP=new tt(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new tt,xa=new tt,Id=new tt,Sa=new tt,Ks=new tt,Qs=new tt,Yv=new tt,Bd=new tt,Fd=new tt,Hd=new tt,Gd=new sn,Vd=new sn,Xd=new sn;class Mi{constructor(e=new tt,i=new tt,s=new tt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ni.subVectors(e,i),l.cross(Ni);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ni.subVectors(l,i),xa.subVectors(s,i),Id.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(xa),p=Ni.dot(Id),_=xa.dot(xa),v=xa.dot(Id),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(_*p-d*v)*S,T=(h*v-d*p)*S;return f.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Gd.setScalar(0),Vd.setScalar(0),Xd.setScalar(0),Gd.fromBufferAttribute(e,i),Vd.fromBufferAttribute(e,s),Xd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Gd,f.x),h.addScaledVector(Vd,f.y),h.addScaledVector(Xd,f.z),h}static isFrontFacing(e,i,s,l){return Ni.subVectors(s,i),xa.subVectors(e,i),Ni.cross(xa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ni.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Mi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Mi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Ks.subVectors(l,s),Qs.subVectors(f,s),Bd.subVectors(e,s);const p=Ks.dot(Bd),_=Qs.dot(Bd);if(p<=0&&_<=0)return i.copy(s);Fd.subVectors(e,l);const v=Ks.dot(Fd),m=Qs.dot(Fd);if(v>=0&&m<=v)return i.copy(l);const S=p*m-v*_;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Ks,h);Hd.subVectors(e,f);const M=Ks.dot(Hd),T=Qs.dot(Hd);if(T>=0&&M<=T)return i.copy(f);const A=M*_-p*T;if(A<=0&&_>=0&&T<=0)return d=_/(_-T),i.copy(s).addScaledVector(Qs,d);const x=v*T-M*m;if(x<=0&&m-v>=0&&M-T>=0)return Yv.subVectors(f,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(Yv,d);const y=1/(x+A+S);return h=A*y,d=S*y,i.copy(s).addScaledVector(Ks,h).addScaledVector(Qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},cc={h:0,s:0,l:0};function kd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=$E(e,1),i=Ae(i,0,1),s=Ae(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=kd(h,f,e+1/3),this.g=kd(h,f,e),this.b=kd(h,f,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=nx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Ne.fromWorkingColorSpace(Hn.copy(this),e),Math.round(Ae(Hn.r*255,0,255))*65536+Math.round(Ae(Hn.g*255,0,255))*256+Math.round(Ae(Hn.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=xi){Ne.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+i,ur.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ur),e.getHSL(cc);const s=Rd(ur.h,cc.h,i),l=Rd(ur.s,cc.s,i),f=Rd(ur.l,cc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ce;Ce.NAMES=nx;let _T=0;class vr extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=lo,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=op,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==gr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==sp&&(s.blendSrc=this.blendSrc),this.blendDst!==op&&(s.blendDst=this.blendDst),this.blendEquation!==Kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sm extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Fy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new tt,fc=new ge;let vT=0;class zi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Yp,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fc.fromBufferAttribute(this,i),fc.applyMatrix3(e),this.setXY(i,fc.x,fc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Ki(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ge(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ki(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ki(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ki(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ki(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),f=Ge(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yp&&(e.usage=this.usage),e}}class ix extends zi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ax extends zi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ln extends zi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let yT=0;const yi=new Ke,Yd=new _n,Js=new tt,ui=new wl,ml=new wl,An=new tt;class Rn extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($y(e)?ax:ix)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new fe().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,i,s){return yi.makeTranslation(e,i,s),this.applyMatrix4(yi),this}scale(e,i,s){return yi.makeScale(e,i,s),this.applyMatrix4(yi),this}lookAt(e){return Yd.lookAt(e),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(ui.min,ml.min),ui.expandByPoint(An),An.addVectors(ui.max,ml.max),ui.expandByPoint(An)):(ui.expandByPoint(ml.min),ui.expandByPoint(ml.max))}ui.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)An.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(An));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)An.fromBufferAttribute(d,_),p&&(Js.fromBufferAttribute(e,_),An.add(Js)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<s.count;H++)d[H]=new tt,p[H]=new tt;const _=new tt,v=new tt,m=new tt,S=new ge,M=new ge,T=new ge,A=new tt,x=new tt;function y(H,D,w){_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,w),S.fromBufferAttribute(f,H),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,w),v.sub(_),m.sub(_),M.sub(S),T.sub(S);const F=1/(M.x*T.y-T.x*M.y);isFinite(F)&&(A.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(F),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(F),d[H].add(A),d[D].add(A),d[w].add(A),p[H].add(x),p[D].add(x),p[w].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let H=0,D=P.length;H<D;++H){const w=P[H],F=w.start,st=w.count;for(let at=F,ht=F+st;at<ht;at+=3)y(e.getX(at+0),e.getX(at+1),e.getX(at+2))}const z=new tt,U=new tt,Y=new tt,G=new tt;function O(H){Y.fromBufferAttribute(l,H),G.copy(Y);const D=d[H];z.copy(D),z.sub(Y.multiplyScalar(Y.dot(D))).normalize(),U.crossVectors(G,D);const F=U.dot(p[H])<0?-1:1;h.setXYZW(H,z.x,z.y,z.z,F)}for(let H=0,D=P.length;H<D;++H){const w=P[H],F=w.start,st=w.count;for(let at=F,ht=F+st;at<ht;at+=3)O(e.getX(at+0)),O(e.getX(at+1)),O(e.getX(at+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new zi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const l=new tt,f=new tt,h=new tt,d=new tt,p=new tt,_=new tt,v=new tt,m=new tt;if(e)for(let S=0,M=e.count;S<M;S+=3){const T=e.getX(S+0),A=e.getX(S+1),x=e.getX(S+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,x),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,x),d.add(v),p.add(v),_.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(x,_.x,_.y,_.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,m=d.normalized,S=new _.constructor(p.length*v);let M=0,T=0;for(let A=0,x=p.length;A<x;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*v;for(let y=0;y<v;y++)S[T++]=_[M++]}return new zi(S,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Rn,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],_=e(p,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const S=_[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,S=_.length;m<S;m++){const M=_[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const _ in l){const v=l[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qv=new Ke,kr=new rm,hc=new Cl,Wv=new tt,dc=new tt,pc=new tt,mc=new tt,qd=new tt,gc=new tt,jv=new tt,_c=new tt;class Ei extends _n{constructor(e=new Rn,i=new sm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){gc.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(qd.fromBufferAttribute(m,e),h?gc.addScaledVector(qd,v):gc.addScaledVector(qd.sub(i),v))}i.add(gc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(f),kr.copy(e.ray).recast(e.near),!(hc.containsPoint(kr.origin)===!1&&(kr.intersectSphere(hc,Wv)===null||kr.origin.distanceToSquared(Wv)>(e.far-e.near)**2))&&(qv.copy(f).invert(),kr.copy(e.ray).applyMatrix4(qv),!(s.boundingBox!==null&&kr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,kr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const x=S[T],y=h[x.materialIndex],P=Math.max(x.start,M.start),z=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let U=P,Y=z;U<Y;U+=3){const G=d.getX(U),O=d.getX(U+1),H=d.getX(U+2);l=vc(this,y,e,s,_,v,m,G,O,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let x=T,y=A;x<y;x+=3){const P=d.getX(x),z=d.getX(x+1),U=d.getX(x+2);l=vc(this,h,e,s,_,v,m,P,z,U),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,A=S.length;T<A;T++){const x=S[T],y=h[x.materialIndex],P=Math.max(x.start,M.start),z=Math.min(p.count,Math.min(x.start+x.count,M.start+M.count));for(let U=P,Y=z;U<Y;U+=3){const G=U,O=U+1,H=U+2;l=vc(this,y,e,s,_,v,m,G,O,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let x=T,y=A;x<y;x+=3){const P=x,z=x+1,U=x+2;l=vc(this,h,e,s,_,v,m,P,z,U),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function xT(o,e,i,s,l,f,h,d){let p;if(e.side===$n?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===gr,d),p===null)return null;_c.copy(d),_c.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(_c);return _<i.near||_>i.far?null:{distance:_,point:_c.clone(),object:o}}function vc(o,e,i,s,l,f,h,d,p,_){o.getVertexPosition(d,dc),o.getVertexPosition(p,pc),o.getVertexPosition(_,mc);const v=xT(o,e,i,s,dc,pc,mc,jv);if(v){const m=new tt;Mi.getBarycoord(jv,dc,pc,mc,m),l&&(v.uv=Mi.getInterpolatedAttribute(l,d,p,_,m,new ge)),f&&(v.uv1=Mi.getInterpolatedAttribute(f,d,p,_,m,new ge)),h&&(v.normal=Mi.getInterpolatedAttribute(h,d,p,_,m,new tt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:_,normal:new tt,materialIndex:0};Mi.getNormal(dc,pc,mc,S.normal),v.face=S,v.barycoord=m}return v}class Dl extends Rn{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let S=0,M=0;T("z","y","x",-1,-1,s,i,e,h,f,0),T("z","y","x",1,-1,s,i,-e,h,f,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,f,4),T("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new ln(_,3)),this.setAttribute("normal",new ln(v,3)),this.setAttribute("uv",new ln(m,2));function T(A,x,y,P,z,U,Y,G,O,H,D){const w=U/O,F=Y/H,st=U/2,at=Y/2,ht=G/2,ct=O+1,X=H+1;let rt=0,K=0;const xt=new tt;for(let St=0;St<X;St++){const Ft=St*F-at;for(let Yt=0;Yt<ct;Yt++){const Kt=Yt*w-st;xt[A]=Kt*P,xt[x]=Ft*z,xt[y]=ht,_.push(xt.x,xt.y,xt.z),xt[A]=0,xt[x]=0,xt[y]=G>0?1:-1,v.push(xt.x,xt.y,xt.z),m.push(Yt/O),m.push(1-St/H),rt+=1}}for(let St=0;St<H;St++)for(let Ft=0;Ft<O;Ft++){const Yt=S+Ft+ct*St,Kt=S+Ft+ct*(St+1),C=S+(Ft+1)+ct*(St+1),j=S+(Ft+1)+ct*St;p.push(Yt,Kt,j),p.push(Kt,C,j),K+=6}d.addGroup(M,K,D),M+=K,S+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function mo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const s=mo(o[i]);for(const l in s)e[l]=s[l]}return e}function ST(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function rx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const MT={clone:mo,merge:qn};var ET=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ET,this.fragmentShader=TT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=ST(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class sx extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cr=new tt,Zv=new ge,Kv=new ge;class Si extends sx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=qp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qp*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,i){return this.getViewBounds(e,Zv,Kv),i.subVectors(Kv,Zv)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ad*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/_,l*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const $s=-90,to=1;class bT extends _n{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Si($s,to,e,i);l.layers=this.layers,this.add(l);const f=new Si($s,to,e,i);f.layers=this.layers,this.add(f);const h=new Si($s,to,e,i);h.layers=this.layers,this.add(h);const d=new Si($s,to,e,i);d.layers=this.layers,this.add(d);const p=new Si($s,to,e,i);p.layers=this.layers,this.add(p);const _=new Si($s,to,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===Ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Bc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,_),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class ox extends Wn{constructor(e=[],i=fo,s,l,f,h,d,p,_,v){super(e,i,s,l,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class AT extends es{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new ox(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Dl(5,5,5),f=new _r({name:"CubemapFromEquirect",uniforms:mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:dr});f.uniforms.tEquirect.value=i;const h=new Ei(l,f),d=i.minFilter;return i.minFilter===$r&&(i.minFilter=Qi),new bT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}class wa extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RT={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const A of e.hand.values()){const x=i.getJointPose(A,s),y=this._getHandJoint(_,A);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,T=.005;_.inputState.pinching&&S>M+T?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&S<=M-T&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(RT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new wa;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class wT extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class CT{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=Yp,this.updateRanges=[],this.version=0,this.uuid=mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new tt;class Hc{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix4(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Yn.fromBufferAttribute(this,i),Yn.applyNormalMatrix(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Yn.fromBufferAttribute(this,i),Yn.transformDirection(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=Ki(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ge(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Ki(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Ki(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Ki(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Ki(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),l=Ge(l,this.array),f=Ge(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new zi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Hc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lx extends vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let eo;const gl=new tt,no=new tt,io=new tt,ao=new ge,_l=new ge,ux=new Ke,yc=new tt,vl=new tt,xc=new tt,Qv=new ge,jd=new ge,Jv=new ge;class DT extends _n{constructor(e=new lx){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Rn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new CT(i,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Hc(s,3,0,!1)),eo.setAttribute("uv",new Hc(s,2,3,!1))}this.geometry=eo,this.material=e,this.center=new ge(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),ux.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const h=this.center;Sc(yc.set(-.5,-.5,0),io,h,no,l,f),Sc(vl.set(.5,-.5,0),io,h,no,l,f),Sc(xc.set(.5,.5,0),io,h,no,l,f),Qv.set(0,0),jd.set(1,0),Jv.set(1,1);let d=e.ray.intersectTriangle(yc,vl,xc,!1,gl);if(d===null&&(Sc(vl.set(-.5,.5,0),io,h,no,l,f),jd.set(0,1),d=e.ray.intersectTriangle(yc,xc,vl,!1,gl),d===null))return;const p=e.ray.origin.distanceTo(gl);p<e.near||p>e.far||i.push({distance:p,point:gl.clone(),uv:Mi.getInterpolation(gl,yc,vl,xc,Qv,jd,Jv,new ge),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Sc(o,e,i,s,l,f){ao.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(_l.x=f*ao.x-l*ao.y,_l.y=l*ao.x+f*ao.y):_l.copy(ao),o.copy(e),o.x+=_l.x,o.y+=_l.y,o.applyMatrix4(ux)}const Zd=new tt,UT=new tt,NT=new fe;class jr{constructor(e=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Zd.subVectors(s,i).cross(UT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Zd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||NT.getNormalMatrix(e),l=this.coplanarPoint(Zd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yr=new Cl,Mc=new tt;class om{constructor(e=new jr,i=new jr,s=new jr,l=new jr,f=new jr,h=new jr){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ra){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],_=l[4],v=l[5],m=l[6],S=l[7],M=l[8],T=l[9],A=l[10],x=l[11],y=l[12],P=l[13],z=l[14],U=l[15];if(s[0].setComponents(p-f,S-_,x-M,U-y).normalize(),s[1].setComponents(p+f,S+_,x+M,U+y).normalize(),s[2].setComponents(p+h,S+v,x+T,U+P).normalize(),s[3].setComponents(p-h,S-v,x-T,U-P).normalize(),s[4].setComponents(p-d,S-m,x-A,U-z).normalize(),i===Ra)s[5].setComponents(p+d,S+m,x+A,U+z).normalize();else if(i===Bc)s[5].setComponents(d,m,A,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){return Yr.center.set(0,0,0),Yr.radius=.7071067811865476,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Mc.x=l.normal.x>0?e.max.x:e.min.x,Mc.y=l.normal.y>0?e.max.y:e.min.y,Mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cx extends vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gc=new tt,Vc=new tt,$v=new Ke,yl=new rm,Ec=new Cl,Kd=new tt,ty=new tt;class LT extends _n{constructor(e=new Rn,i=new cx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Gc.fromBufferAttribute(i,l-1),Vc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new ln(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(l),Ec.radius+=f,e.ray.intersectsSphere(Ec)===!1)return;$v.copy(l).invert(),yl.copy(e.ray).applyMatrix4($v);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let A=M,x=T-1;A<x;A+=_){const y=v.getX(A),P=v.getX(A+1),z=Tc(this,e,yl,p,y,P,A);z&&i.push(z)}if(this.isLineLoop){const A=v.getX(T-1),x=v.getX(M),y=Tc(this,e,yl,p,A,x,T-1);y&&i.push(y)}}else{const M=Math.max(0,h.start),T=Math.min(S.count,h.start+h.count);for(let A=M,x=T-1;A<x;A+=_){const y=Tc(this,e,yl,p,A,A+1,A);y&&i.push(y)}if(this.isLineLoop){const A=Tc(this,e,yl,p,T-1,M,T-1);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Tc(o,e,i,s,l,f,h){const d=o.geometry.attributes.position;if(Gc.fromBufferAttribute(d,l),Vc.fromBufferAttribute(d,f),i.distanceSqToSegment(Gc,Vc,Kd,ty)>s)return;Kd.applyMatrix4(o.matrixWorld);const _=e.ray.origin.distanceTo(Kd);if(!(_<e.near||_>e.far))return{distance:_,point:ty.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const ey=new tt,ny=new tt;class OT extends LT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)ey.fromBufferAttribute(i,l),ny.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+ey.distanceTo(ny);e.setAttribute("lineDistance",new ln(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class go extends vr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const iy=new Ke,Wp=new rm,bc=new Cl,Ac=new tt;class bl extends _n{constructor(e=new Rn,i=new go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),bc.copy(s.boundingSphere),bc.applyMatrix4(l),bc.radius+=f,e.ray.intersectsSphere(bc)===!1)return;iy.copy(l).invert(),Wp.copy(e.ray).applyMatrix4(iy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=s.index,m=s.attributes.position;if(_!==null){const S=Math.max(0,h.start),M=Math.min(_.count,h.start+h.count);for(let T=S,A=M;T<A;T++){const x=_.getX(T);Ac.fromBufferAttribute(m,x),ay(Ac,x,p,l,e,i,this)}}else{const S=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let T=S,A=M;T<A;T++)Ac.fromBufferAttribute(m,T),ay(Ac,T,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function ay(o,e,i,s,l,f,h){const d=Wp.distanceSqToPoint(o);if(d<i){const p=new tt;Wp.closestPointToPoint(o,p),p.applyMatrix4(s);const _=l.ray.origin.distanceTo(p);if(_<l.near||_>l.far)return;f.push({distance:_,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class fx extends Wn{constructor(e,i,s,l,f,h,d,p,_){super(e,i,s,l,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hx extends Wn{constructor(e,i,s=ts,l,f,h,d=Oi,p=Oi,_,v=El){if(v!==El&&v!==Tl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new am(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class lm extends Rn{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],S=[],M=[];let T=0;const A=[],x=s/2;let y=0;P(),h===!1&&(e>0&&z(!0),i>0&&z(!1)),this.setIndex(v),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(S,3)),this.setAttribute("uv",new ln(M,2));function P(){const U=new tt,Y=new tt;let G=0;const O=(i-e)/s;for(let H=0;H<=f;H++){const D=[],w=H/f,F=w*(i-e)+e;for(let st=0;st<=l;st++){const at=st/l,ht=at*p+d,ct=Math.sin(ht),X=Math.cos(ht);Y.x=F*ct,Y.y=-w*s+x,Y.z=F*X,m.push(Y.x,Y.y,Y.z),U.set(ct,O,X).normalize(),S.push(U.x,U.y,U.z),M.push(at,1-w),D.push(T++)}A.push(D)}for(let H=0;H<l;H++)for(let D=0;D<f;D++){const w=A[D][H],F=A[D+1][H],st=A[D+1][H+1],at=A[D][H+1];(e>0||D!==0)&&(v.push(w,F,at),G+=3),(i>0||D!==f-1)&&(v.push(F,st,at),G+=3)}_.addGroup(y,G,0),y+=G}function z(U){const Y=T,G=new ge,O=new tt;let H=0;const D=U===!0?e:i,w=U===!0?1:-1;for(let st=1;st<=l;st++)m.push(0,x*w,0),S.push(0,w,0),M.push(.5,.5),T++;const F=T;for(let st=0;st<=l;st++){const ht=st/l*p+d,ct=Math.cos(ht),X=Math.sin(ht);O.x=D*X,O.y=x*w,O.z=D*ct,m.push(O.x,O.y,O.z),S.push(0,w,0),G.x=ct*.5+.5,G.y=X*.5*w+.5,M.push(G.x,G.y),T++}for(let st=0;st<l;st++){const at=Y+st,ht=F+st;U===!0?v.push(ht,ht+1,at):v.push(ht+1,ht,at),H+=3}_.addGroup(y,H,U===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ul extends Rn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),_=d+1,v=p+1,m=e/d,S=i/p,M=[],T=[],A=[],x=[];for(let y=0;y<v;y++){const P=y*S-h;for(let z=0;z<_;z++){const U=z*m-f;T.push(U,-P,0),A.push(0,0,1),x.push(z/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let P=0;P<d;P++){const z=P+_*y,U=P+_*(y+1),Y=P+1+_*(y+1),G=P+1+_*y;M.push(z,U,G),M.push(U,Y,G)}this.setIndex(M),this.setAttribute("position",new ln(T,3)),this.setAttribute("normal",new ln(A,3)),this.setAttribute("uv",new ln(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.widthSegments,e.heightSegments)}}class um extends Rn{constructor(e=1,i=.4,s=12,l=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:f},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],p=[],_=[],v=new tt,m=new tt,S=new tt;for(let M=0;M<=s;M++)for(let T=0;T<=l;T++){const A=T/l*f,x=M/s*Math.PI*2;m.x=(e+i*Math.cos(x))*Math.cos(A),m.y=(e+i*Math.cos(x))*Math.sin(A),m.z=i*Math.sin(x),d.push(m.x,m.y,m.z),v.x=e*Math.cos(A),v.y=e*Math.sin(A),S.subVectors(m,v).normalize(),p.push(S.x,S.y,S.z),_.push(T/l),_.push(M/s)}for(let M=1;M<=s;M++)for(let T=1;T<=l;T++){const A=(l+1)*M+T-1,x=(l+1)*(M-1)+T-1,y=(l+1)*(M-1)+T,P=(l+1)*M+T;h.push(A,x,P),h.push(x,y,P)}this.setIndex(h),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(p,3)),this.setAttribute("uv",new ln(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ry extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qy,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zT extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=XE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class PT extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class dx extends _n{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Qd=new Ke,sy=new tt,oy=new tt;class IT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new om,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;sy.setFromMatrixPosition(e.matrixWorld),i.position.copy(sy),oy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(oy),i.updateMatrixWorld(),Qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class px extends sx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class BT extends IT{constructor(){super(new px(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class FT extends dx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new BT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class HT extends dx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class GT extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class VT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ly(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=ly();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function ly(){return performance.now()}function uy(o,e,i,s){const l=XT(s);switch(i){case ky:return o*e;case qy:return o*e;case Wy:return o*e*2;case jy:return o*e/l.components*l.byteLength;case em:return o*e/l.components*l.byteLength;case Zy:return o*e*2/l.components*l.byteLength;case nm:return o*e*2/l.components*l.byteLength;case Yy:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case im:return o*e*4/l.components*l.byteLength;case Dc:case Uc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:case Mp:return Math.max(o,16)*Math.max(e,8)/4;case yp:case Sp:return Math.max(o,8)*Math.max(e,8)/2;case Ep:case Tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case wp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case zp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Fp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ky:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xp:case kp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function XT(o){switch(o){case Da:case Gy:return{byteLength:1,components:1};case Sl:case Vy:case Al:return{byteLength:2,components:1};case $p:case tm:return{byteLength:2,components:4};case ts:case Jp:case Aa:return{byteLength:4,components:1};case Xy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mx(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function kT(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,m=_.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:S,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,T)=>M.start-T.start);let S=0;for(let M=1;M<m.length;M++){const T=m[S],A=m[M];A.start<=T.start+T.count+1?T.count=Math.max(T.count,A.start+A.count-T.start):(++S,m[S]=A)}m.length=S+1;for(let M=0,T=m.length;M<T;M++){const A=m[M];o.bufferSubData(_,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:l,remove:f,update:h}}var YT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qT=`#ifdef USE_ALPHAHASH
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
#endif`,WT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QT=`#ifdef USE_AOMAP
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
#endif`,JT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$T=`#ifdef USE_BATCHING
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
#endif`,tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ib=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ab=`#ifdef USE_IRIDESCENCE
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
#endif`,rb=`#ifdef USE_BUMPMAP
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
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,db=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pb=`#define PI 3.141592653589793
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
} // validated`,mb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gb=`vec3 transformedNormal = objectNormal;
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
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nb=`#ifdef USE_GRADIENTMAP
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
}`,Lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pb=`uniform bool receiveShadow;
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
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vb=`PhysicalMaterial material;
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
#endif`,Xb=`struct PhysicalMaterial {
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
}`,kb=`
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,qb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,tA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`uniform float scale;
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
}`,iA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,rA=`uniform vec3 diffuse;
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
}`,sA=`#define LAMBERT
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
}`,oA=`#define LAMBERT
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
}`,lA=`#define MATCAP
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
}`,uA=`#define MATCAP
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
}`,cA=`#define NORMAL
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
}`,fA=`#define NORMAL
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
}`,hA=`#define PHONG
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
}`,dA=`#define PHONG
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
}`,pA=`#define STANDARD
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
}`,mA=`#define STANDARD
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
}`,gA=`#define TOON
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
}`,_A=`#define TOON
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
}`,vA=`uniform float size;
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
}`,yA=`uniform vec3 diffuse;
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
}`,xA=`#include <common>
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
}`,SA=`uniform vec3 color;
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
}`,MA=`uniform float rotation;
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
}`,EA=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:YT,alphahash_pars_fragment:qT,alphamap_fragment:WT,alphamap_pars_fragment:jT,alphatest_fragment:ZT,alphatest_pars_fragment:KT,aomap_fragment:QT,aomap_pars_fragment:JT,batching_pars_vertex:$T,batching_vertex:tb,begin_vertex:eb,beginnormal_vertex:nb,bsdfs:ib,iridescence_fragment:ab,bumpmap_pars_fragment:rb,clipping_planes_fragment:sb,clipping_planes_pars_fragment:ob,clipping_planes_pars_vertex:lb,clipping_planes_vertex:ub,color_fragment:cb,color_pars_fragment:fb,color_pars_vertex:hb,color_vertex:db,common:pb,cube_uv_reflection_fragment:mb,defaultnormal_vertex:gb,displacementmap_pars_vertex:_b,displacementmap_vertex:vb,emissivemap_fragment:yb,emissivemap_pars_fragment:xb,colorspace_fragment:Sb,colorspace_pars_fragment:Mb,envmap_fragment:Eb,envmap_common_pars_fragment:Tb,envmap_pars_fragment:bb,envmap_pars_vertex:Ab,envmap_physical_pars_fragment:Ib,envmap_vertex:Rb,fog_vertex:wb,fog_pars_vertex:Cb,fog_fragment:Db,fog_pars_fragment:Ub,gradientmap_pars_fragment:Nb,lightmap_pars_fragment:Lb,lights_lambert_fragment:Ob,lights_lambert_pars_fragment:zb,lights_pars_begin:Pb,lights_toon_fragment:Bb,lights_toon_pars_fragment:Fb,lights_phong_fragment:Hb,lights_phong_pars_fragment:Gb,lights_physical_fragment:Vb,lights_physical_pars_fragment:Xb,lights_fragment_begin:kb,lights_fragment_maps:Yb,lights_fragment_end:qb,logdepthbuf_fragment:Wb,logdepthbuf_pars_fragment:jb,logdepthbuf_pars_vertex:Zb,logdepthbuf_vertex:Kb,map_fragment:Qb,map_pars_fragment:Jb,map_particle_fragment:$b,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:a1,morphnormal_vertex:r1,morphtarget_pars_vertex:s1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:u1,normal_pars_fragment:c1,normal_pars_vertex:f1,normal_vertex:h1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:_1,opaque_fragment:v1,packing:y1,premultiplied_alpha_fragment:x1,project_vertex:S1,dithering_fragment:M1,dithering_pars_fragment:E1,roughnessmap_fragment:T1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:R1,shadowmap_vertex:w1,shadowmask_pars_fragment:C1,skinbase_vertex:D1,skinning_pars_vertex:U1,skinning_vertex:N1,skinnormal_vertex:L1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:B1,transmission_pars_fragment:F1,uv_pars_fragment:H1,uv_pars_vertex:G1,uv_vertex:V1,worldpos_vertex:X1,background_vert:k1,background_frag:Y1,backgroundCube_vert:q1,backgroundCube_frag:W1,cube_vert:j1,cube_frag:Z1,depth_vert:K1,depth_frag:Q1,distanceRGBA_vert:J1,distanceRGBA_frag:$1,equirect_vert:tA,equirect_frag:eA,linedashed_vert:nA,linedashed_frag:iA,meshbasic_vert:aA,meshbasic_frag:rA,meshlambert_vert:sA,meshlambert_frag:oA,meshmatcap_vert:lA,meshmatcap_frag:uA,meshnormal_vert:cA,meshnormal_frag:fA,meshphong_vert:hA,meshphong_frag:dA,meshphysical_vert:pA,meshphysical_frag:mA,meshtoon_vert:gA,meshtoon_frag:_A,points_vert:vA,points_frag:yA,shadow_vert:xA,shadow_frag:SA,sprite_vert:MA,sprite_frag:EA},Nt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Zi={basic:{uniforms:qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:qn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:qn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:qn([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:qn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:qn([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:qn([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:qn([Nt.common,Nt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:qn([Nt.lights,Nt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Zi.physical={uniforms:qn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Rc={r:0,b:0,g:0},qr=new Ji,TA=new Ke;function bA(o,e,i,s,l,f,h){const d=new Ce(0);let p=f===!0?0:1,_,v,m=null,S=0,M=null;function T(z){let U=z.isScene===!0?z.background:null;return U&&U.isTexture&&(U=(z.backgroundBlurriness>0?i:e).get(U)),U}function A(z){let U=!1;const Y=T(z);Y===null?y(d,p):Y&&Y.isColor&&(y(Y,1),U=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,h):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(z,U){const Y=T(U);Y&&(Y.isCubeTexture||Y.mapping===kc)?(v===void 0&&(v=new Ei(new Dl(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:mo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(G,O,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),qr.copy(U.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),v.material.uniforms.envMap.value=Y,v.material.uniforms.flipEnvMap.value=Y.isCubeTexture&&Y.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(TA.makeRotationFromEuler(qr)),v.material.toneMapped=Ne.getTransfer(Y.colorSpace)!==He,(m!==Y||S!==Y.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=Y,S=Y.version,M=o.toneMapping),v.layers.enableAll(),z.unshift(v,v.geometry,v.material,0,0,null)):Y&&Y.isTexture&&(_===void 0&&(_=new Ei(new Ul(2,2),new _r({name:"BackgroundMaterial",uniforms:mo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(_)),_.material.uniforms.t2D.value=Y,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.toneMapped=Ne.getTransfer(Y.colorSpace)!==He,Y.matrixAutoUpdate===!0&&Y.updateMatrix(),_.material.uniforms.uvTransform.value.copy(Y.matrix),(m!==Y||S!==Y.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=Y,S=Y.version,M=o.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null))}function y(z,U){z.getRGB(Rc,rx(o)),s.buffers.color.setClear(Rc.r,Rc.g,Rc.b,U,h)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(z,U=1){d.set(z),p=U,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,y(d,p)},render:A,addToRenderList:x,dispose:P}}function AA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let f=l,h=!1;function d(w,F,st,at,ht){let ct=!1;const X=m(at,st,F);f!==X&&(f=X,_(f.object)),ct=M(w,at,st,ht),ct&&T(w,at,st,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,U(w,F,st,at),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function p(){return o.createVertexArray()}function _(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,F,st){const at=st.wireframe===!0;let ht=s[w.id];ht===void 0&&(ht={},s[w.id]=ht);let ct=ht[F.id];ct===void 0&&(ct={},ht[F.id]=ct);let X=ct[at];return X===void 0&&(X=S(p()),ct[at]=X),X}function S(w){const F=[],st=[],at=[];for(let ht=0;ht<i;ht++)F[ht]=0,st[ht]=0,at[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:st,attributeDivisors:at,object:w,attributes:{},index:null}}function M(w,F,st,at){const ht=f.attributes,ct=F.attributes;let X=0;const rt=st.getAttributes();for(const K in rt)if(rt[K].location>=0){const St=ht[K];let Ft=ct[K];if(Ft===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ft=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ft=w.instanceColor)),St===void 0||St.attribute!==Ft||Ft&&St.data!==Ft.data)return!0;X++}return f.attributesNum!==X||f.index!==at}function T(w,F,st,at){const ht={},ct=F.attributes;let X=0;const rt=st.getAttributes();for(const K in rt)if(rt[K].location>=0){let St=ct[K];St===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Ft={};Ft.attribute=St,St&&St.data&&(Ft.data=St.data),ht[K]=Ft,X++}f.attributes=ht,f.attributesNum=X,f.index=at}function A(){const w=f.newAttributes;for(let F=0,st=w.length;F<st;F++)w[F]=0}function x(w){y(w,0)}function y(w,F){const st=f.newAttributes,at=f.enabledAttributes,ht=f.attributeDivisors;st[w]=1,at[w]===0&&(o.enableVertexAttribArray(w),at[w]=1),ht[w]!==F&&(o.vertexAttribDivisor(w,F),ht[w]=F)}function P(){const w=f.newAttributes,F=f.enabledAttributes;for(let st=0,at=F.length;st<at;st++)F[st]!==w[st]&&(o.disableVertexAttribArray(st),F[st]=0)}function z(w,F,st,at,ht,ct,X){X===!0?o.vertexAttribIPointer(w,F,st,ht,ct):o.vertexAttribPointer(w,F,st,at,ht,ct)}function U(w,F,st,at){A();const ht=at.attributes,ct=st.getAttributes(),X=F.defaultAttributeValues;for(const rt in ct){const K=ct[rt];if(K.location>=0){let xt=ht[rt];if(xt===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Ft=xt.itemSize,Yt=e.get(xt);if(Yt===void 0)continue;const Kt=Yt.buffer,C=Yt.type,j=Yt.bytesPerElement,mt=C===o.INT||C===o.UNSIGNED_INT||xt.gpuType===Jp;if(xt.isInterleavedBufferAttribute){const et=xt.data,Tt=et.stride,Xt=xt.offset;if(et.isInstancedInterleavedBuffer){for(let Ct=0;Ct<K.locationSize;Ct++)y(K.location+Ct,et.meshPerAttribute);w.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)x(K.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let Ct=0;Ct<K.locationSize;Ct++)z(K.location+Ct,Ft/K.locationSize,C,St,Tt*j,(Xt+Ft/K.locationSize*Ct)*j,mt)}else{if(xt.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)y(K.location+et,xt.meshPerAttribute);w.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let et=0;et<K.locationSize;et++)x(K.location+et);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let et=0;et<K.locationSize;et++)z(K.location+et,Ft/K.locationSize,C,St,Ft*j,Ft/K.locationSize*et*j,mt)}}else if(X!==void 0){const St=X[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(K.location,St);break;case 3:o.vertexAttrib3fv(K.location,St);break;case 4:o.vertexAttrib4fv(K.location,St);break;default:o.vertexAttrib1fv(K.location,St)}}}}P()}function Y(){H();for(const w in s){const F=s[w];for(const st in F){const at=F[st];for(const ht in at)v(at[ht].object),delete at[ht];delete F[st]}delete s[w]}}function G(w){if(s[w.id]===void 0)return;const F=s[w.id];for(const st in F){const at=F[st];for(const ht in at)v(at[ht].object),delete at[ht];delete F[st]}delete s[w.id]}function O(w){for(const F in s){const st=s[F];if(st[w.id]===void 0)continue;const at=st[w.id];for(const ht in at)v(at[ht].object),delete at[ht];delete st[w.id]}}function H(){D(),h=!0,f!==l&&(f=l,_(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:Y,releaseStatesOfGeometry:G,releaseStatesOfProgram:O,initAttributes:A,enableAttribute:x,disableUnusedAttributes:P}}function RA(o,e,i){let s;function l(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),i.update(v,s,m))}function d(_,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let T=0;T<m;T++)M+=v[T];i.update(M,s,1)}function p(_,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<_.length;T++)h(_[T],v[T],S[T]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,S,0,m);let T=0;for(let A=0;A<m;A++)T+=v[A]*S[A];i.update(T,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function wA(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Li&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const H=O===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Da&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Aa&&!H)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Y=T>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:A,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:P,maxVaryings:z,maxFragmentUniforms:U,vertexTextures:Y,maxSamples:G}}function CA(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new jr,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||s!==0||l;return l=S,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const T=m.clippingPlanes,A=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||f&&!x)f?v(null):_();else{const P=f?0:s,z=P*4;let U=y.clippingState||null;p.value=U,U=v(T,S,z,M);for(let Y=0;Y!==z;++Y)U[Y]=i[Y];y.clippingState=U,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,S,M,T){const A=m!==null?m.length:0;let x=null;if(A!==0){if(x=p.value,T!==!0||x===null){const y=M+A*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(x===null||x.length<y)&&(x=new Float32Array(y));for(let z=0,U=M;z!==A;++z,U+=4)h.copy(m[z]).applyMatrix4(P,d),h.normal.toArray(x,U),x[U+3]=h.constant}p.value=x,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}function DA(o){let e=new WeakMap;function i(h,d){return d===mp?h.mapping=fo:d===gp&&(h.mapping=ho),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===mp||d===gp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new AT(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",l),i(_.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const so=4,cy=[.125,.215,.35,.446,.526,.582],Qr=20,Jd=new px,fy=new Ce;let $d=null,tp=0,ep=0,np=!1;const Zr=(1+Math.sqrt(5))/2,ro=1/Zr,hy=[new tt(-Zr,ro,0),new tt(Zr,ro,0),new tt(-ro,0,Zr),new tt(ro,0,Zr),new tt(0,Zr,-ro),new tt(0,Zr,ro),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],UA=new tt;class dy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:h=256,position:d=UA}=f;$d=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=my(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($d,tp,ep),this._renderer.xr.enabled=np,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$d=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:Al,format:Li,colorSpace:po,depthBuffer:!1},l=py(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=py(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NA(f)),this._blurMaterial=LA(f,e,i)}return l}_compileMaterial(e){const i=new Ei(this._lodPlanes[0],e);this._renderer.compile(i,Jd)}_sceneToCubeUV(e,i,s,l,f){const p=new Si(90,1,i,s),_=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(fy),m.toneMapping=pr,m.autoClear=!1;const T=new sm({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),A=new Ei(new Dl,T);let x=!1;const y=e.background;y?y.isColor&&(T.color.copy(y),e.background=null,x=!0):(T.color.copy(fy),x=!0);for(let P=0;P<6;P++){const z=P%3;z===0?(p.up.set(0,_[P],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[P],f.y,f.z)):z===1?(p.up.set(0,0,_[P]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[P],f.z)):(p.up.set(0,_[P],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[P]));const U=this._cubeSize;wc(l,z*U,P>2?U:0,U,U),m.setRenderTarget(l),x&&m.render(A,p),m.render(e,p)}A.geometry.dispose(),A.material.dispose(),m.toneMapping=M,m.autoClear=S,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===fo||e.mapping===ho;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=gy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=my());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Ei(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;wc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Jd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=hy[(l-f-1)%hy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Ei(this._lodPlanes[l],_),S=_.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Qr-1),A=f/T,x=isFinite(f)?1+Math.floor(v*A):Qr;x>Qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qr}`);const y=[];let P=0;for(let O=0;O<Qr;++O){const H=O/A,D=Math.exp(-H*H/2);y.push(D),O===0?P+=D:O<x&&(P+=2*D)}for(let O=0;O<y.length;O++)y[O]=y[O]/P;S.envMap.value=e.texture,S.samples.value=x,S.weights.value=y,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:z}=this;S.dTheta.value=T,S.mipInt.value=z-s;const U=this._sizeLods[l],Y=3*U*(l>z-so?l-z+so:0),G=4*(this._cubeSize-U);wc(i,Y,G,3*U,2*U),p.setRenderTarget(i),p.render(m,Jd)}}function NA(o){const e=[],i=[],s=[];let l=o;const f=o-so+1+cy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-so?p=cy[h-o+so-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,m=1+_,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,T=6,A=3,x=2,y=1,P=new Float32Array(A*T*M),z=new Float32Array(x*T*M),U=new Float32Array(y*T*M);for(let G=0;G<M;G++){const O=G%3*2/3-1,H=G>2?0:-1,D=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];P.set(D,A*T*G),z.set(S,x*T*G);const w=[G,G,G,G,G,G];U.set(w,y*T*G)}const Y=new Rn;Y.setAttribute("position",new zi(P,A)),Y.setAttribute("uv",new zi(z,x)),Y.setAttribute("faceIndex",new zi(U,y)),e.push(Y),l>so&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function py(o,e,i){const s=new es(o,e,i);return s.texture.mapping=kc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function wc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function LA(o,e,i){const s=new Float32Array(Qr),l=new tt(0,1,0);return new _r({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function my(){return new _r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function gy(){return new _r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function OA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===mp||p===gp,v=p===fo||p===ho;if(_||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new dy(o)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new dy(o)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function zA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&zc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function PA(o,e,i,s){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const T in S.attributes)e.remove(S.attributes[T]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function p(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function _(m){const S=[],M=m.index,T=m.attributes.position;let A=0;if(M!==null){const P=M.array;A=M.version;for(let z=0,U=P.length;z<U;z+=3){const Y=P[z+0],G=P[z+1],O=P[z+2];S.push(Y,G,G,O,O,Y)}}else if(T!==void 0){const P=T.array;A=T.version;for(let z=0,U=P.length/3-1;z<U;z+=3){const Y=z+0,G=z+1,O=z+2;S.push(Y,G,G,O,O,Y)}}else return;const x=new($y(S)?ax:ix)(S,1);x.version=A;const y=f.get(m);y&&e.remove(y),f.set(m,x)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function IA(o,e,i){let s;function l(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,f,S*h),i.update(M,s,1)}function _(S,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,S*h,T),i.update(M,s,T))}function v(S,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,T);let x=0;for(let y=0;y<T;y++)x+=M[y];i.update(x,s,1)}function m(S,M,T,A){if(T===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S.length;y++)_(S[y]/h,M[y],A[y]);else{x.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,A,0,T);let y=0;for(let P=0;P<T;P++)y+=M[P]*A[P];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function BA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function FA(o,e,i){const s=new WeakMap,l=new sn;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==m){let w=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;S!==void 0&&S.texture.dispose();const T=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),A===!0&&(U=2),x===!0&&(U=3);let Y=d.attributes.position.count*U,G=1;Y>e.maxTextureSize&&(G=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);const O=new Float32Array(Y*G*4*m),H=new tx(O,Y,G,m);H.type=Aa,H.needsUpdate=!0;const D=U*4;for(let F=0;F<m;F++){const st=y[F],at=P[F],ht=z[F],ct=Y*G*4*F;for(let X=0;X<st.count;X++){const rt=X*D;T===!0&&(l.fromBufferAttribute(st,X),O[ct+rt+0]=l.x,O[ct+rt+1]=l.y,O[ct+rt+2]=l.z,O[ct+rt+3]=0),A===!0&&(l.fromBufferAttribute(at,X),O[ct+rt+4]=l.x,O[ct+rt+5]=l.y,O[ct+rt+6]=l.z,O[ct+rt+7]=0),x===!0&&(l.fromBufferAttribute(ht,X),O[ct+rt+8]=l.x,O[ct+rt+9]=l.y,O[ct+rt+10]=l.z,O[ct+rt+11]=ht.itemSize===4?l.w:1)}}S={count:m,texture:H,size:new ge(Y,G)},s.set(d,S),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let x=0;x<_.length;x++)T+=_[x];const A=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function HA(o,e,i,s){let l=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==_&&(e.update(m),l.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,_))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==_&&(S.update(),l.set(S,_))}return m}function h(){l=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}const gx=new Wn,_y=new hx(1,1),_x=new tx,vx=new uT,yx=new ox,vy=[],yy=[],xy=new Float32Array(16),Sy=new Float32Array(9),My=new Float32Array(4);function vo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=vy[l];if(f===void 0&&(f=new Float32Array(l),vy[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function vn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Yc(o,e){let i=yy[e];i===void 0&&(i=new Int32Array(e),yy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function GA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function VA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function XA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(vn(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function kA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function YA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(vn(i,s))return;My.set(s),o.uniformMatrix2fv(this.addr,!1,My),yn(i,s)}}function qA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(vn(i,s))return;Sy.set(s),o.uniformMatrix3fv(this.addr,!1,Sy),yn(i,s)}}function WA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(vn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(vn(i,s))return;xy.set(s),o.uniformMatrix4fv(this.addr,!1,xy),yn(i,s)}}function jA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function ZA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function QA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function JA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(vn(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function tR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(vn(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function eR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(vn(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function nR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(_y.compareFunction=Jy,f=_y):f=gx,i.setTexture2D(e||f,l)}function iR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||vx,l)}function aR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||yx,l)}function rR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||_x,l)}function sR(o){switch(o){case 5126:return GA;case 35664:return VA;case 35665:return XA;case 35666:return kA;case 35674:return YA;case 35675:return qA;case 35676:return WA;case 5124:case 35670:return jA;case 35667:case 35671:return ZA;case 35668:case 35672:return KA;case 35669:case 35673:return QA;case 5125:return JA;case 36294:return $A;case 36295:return tR;case 36296:return eR;case 35678:case 36198:case 36298:case 36306:case 35682:return nR;case 35679:case 36299:case 36307:return iR;case 35680:case 36300:case 36308:case 36293:return aR;case 36289:case 36303:case 36311:case 36292:return rR}}function oR(o,e){o.uniform1fv(this.addr,e)}function lR(o,e){const i=vo(e,this.size,2);o.uniform2fv(this.addr,i)}function uR(o,e){const i=vo(e,this.size,3);o.uniform3fv(this.addr,i)}function cR(o,e){const i=vo(e,this.size,4);o.uniform4fv(this.addr,i)}function fR(o,e){const i=vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function hR(o,e){const i=vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function dR(o,e){const i=vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function pR(o,e){o.uniform1iv(this.addr,e)}function mR(o,e){o.uniform2iv(this.addr,e)}function gR(o,e){o.uniform3iv(this.addr,e)}function _R(o,e){o.uniform4iv(this.addr,e)}function vR(o,e){o.uniform1uiv(this.addr,e)}function yR(o,e){o.uniform2uiv(this.addr,e)}function xR(o,e){o.uniform3uiv(this.addr,e)}function SR(o,e){o.uniform4uiv(this.addr,e)}function MR(o,e,i){const s=this.cache,l=e.length,f=Yc(i,l);vn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||gx,f[h])}function ER(o,e,i){const s=this.cache,l=e.length,f=Yc(i,l);vn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||vx,f[h])}function TR(o,e,i){const s=this.cache,l=e.length,f=Yc(i,l);vn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||yx,f[h])}function bR(o,e,i){const s=this.cache,l=e.length,f=Yc(i,l);vn(s,f)||(o.uniform1iv(this.addr,f),yn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||_x,f[h])}function AR(o){switch(o){case 5126:return oR;case 35664:return lR;case 35665:return uR;case 35666:return cR;case 35674:return fR;case 35675:return hR;case 35676:return dR;case 5124:case 35670:return pR;case 35667:case 35671:return mR;case 35668:case 35672:return gR;case 35669:case 35673:return _R;case 5125:return vR;case 36294:return yR;case 36295:return xR;case 36296:return SR;case 35678:case 36198:case 36298:case 36306:case 35682:return MR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return bR}}class RR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=sR(i.type)}}class wR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AR(i.type)}}class CR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const ip=/(\w+)(\])?(\[|\.)?/g;function Ey(o,e){o.seq.push(e),o.map[e.id]=e}function DR(o,e,i){const s=o.name,l=s.length;for(ip.lastIndex=0;;){const f=ip.exec(s),h=ip.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===l){Ey(i,_===void 0?new RR(d,o,e):new wR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new CR(d),Ey(i,m)),i=m}}}class Pc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);DR(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ty(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const UR=37297;let NR=0;function LR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const by=new fe;function OR(o){Ne._getMatrix(by,Ne.workingColorSpace,o);const e=`mat3( ${by.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Ic:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ay(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+LR(o.getShaderSource(e),h)}else return l}function zR(o,e){const i=OR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function PR(o,e){let i;switch(e){case zE:i="Linear";break;case PE:i="Reinhard";break;case IE:i="Cineon";break;case BE:i="ACESFilmic";break;case HE:i="AgX";break;case GE:i="Neutral";break;case FE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new tt;function IR(){Ne.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),e=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function FR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function HR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function xl(o){return o!==""}function Ry(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GR=/^[ \t]*#include +<([\w\d./]+)>/gm;function jp(o){return o.replace(GR,XR)}const VR=new Map;function XR(o,e){let i=de[e];if(i===void 0){const s=VR.get(e);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return jp(i)}const kR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cy(o){return o.replace(kR,YR)}function YR(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Dy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===By?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===pE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function WR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case kc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function ZR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Fy:e="ENVMAP_BLENDING_MULTIPLY";break;case LE:e="ENVMAP_BLENDING_MIX";break;case OE:e="ENVMAP_BLENDING_ADD";break}return e}function KR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function QR(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=qR(i),_=WR(i),v=jR(i),m=ZR(i),S=KR(i),M=BR(i),T=FR(f),A=l.createProgram();let x,y,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(xl).join(`
`),y.length>0&&(y+=`
`)):(x=[Dy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),y=[Dy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==pr?"#define TONE_MAPPING":"",i.toneMapping!==pr?de.tonemapping_pars_fragment:"",i.toneMapping!==pr?PR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,zR("linearToOutputTexel",i.outputColorSpace),IR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),h=jp(h),h=Ry(h,i),h=wy(h,i),d=jp(d),d=Ry(d,i),d=wy(d,i),h=Cy(h),d=Cy(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",i.glslVersion===Lv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Lv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const z=P+x+h,U=P+y+d,Y=Ty(l,l.VERTEX_SHADER,z),G=Ty(l,l.FRAGMENT_SHADER,U);l.attachShader(A,Y),l.attachShader(A,G),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function O(F){if(o.debug.checkShaderErrors){const st=l.getProgramInfoLog(A).trim(),at=l.getShaderInfoLog(Y).trim(),ht=l.getShaderInfoLog(G).trim();let ct=!0,X=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,Y,G);else{const rt=Ay(l,Y,"vertex"),K=Ay(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+rt+`
`+K)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(at===""||ht==="")&&(X=!1);X&&(F.diagnostics={runnable:ct,programLog:st,vertexShader:{log:at,prefix:x},fragmentShader:{log:ht,prefix:y}})}l.deleteShader(Y),l.deleteShader(G),H=new Pc(l,A),D=HR(l,A)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(A,UR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=NR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Y,this.fragmentShader=G,this}let JR=0;class $R{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new t2(e),i.set(e,s)),s}}class t2{constructor(e){this.id=JR++,this.code=e,this.usedTimes=0}}function e2(o,e,i,s,l,f,h){const d=new ex,p=new $R,_=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return _.add(D),D===0?"uv":`uv${D}`}function x(D,w,F,st,at){const ht=st.fog,ct=at.geometry,X=D.isMeshStandardMaterial?st.environment:null,rt=(D.isMeshStandardMaterial?i:e).get(D.envMap||X),K=rt&&rt.mapping===kc?rt.image.height:null,xt=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ft=St!==void 0?St.length:0;let Yt=0;ct.morphAttributes.position!==void 0&&(Yt=1),ct.morphAttributes.normal!==void 0&&(Yt=2),ct.morphAttributes.color!==void 0&&(Yt=3);let Kt,C,j,mt;if(xt){const Te=Zi[xt];Kt=Te.vertexShader,C=Te.fragmentShader}else Kt=D.vertexShader,C=D.fragmentShader,p.update(D),j=p.getVertexShaderID(D),mt=p.getFragmentShaderID(D);const et=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Xt=at.isInstancedMesh===!0,Ct=at.isBatchedMesh===!0,bt=!!D.map,Bt=!!D.matcap,re=!!rt,I=!!D.aoMap,nn=!!D.lightMap,te=!!D.bumpMap,Wt=!!D.normalMap,At=!!D.displacementMap,he=!!D.emissiveMap,Gt=!!D.metalnessMap,N=!!D.roughnessMap,b=D.anisotropy>0,nt=D.clearcoat>0,_t=D.dispersion>0,yt=D.iridescence>0,gt=D.sheen>0,jt=D.transmission>0,Lt=b&&!!D.anisotropyMap,zt=nt&&!!D.clearcoatMap,_e=nt&&!!D.clearcoatNormalMap,Et=nt&&!!D.clearcoatRoughnessMap,kt=yt&&!!D.iridescenceMap,ee=yt&&!!D.iridescenceThicknessMap,ie=gt&&!!D.sheenColorMap,Vt=gt&&!!D.sheenRoughnessMap,me=!!D.specularMap,le=!!D.specularColorMap,Be=!!D.specularIntensityMap,V=jt&&!!D.transmissionMap,Pt=jt&&!!D.thicknessMap,ut=!!D.gradientMap,vt=!!D.alphaMap,Ot=D.alphaTest>0,It=!!D.alphaHash,oe=!!D.extensions;let Qe=pr;D.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const xn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:Kt,fragmentShader:C,defines:D.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&at._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&at.instanceColor!==null,instancingMorph:Xt&&at.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:et===null?o.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:po,alphaToCoverage:!!D.alphaToCoverage,map:bt,matcap:Bt,envMap:re,envMapMode:re&&rt.mapping,envMapCubeUVHeight:K,aoMap:I,lightMap:nn,bumpMap:te,normalMap:Wt,displacementMap:S&&At,emissiveMap:he,normalMapObjectSpace:Wt&&D.normalMapType===YE,normalMapTangentSpace:Wt&&D.normalMapType===Qy,metalnessMap:Gt,roughnessMap:N,anisotropy:b,anisotropyMap:Lt,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:_e,clearcoatRoughnessMap:Et,dispersion:_t,iridescence:yt,iridescenceMap:kt,iridescenceThicknessMap:ee,sheen:gt,sheenColorMap:ie,sheenRoughnessMap:Vt,specularMap:me,specularColorMap:le,specularIntensityMap:Be,transmission:jt,transmissionMap:V,thicknessMap:Pt,gradientMap:ut,opaque:D.transparent===!1&&D.blending===lo&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:It,combine:D.combine,mapUv:bt&&A(D.map.channel),aoMapUv:I&&A(D.aoMap.channel),lightMapUv:nn&&A(D.lightMap.channel),bumpMapUv:te&&A(D.bumpMap.channel),normalMapUv:Wt&&A(D.normalMap.channel),displacementMapUv:At&&A(D.displacementMap.channel),emissiveMapUv:he&&A(D.emissiveMap.channel),metalnessMapUv:Gt&&A(D.metalnessMap.channel),roughnessMapUv:N&&A(D.roughnessMap.channel),anisotropyMapUv:Lt&&A(D.anisotropyMap.channel),clearcoatMapUv:zt&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:_e&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&A(D.sheenRoughnessMap.channel),specularMapUv:me&&A(D.specularMap.channel),specularColorMapUv:le&&A(D.specularColorMap.channel),specularIntensityMapUv:Be&&A(D.specularIntensityMap.channel),transmissionMapUv:V&&A(D.transmissionMap.channel),thicknessMapUv:Pt&&A(D.thicknessMap.channel),alphaMapUv:vt&&A(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Wt||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:at.isPoints===!0&&!!ct.attributes.uv&&(bt||vt),fog:!!ht,useFog:D.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:at.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:bt&&D.map.isVideoTexture===!0&&Ne.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:he&&D.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ba,flipSided:D.side===$n,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return xn.vertexUv1s=_.has(1),xn.vertexUv2s=_.has(2),xn.vertexUv3s=_.has(3),_.clear(),xn}function y(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const F in D.defines)w.push(F),w.push(D.defines[F]);return D.isRawShaderMaterial===!1&&(P(w,D),z(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function P(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function z(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const w=T[D.type];let F;if(w){const st=Zi[w];F=MT.clone(st.uniforms)}else F=D.uniforms;return F}function Y(D,w){let F;for(let st=0,at=v.length;st<at;st++){const ht=v[st];if(ht.cacheKey===w){F=ht,++F.usedTimes;break}}return F===void 0&&(F=new QR(o,w,D,f),v.push(F)),F}function G(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function O(D){p.remove(D)}function H(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:U,acquireProgram:Y,releaseProgram:G,releaseShaderCache:O,programs:v,dispose:H}}function n2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function i2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Uy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ny(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,S,M,T,A,x){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:S,material:M,groupOrder:T,renderOrder:m.renderOrder,z:A,group:x},o[e]=y):(y.id=m.id,y.object=m,y.geometry=S,y.material=M,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=A,y.group=x),e++,y}function d(m,S,M,T,A,x){const y=h(m,S,M,T,A,x);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,S,M,T,A,x){const y=h(m,S,M,T,A,x);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function _(m,S){i.length>1&&i.sort(m||i2),s.length>1&&s.sort(S||Uy),l.length>1&&l.sort(S||Uy)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:_}}function a2(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new Ny,o.set(s,[h])):l>=f.length?(h=new Ny,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function r2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new tt,color:new Ce};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=i,i}}}function s2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let o2=0;function l2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function u2(o){const e=new r2,i=s2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new tt);const l=new tt,f=new Ke,h=new Ke;function d(_){let v=0,m=0,S=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,A=0,x=0,y=0,P=0,z=0,U=0,Y=0,G=0,O=0;_.sort(l2);for(let D=0,w=_.length;D<w;D++){const F=_[D],st=F.color,at=F.intensity,ht=F.distance,ct=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=st.r*at,m+=st.g*at,S+=st.b*at;else if(F.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(F.sh.coefficients[X],at);O++}else if(F.isDirectionalLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,K=i.get(F);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=F.shadow.matrix,P++}s.directional[M]=X,M++}else if(F.isSpotLight){const X=e.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(st).multiplyScalar(at),X.distance=ht,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,s.spot[A]=X;const rt=F.shadow;if(F.map&&(s.spotLightMap[Y]=F.map,Y++,rt.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[A]=rt.matrix,F.castShadow){const K=i.get(F);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.spotShadow[A]=K,s.spotShadowMap[A]=ct,U++}A++}else if(F.isRectAreaLight){const X=e.get(F);X.color.copy(st).multiplyScalar(at),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),s.rectArea[x]=X,x++}else if(F.isPointLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){const rt=F.shadow,K=i.get(F);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,K.shadowCameraNear=rt.camera.near,K.shadowCameraFar=rt.camera.far,s.pointShadow[T]=K,s.pointShadowMap[T]=ct,s.pointShadowMatrix[T]=F.shadow.matrix,z++}s.point[T]=X,T++}else if(F.isHemisphereLight){const X=e.get(F);X.skyColor.copy(F.color).multiplyScalar(at),X.groundColor.copy(F.groundColor).multiplyScalar(at),s.hemi[y]=X,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=S;const H=s.hash;(H.directionalLength!==M||H.pointLength!==T||H.spotLength!==A||H.rectAreaLength!==x||H.hemiLength!==y||H.numDirectionalShadows!==P||H.numPointShadows!==z||H.numSpotShadows!==U||H.numSpotMaps!==Y||H.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=x,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=U+Y-G,s.spotLightMap.length=Y,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=O,H.directionalLength=M,H.pointLength=T,H.spotLength=A,H.rectAreaLength=x,H.hemiLength=y,H.numDirectionalShadows=P,H.numPointShadows=z,H.numSpotShadows=U,H.numSpotMaps=Y,H.numLightProbes=O,s.version=o2++)}function p(_,v){let m=0,S=0,M=0,T=0,A=0;const x=v.matrixWorldInverse;for(let y=0,P=_.length;y<P;y++){const z=_[y];if(z.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(x),m++}else if(z.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(x),U.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(x),M++}else if(z.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(x),h.identity(),f.copy(z.matrixWorld),f.premultiply(x),h.extractRotation(f),U.halfWidth.set(z.width*.5,0,0),U.halfHeight.set(0,z.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(z.isPointLight){const U=s.point[S];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(x),S++}else if(z.isHemisphereLight){const U=s.hemi[A];U.direction.setFromMatrixPosition(z.matrixWorld),U.direction.transformDirection(x),A++}}}return{setup:d,setupView:p,state:s}}function Ly(o){const e=new u2(o),i=[],s=[];function l(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function c2(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Ly(o),e.set(l,[d])):f>=h.length?(d=new Ly(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const f2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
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
}`;function d2(o,e,i){let s=new om;const l=new ge,f=new ge,h=new sn,d=new zT({depthPacking:kE}),p=new PT,_={},v=i.maxTextureSize,m={[gr]:$n,[$n]:gr,[ba]:ba},S=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:f2,fragmentShader:h2}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const T=new Rn;T.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Ei(T,S),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=By;let y=this.type;this.render=function(G,O,H){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||G.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),st=o.state;st.setBlending(dr),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const at=y!==Ta&&this.type===Ta,ht=y===Ta&&this.type!==Ta;for(let ct=0,X=G.length;ct<X;ct++){const rt=G[ct],K=rt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const xt=K.getFrameExtents();if(l.multiply(xt),f.copy(K.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/xt.x),l.x=f.x*xt.x,K.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/xt.y),l.y=f.y*xt.y,K.mapSize.y=f.y)),K.map===null||at===!0||ht===!0){const Ft=this.type!==Ta?{minFilter:Oi,magFilter:Oi}:{};K.map!==null&&K.map.dispose(),K.map=new es(l.x,l.y,Ft),K.map.texture.name=rt.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const St=K.getViewportCount();for(let Ft=0;Ft<St;Ft++){const Yt=K.getViewport(Ft);h.set(f.x*Yt.x,f.y*Yt.y,f.x*Yt.z,f.y*Yt.w),st.viewport(h),K.updateMatrices(rt,Ft),s=K.getFrustum(),U(O,H,K.camera,rt,this.type)}K.isPointLightShadow!==!0&&this.type===Ta&&P(K,H),K.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(D,w,F)};function P(G,O){const H=e.update(A);S.defines.VSM_SAMPLES!==G.blurSamples&&(S.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new es(l.x,l.y)),S.uniforms.shadow_pass.value=G.map.texture,S.uniforms.resolution.value=G.mapSize,S.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(O,null,H,S,A,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(O,null,H,M,A,null)}function z(G,O,H,D){let w=null;const F=H.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(F!==void 0)w=F;else if(w=H.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const st=w.uuid,at=O.uuid;let ht=_[st];ht===void 0&&(ht={},_[st]=ht);let ct=ht[at];ct===void 0&&(ct=w.clone(),ht[at]=ct,O.addEventListener("dispose",Y)),w=ct}if(w.visible=O.visible,w.wireframe=O.wireframe,D===Ta?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:m[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const st=o.properties.get(w);st.light=H}return w}function U(G,O,H,D,w){if(G.visible===!1)return;if(G.layers.test(O.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&w===Ta)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,G.matrixWorld);const at=e.update(G),ht=G.material;if(Array.isArray(ht)){const ct=at.groups;for(let X=0,rt=ct.length;X<rt;X++){const K=ct[X],xt=ht[K.materialIndex];if(xt&&xt.visible){const St=z(G,xt,D,w);G.onBeforeShadow(o,G,O,H,at,St,K),o.renderBufferDirect(H,null,at,St,G,K),G.onAfterShadow(o,G,O,H,at,St,K)}}}else if(ht.visible){const ct=z(G,ht,D,w);G.onBeforeShadow(o,G,O,H,at,ct,null),o.renderBufferDirect(H,null,at,ct,G,null),G.onAfterShadow(o,G,O,H,at,ct,null)}}const st=G.children;for(let at=0,ht=st.length;at<ht;at++)U(st[at],O,H,D,w)}function Y(G){G.target.removeEventListener("dispose",Y);for(const H in _){const D=_[H],w=G.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const p2={[lp]:up,[cp]:dp,[fp]:pp,[co]:hp,[up]:lp,[dp]:cp,[pp]:fp,[hp]:co};function m2(o,e){function i(){let V=!1;const Pt=new sn;let ut=null;const vt=new sn(0,0,0,0);return{setMask:function(Ot){ut!==Ot&&!V&&(o.colorMask(Ot,Ot,Ot,Ot),ut=Ot)},setLocked:function(Ot){V=Ot},setClear:function(Ot,It,oe,Qe,xn){xn===!0&&(Ot*=Qe,It*=Qe,oe*=Qe),Pt.set(Ot,It,oe,Qe),vt.equals(Pt)===!1&&(o.clearColor(Ot,It,oe,Qe),vt.copy(Pt))},reset:function(){V=!1,ut=null,vt.set(-1,0,0,0)}}}function s(){let V=!1,Pt=!1,ut=null,vt=null,Ot=null;return{setReversed:function(It){if(Pt!==It){const oe=e.get("EXT_clip_control");It?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Pt=It;const Qe=Ot;Ot=null,this.setClear(Qe)}},getReversed:function(){return Pt},setTest:function(It){It?et(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(It){ut!==It&&!V&&(o.depthMask(It),ut=It)},setFunc:function(It){if(Pt&&(It=p2[It]),vt!==It){switch(It){case lp:o.depthFunc(o.NEVER);break;case up:o.depthFunc(o.ALWAYS);break;case cp:o.depthFunc(o.LESS);break;case co:o.depthFunc(o.LEQUAL);break;case fp:o.depthFunc(o.EQUAL);break;case hp:o.depthFunc(o.GEQUAL);break;case dp:o.depthFunc(o.GREATER);break;case pp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){V=It},setClear:function(It){Ot!==It&&(Pt&&(It=1-It),o.clearDepth(It),Ot=It)},reset:function(){V=!1,ut=null,vt=null,Ot=null,Pt=!1}}}function l(){let V=!1,Pt=null,ut=null,vt=null,Ot=null,It=null,oe=null,Qe=null,xn=null;return{setTest:function(Te){V||(Te?et(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Te){Pt!==Te&&!V&&(o.stencilMask(Te),Pt=Te)},setFunc:function(Te,je,Sn){(ut!==Te||vt!==je||Ot!==Sn)&&(o.stencilFunc(Te,je,Sn),ut=Te,vt=je,Ot=Sn)},setOp:function(Te,je,Sn){(It!==Te||oe!==je||Qe!==Sn)&&(o.stencilOp(Te,je,Sn),It=Te,oe=je,Qe=Sn)},setLocked:function(Te){V=Te},setClear:function(Te){xn!==Te&&(o.clearStencil(Te),xn=Te)},reset:function(){V=!1,Pt=null,ut=null,vt=null,Ot=null,It=null,oe=null,Qe=null,xn=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,_=new WeakMap;let v={},m={},S=new WeakMap,M=[],T=null,A=!1,x=null,y=null,P=null,z=null,U=null,Y=null,G=null,O=new Ce(0,0,0),H=0,D=!1,w=null,F=null,st=null,at=null,ht=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,rt=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=rt>=2);let xt=null,St={};const Ft=o.getParameter(o.SCISSOR_BOX),Yt=o.getParameter(o.VIEWPORT),Kt=new sn().fromArray(Ft),C=new sn().fromArray(Yt);function j(V,Pt,ut,vt){const Ot=new Uint8Array(4),It=o.createTexture();o.bindTexture(V,It),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ut;oe++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Pt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return It}const mt={};mt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),et(o.DEPTH_TEST),h.setFunc(co),te(!1),Wt(wv),et(o.CULL_FACE),I(dr);function et(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Tt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function Xt(V,Pt){return m[V]!==Pt?(o.bindFramebuffer(V,Pt),m[V]=Pt,V===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Pt),V===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Ct(V,Pt){let ut=M,vt=!1;if(V){ut=S.get(Pt),ut===void 0&&(ut=[],S.set(Pt,ut));const Ot=V.textures;if(ut.length!==Ot.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let It=0,oe=Ot.length;It<oe;It++)ut[It]=o.COLOR_ATTACHMENT0+It;ut.length=Ot.length,vt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ut)}function bt(V){return T!==V?(o.useProgram(V),T=V,!0):!1}const Bt={[Kr]:o.FUNC_ADD,[gE]:o.FUNC_SUBTRACT,[_E]:o.FUNC_REVERSE_SUBTRACT};Bt[vE]=o.MIN,Bt[yE]=o.MAX;const re={[xE]:o.ZERO,[SE]:o.ONE,[ME]:o.SRC_COLOR,[sp]:o.SRC_ALPHA,[wE]:o.SRC_ALPHA_SATURATE,[AE]:o.DST_COLOR,[TE]:o.DST_ALPHA,[EE]:o.ONE_MINUS_SRC_COLOR,[op]:o.ONE_MINUS_SRC_ALPHA,[RE]:o.ONE_MINUS_DST_COLOR,[bE]:o.ONE_MINUS_DST_ALPHA,[CE]:o.CONSTANT_COLOR,[DE]:o.ONE_MINUS_CONSTANT_COLOR,[UE]:o.CONSTANT_ALPHA,[NE]:o.ONE_MINUS_CONSTANT_ALPHA};function I(V,Pt,ut,vt,Ot,It,oe,Qe,xn,Te){if(V===dr){A===!0&&(Tt(o.BLEND),A=!1);return}if(A===!1&&(et(o.BLEND),A=!0),V!==mE){if(V!==x||Te!==D){if((y!==Kr||U!==Kr)&&(o.blendEquation(o.FUNC_ADD),y=Kr,U=Kr),Te)switch(V){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.ONE,o.ONE);break;case Dv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Dv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Uv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,z=null,Y=null,G=null,O.set(0,0,0),H=0,x=V,D=Te}return}Ot=Ot||Pt,It=It||ut,oe=oe||vt,(Pt!==y||Ot!==U)&&(o.blendEquationSeparate(Bt[Pt],Bt[Ot]),y=Pt,U=Ot),(ut!==P||vt!==z||It!==Y||oe!==G)&&(o.blendFuncSeparate(re[ut],re[vt],re[It],re[oe]),P=ut,z=vt,Y=It,G=oe),(Qe.equals(O)===!1||xn!==H)&&(o.blendColor(Qe.r,Qe.g,Qe.b,xn),O.copy(Qe),H=xn),x=V,D=!1}function nn(V,Pt){V.side===ba?Tt(o.CULL_FACE):et(o.CULL_FACE);let ut=V.side===$n;Pt&&(ut=!ut),te(ut),V.blending===lo&&V.transparent===!1?I(dr):I(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const vt=V.stencilWrite;d.setTest(vt),vt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),he(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?et(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(V){w!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),w=V)}function Wt(V){V!==hE?(et(o.CULL_FACE),V!==F&&(V===wv?o.cullFace(o.BACK):V===dE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),F=V}function At(V){V!==st&&(X&&o.lineWidth(V),st=V)}function he(V,Pt,ut){V?(et(o.POLYGON_OFFSET_FILL),(at!==Pt||ht!==ut)&&(o.polygonOffset(Pt,ut),at=Pt,ht=ut)):Tt(o.POLYGON_OFFSET_FILL)}function Gt(V){V?et(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function N(V){V===void 0&&(V=o.TEXTURE0+ct-1),xt!==V&&(o.activeTexture(V),xt=V)}function b(V,Pt,ut){ut===void 0&&(xt===null?ut=o.TEXTURE0+ct-1:ut=xt);let vt=St[ut];vt===void 0&&(vt={type:void 0,texture:void 0},St[ut]=vt),(vt.type!==V||vt.texture!==Pt)&&(xt!==ut&&(o.activeTexture(ut),xt=ut),o.bindTexture(V,Pt||mt[V]),vt.type=V,vt.texture=Pt)}function nt(){const V=St[xt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _t(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(V){Kt.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),Kt.copy(V))}function Vt(V){C.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),C.copy(V))}function me(V,Pt){let ut=_.get(Pt);ut===void 0&&(ut=new WeakMap,_.set(Pt,ut));let vt=ut.get(V);vt===void 0&&(vt=o.getUniformBlockIndex(Pt,V.name),ut.set(V,vt))}function le(V,Pt){const vt=_.get(Pt).get(V);p.get(Pt)!==vt&&(o.uniformBlockBinding(Pt,vt,V.__bindingPointIndex),p.set(Pt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},m={},S=new WeakMap,M=[],T=null,A=!1,x=null,y=null,P=null,z=null,U=null,Y=null,G=null,O=new Ce(0,0,0),H=0,D=!1,w=null,F=null,st=null,at=null,ht=null,Kt.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:et,disable:Tt,bindFramebuffer:Xt,drawBuffers:Ct,useProgram:bt,setBlending:I,setMaterial:nn,setFlipSided:te,setCullFace:Wt,setLineWidth:At,setPolygonOffset:he,setScissorTest:Gt,activeTexture:N,bindTexture:b,unbindTexture:nt,compressedTexImage2D:_t,compressedTexImage3D:yt,texImage2D:kt,texImage3D:ee,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:_e,texStorage3D:Et,texSubImage2D:gt,texSubImage3D:jt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:ie,viewport:Vt,reset:Be}}function g2(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ge,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,b){return M?new OffscreenCanvas(N,b):Fc("canvas")}function A(N,b,nt){let _t=1;const yt=Gt(N);if((yt.width>nt||yt.height>nt)&&(_t=nt/Math.max(yt.width,yt.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(_t*yt.width),jt=Math.floor(_t*yt.height);m===void 0&&(m=T(gt,jt));const Lt=b?T(gt,jt):m;return Lt.width=gt,Lt.height=jt,Lt.getContext("2d").drawImage(N,0,0,gt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+gt+"x"+jt+")."),Lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function x(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(N,b,nt,_t,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=b;if(b===o.RED&&(nt===o.FLOAT&&(gt=o.R32F),nt===o.HALF_FLOAT&&(gt=o.R16F),nt===o.UNSIGNED_BYTE&&(gt=o.R8)),b===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.R8UI),nt===o.UNSIGNED_SHORT&&(gt=o.R16UI),nt===o.UNSIGNED_INT&&(gt=o.R32UI),nt===o.BYTE&&(gt=o.R8I),nt===o.SHORT&&(gt=o.R16I),nt===o.INT&&(gt=o.R32I)),b===o.RG&&(nt===o.FLOAT&&(gt=o.RG32F),nt===o.HALF_FLOAT&&(gt=o.RG16F),nt===o.UNSIGNED_BYTE&&(gt=o.RG8)),b===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),nt===o.UNSIGNED_INT&&(gt=o.RG32UI),nt===o.BYTE&&(gt=o.RG8I),nt===o.SHORT&&(gt=o.RG16I),nt===o.INT&&(gt=o.RG32I)),b===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),nt===o.UNSIGNED_INT&&(gt=o.RGB32UI),nt===o.BYTE&&(gt=o.RGB8I),nt===o.SHORT&&(gt=o.RGB16I),nt===o.INT&&(gt=o.RGB32I)),b===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),nt===o.BYTE&&(gt=o.RGBA8I),nt===o.SHORT&&(gt=o.RGBA16I),nt===o.INT&&(gt=o.RGBA32I)),b===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),b===o.RGBA){const jt=yt?Ic:Ne.getTransfer(_t);nt===o.FLOAT&&(gt=o.RGBA32F),nt===o.HALF_FLOAT&&(gt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(gt=jt===He?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function U(N,b){let nt;return N?b===null||b===ts||b===Ml?nt=o.DEPTH24_STENCIL8:b===Aa?nt=o.DEPTH32F_STENCIL8:b===Sl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ts||b===Ml?nt=o.DEPTH_COMPONENT24:b===Aa?nt=o.DEPTH_COMPONENT32F:b===Sl&&(nt=o.DEPTH_COMPONENT16),nt}function Y(N,b){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Oi&&N.minFilter!==Qi?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function G(N){const b=N.target;b.removeEventListener("dispose",G),H(b),b.isVideoTexture&&v.delete(b)}function O(N){const b=N.target;b.removeEventListener("dispose",O),w(b)}function H(N){const b=s.get(N);if(b.__webglInit===void 0)return;const nt=N.source,_t=S.get(nt);if(_t){const yt=_t[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(N),Object.keys(_t).length===0&&S.delete(nt)}s.remove(N)}function D(N){const b=s.get(N);o.deleteTexture(b.__webglTexture);const nt=N.source,_t=S.get(nt);delete _t[b.__cacheKey],h.memory.textures--}function w(N){const b=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(b.__webglFramebuffer[_t]))for(let yt=0;yt<b.__webglFramebuffer[_t].length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[_t][yt]);else o.deleteFramebuffer(b.__webglFramebuffer[_t]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[_t])}else{if(Array.isArray(b.__webglFramebuffer))for(let _t=0;_t<b.__webglFramebuffer.length;_t++)o.deleteFramebuffer(b.__webglFramebuffer[_t]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let _t=0;_t<b.__webglColorRenderbuffer.length;_t++)b.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[_t]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const nt=N.textures;for(let _t=0,yt=nt.length;_t<yt;_t++){const gt=s.get(nt[_t]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(nt[_t])}s.remove(N)}let F=0;function st(){F=0}function at(){const N=F;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),F+=1,N}function ht(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function ct(N,b){const nt=s.get(N);if(N.isVideoTexture&&At(N),N.isRenderTargetTexture===!1&&N.version>0&&nt.__version!==N.version){const _t=N.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(nt,N,b);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+b)}function X(N,b){const nt=s.get(N);if(N.version>0&&nt.__version!==N.version){C(nt,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+b)}function rt(N,b){const nt=s.get(N);if(N.version>0&&nt.__version!==N.version){C(nt,N,b);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+b)}function K(N,b){const nt=s.get(N);if(N.version>0&&nt.__version!==N.version){j(nt,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+b)}const xt={[_p]:o.REPEAT,[Jr]:o.CLAMP_TO_EDGE,[vp]:o.MIRRORED_REPEAT},St={[Oi]:o.NEAREST,[VE]:o.NEAREST_MIPMAP_NEAREST,[nc]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[bd]:o.LINEAR_MIPMAP_NEAREST,[$r]:o.LINEAR_MIPMAP_LINEAR},Ft={[qE]:o.NEVER,[JE]:o.ALWAYS,[WE]:o.LESS,[Jy]:o.LEQUAL,[jE]:o.EQUAL,[QE]:o.GEQUAL,[ZE]:o.GREATER,[KE]:o.NOTEQUAL};function Yt(N,b){if(b.type===Aa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qi||b.magFilter===bd||b.magFilter===nc||b.magFilter===$r||b.minFilter===Qi||b.minFilter===bd||b.minFilter===nc||b.minFilter===$r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,xt[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,xt[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,xt[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oi||b.minFilter!==nc&&b.minFilter!==$r||b.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(N,b){let nt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",G));const _t=b.source;let yt=S.get(_t);yt===void 0&&(yt={},S.set(_t,yt));const gt=ht(b);if(gt!==N.__cacheKey){yt[gt]===void 0&&(yt[gt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),yt[gt].usedTimes++;const jt=yt[N.__cacheKey];jt!==void 0&&(yt[N.__cacheKey].usedTimes--,jt.usedTimes===0&&D(b)),N.__cacheKey=gt,N.__webglTexture=yt[gt].texture}return nt}function C(N,b,nt){let _t=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(_t=o.TEXTURE_3D);const yt=Kt(N,b),gt=b.source;i.bindTexture(_t,N.__webglTexture,o.TEXTURE0+nt);const jt=s.get(gt);if(gt.version!==jt.__version||yt===!0){i.activeTexture(o.TEXTURE0+nt);const Lt=Ne.getPrimaries(Ne.workingColorSpace),zt=b.colorSpace===fr?null:Ne.getPrimaries(b.colorSpace),_e=b.colorSpace===fr||Lt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Et=A(b.image,!1,l.maxTextureSize);Et=he(b,Et);const kt=f.convert(b.format,b.colorSpace),ee=f.convert(b.type);let ie=z(b.internalFormat,kt,ee,b.colorSpace,b.isVideoTexture);Yt(_t,b);let Vt;const me=b.mipmaps,le=b.isVideoTexture!==!0,Be=jt.__version===void 0||yt===!0,V=gt.dataReady,Pt=Y(b,Et);if(b.isDepthTexture)ie=U(b.format===Tl,b.type),Be&&(le?i.texStorage2D(o.TEXTURE_2D,1,ie,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,ee,null));else if(b.isDataTexture)if(me.length>0){le&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,me[0].width,me[0].height);for(let ut=0,vt=me.length;ut<vt;ut++)Vt=me[ut],le?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,ee,Vt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,kt,ee,Vt.data);b.generateMipmaps=!1}else le?(Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,Et.width,Et.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,kt,ee,Et.data)):i.texImage2D(o.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,ee,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,me[0].width,me[0].height,Et.depth);for(let ut=0,vt=me.length;ut<vt;ut++)if(Vt=me[ut],b.format!==Li)if(kt!==null)if(le){if(V)if(b.layerUpdates.size>0){const Ot=uy(Vt.width,Vt.height,b.format,b.type);for(const It of b.layerUpdates){const oe=Vt.data.subarray(It*Ot/Vt.data.BYTES_PER_ELEMENT,(It+1)*Ot/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,It,Vt.width,Vt.height,1,kt,oe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Vt.width,Vt.height,Et.depth,kt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Vt.width,Vt.height,Et.depth,kt,ee,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,ie,Vt.width,Vt.height,Et.depth,0,kt,ee,Vt.data)}else{le&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,me[0].width,me[0].height);for(let ut=0,vt=me.length;ut<vt;ut++)Vt=me[ut],b.format!==Li?kt!==null?le?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt.width,Vt.height,kt,ee,Vt.data):i.texImage2D(o.TEXTURE_2D,ut,ie,Vt.width,Vt.height,0,kt,ee,Vt.data)}else if(b.isDataArrayTexture)if(le){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,Et.width,Et.height,Et.depth),V)if(b.layerUpdates.size>0){const ut=uy(Et.width,Et.height,b.format,b.type);for(const vt of b.layerUpdates){const Ot=Et.data.subarray(vt*ut/Et.data.BYTES_PER_ELEMENT,(vt+1)*ut/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,kt,ee,Ot)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,kt,ee,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,Et.width,Et.height,Et.depth,0,kt,ee,Et.data);else if(b.isData3DTexture)le?(Be&&i.texStorage3D(o.TEXTURE_3D,Pt,ie,Et.width,Et.height,Et.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,kt,ee,Et.data)):i.texImage3D(o.TEXTURE_3D,0,ie,Et.width,Et.height,Et.depth,0,kt,ee,Et.data);else if(b.isFramebufferTexture){if(Be)if(le)i.texStorage2D(o.TEXTURE_2D,Pt,ie,Et.width,Et.height);else{let ut=Et.width,vt=Et.height;for(let Ot=0;Ot<Pt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ie,ut,vt,0,kt,ee,null),ut>>=1,vt>>=1}}else if(me.length>0){if(le&&Be){const ut=Gt(me[0]);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ut.width,ut.height)}for(let ut=0,vt=me.length;ut<vt;ut++)Vt=me[ut],le?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,kt,ee,Vt):i.texImage2D(o.TEXTURE_2D,ut,ie,kt,ee,Vt);b.generateMipmaps=!1}else if(le){if(Be){const ut=Gt(Et);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ut.width,ut.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,ee,Et)}else i.texImage2D(o.TEXTURE_2D,0,ie,kt,ee,Et);x(b)&&y(_t),jt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function j(N,b,nt){if(b.image.length!==6)return;const _t=Kt(N,b),yt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+nt);const gt=s.get(yt);if(yt.version!==gt.__version||_t===!0){i.activeTexture(o.TEXTURE0+nt);const jt=Ne.getPrimaries(Ne.workingColorSpace),Lt=b.colorSpace===fr?null:Ne.getPrimaries(b.colorSpace),zt=b.colorSpace===fr||jt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,kt=[];for(let vt=0;vt<6;vt++)!_e&&!Et?kt[vt]=A(b.image[vt],!0,l.maxCubemapSize):kt[vt]=Et?b.image[vt].image:b.image[vt],kt[vt]=he(b,kt[vt]);const ee=kt[0],ie=f.convert(b.format,b.colorSpace),Vt=f.convert(b.type),me=z(b.internalFormat,ie,Vt,b.colorSpace),le=b.isVideoTexture!==!0,Be=gt.__version===void 0||_t===!0,V=yt.dataReady;let Pt=Y(b,ee);Yt(o.TEXTURE_CUBE_MAP,b);let ut;if(_e){le&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,ee.width,ee.height);for(let vt=0;vt<6;vt++){ut=kt[vt].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const It=ut[Ot];b.format!==Li?ie!==null?le?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ie,It.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ie,Vt,It.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,ie,Vt,It.data)}}}else{if(ut=b.mipmaps,le&&Be){ut.length>0&&Pt++;const vt=Gt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,kt[vt].width,kt[vt].height,ie,Vt,kt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,kt[vt].width,kt[vt].height,0,ie,Vt,kt[vt].data);for(let Ot=0;Ot<ut.length;Ot++){const oe=ut[Ot].image[vt].image;le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,oe.width,oe.height,ie,Vt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,oe.width,oe.height,0,ie,Vt,oe.data)}}else{le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ie,Vt,kt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,ie,Vt,kt[vt]);for(let Ot=0;Ot<ut.length;Ot++){const It=ut[Ot];le?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ie,Vt,It.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,ie,Vt,It.image[vt])}}}x(b)&&y(o.TEXTURE_CUBE_MAP),gt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function mt(N,b,nt,_t,yt,gt){const jt=f.convert(nt.format,nt.colorSpace),Lt=f.convert(nt.type),zt=z(nt.internalFormat,jt,Lt,nt.colorSpace),_e=s.get(b),Et=s.get(nt);if(Et.__renderTarget=b,!_e.__hasExternalTextures){const kt=Math.max(1,b.width>>gt),ee=Math.max(1,b.height>>gt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,gt,zt,kt,ee,b.depth,0,jt,Lt,null):i.texImage2D(yt,gt,zt,kt,ee,0,jt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,yt,Et.__webglTexture,0,te(b)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,yt,Et.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function et(N,b,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const _t=b.depthTexture,yt=_t&&_t.isDepthTexture?_t.type:null,gt=U(b.stencilBuffer,yt),jt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=te(b);Wt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,gt,b.width,b.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,gt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,gt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,N)}else{const _t=b.textures;for(let yt=0;yt<_t.length;yt++){const gt=_t[yt],jt=f.convert(gt.format,gt.colorSpace),Lt=f.convert(gt.type),zt=z(gt.internalFormat,jt,Lt,gt.colorSpace),_e=te(b);nt&&Wt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,zt,b.width,b.height):Wt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,zt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,zt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(b.depthTexture);_t.__renderTarget=b,(!_t.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ct(b.depthTexture,0);const yt=_t.__webglTexture,gt=te(b);if(b.depthTexture.format===El)Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(b.depthTexture.format===Tl)Wt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Xt(N){const b=s.get(N),nt=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const _t=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),_t){const yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,_t.removeEventListener("dispose",yt)};_t.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=_t}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(b.__webglFramebuffer,N)}else if(nt){b.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[_t]),b.__webglDepthbuffer[_t]===void 0)b.__webglDepthbuffer[_t]=o.createRenderbuffer(),et(b.__webglDepthbuffer[_t],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),et(b.__webglDepthbuffer,N,!1);else{const _t=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(N,b,nt){const _t=s.get(N);b!==void 0&&mt(_t.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Xt(N)}function bt(N){const b=N.texture,nt=s.get(N),_t=s.get(b);N.addEventListener("dispose",O);const yt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,jt=yt.length>1;if(jt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=b.version,h.memory.textures++),gt){nt.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer[Lt]=[];for(let zt=0;zt<b.mipmaps.length;zt++)nt.__webglFramebuffer[Lt][zt]=o.createFramebuffer()}else nt.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)nt.__webglFramebuffer[Lt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Lt=0,zt=yt.length;Lt<zt;Lt++){const _e=s.get(yt[Lt]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Wt(N)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Lt=0;Lt<yt.length;Lt++){const zt=yt[Lt];nt.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Lt]);const _e=f.convert(zt.format,zt.colorSpace),Et=f.convert(zt.type),kt=z(zt.internalFormat,_e,Et,zt.colorSpace,N.isXRRenderTarget===!0),ee=te(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,kt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),et(nt.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Yt(o.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)mt(nt.__webglFramebuffer[Lt][zt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,zt);else mt(nt.__webglFramebuffer[Lt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);x(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Lt=0,zt=yt.length;Lt<zt;Lt++){const _e=yt[Lt],Et=s.get(_e);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),Yt(o.TEXTURE_2D,_e),mt(nt.__webglFramebuffer,N,_e,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),x(_e)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,_t.__webglTexture),Yt(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)mt(nt.__webglFramebuffer[zt],N,b,o.COLOR_ATTACHMENT0,Lt,zt);else mt(nt.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,Lt,0);x(b)&&y(Lt),i.unbindTexture()}N.depthBuffer&&Xt(N)}function Bt(N){const b=N.textures;for(let nt=0,_t=b.length;nt<_t;nt++){const yt=b[nt];if(x(yt)){const gt=P(N),jt=s.get(yt).__webglTexture;i.bindTexture(gt,jt),y(gt),i.unbindTexture()}}}const re=[],I=[];function nn(N){if(N.samples>0){if(Wt(N)===!1){const b=N.textures,nt=N.width,_t=N.height;let yt=o.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(N),Lt=b.length>1;if(Lt)for(let zt=0;zt<b.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const _e=s.get(b[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,nt,_t,0,0,nt,_t,yt,o.NEAREST),p===!0&&(re.length=0,I.length=0,re.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(re.push(gt),I.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,I)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let zt=0;zt<b.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const _e=s.get(b[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function te(N){return Math.min(l.maxSamples,N.samples)}function Wt(N){const b=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(N){const b=h.render.frame;v.get(N)!==b&&(v.set(N,b),N.update())}function he(N,b){const nt=N.colorSpace,_t=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||nt!==po&&nt!==fr&&(Ne.getTransfer(nt)===He?(_t!==Li||yt!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),b}function Gt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=at,this.resetTextureUnits=st,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=K,this.rebindTextures=Ct,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Wt}function _2(o,e){function i(s,l=fr){let f;const h=Ne.getTransfer(l);if(s===Da)return o.UNSIGNED_BYTE;if(s===$p)return o.UNSIGNED_SHORT_4_4_4_4;if(s===tm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Xy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Gy)return o.BYTE;if(s===Vy)return o.SHORT;if(s===Sl)return o.UNSIGNED_SHORT;if(s===Jp)return o.INT;if(s===ts)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===Al)return o.HALF_FLOAT;if(s===ky)return o.ALPHA;if(s===Yy)return o.RGB;if(s===Li)return o.RGBA;if(s===qy)return o.LUMINANCE;if(s===Wy)return o.LUMINANCE_ALPHA;if(s===El)return o.DEPTH_COMPONENT;if(s===Tl)return o.DEPTH_STENCIL;if(s===jy)return o.RED;if(s===em)return o.RED_INTEGER;if(s===Zy)return o.RG;if(s===nm)return o.RG_INTEGER;if(s===im)return o.RGBA_INTEGER;if(s===Dc||s===Uc||s===Nc||s===Lc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Dc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Dc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yp||s===xp||s===Sp||s===Mp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===yp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ep||s===Tp||s===bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Ep||s===Tp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ap||s===Rp||s===wp||s===Cp||s===Dp||s===Up||s===Np||s===Lp||s===Op||s===zp||s===Pp||s===Ip||s===Bp||s===Fp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Np)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===zp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Fp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Oc||s===Hp||s===Gp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Oc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Hp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Gp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ky||s===Vp||s===Xp||s===kp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Oc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Vp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`;class x2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new _r({vertexShader:v2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ei(new Ul(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S2 extends _o{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,S=null,M=null,T=null;const A=new x2,x=i.getContextAttributes();let y=null,P=null;const z=[],U=[],Y=new ge;let G=null;const O=new Si;O.viewport=new sn;const H=new Si;H.viewport=new sn;const D=[O,H],w=new GT;let F=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let j=z[C];return j===void 0&&(j=new Wd,z[C]=j),j.getTargetRaySpace()},this.getControllerGrip=function(C){let j=z[C];return j===void 0&&(j=new Wd,z[C]=j),j.getGripSpace()},this.getHand=function(C){let j=z[C];return j===void 0&&(j=new Wd,z[C]=j),j.getHandSpace()};function at(C){const j=U.indexOf(C.inputSource);if(j===-1)return;const mt=z[j];mt!==void 0&&(mt.update(C.inputSource,C.frame,_||h),mt.dispatchEvent({type:C.type,data:C.inputSource}))}function ht(){l.removeEventListener("select",at),l.removeEventListener("selectstart",at),l.removeEventListener("selectend",at),l.removeEventListener("squeeze",at),l.removeEventListener("squeezestart",at),l.removeEventListener("squeezeend",at),l.removeEventListener("end",ht),l.removeEventListener("inputsourceschange",ct);for(let C=0;C<z.length;C++){const j=U[C];j!==null&&(U[C]=null,z[C].disconnect(j))}F=null,st=null,A.reset(),e.setRenderTarget(y),M=null,S=null,m=null,l=null,P=null,Kt.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(Y.width,Y.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(C){_=C},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",at),l.addEventListener("selectstart",at),l.addEventListener("selectend",at),l.addEventListener("squeeze",at),l.addEventListener("squeezestart",at),l.addEventListener("squeezeend",at),l.addEventListener("end",ht),l.addEventListener("inputsourceschange",ct),x.xrCompatible!==!0&&await i.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(Y),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,et=null,Tt=null;x.depth&&(Tt=x.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=x.stencil?Tl:El,et=x.stencil?Ml:ts);const Xt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(l,i),S=m.createProjectionLayer(Xt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),P=new es(S.textureWidth,S.textureHeight,{format:Li,type:Da,depthTexture:new hx(S.textureWidth,S.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new es(M.framebufferWidth,M.framebufferHeight,{format:Li,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await l.requestReferenceSpace(d),Kt.setContext(l),Kt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ct(C){for(let j=0;j<C.removed.length;j++){const mt=C.removed[j],et=U.indexOf(mt);et>=0&&(U[et]=null,z[et].disconnect(mt))}for(let j=0;j<C.added.length;j++){const mt=C.added[j];let et=U.indexOf(mt);if(et===-1){for(let Xt=0;Xt<z.length;Xt++)if(Xt>=U.length){U.push(mt),et=Xt;break}else if(U[Xt]===null){U[Xt]=mt,et=Xt;break}if(et===-1)break}const Tt=z[et];Tt&&Tt.connect(mt)}}const X=new tt,rt=new tt;function K(C,j,mt){X.setFromMatrixPosition(j.matrixWorld),rt.setFromMatrixPosition(mt.matrixWorld);const et=X.distanceTo(rt),Tt=j.projectionMatrix.elements,Xt=mt.projectionMatrix.elements,Ct=Tt[14]/(Tt[10]-1),bt=Tt[14]/(Tt[10]+1),Bt=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],I=(Tt[8]-1)/Tt[0],nn=(Xt[8]+1)/Xt[0],te=Ct*I,Wt=Ct*nn,At=et/(-I+nn),he=At*-I;if(j.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(he),C.translateZ(At),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),Tt[10]===-1)C.projectionMatrix.copy(j.projectionMatrix),C.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Gt=Ct+At,N=bt+At,b=te-he,nt=Wt+(et-he),_t=Bt*bt/N*Gt,yt=re*bt/N*Gt;C.projectionMatrix.makePerspective(b,nt,_t,yt,Gt,N),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function xt(C,j){j===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(j.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let j=C.near,mt=C.far;A.texture!==null&&(A.depthNear>0&&(j=A.depthNear),A.depthFar>0&&(mt=A.depthFar)),w.near=H.near=O.near=j,w.far=H.far=O.far=mt,(F!==w.near||st!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,st=w.far),O.layers.mask=C.layers.mask|2,H.layers.mask=C.layers.mask|4,w.layers.mask=O.layers.mask|H.layers.mask;const et=C.parent,Tt=w.cameras;xt(w,et);for(let Xt=0;Xt<Tt.length;Xt++)xt(Tt[Xt],et);Tt.length===2?K(w,O,H):w.projectionMatrix.copy(O.projectionMatrix),St(C,w,et)};function St(C,j,mt){mt===null?C.matrix.copy(j.matrixWorld):(C.matrix.copy(mt.matrixWorld),C.matrix.invert(),C.matrix.multiply(j.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(j.projectionMatrix),C.projectionMatrixInverse.copy(j.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=qp*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(C){p=C,S!==null&&(S.fixedFoveation=C),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=C)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let Ft=null;function Yt(C,j){if(v=j.getViewerPose(_||h),T=j,v!==null){const mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let et=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,et=!0);for(let Ct=0;Ct<mt.length;Ct++){const bt=mt[Ct];let Bt=null;if(M!==null)Bt=M.getViewport(bt);else{const I=m.getViewSubImage(S,bt);Bt=I.viewport,Ct===0&&(e.setRenderTargetTextures(P,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(P))}let re=D[Ct];re===void 0&&(re=new Si,re.layers.enable(Ct),re.viewport=new sn,D[Ct]=re),re.matrix.fromArray(bt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(bt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ct===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),et===!0&&w.cameras.push(re)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ct=m.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&A.init(e,Ct,l.renderState)}}for(let mt=0;mt<z.length;mt++){const et=U[mt],Tt=z[mt];et!==null&&Tt!==void 0&&Tt.update(et,j,_||h)}Ft&&Ft(C,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),T=null}const Kt=new mx;Kt.setAnimationLoop(Yt),this.setAnimationLoop=function(C){Ft=C},this.dispose=function(){}}}const Wr=new Ji,M2=new Ke;function E2(o,e){function i(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,rx(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function l(x,y,P,z,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(x,y):y.isMeshToonMaterial?(f(x,y),m(x,y)):y.isMeshPhongMaterial?(f(x,y),v(x,y)):y.isMeshStandardMaterial?(f(x,y),S(x,y),y.isMeshPhysicalMaterial&&M(x,y,U)):y.isMeshMatcapMaterial?(f(x,y),T(x,y)):y.isMeshDepthMaterial?f(x,y):y.isMeshDistanceMaterial?(f(x,y),A(x,y)):y.isMeshNormalMaterial?f(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,P,z):y.isSpriteMaterial?_(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,i(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===$n&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,i(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===$n&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,i(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,i(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const P=e.get(y),z=P.envMap,U=P.envMapRotation;z&&(x.envMap.value=z,Wr.copy(U),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),x.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(Wr)),x.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,P,z){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*P,x.scale.value=z*.5,y.map&&(x.map.value=y.map,i(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function _(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,i(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,i(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function S(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,P){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===$n&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,y){y.matcap&&(x.matcap.value=y.matcap)}function A(x,y){const P=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function T2(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,z){const U=z.program;s.uniformBlockBinding(P,U)}function _(P,z){let U=l[P.id];U===void 0&&(T(P),U=v(P),l[P.id]=U,P.addEventListener("dispose",x));const Y=z.program;s.updateUBOMapping(P,Y);const G=e.render.frame;f[P.id]!==G&&(S(P),f[P.id]=G)}function v(P){const z=m();P.__bindingPointIndex=z;const U=o.createBuffer(),Y=P.__size,G=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,Y,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,U),U}function m(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const z=l[P.id],U=P.uniforms,Y=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let G=0,O=U.length;G<O;G++){const H=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,w=H.length;D<w;D++){const F=H[D];if(M(F,G,D,Y)===!0){const st=F.__offset,at=Array.isArray(F.value)?F.value:[F.value];let ht=0;for(let ct=0;ct<at.length;ct++){const X=at[ct],rt=A(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,st+ht,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,ht),ht+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,st,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,z,U,Y){const G=P.value,O=z+"_"+U;if(Y[O]===void 0)return typeof G=="number"||typeof G=="boolean"?Y[O]=G:Y[O]=G.clone(),!0;{const H=Y[O];if(typeof G=="number"||typeof G=="boolean"){if(H!==G)return Y[O]=G,!0}else if(H.equals(G)===!1)return H.copy(G),!0}return!1}function T(P){const z=P.uniforms;let U=0;const Y=16;for(let O=0,H=z.length;O<H;O++){const D=Array.isArray(z[O])?z[O]:[z[O]];for(let w=0,F=D.length;w<F;w++){const st=D[w],at=Array.isArray(st.value)?st.value:[st.value];for(let ht=0,ct=at.length;ht<ct;ht++){const X=at[ht],rt=A(X),K=U%Y,xt=K%rt.boundary,St=K+xt;U+=xt,St!==0&&Y-St<rt.storage&&(U+=Y-St),st.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=U,U+=rt.storage}}}const G=U%Y;return G>0&&(U+=Y-G),P.__size=U,P.__cache={},this}function A(P){const z={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(z.boundary=4,z.storage=4):P.isVector2?(z.boundary=8,z.storage=8):P.isVector3||P.isColor?(z.boundary=16,z.storage=12):P.isVector4?(z.boundary=16,z.storage=16):P.isMatrix3?(z.boundary=48,z.storage=48):P.isMatrix4?(z.boundary=64,z.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),z}function x(P){const z=P.target;z.removeEventListener("dispose",x);const U=h.indexOf(z.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[z.id]),delete l[z.id],delete f[z.id]}function y(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},f={}}return{bind:p,update:_,dispose:y}}class b2{constructor(e={}){const{canvas:i=tT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),A=new Int32Array(4);let x=null,y=null;const P=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let Y=!1;this._outputColorSpace=xi;let G=0,O=0,H=null,D=-1,w=null;const F=new sn,st=new sn;let at=null;const ht=new Ce(0);let ct=0,X=i.width,rt=i.height,K=1,xt=null,St=null;const Ft=new sn(0,0,X,rt),Yt=new sn(0,0,X,rt);let Kt=!1;const C=new om;let j=!1,mt=!1;const et=new Ke,Tt=new Ke,Xt=new tt,Ct=new sn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function re(){return H===null?K:1}let I=s;function nn(R,Z){return i.getContext(R,Z)}try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Qp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",It,!1),I===null){const Z="webgl2";if(I=nn(Z,R),I===null)throw nn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,Wt,At,he,Gt,N,b,nt,_t,yt,gt,jt,Lt,zt,_e,Et,kt,ee,ie,Vt,me,le,Be,V;function Pt(){te=new zA(I),te.init(),le=new _2(I,te),Wt=new wA(I,te,e,le),At=new m2(I,te),Wt.reverseDepthBuffer&&S&&At.buffers.depth.setReversed(!0),he=new BA(I),Gt=new n2,N=new g2(I,te,At,Gt,Wt,le,he),b=new DA(U),nt=new OA(U),_t=new kT(I),Be=new AA(I,_t),yt=new PA(I,_t,he,Be),gt=new HA(I,yt,_t,he),ie=new FA(I,Wt,N),Et=new CA(Gt),jt=new e2(U,b,nt,te,Wt,Be,Et),Lt=new E2(U,Gt),zt=new a2,_e=new c2(te),ee=new bA(U,b,nt,At,gt,M,p),kt=new d2(U,gt,Wt),V=new T2(I,he,Wt,At),Vt=new RA(I,te,he),me=new IA(I,te,he),he.programs=jt.programs,U.capabilities=Wt,U.extensions=te,U.properties=Gt,U.renderLists=zt,U.shadowMap=kt,U.state=At,U.info=he}Pt();const ut=new S2(U,I);this.xr=ut,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(X,rt,!1))},this.getSize=function(R){return R.set(X,rt)},this.setSize=function(R,Z,ot=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,rt=Z,i.width=Math.floor(R*K),i.height=Math.floor(Z*K),ot===!0&&(i.style.width=R+"px",i.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(X*K,rt*K).floor()},this.setDrawingBufferSize=function(R,Z,ot){X=R,rt=Z,K=ot,i.width=Math.floor(R*ot),i.height=Math.floor(Z*ot),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,Z,ot,lt){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,Z,ot,lt),At.viewport(F.copy(Ft).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,Z,ot,lt){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,Z,ot,lt),At.scissor(st.copy(Yt).multiplyScalar(K).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){At.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){xt=R},this.setTransparentSort=function(R){St=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(R=!0,Z=!0,ot=!0){let lt=0;if(R){let Q=!1;if(H!==null){const Mt=H.texture.format;Q=Mt===im||Mt===nm||Mt===em}if(Q){const Mt=H.texture.type,wt=Mt===Da||Mt===ts||Mt===Sl||Mt===Ml||Mt===$p||Mt===tm,Rt=ee.getClearColor(),Ut=ee.getClearAlpha(),$t=Rt.r,ae=Rt.g,Jt=Rt.b;wt?(T[0]=$t,T[1]=ae,T[2]=Jt,T[3]=Ut,I.clearBufferuiv(I.COLOR,0,T)):(A[0]=$t,A[1]=ae,A[2]=Jt,A[3]=Ut,I.clearBufferiv(I.COLOR,0,A))}else lt|=I.COLOR_BUFFER_BIT}Z&&(lt|=I.DEPTH_BUFFER_BIT),ot&&(lt|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",It,!1),ee.dispose(),zt.dispose(),_e.dispose(),Gt.dispose(),b.dispose(),nt.dispose(),gt.dispose(),Be.dispose(),V.dispose(),jt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Pn),ut.removeEventListener("sessionend",Nl),$i.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;const R=he.autoReset,Z=kt.enabled,ot=kt.autoUpdate,lt=kt.needsUpdate,Q=kt.type;Pt(),he.autoReset=R,kt.enabled=Z,kt.autoUpdate=ot,kt.needsUpdate=lt,kt.type=Q}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const Z=R.target;Z.removeEventListener("dispose",oe),Qe(Z)}function Qe(R){xn(R),Gt.remove(R)}function xn(R){const Z=Gt.get(R).programs;Z!==void 0&&(Z.forEach(function(ot){jt.releaseProgram(ot)}),R.isShaderMaterial&&jt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ot,lt,Q,Mt){Z===null&&(Z=bt);const wt=Q.isMesh&&Q.matrixWorld.determinant()<0,Rt=qc(R,Z,ot,lt,Q);At.setMaterial(lt,wt);let Ut=ot.index,$t=1;if(lt.wireframe===!0){if(Ut=yt.getWireframeAttribute(ot),Ut===void 0)return;$t=2}const ae=ot.drawRange,Jt=ot.attributes.position;let be=ae.start*$t,De=(ae.start+ae.count)*$t;Mt!==null&&(be=Math.max(be,Mt.start*$t),De=Math.min(De,(Mt.start+Mt.count)*$t)),Ut!==null?(be=Math.max(be,0),De=Math.min(De,Ut.count)):Jt!=null&&(be=Math.max(be,0),De=Math.min(De,Jt.count));const Ye=De-be;if(Ye<0||Ye===1/0)return;Be.setup(Q,lt,Rt,ot,Ut);let Ve,ve=Vt;if(Ut!==null&&(Ve=_t.get(Ut),ve=me,ve.setIndex(Ve)),Q.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*re()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(Q.isLine){let Zt=lt.linewidth;Zt===void 0&&(Zt=1),At.setLineWidth(Zt*re()),Q.isLineSegments?ve.setMode(I.LINES):Q.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else Q.isPoints?ve.setMode(I.POINTS):Q.isSprite&&ve.setMode(I.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)zc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Zt=Q._multiDrawStarts,Je=Q._multiDrawCounts,Se=Q._multiDrawCount,Mn=Ut?_t.get(Ut).bytesPerElement:1,Ze=Gt.get(lt).currentProgram.getUniforms();for(let In=0;In<Se;In++)Ze.setValue(I,"_gl_DrawID",In),ve.render(Zt[In]/Mn,Je[In])}else if(Q.isInstancedMesh)ve.renderInstances(be,Ye,Q.count);else if(ot.isInstancedBufferGeometry){const Zt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Je=Math.min(ot.instanceCount,Zt);ve.renderInstances(be,Ye,Je)}else ve.render(be,Ye)};function Te(R,Z,ot){R.transparent===!0&&R.side===ba&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,ea(R,Z,ot),R.side=gr,R.needsUpdate=!0,ea(R,Z,ot),R.side=ba):ea(R,Z,ot)}this.compile=function(R,Z,ot=null){ot===null&&(ot=R),y=_e.get(ot),y.init(Z),z.push(y),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),R!==ot&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights();const lt=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let wt=0;wt<Mt.length;wt++){const Rt=Mt[wt];Te(Rt,ot,Q),lt.add(Rt)}else Te(Mt,ot,Q),lt.add(Mt)}),y=z.pop(),lt},this.compileAsync=function(R,Z,ot=null){const lt=this.compile(R,Z,ot);return new Promise(Q=>{function Mt(){if(lt.forEach(function(wt){Gt.get(wt).currentProgram.isReady()&&lt.delete(wt)}),lt.size===0){Q(R);return}setTimeout(Mt,10)}te.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let je=null;function Sn(R){je&&je(R)}function Pn(){$i.stop()}function Nl(){$i.start()}const $i=new mx;$i.setAnimationLoop(Sn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(R){je=R,ut.setAnimationLoop(R),R===null?$i.stop():$i.start()},ut.addEventListener("sessionstart",Pn),ut.addEventListener("sessionend",Nl),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,Z,H),y=_e.get(R,z.length),y.init(Z),z.push(y),Tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,j=Et.init(this.clippingPlanes,mt),x=zt.get(R,P.length),x.init(),P.push(x),ut.enabled===!0&&ut.isPresenting===!0){const Mt=U.xr.getDepthSensingMesh();Mt!==null&&yo(Mt,Z,-1/0,U.sortObjects)}yo(R,Z,0,U.sortObjects),x.finish(),U.sortObjects===!0&&x.sort(xt,St),Bt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Bt&&ee.addToRenderList(x,R),this.info.render.frame++,j===!0&&Et.beginShadows();const ot=y.state.shadowsArray;kt.render(ot,R,Z),j===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=x.opaque,Q=x.transmissive;if(y.setupLights(),Z.isArrayCamera){const Mt=Z.cameras;if(Q.length>0)for(let wt=0,Rt=Mt.length;wt<Rt;wt++){const Ut=Mt[wt];xr(lt,Q,R,Ut)}Bt&&ee.render(R);for(let wt=0,Rt=Mt.length;wt<Rt;wt++){const Ut=Mt[wt];yr(x,R,Ut,Ut.viewport)}}else Q.length>0&&xr(lt,Q,R,Z),Bt&&ee.render(R),yr(x,R,Z);H!==null&&O===0&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),R.isScene===!0&&R.onAfterRender(U,R,Z),Be.resetDefaultState(),D=-1,w=null,z.pop(),z.length>0?(y=z[z.length-1],j===!0&&Et.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,P.pop(),P.length>0?x=P[P.length-1]:x=null};function yo(R,Z,ot,lt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||C.intersectsSprite(R)){lt&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const wt=gt.update(R),Rt=R.material;Rt.visible&&x.push(R,wt,Rt,ot,Ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||C.intersectsObject(R))){const wt=gt.update(R),Rt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ct.copy(wt.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(Rt)){const Ut=wt.groups;for(let $t=0,ae=Ut.length;$t<ae;$t++){const Jt=Ut[$t],be=Rt[Jt.materialIndex];be&&be.visible&&x.push(R,wt,be,ot,Ct.z,Jt)}}else Rt.visible&&x.push(R,wt,Rt,ot,Ct.z,null)}}const Mt=R.children;for(let wt=0,Rt=Mt.length;wt<Rt;wt++)yo(Mt[wt],Z,ot,lt)}function yr(R,Z,ot,lt){const Q=R.opaque,Mt=R.transmissive,wt=R.transparent;y.setupLightsView(ot),j===!0&&Et.setGlobalState(U.clippingPlanes,ot),lt&&At.viewport(F.copy(lt)),Q.length>0&&ta(Q,Z,ot),Mt.length>0&&ta(Mt,Z,ot),wt.length>0&&ta(wt,Z,ot),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function xr(R,Z,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[lt.id]===void 0&&(y.state.transmissionRenderTarget[lt.id]=new es(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Al:Da,minFilter:$r,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Mt=y.state.transmissionRenderTarget[lt.id],wt=lt.viewport||F;Mt.setSize(wt.z*U.transmissionResolutionScale,wt.w*U.transmissionResolutionScale);const Rt=U.getRenderTarget();U.setRenderTarget(Mt),U.getClearColor(ht),ct=U.getClearAlpha(),ct<1&&U.setClearColor(16777215,.5),U.clear(),Bt&&ee.render(ot);const Ut=U.toneMapping;U.toneMapping=pr;const $t=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),j===!0&&Et.setGlobalState(U.clippingPlanes,lt),ta(R,ot,lt),N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt),te.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Jt=0,be=Z.length;Jt<be;Jt++){const De=Z[Jt],Ye=De.object,Ve=De.geometry,ve=De.material,Zt=De.group;if(ve.side===ba&&Ye.layers.test(lt.layers)){const Je=ve.side;ve.side=$n,ve.needsUpdate=!0,Pi(Ye,ot,lt,Ve,ve,Zt),ve.side=Je,ve.needsUpdate=!0,ae=!0}}ae===!0&&(N.updateMultisampleRenderTarget(Mt),N.updateRenderTargetMipmap(Mt))}U.setRenderTarget(Rt),U.setClearColor(ht,ct),$t!==void 0&&(lt.viewport=$t),U.toneMapping=Ut}function ta(R,Z,ot){const lt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Mt=R.length;Q<Mt;Q++){const wt=R[Q],Rt=wt.object,Ut=wt.geometry,$t=wt.group;let ae=wt.material;ae.allowOverride===!0&&lt!==null&&(ae=lt),Rt.layers.test(ot.layers)&&Pi(Rt,Z,ot,Ut,ae,$t)}}function Pi(R,Z,ot,lt,Q,Mt){R.onBeforeRender(U,Z,ot,lt,Q,Mt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(U,Z,ot,lt,R,Mt),Q.transparent===!0&&Q.side===ba&&Q.forceSinglePass===!1?(Q.side=$n,Q.needsUpdate=!0,U.renderBufferDirect(ot,Z,lt,Q,R,Mt),Q.side=gr,Q.needsUpdate=!0,U.renderBufferDirect(ot,Z,lt,Q,R,Mt),Q.side=ba):U.renderBufferDirect(ot,Z,lt,Q,R,Mt),R.onAfterRender(U,Z,ot,lt,Q,Mt)}function ea(R,Z,ot){Z.isScene!==!0&&(Z=bt);const lt=Gt.get(R),Q=y.state.lights,Mt=y.state.shadowsArray,wt=Q.state.version,Rt=jt.getParameters(R,Q.state,Mt,Z,ot),Ut=jt.getProgramCacheKey(Rt);let $t=lt.programs;lt.environment=R.isMeshStandardMaterial?Z.environment:null,lt.fog=Z.fog,lt.envMap=(R.isMeshStandardMaterial?nt:b).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",oe),$t=new Map,lt.programs=$t);let ae=$t.get(Ut);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===wt)return xo(R,Rt),ae}else Rt.uniforms=jt.getUniforms(R),R.onBeforeCompile(Rt,U),ae=jt.acquireProgram(Rt,Ut),$t.set(Ut,ae),lt.uniforms=Rt.uniforms;const Jt=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=Et.uniform),xo(R,Rt),lt.needsLights=So(R),lt.lightsStateVersion=wt,lt.needsLights&&(Jt.ambientLightColor.value=Q.state.ambient,Jt.lightProbe.value=Q.state.probe,Jt.directionalLights.value=Q.state.directional,Jt.directionalLightShadows.value=Q.state.directionalShadow,Jt.spotLights.value=Q.state.spot,Jt.spotLightShadows.value=Q.state.spotShadow,Jt.rectAreaLights.value=Q.state.rectArea,Jt.ltc_1.value=Q.state.rectAreaLTC1,Jt.ltc_2.value=Q.state.rectAreaLTC2,Jt.pointLights.value=Q.state.point,Jt.pointLightShadows.value=Q.state.pointShadow,Jt.hemisphereLights.value=Q.state.hemi,Jt.directionalShadowMap.value=Q.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Jt.spotShadowMap.value=Q.state.spotShadowMap,Jt.spotLightMatrix.value=Q.state.spotLightMatrix,Jt.spotLightMap.value=Q.state.spotLightMap,Jt.pointShadowMap.value=Q.state.pointShadowMap,Jt.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=ae,lt.uniformsList=null,ae}function Ua(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=Pc.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function xo(R,Z){const ot=Gt.get(R);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function qc(R,Z,ot,lt,Q){Z.isScene!==!0&&(Z=bt),N.resetTextureUnits();const Mt=Z.fog,wt=lt.isMeshStandardMaterial?Z.environment:null,Rt=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:po,Ut=(lt.isMeshStandardMaterial?nt:b).get(lt.envMap||wt),$t=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ae=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Jt=!!ot.morphAttributes.position,be=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color;let Ye=pr;lt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ye=U.toneMapping);const Ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=Ve!==void 0?Ve.length:0,Zt=Gt.get(lt),Je=y.state.lights;if(j===!0&&(mt===!0||R!==w)){const wn=R===w&&lt.id===D;Et.setState(lt,R,wn)}let Se=!1;lt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Je.state.version||Zt.outputColorSpace!==Rt||Q.isBatchedMesh&&Zt.batching===!1||!Q.isBatchedMesh&&Zt.batching===!0||Q.isBatchedMesh&&Zt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Zt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Zt.instancing===!1||!Q.isInstancedMesh&&Zt.instancing===!0||Q.isSkinnedMesh&&Zt.skinning===!1||!Q.isSkinnedMesh&&Zt.skinning===!0||Q.isInstancedMesh&&Zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Zt.instancingMorph===!1&&Q.morphTexture!==null||Zt.envMap!==Ut||lt.fog===!0&&Zt.fog!==Mt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==$t||Zt.vertexTangents!==ae||Zt.morphTargets!==Jt||Zt.morphNormals!==be||Zt.morphColors!==De||Zt.toneMapping!==Ye||Zt.morphTargetsCount!==ve)&&(Se=!0):(Se=!0,Zt.__version=lt.version);let Mn=Zt.currentProgram;Se===!0&&(Mn=ea(lt,Z,Q));let Ze=!1,In=!1,Na=!1;const Xe=Mn.getUniforms(),un=Zt.uniforms;if(At.useProgram(Mn.program)&&(Ze=!0,In=!0,Na=!0),lt.id!==D&&(D=lt.id,In=!0),Ze||w!==R){At.buffers.depth.getReversed()?(et.copy(R.projectionMatrix),nT(et),iT(et),Xe.setValue(I,"projectionMatrix",et)):Xe.setValue(I,"projectionMatrix",R.projectionMatrix),Xe.setValue(I,"viewMatrix",R.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(I,Xt.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&Xe.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Xe.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,In=!0,Na=!0)}if(Q.isSkinnedMesh){Xe.setOptional(I,Q,"bindMatrix"),Xe.setOptional(I,Q,"bindMatrixInverse");const wn=Q.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Xe.setValue(I,"boneTexture",wn.boneTexture,N))}Q.isBatchedMesh&&(Xe.setOptional(I,Q,"batchingTexture"),Xe.setValue(I,"batchingTexture",Q._matricesTexture,N),Xe.setOptional(I,Q,"batchingIdTexture"),Xe.setValue(I,"batchingIdTexture",Q._indirectTexture,N),Xe.setOptional(I,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Xe.setValue(I,"batchingColorTexture",Q._colorsTexture,N));const mn=ot.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ie.update(Q,ot,Mn),(In||Zt.receiveShadow!==Q.receiveShadow)&&(Zt.receiveShadow=Q.receiveShadow,Xe.setValue(I,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(un.envMap.value=Ut,un.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),In&&(Xe.setValue(I,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&Ll(un,Na),Mt&&lt.fog===!0&&Lt.refreshFogUniforms(un,Mt),Lt.refreshMaterialUniforms(un,lt,K,rt,y.state.transmissionRenderTarget[R.id]),Pc.upload(I,Ua(Zt),un,N)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Pc.upload(I,Ua(Zt),un,N),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Xe.setValue(I,"center",Q.center),Xe.setValue(I,"modelViewMatrix",Q.modelViewMatrix),Xe.setValue(I,"normalMatrix",Q.normalMatrix),Xe.setValue(I,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const wn=lt.uniformsGroups;for(let Cn=0,ns=wn.length;Cn<ns;Cn++){const na=wn[Cn];V.update(na,Mn),V.bind(na,Mn)}}return Mn}function Ll(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function So(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,Z,ot){const lt=Gt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=Z,Gt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Z){const ot=Gt.get(R);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0};const Sr=I.createFramebuffer();this.setRenderTarget=function(R,Z=0,ot=0){H=R,G=Z,O=ot;let lt=!0,Q=null,Mt=!1,wt=!1;if(R){const Ut=Gt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(I.FRAMEBUFFER,null),lt=!1;else if(Ut.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Ut.__hasExternalTextures)N.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Jt=R.depthTexture;if(Ut.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(wt=!0);const ae=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ae[Z])?Q=ae[Z][ot]:Q=ae[Z],Mt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?Q=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(ae)?Q=ae[ot]:Q=ae,F.copy(R.viewport),st.copy(R.scissor),at=R.scissorTest}else F.copy(Ft).multiplyScalar(K).floor(),st.copy(Yt).multiplyScalar(K).floor(),at=Kt;if(ot!==0&&(Q=Sr),At.bindFramebuffer(I.FRAMEBUFFER,Q)&&lt&&At.drawBuffers(R,Q),At.viewport(F),At.scissor(st),At.setScissorTest(at),Mt){const Ut=Gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut.__webglTexture,ot)}else if(wt){const Ut=Gt.get(R.texture),$t=Z;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,ot,$t)}else if(R!==null&&ot!==0){const Ut=Gt.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,ot)}D=-1},this.readRenderTargetPixels=function(R,Z,ot,lt,Q,Mt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){At.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Ut=R.texture,$t=Ut.format,ae=Ut.type;if(!Wt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-lt&&ot>=0&&ot<=R.height-Q&&I.readPixels(Z,ot,lt,Q,le.convert($t),le.convert(ae),Mt)}finally{const Ut=H!==null?Gt.get(H).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,Z,ot,lt,Q,Mt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(Z>=0&&Z<=R.width-lt&&ot>=0&&ot<=R.height-Q){At.bindFramebuffer(I.FRAMEBUFFER,Rt);const Ut=R.texture,$t=Ut.format,ae=Ut.type;if(!Wt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),I.readPixels(Z,ot,lt,Q,le.convert($t),le.convert(ae),0);const be=H!==null?Gt.get(H).__webglFramebuffer:null;At.bindFramebuffer(I.FRAMEBUFFER,be);const De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await eT(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Jt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.deleteBuffer(Jt),I.deleteSync(De),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Z=null,ot=0){const lt=Math.pow(2,-ot),Q=Math.floor(R.image.width*lt),Mt=Math.floor(R.image.height*lt),wt=Z!==null?Z.x:0,Rt=Z!==null?Z.y:0;N.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ot,0,0,wt,Rt,Q,Mt),At.unbindTexture()};const Wc=I.createFramebuffer(),Ol=I.createFramebuffer();this.copyTextureToTexture=function(R,Z,ot=null,lt=null,Q=0,Mt=null){Mt===null&&(Q!==0?(zc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Q,Q=0):Mt=0);let wt,Rt,Ut,$t,ae,Jt,be,De,Ye;const Ve=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(ot!==null)wt=ot.max.x-ot.min.x,Rt=ot.max.y-ot.min.y,Ut=ot.isBox3?ot.max.z-ot.min.z:1,$t=ot.min.x,ae=ot.min.y,Jt=ot.isBox3?ot.min.z:0;else{const mn=Math.pow(2,-Q);wt=Math.floor(Ve.width*mn),Rt=Math.floor(Ve.height*mn),R.isDataArrayTexture?Ut=Ve.depth:R.isData3DTexture?Ut=Math.floor(Ve.depth*mn):Ut=1,$t=0,ae=0,Jt=0}lt!==null?(be=lt.x,De=lt.y,Ye=lt.z):(be=0,De=0,Ye=0);const ve=le.convert(Z.format),Zt=le.convert(Z.type);let Je;Z.isData3DTexture?(N.setTexture3D(Z,0),Je=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),Je=I.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),Je=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);const Se=I.getParameter(I.UNPACK_ROW_LENGTH),Mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ze=I.getParameter(I.UNPACK_SKIP_PIXELS),In=I.getParameter(I.UNPACK_SKIP_ROWS),Na=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$t),I.pixelStorei(I.UNPACK_SKIP_ROWS,ae),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);const Xe=R.isDataArrayTexture||R.isData3DTexture,un=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const mn=Gt.get(R),wn=Gt.get(Z),Cn=Gt.get(mn.__renderTarget),ns=Gt.get(wn.__renderTarget);At.bindFramebuffer(I.READ_FRAMEBUFFER,Cn.__webglFramebuffer),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let na=0;na<Ut;na++)Xe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,Q,Jt+na),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.get(Z).__webglTexture,Mt,Ye+na)),I.blitFramebuffer($t,ae,wt,Rt,be,De,wt,Rt,I.DEPTH_BUFFER_BIT,I.NEAREST);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Gt.has(R)){const mn=Gt.get(R),wn=Gt.get(Z);At.bindFramebuffer(I.READ_FRAMEBUFFER,Wc),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ol);for(let Cn=0;Cn<Ut;Cn++)Xe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,Q,Jt+Cn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,Q),un?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,Mt,Ye+Cn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,Mt),Q!==0?I.blitFramebuffer($t,ae,wt,Rt,be,De,wt,Rt,I.COLOR_BUFFER_BIT,I.NEAREST):un?I.copyTexSubImage3D(Je,Mt,be,De,Ye+Cn,$t,ae,wt,Rt):I.copyTexSubImage2D(Je,Mt,be,De,$t,ae,wt,Rt);At.bindFramebuffer(I.READ_FRAMEBUFFER,null),At.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Je,Mt,be,De,Ye,wt,Rt,Ut,ve,Zt,Ve.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(Je,Mt,be,De,Ye,wt,Rt,Ut,ve,Ve.data):I.texSubImage3D(Je,Mt,be,De,Ye,wt,Rt,Ut,ve,Zt,Ve):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Mt,be,De,wt,Rt,ve,Zt,Ve.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Mt,be,De,Ve.width,Ve.height,ve,Ve.data):I.texSubImage2D(I.TEXTURE_2D,Mt,be,De,wt,Rt,ve,Zt,Ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,Se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,In),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Na),Mt===0&&Z.generateMipmaps&&I.generateMipmap(Je),At.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,ot=null,lt=null,Q=0){return zc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,ot,lt,Q)},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){G=0,O=0,H=null,At.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const A2=15883269;let Xc=null,Oy=!1;function R2(o){if(Xc||Oy)return;Oy=!0;const e=new Image;e.crossOrigin="anonymous",e.onload=()=>{Xc=e,o()},e.src="./photo.jpg"}function zy(o){const e=[];if(Xc){const h=document.createElement("canvas");h.width=160,h.height=160;const d=h.getContext("2d");d.drawImage(Xc,0,0,160,160);const p=d.getImageData(0,0,160,160).data;for(let _=0;_<160;_++)for(let v=0;v<160;v++){const m=(_*160+v)*4,S=p[m],M=p[m+1],T=p[m+2];if(S>238&&M>238&&T>238)continue;const A=(.299*S+.587*M+.114*T)/255,x=(v/160-.5)*2,y=1-_/160,z=y<.34&&A<.25?.38:.28+A*.72;if(Math.random()>z)continue;const U=x*.94+(Math.random()-.5)*.012,Y=y*1.58+.02+(Math.random()-.5)*.012,G=Math.max(0,1-x*x*1.15),O=y>.36?.26:.15,H=Math.sqrt(G)*O+A*.15-.07+(Math.random()-.5)*.018;e.push(U,Y,H)}}else for(let f=0;f<1800;f++){const h=Math.random()*Math.PI*2,d=Math.random()*1.45+.05,p=d>.85?.36:.72*(1-d*.35);e.push(Math.cos(h)*p,d,Math.sin(h)*p*.45)}const i=new Rn;i.setAttribute("position",new ln(e,3));const s=new go({color:o,size:.023,sizeAttenuation:!0,transparent:!0,opacity:.94}),l=new bl(i,s);return l.userData.isBasePoints=!0,l}function Ma(o,e){const i=new wa,s=[],l=[];for(const f of o){const h=f.accent?l:s;for(let d=0;d<f.count;d++){const p=Math.floor(Math.random()*6);let _=(Math.random()-.5)*f.w,v=(Math.random()-.5)*f.h,m=(Math.random()-.5)*f.d;p===0?_=f.w*.5:p===1?_=-f.w*.5:p===2?v=f.h*.5:p===3?v=-f.h*.5:p===4?m=f.d*.5:m=-f.d*.5,h.push(f.x+_,f.y+v,f.z+m)}}if(s.length>0){const f=new Rn;f.setAttribute("position",new ln(s,3));const h=new go({color:e,size:.028,sizeAttenuation:!0,transparent:!0,opacity:.92}),d=new bl(f,h);d.userData.isBasePoints=!0,i.add(d)}if(l.length>0){const f=new Rn;f.setAttribute("position",new ln(l,3));const h=new go({color:A2,size:.036,sizeAttenuation:!0,transparent:!0,opacity:.98}),d=new bl(f,h);d.userData.isAccentPoints=!0,i.add(d)}return i}function ap(o,e,i,s,l,f,h,d){for(let p=0;p<d;p++){const _=Math.random()*Math.PI*2,v=Math.random()>.25?l:l*Math.sqrt(Math.random()),m=(Math.random()-.5)*f,S=Math.cos(_)*v,M=Math.sin(_)*v;o.push(e+S,i+M,s+m)}}function w2(o,e){const i=new wa;if(o==="intro-camera")i.add(zy(e));else if(o==="clapperboard"){const s=Ma([{x:0,y:.65,z:0,w:1.75,h:1.15,d:.12,count:1900},{x:-.5,y:.65,z:.08,w:.45,h:.08,d:.04,count:120,accent:!0}],e),l=Ma([{x:0,y:.08,z:0,w:1.75,h:.18,d:.14,count:480},{x:-.78,y:.08,z:0,w:.22,h:.2,d:.16,count:150,accent:!0}],e);l.position.set(0,1.24,0),l.rotation.z=.24,i.add(s,l)}else if(o==="studio-monitor"){const s=Ma([{x:0,y:.88,z:-.15,w:1.95,h:1.12,d:.16,count:2100},{x:0,y:.25,z:-.15,w:.24,h:.28,d:.2,count:240},{x:0,y:.08,z:.28,w:1.3,h:.1,d:.56,count:650},{x:.38,y:.16,z:.28,w:.22,h:.09,d:.22,count:160,accent:!0},{x:0,y:1.48,z:-.12,w:.18,h:.06,d:.06,count:80,accent:!0}],e);i.add(s)}else if(o==="waveform-stage"){const s=[];for(let f=0;f<9;f++){const h=(f-4)*.24,d=.35+Math.abs(Math.sin(f*.85))*.95;s.push({x:h,y:d*.5+.08,z:0,w:.14,h:d,d:.36,count:210}),s.push({x:h,y:d+.15,z:0,w:.14,h:.08,d:.36,count:65,accent:!0})}i.add(Ma(s,e))}else if(o==="timeline-windows"){const s=Ma([{x:-.15,y:.95,z:-.25,w:1.8,h:.22,d:.08,count:480},{x:.2,y:.65,z:0,w:1.5,h:.22,d:.08,count:420},{x:-.35,y:.35,z:.25,w:1.25,h:.22,d:.08,count:380},{x:.1,y:.72,z:.34,w:.04,h:1.25,d:.04,count:240,accent:!0}],e);i.add(s)}else if(o==="film-reel"){const s=[];ap(s,-.58,.92,0,.52,.14,"z",950),ap(s,.58,.92,0,.52,.14,"z",950);const l=new Rn;l.setAttribute("position",new ln(s,3));const f=new bl(l,new go({color:e,size:.028,transparent:!0,opacity:.92}));f.userData.isBasePoints=!0;const h=Ma([{x:0,y:.32,z:0,w:1.5,h:.42,d:.24,count:650},{x:0,y:.36,z:.15,w:.32,h:.24,d:.06,count:160,accent:!0}],e);i.add(f,h)}else if(o==="color-nodes"){const s=[];ap(s,-.68,.78,.1,.42,.08,"z",720);const l=new Rn;l.setAttribute("position",new ln(s,3));const f=new bl(l,new go({color:e,size:.028,transparent:!0,opacity:.92}));f.userData.isBasePoints=!0;const h=Ma([{x:.55,y:1.02,z:-.1,w:.65,h:.36,d:.08,count:320},{x:.65,y:.48,z:.12,w:.65,h:.36,d:.08,count:320},{x:-.05,y:.76,z:.06,w:.45,h:.05,d:.05,count:140,accent:!0}],e);i.add(f,h)}else if(o==="multicam-frame"){const s=Ma([{x:-.52,y:1.08,z:0,w:.88,h:.52,d:.08,count:480},{x:.52,y:1.08,z:0,w:.88,h:.52,d:.08,count:480,accent:!0},{x:-.52,y:.45,z:0,w:.88,h:.52,d:.08,count:480},{x:.52,y:.45,z:0,w:.88,h:.52,d:.08,count:480}],e);i.add(s)}else{i.add(zy(e));const s=Ma([{x:-1.15,y:1.15,z:.35,w:.48,h:.32,d:.04,count:180,accent:!0},{x:1.15,y:.92,z:-.15,w:.48,h:.32,d:.04,count:180,accent:!0},{x:.85,y:1.62,z:.45,w:.44,h:.28,d:.04,count:160,accent:!0}],e);i.add(s)}return i}function C2(o,e){const i=document.createElement("canvas"),s=i.getContext("2d");i.width=256,i.height=64,s.clearRect(0,0,i.width,i.height),s.fillStyle=e?"rgba(24,24,24,0.88)":"rgba(255,255,255,0.92)",s.strokeStyle=e?"rgba(243,243,240,0.32)":"rgba(17,17,17,0.28)",s.lineWidth=2;const l=14;s.beginPath(),s.roundRect(8,10,i.width-16,i.height-20,l),s.fill(),s.stroke(),s.font='500 22px "JetBrains Mono", monospace',s.fillStyle=e?"#f3f3f0":"#111111",s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,i.height/2+1);const f=new fx(i);f.anisotropy=4;const h=new lx({map:f,transparent:!0,depthTest:!1}),d=new DT(h);return d.scale.set(.95,.24,1),d}function Py(o,e){const i=document.createElement("canvas");i.width=1024,i.height=160;const s=i.getContext("2d");s.clearRect(0,0,i.width,i.height);let l=84;for(s.font=`800 ${l}px "Archivo", sans-serif`;s.measureText(o).width>i.width-48&&l>32;)l-=4,s.font=`800 ${l}px "Archivo", sans-serif`;s.textAlign="center",s.textBaseline="middle",s.fillStyle=e?"#3a3a3a":"#9c9c96",s.fillText(o,i.width/2+4,i.height/2+5),s.fillStyle=e?"#f3f3f0":"#111111",s.fillText(o,i.width/2,i.height/2);const f=new fx(i);return f.anisotropy=8,f}function D2({activeIndex:o,progress:e,theme:i}){const s=en.useRef(null),l=en.useRef({activeIndex:o,progress:e,theme:i});l.current={activeIndex:o,progress:e,theme:i};const f=en.useRef(null);return en.useEffect(()=>{const h=s.current;if(!h)return;const d=new b2({antialias:!0,alpha:!0});d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.setSize(h.clientWidth,h.clientHeight),h.appendChild(d.domElement);const p=new wT,_=new Si(42,h.clientWidth/h.clientHeight,.1,100);_.position.set(0,1.38,6.7),_.lookAt(0,.04,0);const v=new HT(16777215,.85),m=new FT(16777215,.75);m.position.set(3,6,4),p.add(v,m);const S=[],M=5.5,T=4,A=-1.6,x=4.5,y=-5.5;for(let Yt=-3;Yt<=3;Yt++){const Kt=Yt/3*M;S.push(Kt,A,x,Kt,A,y),S.push(Kt,T,x,Kt,T,y)}for(let Yt=0;Yt<=5;Yt++){const Kt=y+Yt/5*(x-y);S.push(-M,A,Kt,M,A,Kt),S.push(-M,T,Kt,M,T,Kt),S.push(-M,A,Kt,-M,T,Kt),S.push(M,A,Kt,M,T,Kt)}for(let Yt=1;Yt<=3;Yt++){const Kt=A+Yt/4*(T-A);S.push(-M,Kt,y,M,Kt,y)}const P=new Rn;P.setAttribute("position",new ln(S,3));const z=new cx({color:2236962,transparent:!0,opacity:.75}),U=new OT(P,z);p.add(U);const Y=new wa;Y.position.set(0,.66,0),Y.scale.setScalar(.86),p.add(Y);const G=new ry({color:1710618,roughness:.85,metalness:.1}),O=new Ei(new lm(2.3,2.34,.14,64),G);O.position.y=-.07,Y.add(O);const H=new ry({color:3684408,roughness:.6}),D=new Ei(new um(2.31,.014,12,80),H);D.rotation.x=Math.PI/2,D.position.y=0,Y.add(D);const w=Py(oo[0].plinthTitle,!0),F=new sm({map:w,transparent:!0,depthWrite:!1}),st=new Ei(new Ul(3.4,.54),F);st.position.set(0,.24,2.02),Y.add(st);const at=new wa;Y.add(at);const ht=new wa;Y.add(ht),f.current={scene:p,roomMat:z,plinthMat:G,rimMat:H,titleMesh:st,sculptureHolder:at,chipsHolder:ht,currentStopBuilt:-1,currentThemeBuilt:"dark",scatterBoost:0};let ct=0,X=0;const rt=Yt=>{ct=(Yt.clientX/window.innerWidth-.5)*2,X=(Yt.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",rt,{passive:!0});const K=()=>{h&&(_.aspect=h.clientWidth/h.clientHeight,_.updateProjectionMatrix(),d.setSize(h.clientWidth,h.clientHeight))};window.addEventListener("resize",K);let xt=0;const St=new VT;R2(()=>{f.current&&(f.current.currentStopBuilt=-1)});const Ft=()=>{var nn;xt=requestAnimationFrame(Ft);const Yt=Math.min(St.getDelta(),.05),Kt=St.getElapsedTime(),{activeIndex:C,progress:j,theme:mt}=l.current,et=f.current;if(!et)return;if(et.currentStopBuilt!==C||et.currentThemeBuilt!==mt){const te=oo[C],Wt=mt==="dark",At=Wt?15987696:1118481;et.roomMat.color.setHex(Wt?2368548:13948110),et.plinthMat.color.setHex(Wt?1776411:14474456),et.rimMat.color.setHex(Wt?3881787:12237235);const he=Py(te.plinthTitle,Wt),Gt=et.titleMesh.material;for((nn=Gt.map)==null||nn.dispose(),Gt.map=he,Gt.needsUpdate=!0;et.sculptureHolder.children.length>0;)et.sculptureHolder.remove(et.sculptureHolder.children[0]);for(et.sculptureHolder.add(w2(te.sceneType,At));et.chipsHolder.children.length>0;)et.chipsHolder.remove(et.chipsHolder.children[0]);const N=[{x:-2.25,y:1.05,z:-.2},{x:2.25,y:1.15,z:-.15},{x:-2.45,y:.45,z:.25},{x:2.45,y:.52,z:.25}];te.chips.forEach((b,nt)=>{const _t=C2(b,Wt),yt=N[nt%N.length];_t.userData={baseX:yt.x,baseY:yt.y,baseZ:yt.z,phase:nt*1.4},et.chipsHolder.add(_t)}),et.currentStopBuilt=C,et.currentThemeBuilt=mt,et.scatterBoost=1}et.scatterBoost=Math.max(0,et.scatterBoost-Yt*2.2);const Tt=C===0,Xt=Tt?.5:.66,Ct=Tt?.96:.86;et.sculptureHolder.parent.position.y+=(Xt-et.sculptureHolder.parent.position.y)*.12;const bt=et.sculptureHolder.parent.scale.x,Bt=bt+(Ct-bt)*.12;et.sculptureHolder.parent.scale.setScalar(Bt);const re=Math.sin(Kt*.35)*.16+ct*.14+(j-C)*.25;et.sculptureHolder.rotation.y+=(re-et.sculptureHolder.rotation.y)*.08,et.sculptureHolder.position.y=Math.sin(Kt*1.1)*.025;const I=1-et.scatterBoost*.08;et.sculptureHolder.scale.setScalar(I);for(const te of et.chipsHolder.children){const{baseX:Wt,baseY:At,baseZ:he,phase:Gt}=te.userData;te.position.set(Wt+Math.sin(Kt*.7+Gt)*.08,At+Math.cos(Kt*.9+Gt)*.07,he)}_.position.x+=(ct*.2-_.position.x)*.06,_.position.y+=(1.36-X*.1-_.position.y)*.06,_.lookAt(0,.04,0),d.render(p,_)};return Ft(),()=>{cancelAnimationFrame(xt),window.removeEventListener("pointermove",rt),window.removeEventListener("resize",K),d.dispose(),d.domElement.parentNode===h&&h.removeChild(d.domElement)}},[]),pt.jsx("div",{ref:s,className:"stage-canvas-wrap","aria-hidden":"true"})}const Ea=oo.length;function Iy(){return window.location.hash==="#/frames"||window.location.pathname.endsWith("/frames")?"frames":"work"}function U2(){var A;const[o,e]=en.useState(Iy),[i,s]=en.useState(0),[l,f]=en.useState(null),h=en.useRef(null),d=en.useRef(!1),p=Math.min(Ea-1,Math.max(0,Math.round(i))),_=oo[p];en.useEffect(()=>{document.title=hr.title},[]),en.useEffect(()=>{const x=o==="frames"?"light":_.theme;document.documentElement.setAttribute("data-theme",x)},[o,_.theme]),en.useEffect(()=>{const x=()=>e(Iy());return window.addEventListener("popstate",x),window.addEventListener("hashchange",x),()=>{window.removeEventListener("popstate",x),window.removeEventListener("hashchange",x)}},[]);const v=en.useCallback(x=>{const y=x==="frames"?"#/frames":"#/";window.location.hash!==y&&(window.location.hash=y),e(x),window.scrollTo({top:0,behavior:"instant"})},[]);en.useEffect(()=>{if(o!=="work")return;const x=()=>{const y=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),P=Math.min(1,Math.max(0,window.scrollY/y));s(P*(Ea-1))};return x(),window.addEventListener("scroll",x,{passive:!0}),()=>window.removeEventListener("scroll",x)},[o]);const m=en.useCallback(x=>{const y=Math.min(Ea-1,Math.max(0,x)),P=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),z=y/(Ea-1)*P;window.scrollTo({top:z,behavior:"smooth"})},[]),S=en.useCallback(x=>{const y=h.current;if(!y)return;const P=y.getBoundingClientRect(),z=Math.min(1,Math.max(0,(x-P.left)/P.width)),U=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo({top:z*U,behavior:"instant"})},[]);if(en.useEffect(()=>{const x=P=>{d.current&&S(P.clientX)},y=()=>{d.current=!1};return window.addEventListener("pointermove",x),window.addEventListener("pointerup",y),()=>{window.removeEventListener("pointermove",x),window.removeEventListener("pointerup",y)}},[S]),o==="frames")return pt.jsx(fE,{onBackToWork:()=>v("work")});const M=i/(Ea-1),T=p<Ea-1?oo[p+1]:null;return pt.jsxs("div",{className:"stage-scroll",children:[pt.jsx(D2,{activeIndex:p,progress:i,theme:_.theme}),pt.jsxs("div",{className:"hud",children:[pt.jsxs("header",{className:"hud-top",children:[pt.jsx("button",{type:"button",className:"hud-brand",onClick:()=>m(0),children:hr.name}),pt.jsxs("nav",{className:"hud-nav","aria-label":"Primary",children:[pt.jsx("button",{type:"button",onClick:()=>v("frames"),children:hr.framesLabel}),pt.jsx("button",{type:"button",onClick:()=>f("comet-shoes"),children:"Showreel"}),hr.socials.map(x=>pt.jsx("a",{href:x.href,target:x.href.startsWith("http")||x.href.endsWith(".pdf")?"_blank":void 0,rel:"noreferrer",children:x.label},x.label))]})]}),pt.jsxs("div",{className:"hud-lower",children:[pt.jsxs("section",{className:"panel","aria-live":"polite",children:[p===0&&pt.jsxs("div",{className:"hero-panel",children:[pt.jsx("p",{className:"hero-lead",children:_.lead}),pt.jsx("p",{className:"hero-note",children:_.note}),pt.jsxs("div",{className:"hero-actions",children:[pt.jsx("button",{type:"button",className:"pill-cta",onClick:()=>m(1),children:_.ctaLabel}),pt.jsx("span",{className:"scroll-hint",children:"or scroll down"})]})]}),p>0&&p<Ea-1&&pt.jsxs("div",{className:"career-panel",children:[pt.jsxs("div",{className:"career-left",children:[pt.jsx("p",{className:"career-years",children:pt.jsx(Kp,{text:_.years??"",animKey:_.id,stepMs:22})}),pt.jsx("p",{className:"career-role",children:_.role}),pt.jsx("p",{className:"career-about",children:_.about})]}),pt.jsxs("div",{className:"career-right",children:[pt.jsx("p",{className:"micro-label",children:"What I did"}),pt.jsx("ul",{className:"did-list",children:(A=_.did)==null?void 0:A.map((x,y)=>pt.jsx("li",{children:x},y))}),_.projects&&_.projects.length>0&&pt.jsxs("div",{className:"projects-wrap",children:[pt.jsx("p",{className:"micro-label",children:"Projects"}),pt.jsx("ul",{className:"projects-list",children:_.projects.map(x=>{var y;return pt.jsx("li",{children:x.caseId?pt.jsxs("button",{type:"button",className:"project-btn",onClick:()=>f(x.caseId),children:[pt.jsx("span",{className:"project-title",children:x.label}),pt.jsx("span",{className:"case-tag",children:"case"})]}):(y=x.href)!=null&&y.endsWith("#/frames")?pt.jsxs("button",{type:"button",className:"project-btn",onClick:()=>v("frames"),children:[pt.jsx("span",{className:"project-title",children:x.label}),pt.jsx("span",{children:"→"})]}):pt.jsxs("a",{className:"project-ext",href:x.href,target:"_blank",rel:"noreferrer",children:[pt.jsx("span",{className:"project-title",children:x.label}),pt.jsx("span",{children:"↗"})]})},x.label)})})]})]})]})]}),pt.jsxs("div",{className:"hud-next",children:[p>0&&T&&pt.jsxs("button",{type:"button",className:"next-btn",onClick:()=>m(p+1),children:["Next: ",T.shortName," ↓"]}),p===Ea-1&&pt.jsx("button",{type:"button",className:"next-btn",onClick:()=>m(0),children:"Back to start ↑"})]}),pt.jsxs("nav",{className:"rail","aria-label":"Career timeline",children:[pt.jsxs("div",{ref:h,className:"rail-track",role:"slider",tabIndex:0,"aria-label":"Timeline position","aria-valuemin":0,"aria-valuemax":Ea-1,"aria-valuenow":p,style:{"--x":M},onPointerDown:x=>{d.current=!0,S(x.clientX)},onKeyDown:x=>{x.key==="ArrowRight"?m(p+1):x.key==="ArrowLeft"&&m(p-1)},children:[pt.jsx("div",{className:"rail-line"}),pt.jsx("div",{className:"rail-knob"})]}),pt.jsx("ol",{className:"rail-stops",children:oo.map((x,y)=>pt.jsx("li",{children:pt.jsxs("button",{type:"button",className:"rail-stop-btn","aria-current":y===p?"step":void 0,onClick:()=>m(y),children:[pt.jsx("span",{className:"rail-stop-year",children:x.shortYear}),pt.jsx("span",{className:"rail-stop-name",children:x.shortName})]})},x.id))})]})]})]}),pt.jsx(cE,{caseId:l,onClose:()=>f(null),onSelectCase:x=>f(x)})]})}uE.createRoot(document.getElementById("root")).render(pt.jsx(en.StrictMode,{children:pt.jsx(U2,{})}));
