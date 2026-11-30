(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var nd={exports:{}},el={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function wM(){if(Q_)return el;Q_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return el.Fragment=n,el.jsx=a,el.jsxs=a,el}var J_;function DM(){return J_||(J_=1,nd.exports=wM()),nd.exports}var tt=DM(),id={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function UM(){if($_)return ce;$_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(F){return F===null||typeof F!="object"?null:(F=M&&F[M]||F["@@iterator"],typeof F=="function"?F:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,x={};function z(F,dt,Q){this.props=F,this.context=dt,this.refs=x,this.updater=Q||R}z.prototype.isReactComponent={},z.prototype.setState=function(F,dt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,dt,"setState")},z.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function P(){}P.prototype=z.prototype;function D(F,dt,Q){this.props=F,this.context=dt,this.refs=x,this.updater=Q||R}var I=D.prototype=new P;I.constructor=D,y(I,z.prototype),I.isPureReactComponent=!0;var B=Array.isArray;function O(){}var X={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(F,dt,Q){var it=Q.ref;return{$$typeof:o,type:F,key:dt,ref:it!==void 0?it:null,props:Q}}function V(F,dt){return C(F.type,dt,F.props)}function rt(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function ht(F){var dt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Q){return dt[Q]})}var vt=/\/+/g;function ct(F,dt){return typeof F=="object"&&F!==null&&F.key!=null?ht(""+F.key):dt.toString(36)}function q(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(O,O):(F.status="pending",F.then(function(dt){F.status==="pending"&&(F.status="fulfilled",F.value=dt)},function(dt){F.status==="pending"&&(F.status="rejected",F.reason=dt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function at(F,dt,Q,it,Mt){var Lt=typeof F;(Lt==="undefined"||Lt==="boolean")&&(F=null);var Ct=!1;if(F===null)Ct=!0;else switch(Lt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(F.$$typeof){case o:case n:Ct=!0;break;case _:return Ct=F._init,at(Ct(F._payload),dt,Q,it,Mt)}}if(Ct)return Mt=Mt(F),Ct=it===""?"."+ct(F,0):it,B(Mt)?(Q="",Ct!=null&&(Q=Ct.replace(vt,"$&/")+"/"),at(Mt,dt,Q,"",function(U){return U})):Mt!=null&&(rt(Mt)&&(Mt=V(Mt,Q+(Mt.key==null||F&&F.key===Mt.key?"":(""+Mt.key).replace(vt,"$&/")+"/")+Ct)),dt.push(Mt)),1;Ct=0;var Et=it===""?".":it+":";if(B(F))for(var St=0;St<F.length;St++)it=F[St],Lt=Et+ct(it,St),Ct+=at(it,dt,Q,Lt,Mt);else if(St=b(F),typeof St=="function")for(F=St.call(F),St=0;!(it=F.next()).done;)it=it.value,Lt=Et+ct(it,St++),Ct+=at(it,dt,Q,Lt,Mt);else if(Lt==="object"){if(typeof F.then=="function")return at(q(F),dt,Q,it,Mt);throw dt=String(F),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function j(F,dt,Q){if(F==null)return F;var it=[],Mt=0;return at(F,it,"","",function(Lt){return dt.call(Q,Lt,Mt++)}),it}function J(F){if(F._status===-1){var dt=F._result,Q=dt();Q.then(function(it){(F._status===0||F._status===-1)&&(F._status=1,F._result=it,Q.status===void 0&&(Q.status="fulfilled",Q.value=it))},function(it){(F._status===0||F._status===-1)&&(F._status=2,F._result=it,Q.status===void 0&&(Q.status="rejected",Q.reason=it))}),F._status===-1&&(F._status=0,F._result=Q)}if(F._status===1)return F._result.default;throw F._result}var xt=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function Pt(F){var dt=X.T,Q={};Q.types=dt!==null?dt.types:null,X.T=Q;try{var it=F(),Mt=X.S;Mt!==null&&Mt(Q,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(O,xt)}catch(Lt){xt(Lt)}finally{dt!==null&&Q.types!==null&&(dt.types=Q.types),X.T=dt}}function ae(F){var dt=X.T;if(dt!==null){var Q=dt.types;Q===null?dt.types=[F]:Q.indexOf(F)===-1&&Q.push(F)}else Pt(ae.bind(null,F))}var Ee={map:j,forEach:function(F,dt,Q){j(F,function(){dt.apply(this,arguments)},Q)},count:function(F){var dt=0;return j(F,function(){dt++}),dt},toArray:function(F){return j(F,function(dt){return dt})||[]},only:function(F){if(!rt(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ce.Activity=p,ce.Children=Ee,ce.Component=z,ce.Fragment=a,ce.Profiler=u,ce.PureComponent=D,ce.StrictMode=s,ce.Suspense=v,ce.ViewTransition=S,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ce.__COMPILER_RUNTIME={__proto__:null,c:function(F){return X.H.useMemoCache(F)}},ce.addTransitionType=ae,ce.cache=function(F){return function(){return F.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(F,dt,Q){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var it=y({},F.props),Mt=F.key;if(dt!=null)for(Lt in dt.key!==void 0&&(Mt=""+dt.key),dt)!w.call(dt,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&dt.ref===void 0||(it[Lt]=dt[Lt]);var Lt=arguments.length-2;if(Lt===1)it.children=Q;else if(1<Lt){for(var Ct=Array(Lt),Et=0;Et<Lt;Et++)Ct[Et]=arguments[Et+2];it.children=Ct}return C(F.type,Mt,it)},ce.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:f,_context:F},F},ce.createElement=function(F,dt,Q){var it,Mt={},Lt=null;if(dt!=null)for(it in dt.key!==void 0&&(Lt=""+dt.key),dt)w.call(dt,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(Mt[it]=dt[it]);var Ct=arguments.length-2;if(Ct===1)Mt.children=Q;else if(1<Ct){for(var Et=Array(Ct),St=0;St<Ct;St++)Et[St]=arguments[St+2];Mt.children=Et}if(F&&F.defaultProps)for(it in Ct=F.defaultProps,Ct)Mt[it]===void 0&&(Mt[it]=Ct[it]);return C(F,Lt,Mt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(F){return{$$typeof:d,render:F}},ce.isValidElement=rt,ce.lazy=function(F){return{$$typeof:_,_payload:{_status:-1,_result:F},_init:J}},ce.memo=function(F,dt){return{$$typeof:g,type:F,compare:dt===void 0?null:dt}},ce.startTransition=Pt,ce.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ce.use=function(F){return X.H.use(F)},ce.useActionState=function(F,dt,Q){return X.H.useActionState(F,dt,Q)},ce.useCallback=function(F,dt){return X.H.useCallback(F,dt)},ce.useContext=function(F){return X.H.useContext(F)},ce.useDebugValue=function(){},ce.useDeferredValue=function(F,dt){return X.H.useDeferredValue(F,dt)},ce.useEffect=function(F,dt){return X.H.useEffect(F,dt)},ce.useEffectEvent=function(F){return X.H.useEffectEvent(F)},ce.useId=function(){return X.H.useId()},ce.useImperativeHandle=function(F,dt,Q){return X.H.useImperativeHandle(F,dt,Q)},ce.useInsertionEffect=function(F,dt){return X.H.useInsertionEffect(F,dt)},ce.useLayoutEffect=function(F,dt){return X.H.useLayoutEffect(F,dt)},ce.useMemo=function(F,dt){return X.H.useMemo(F,dt)},ce.useOptimistic=function(F,dt){return X.H.useOptimistic(F,dt)},ce.useReducer=function(F,dt,Q){return X.H.useReducer(F,dt,Q)},ce.useRef=function(F){return X.H.useRef(F)},ce.useState=function(F){return X.H.useState(F)},ce.useSyncExternalStore=function(F,dt,Q){return X.H.useSyncExternalStore(F,dt,Q)},ce.useTransition=function(){return X.H.useTransition()},ce.version="19.3.1",ce}var t0;function Lp(){return t0||(t0=1,id.exports=UM()),id.exports}var Je=Lp(),ad={exports:{}},nl={},rd={exports:{}},sd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function NM(){return e0||(e0=1,(function(o){function n(q,at){var j=q.length;q.push(at);t:for(;0<j;){var J=j-1>>>1,xt=q[J];if(0<u(xt,at))q[J]=at,q[j]=xt,j=J;else break t}}function a(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var at=q[0],j=q.pop();if(j!==at){q[0]=j;t:for(var J=0,xt=q.length,Pt=xt>>>1;J<Pt;){var ae=2*(J+1)-1,Ee=q[ae],F=ae+1,dt=q[F];if(0>u(Ee,j))F<xt&&0>u(dt,Ee)?(q[J]=dt,q[F]=j,J=F):(q[J]=Ee,q[ae]=j,J=ae);else if(F<xt&&0>u(dt,j))q[J]=dt,q[F]=j,J=F;else break t}}return at}function u(q,at){var j=q.sortIndex-at.sortIndex;return j!==0?j:q.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var v=[],g=[],_=1,p=null,S=3,M=!1,b=!1,R=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var at=a(g);at!==null;){if(at.callback===null)s(g);else if(at.startTime<=q)s(g),at.sortIndex=at.expirationTime,n(v,at);else break;at=a(g)}}function I(q){if(R=!1,D(q),!b)if(a(v)!==null)b=!0,B||(B=!0,rt());else{var at=a(g);at!==null&&ct(I,at.startTime-q)}}var B=!1,O=-1,X=5,w=-1;function C(){return y?!0:!(o.unstable_now()-w<X)}function V(){if(y=!1,B){var q=o.unstable_now();w=q;var at=!0;try{t:{b=!1,R&&(R=!1,z(O),O=-1),M=!0;var j=S;try{e:{for(D(q),p=a(v);p!==null&&!(p.expirationTime>q&&C());){var J=p.callback;if(typeof J=="function"){p.callback=null,S=p.priorityLevel;var xt=J(p.expirationTime<=q);if(q=o.unstable_now(),typeof xt=="function"){p.callback=xt,D(q),at=!0;break e}p===a(v)&&s(v),D(q)}else s(v);p=a(v)}if(p!==null)at=!0;else{var Pt=a(g);Pt!==null&&ct(I,Pt.startTime-q),at=!1}}break t}finally{p=null,S=j,M=!1}at=void 0}}finally{at?rt():B=!1}}}var rt;if(typeof P=="function")rt=function(){P(V)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,vt=ht.port2;ht.port1.onmessage=V,rt=function(){vt.postMessage(null)}}else rt=function(){x(V,0)};function ct(q,at){O=x(function(){q(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(q){switch(S){case 1:case 2:case 3:var at=3;break;default:at=S}var j=S;S=at;try{return q()}finally{S=j}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(q,at){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var j=S;S=q;try{return at()}finally{S=j}},o.unstable_scheduleCallback=function(q,at,j){var J=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?J+j:J):j=J,q){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=j+xt,q={id:_++,callback:at,priorityLevel:q,startTime:j,expirationTime:xt,sortIndex:-1},j>J?(q.sortIndex=j,n(g,q),a(v)===null&&q===a(g)&&(R?(z(O),O=-1):R=!0,ct(I,j-J))):(q.sortIndex=xt,n(v,q),b||M||(b=!0,B||(B=!0,rt()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var at=S;return function(){var j=S;S=at;try{return q.apply(this,arguments)}finally{S=j}}}})(sd)),sd}var n0;function LM(){return n0||(n0=1,rd.exports=NM()),rd.exports}var od={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i0;function OM(){if(i0)return Cn;i0=1;var o=Lp();function n(_){var p="https://react.dev/errors/"+_;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+_+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:p,implementation:S}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(_,p){if(_==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(_){return{$$typeof:f,_reason:_}},Cn.createPortal=function(_,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return d(_,p,null,S)},Cn.flushSync=function(_){var p=v.T,S=s.p;try{if(v.T=null,s.p=2,_)return _()}finally{v.T=p,s.p=S,s.d.f()}},Cn.preconnect=function(_,p){typeof _=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(_,p))},Cn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Cn.preinit=function(_,p){if(typeof _=="string"&&p&&typeof p.as=="string"){var S=p.as,M=g(S,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?s.d.S(_,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):S==="script"&&s.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(_,p){if(typeof _=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=g(p.as,p.crossOrigin);s.d.M(_,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(_)},Cn.preload=function(_,p){if(typeof _=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=g(S,p.crossOrigin);s.d.L(_,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(_,p){if(typeof _=="string")if(p){var S=g(p.as,p.crossOrigin);s.d.m(_,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(_)},Cn.requestFormReset=function(_){s.d.r(_)},Cn.unstable_batchedUpdates=function(_,p){return _(p)},Cn.useFormState=function(_,p,S){return v.H.useFormState(_,p,S)},Cn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var a0;function zM(){if(a0)return od.exports;a0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),od.exports=OM(),od.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r0;function PM(){if(r0)return nl;r0=1;var o=LM(),n=Lp(),a=zM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function v(t){if(f(t)!==t)throw Error(s(188))}function g(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return v(l),t;if(c===r)return v(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,r=c;break}if(E===r){m=!0,r=l,i=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===i){m=!0,i=c,r=l;break}if(E===r){m=!0,r=c,i=l;break}E=E.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=S(t);return i===null||R(e,t,i.child,{foundSelf:!1}),e}function R(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&R(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,z=null;function P(t,e,i){return t===i?!0:t===e?(x=t,!0):!1}function D(t,e,i){return t===i?(z=t,!1):t===e?(z!==null&&(x=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,X=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Pt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),Q=Symbol.iterator;function it(t){return t===null||typeof t!="object"?null:(t=Q&&t[Q]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case ht:return"Profiler";case rt:return"StrictMode";case at:return"Suspense";case j:return"SuspenseList";case Pt:return"Activity";case F:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ct:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case q:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case J:return e=t.displayName||null,e!==null?e:Lt(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return Lt(t(e))}catch{}}return null}var Ct=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,St=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,U={pending:!1,data:null,method:null,action:null},le=[],Bt=-1;function Vt(t){return{current:t}}function At(t){0>Bt||(t.current=le[Bt],le[Bt]=null,Bt--)}function Wt(t,e){Bt++,le[Bt]=t.current,t.current=e}var zt=Vt(null),ie=Vt(null),se=Vt(null),xe=Vt(null);function N(t,e){switch(Wt(se,e),Wt(ie,t),Wt(zt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?s_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=s_(e),t=o_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}At(zt),Wt(zt,t)}function T(){At(zt),At(ie),At(se)}function et(t){var e=t.memoizedState;e!==null&&(Os._currentValue=e.memoizedState,Wt(xe,t)),e=zt.current;var i=o_(e,t.type);e!==i&&(Wt(ie,t),Wt(zt,i))}function pt(t){ie.current===t&&(At(zt),At(ie)),xe.current===t&&(At(xe),Os._currentValue=U)}var yt,ft;function kt(t){if(yt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);yt=e&&e[1]||"",ft=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+ft}var Dt=!1;function jt(t,e){if(!t||Dt)return"";Dt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var k=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){k=Ot}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){k=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&k&&typeof Ot.stack=="string")return[Ot.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var L=m.split(`
`),W=E.split(`
`);for(l=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(r===L.length||l===W.length)for(r=L.length-1,l=W.length-1;1<=r&&0<=l&&L[r]!==W[l];)l--;for(;1<=r&&0<=l;r--,l--)if(L[r]!==W[l]){if(r!==1||l!==1)do if(r--,l--,0>l||L[r]!==W[l]){var st=`
`+L[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{Dt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?kt(i):""}function $t(t,e){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==e&&e!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function Rt(t){try{var e="",i=null;do e+=$t(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ft=Object.prototype.hasOwnProperty,oe=o.unstable_scheduleCallback,Jt=o.unstable_cancelCallback,It=o.unstable_shouldYield,he=o.unstable_requestPaint,G=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,Yt=o.unstable_UserBlockingPriority,Tt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Qt=o.unstable_IdlePriority,fe=o.log,Xe=o.unstable_setDisableYieldValue,Te=null,tn=null;function dn(t){if(typeof fe=="function"&&Xe(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Te,t)}catch{}}var wn=Math.clz32?Math.clz32:yl,$i=Math.log,co=Math.LN2;function yl(t){return t>>>=0,t===0?32:31-($i(t)/co|0)|0}var fr=256,ta=262144,hr=4194304;function li(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function dr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=li(r):(m&=E,m!==0?l=li(m):i||(i=E&~t,i!==0&&(l=li(i))))):(E=r&~c,E!==0?l=li(E):m!==0?l=li(m):i||(i=r&~t,i!==0&&(l=li(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function ba(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Ml(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-wn(i),l=1<<r;e|=t[r],i&=~l}return e}function wc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function El(){var t=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),t}function fo(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function pr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Dc(t,e,i,r,l,c){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,W=t.hiddenUpdates;for(i=m&~i;0<i;){var st=31-wn(i),gt=1<<st;E[st]=0,L[st]=-1;var k=W[st];if(k!==null)for(W[st]=null,st=0;st<k.length;st++){var nt=k[st];nt!==null&&(nt.lane&=-536870913)}i&=~gt}r!==0&&A(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~e))}function A(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-wn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Z(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-wn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function lt(t,e){var i=e&-e;return i=(i&42)!==0?1:ut(i),(i&(t.suspendedLanes|e))!==0?0:i}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function K(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=St.p;return t!==0?t:(t=window.event,t===void 0?32:k_(t.type))}function Ht(t,e){var i=St.p;try{return St.p=t,e()}finally{St.p=i}}var Xt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Xt,Zt="__reactProps$"+Xt,re="__reactContainer$"+Xt,ee="__reactEvents$"+Xt,Se="__reactListeners$"+Xt,Be="__reactHandles$"+Xt,Qe="__reactResources$"+Xt,Oe="__reactMarker$"+Xt,Ue="__reactLoad$"+Xt;function ne(t){delete t[Ut],delete t[Zt],delete t[Se],delete t[Be]}function ze(t){var e;if(e=t[Ut])return e;for(var i=t.parentNode;i;){if(e=i[re]||i[Ut]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=T_(t);t!==null;){if(i=t[Ut])return i;t=T_(t)}return e}t=i,i=t.parentNode}return null}function ve(t){if(t=t[Ut]||t[re]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function pn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Zn(t){var e=t[Qe];return e||(e=t[Qe]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ne(t){t[Oe]=!0}function Aa(t){t[Ue]=void 0}var je=new Set,On={};function on(t,e){nn(t,e),nn(t+"Capture",e)}function nn(t,e){for(On[t]=e,t=0;t<e.length;t++)je.add(e[t])}var Dn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qr={},zi={};function jx(t){return Ft.call(zi,t)?!0:Ft.call(Qr,t)?!1:Dn.test(t)?zi[t]=!0:(Qr[t]=!0,!1)}var Le=!1;function Yp(){var t=Le;return Le=!1,t}function Tl(t,e,i){if(jx(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function bl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function ea(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Wp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Zx(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,c.call(this,m)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Uc(t){if(!t._valueTracker){var e=Wp(t)?"checked":"value";t._valueTracker=Zx(t,e,""+t[e])}}function jp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Wp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var Kx=/[\n"\\]/g;function ui(t){return t.replace(Kx,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Nc(t,e,i,r,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kn(e)):t.value!==""+Kn(e)&&(t.value=""+Kn(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?m==="number"&&t.value==e?Lc(t,Kn(t.value)):Lc(t,Kn(e)):i!=null?Lc(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Kn(E):t.removeAttribute("name")}function Zp(t,e,i,r,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Uc(t);return}i=i!=null?""+Kn(i):"",e=e!=null?""+Kn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Uc(t)}function Lc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Jr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Kp(t,e,i){if(e!=null&&(e=""+Kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Kn(i):""}function Qp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Uc(t)}function $r(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Qx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Qx.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function $p(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Jp(t,l,r),Le=!0)}else for(var c in e)e.hasOwnProperty(c)&&Jp(t,c,e[c])}function Oc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$x=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Al(t){return $x.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Pi(){}var zc=null;function Pc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ts=null,es=null;function tm(t){var e=ve(t);if(e&&(t=e.stateNode)){var i=t[Zt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Nc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ui(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Zt]||null;if(!l)throw Error(s(90));Nc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&jp(r)}break t;case"textarea":Kp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Jr(t,!!i.multiple,e,!1)}}}var Bc=!1;function em(t,e,i){if(Bc)return t(e,i);Bc=!0;try{var r=t(e);return r}finally{if(Bc=!1,(ts!==null||es!==null)&&(Au(),ts&&(e=ts,t=es,es=ts=null,tm(e),t)))for(e=0;e<t.length;e++)tm(t[e])}}function ho(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Zt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fc=!1;if(na)try{var po={};Object.defineProperty(po,"passive",{get:function(){Fc=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{Fc=!1}var Ra=null,Ic=null,Rl=null;function nm(){if(Rl)return Rl;var t,e=Ic,i=e.length,r,l="value"in Ra?Ra.value:Ra.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var m=i-t;for(r=1;r<=m&&e[i-r]===l[c-r];r++);return Rl=l.slice(t,1<r?1-r:void 0)}function Cl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function im(){return!1}function zn(t){function e(i,r,l,c,m){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?wl:im,this.isPropagationStopped=im,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=zn(Ca),mo=O({},Ca,{view:0,detail:0}),tS=zn(mo),Hc,Gc,go,Ul=O({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==go&&(go&&t.type==="mousemove"?(Hc=t.screenX-go.screenX,Gc=t.screenY-go.screenY):Gc=Hc=0,go=t),Hc)},movementY:function(t){return"movementY"in t?t.movementY:Gc}}),am=zn(Ul),eS=O({},Ul,{dataTransfer:0}),nS=zn(eS),iS=O({},mo,{relatedTarget:0}),Vc=zn(iS),aS=O({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),rS=zn(aS),sS=O({},Ca,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),oS=zn(sS),lS=O({},Ca,{data:0}),rm=zn(lS),uS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=fS[t])?!!e[t]:!1}function Xc(){return hS}var dS=O({},mo,{key:function(t){if(t.key){var e=uS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pS=zn(dS),mS=O({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sm=zn(mS),gS=O({},Ca,{submitter:0}),vS=zn(gS),_S=O({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),xS=zn(_S),SS=O({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=zn(SS),MS=O({},Ul,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ES=zn(MS),TS=O({},Ca,{newState:0,oldState:0,source:0}),bS=zn(TS),AS=[9,13,27,32],kc=na&&"CompositionEvent"in window,vo=null;na&&"documentMode"in document&&(vo=document.documentMode);var RS=na&&"TextEvent"in window&&!vo,om=na&&(!kc||vo&&8<vo&&11>=vo),lm=" ",um=!1;function cm(t,e){switch(t){case"keyup":return AS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function CS(t,e){switch(t){case"compositionend":return fm(e);case"keypress":return e.which!==32?null:(um=!0,lm);case"textInput":return t=e.data,t===lm&&um?null:t;default:return null}}function wS(t,e){if(ns)return t==="compositionend"||!kc&&cm(t,e)?(t=nm(),Rl=Ic=Ra=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return om&&e.locale!=="ko"?null:e.data;default:return null}}var DS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!DS[t.type]:e==="textarea"}function dm(t,e,i,r){ts?es?es.push(r):es=[r]:ts=r,e=Nu(e,"onChange"),0<e.length&&(i=new Dl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var _o=null,xo=null;function US(t){t_(t,0)}function Nl(t){var e=pn(t);if(jp(e))return t}function pm(t,e){if(t==="change")return e}var mm=!1;if(na){var qc;if(na){var Yc="oninput"in document;if(!Yc){var gm=document.createElement("div");gm.setAttribute("oninput","return;"),Yc=typeof gm.oninput=="function"}qc=Yc}else qc=!1;mm=qc&&(!document.documentMode||9<document.documentMode)}function vm(){_o&&(_o.detachEvent("onpropertychange",_m),xo=_o=null)}function _m(t){if(t.propertyName==="value"&&Nl(xo)){var e=[];dm(e,xo,t,Pc(t)),em(US,e)}}function NS(t,e,i){t==="focusin"?(vm(),_o=e,xo=i,_o.attachEvent("onpropertychange",_m)):t==="focusout"&&vm()}function LS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nl(xo)}function OS(t,e){if(t==="click")return Nl(e)}function zS(t,e){if(t==="input"||t==="change")return Nl(e)}function PS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:PS;function So(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ft.call(e,l)||!Qn(t[l],e[l]))return!1}return!0}function Wc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function xm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sm(t,e){var i=xm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=xm(i)}}function ym(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ym(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Mm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Wc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Wc(t.document)}return e}function jc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var BS=na&&"documentMode"in document&&11>=document.documentMode,is=null,Zc=null,yo=null,Kc=!1;function Em(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Kc||is==null||is!==Wc(r)||(r=is,"selectionStart"in r&&jc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yo&&So(yo,r)||(yo=r,r=Nu(Zc,"onSelect"),0<r.length&&(e=new Dl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=is)))}function mr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var as={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Qc={},Tm={};na&&(Tm=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function gr(t){if(Qc[t])return Qc[t];if(!as[t])return t;var e=as[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Tm)return Qc[t]=e[i];return t}var bm=gr("animationend"),Am=gr("animationiteration"),Rm=gr("animationstart"),FS=gr("transitionrun"),IS=gr("transitionstart"),HS=gr("transitioncancel"),Cm=gr("transitionend"),wm=new Map,Jc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jc.push("scrollEnd");function yi(t,e){wm.set(t,e),on(e,[t])}var GS=0;function ia(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=bi.identifierPrefix;var i=GS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function Dm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ts;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function aa(t,e){return t=Dm(t),e=Dm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ci=[],rs=0,$c=0;function Ol(){for(var t=rs,e=$c=rs=0;e<t;){var i=ci[e];ci[e++]=null;var r=ci[e];ci[e++]=null;var l=ci[e];ci[e++]=null;var c=ci[e];if(ci[e++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&Um(i,l,c)}}function zl(t,e,i,r){ci[rs++]=t,ci[rs++]=e,ci[rs++]=i,ci[rs++]=r,$c|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function tf(t,e,i,r){return zl(t,e,i,r),Pl(t)}function vr(t,e){return zl(t,null,null,e),Pl(t)}function Um(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-wn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Pl(t){if(50<Xo)throw Xo=0,bu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ss={};function VS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,e,i,r){return new VS(t,e,i,r)}function ef(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ra(t,e){var i=t.alternate;return i===null?(i=Vn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Nm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Bl(t,e,i,r,l,c){var m=0;if(r=t,typeof r=="function")ef(r)&&(m=1);else if(typeof r=="string")m=gM(t,i,zt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Pt:return t=Vn(31,i,e,l),t.elementType=Pt,t.lanes=c,t;case V:return _r(i.children,l,c,e);case rt:m=8,l|=24;break;case ht:return t=Vn(12,i,e,l|2),t.elementType=ht,t.lanes=c,t;case at:return t=Vn(13,i,e,l),t.elementType=at,t.lanes=c,t;case j:return t=Vn(19,i,e,l),t.elementType=j,t.lanes=c,t;case ae:case F:return t=l|32,t=Vn(30,i,e,t),t.elementType=F,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:m=10;break t;case vt:m=9;break t;case q:m=11;break t;case J:m=14;break t;case xt:m=16,r=null;break t}m=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Vn(m,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function _r(t,e,i,r){return t=Vn(7,t,r,e),t.lanes=i,t}function nf(t,e,i){return t=Vn(6,t,null,e),t.lanes=i,t}function Lm(t){var e=Vn(18,null,null,0);return e.stateNode=t,e}function af(t,e,i){return e=Vn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Om=new WeakMap;function fi(t,e){if(typeof t=="object"&&t!==null){var i=Om.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Rt(e)},Om.set(t,e),e)}return{value:t,source:e,stack:Rt(e)}}var os=[],ls=0,Fl=null,Mo=0,hi=[],di=0,wa=null,Bi=1,Fi="";function sa(t,e){os[ls++]=Mo,os[ls++]=Fl,Fl=t,Mo=e}function zm(t,e,i){hi[di++]=Bi,hi[di++]=Fi,hi[di++]=wa,wa=t;var r=Bi;t=Fi;var l=32-wn(r)-1;r&=~(1<<l),i+=1;var c=32-wn(e)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Bi=1<<32-wn(e)+l|i<<l|r,Fi=c+t}else Bi=1<<c|i<<l|r,Fi=t}function Il(t){t.return!==null&&(sa(t,1),zm(t,1,0))}function rf(t){for(;t===Fl;)Fl=os[--ls],os[ls]=null,Mo=os[--ls],os[ls]=null;for(;t===wa;)wa=hi[--di],hi[di]=null,Fi=hi[--di],hi[di]=null,Bi=hi[--di],hi[di]=null}function Pm(t,e){hi[di++]=Bi,hi[di++]=Fi,hi[di++]=wa,Bi=e.id,Fi=e.overflow,wa=t}var xn=null,Ze=null,_e=!1,Da=null,pi=!1,sf=Error(s(519));function Ua(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Eo(fi(e,t)),sf}function Bm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Ut]=t,e[Zt]=r,i){case"dialog":Me("cancel",e),Me("close",e);break;case"iframe":case"object":case"embed":Me("load",e);break;case"video":case"audio":for(i=0;i<qo.length;i++)Me(qo[i],e);break;case"source":Me("error",e);break;case"img":case"image":case"link":Me("error",e),Me("load",e);break;case"details":Me("toggle",e);break;case"input":Me("invalid",e),Zp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",e);break;case"textarea":Me("invalid",e),Qp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||a_(e.textContent,i)?(r.popover!=null&&(Me("beforetoggle",e),Me("toggle",e)),r.onScroll!=null&&Me("scroll",e),r.onScrollEnd!=null&&Me("scrollend",e),r.onClick!=null&&(e.onclick=Pi),e=!0):e=!1,e||Ua(t,!0)}function Hl(t){for(xn=t.return;xn;)switch(xn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:xn=xn.return}}function us(t){if(t!==xn)return!1;if(!_e)return Hl(t),_e=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ph(t.type,t.memoizedProps)),i=!i),i&&Ze&&Ua(t),Hl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=E_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=E_(t)}else e===27?(e=Ze,Wa(t.type)?(t=qh,qh=null,Ze=t):Ze=e):Ze=xn?gi(t.stateNode.nextSibling):null;return!0}function xr(){Ze=xn=null,_e=!1}function of(){var t=Da;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Da=null),t}function Eo(t){Da===null?Da=[t]:Da.push(t)}var lf=Vt(null),Sr=null,oa=null;function Na(t,e,i){Wt(lf,e._currentValue),e._currentValue=i}function la(t){t._currentValue=lf.current,At(lf)}function Gl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function uf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var L=0;L<e.length;L++)if(E.context===e[L]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Gl(c.return,i,t),r||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=i,c=m.alternate,c!==null&&(c.lanes|=i),Gl(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),Gl(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function yr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var E=l.type;Qn(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===xe.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Os):t=[Os])}l=l.return}return t!==null&&uf(e,t,i,r),e.flags|=262144,t!==null}function Vl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){Sr=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Fm(Sr,t)}function Xl(t,e){return Sr===null&&Mr(t),Fm(t,e)}function Fm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},oa===null){if(t===null)throw Error(s(308));oa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else oa=oa.next=e;return i}var XS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},kS=o.unstable_scheduleCallback,qS=o.unstable_NormalPriority,ln={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cf(){return{controller:new XS,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&kS(qS,function(){t.controller.abort()})}function Im(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var bo=null;function YS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Ao=null,ff=0,Er=0,cs=null;function WS(t,e){if(Ao===null){var i=Ao=[];ff=0,Er=Rh(),cs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return ff++,e.then(Hm,Hm),e}function Hm(){if(--ff===0&&(bo=null,Ao!==null)){cs!==null&&(cs.status="fulfilled");var t=Ao;Ao=null,Er=0,cs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function jS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Gm=Et.S;Et.S=function(t,e){if(Lv=G(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&WS(t,e),bo!==null)for(var i=Cs;i!==null;)Im(i,bo),i=i.next;if(i=t.types,i!==null){for(var r=Cs;r!==null;)Im(r,i),r=r.next;if(Er!==0){r=bo,r===null&&(r=bo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Gm!==null&&Gm(t,e)};var Tr=Vt(null);function hf(){var t=Tr.current;return t!==null?t:Ye.pooledCache}function kl(t,e){e===null?Wt(Tr,Tr.current):Wt(Tr,e.pool)}function Vm(){var t=hf();return t===null?null:{parent:ln._currentValue,pool:t}}var fs=Error(s(460)),df=Error(s(474)),ql=Error(s(542)),Yl={then:function(){}};function Xm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function km(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Pi,Pi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ym(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Pi,Pi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ym(t),t}throw Ar=e,fs}}function br(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,fs):i}}var Ar=null;function qm(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function Ym(t){if(t===fs||t===ql)throw Error(s(483))}var hs=null,Ro=0;function Wl(t){var e=Ro;return Ro+=1,hs===null&&(hs=[]),km(hs,t,e)}function La(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function jl(t,e){throw e.$$typeof===X?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Wm(t){function e(Y,H){if(t){var $=Y.deletions;$===null?(Y.deletions=[H],Y.flags|=16):$.push(H)}}function i(Y,H){if(!t)return null;for(;H!==null;)e(Y,H),H=H.sibling;return null}function r(Y){for(var H=new Map;Y!==null;)Y.key===null?H.set(Y.index,Y):H.set(Y.key,Y),Y=Y.sibling;return H}function l(Y,H){return Y=ra(Y,H),Y.index=0,Y.sibling=null,Y}function c(Y,H,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<H?(Y.flags|=2,H):$):(Y.flags|=134217730,H)):(Y.flags|=1048576,H)}function m(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,H,$,mt){return H===null||H.tag!==6?(H=nf($,Y.mode,mt),H.return=Y,H):(H=l(H,$),H.return=Y,H)}function L(Y,H,$,mt){var qt=$.type;return qt===V?(Y=st(Y,H,$.props.children,mt,$.key),La(Y,$),Y):H!==null&&(H.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&br(qt)===H.type)?(H=l(H,$.props),La(H,$),H.return=Y,H):(H=Bl($.type,$.key,$.props,null,Y.mode,mt),La(H,$),H.return=Y,H)}function W(Y,H,$,mt){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=af($,Y.mode,mt),H.return=Y,H):(H=l(H,$.children||[]),H.return=Y,H)}function st(Y,H,$,mt,qt){return H===null||H.tag!==7?(H=_r($,Y.mode,mt,qt),H.return=Y,H):(H=l(H,$),H.return=Y,H)}function gt(Y,H,$){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=nf(""+H,Y.mode,$),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return $=Bl(H.type,H.key,H.props,null,Y.mode,$),La($,H),$.return=Y,$;case C:return H=af(H,Y.mode,$),H.return=Y,H;case xt:return H=br(H),gt(Y,H,$)}if(Ct(H)||it(H))return H=_r(H,Y.mode,$,null),H.return=Y,H;if(typeof H.then=="function")return gt(Y,Wl(H),$);if(H.$$typeof===ct)return gt(Y,Xl(Y,H),$);jl(Y,H)}return null}function k(Y,H,$,mt){var qt=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:E(Y,H,""+$,mt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case w:return $.key===qt?L(Y,H,$,mt):null;case C:return $.key===qt?W(Y,H,$,mt):null;case xt:return $=br($),k(Y,H,$,mt)}if(Ct($)||it($))return qt!==null?null:st(Y,H,$,mt,null);if(typeof $.then=="function")return k(Y,H,Wl($),mt);if($.$$typeof===ct)return k(Y,H,Xl(Y,$),mt);jl(Y,$)}return null}function nt(Y,H,$,mt,qt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Y=Y.get($)||null,E(H,Y,""+mt,qt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case w:return Y=Y.get(mt.key===null?$:mt.key)||null,L(H,Y,mt,qt);case C:return Y=Y.get(mt.key===null?$:mt.key)||null,W(H,Y,mt,qt);case xt:return mt=br(mt),nt(Y,H,$,mt,qt)}if(Ct(mt)||it(mt))return Y=Y.get($)||null,st(H,Y,mt,qt,null);if(typeof mt.then=="function")return nt(Y,H,$,Wl(mt),qt);if(mt.$$typeof===ct)return nt(Y,H,$,Xl(H,mt),qt);jl(H,mt)}return null}function Ot(Y,H,$,mt){for(var qt=null,Ae=null,te=H,ue=H=0,fn=null;te!==null&&ue<$.length;ue++){te.index>ue?(fn=te,te=null):fn=te.sibling;var Ce=k(Y,te,$[ue],mt);if(Ce===null){te===null&&(te=fn);break}t&&te&&Ce.alternate===null&&e(Y,te),H=c(Ce,H,ue),Ae===null?qt=Ce:Ae.sibling=Ce,Ae=Ce,te=fn}if(ue===$.length)return i(Y,te),_e&&sa(Y,ue),qt;if(te===null){for(;ue<$.length;ue++)te=gt(Y,$[ue],mt),te!==null&&(H=c(te,H,ue),Ae===null?qt=te:Ae.sibling=te,Ae=te);return _e&&sa(Y,ue),qt}for(te=r(te);ue<$.length;ue++)fn=nt(te,Y,ue,$[ue],mt),fn!==null&&(t&&(Ce=fn.alternate,Ce!==null&&te.delete(Ce.key===null?ue:Ce.key)),H=c(fn,H,ue),Ae===null?qt=fn:Ae.sibling=fn,Ae=fn);return t&&te.forEach(function(Ja){return e(Y,Ja)}),_e&&sa(Y,ue),qt}function Kt(Y,H,$,mt){if($==null)throw Error(s(151));for(var qt=null,Ae=null,te=H,ue=H=0,fn=null,Ce=$.next();te!==null&&!Ce.done;ue++,Ce=$.next()){te.index>ue?(fn=te,te=null):fn=te.sibling;var Ja=k(Y,te,Ce.value,mt);if(Ja===null){te===null&&(te=fn);break}t&&te&&Ja.alternate===null&&e(Y,te),H=c(Ja,H,ue),Ae===null?qt=Ja:Ae.sibling=Ja,Ae=Ja,te=fn}if(Ce.done)return i(Y,te),_e&&sa(Y,ue),qt;if(te===null){for(;!Ce.done;ue++,Ce=$.next())Ce=gt(Y,Ce.value,mt),Ce!==null&&(H=c(Ce,H,ue),Ae===null?qt=Ce:Ae.sibling=Ce,Ae=Ce);return _e&&sa(Y,ue),qt}for(te=r(te);!Ce.done;ue++,Ce=$.next())Ce=nt(te,Y,ue,Ce.value,mt),Ce!==null&&(t&&(fn=Ce.alternate,fn!==null&&te.delete(fn.key===null?ue:fn.key)),H=c(Ce,H,ue),Ae===null?qt=Ce:Ae.sibling=Ce,Ae=Ce);return t&&te.forEach(function(CM){return e(Y,CM)}),_e&&sa(Y,ue),qt}function pe(Y,H,$,mt){if(typeof $=="object"&&$!==null&&$.type===V&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case w:t:{for(var qt=$.key;H!==null;){if(H.key===qt){if(qt=$.type,qt===V){if(H.tag===7){i(Y,H.sibling),mt=l(H,$.props.children),La(mt,$),mt.return=Y,Y=mt;break t}}else if(H.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&br(qt)===H.type){i(Y,H.sibling),mt=l(H,$.props),La(mt,$),mt.return=Y,Y=mt;break t}i(Y,H);break}else e(Y,H);H=H.sibling}$.type===V?(mt=_r($.props.children,Y.mode,mt,$.key),La(mt,$),mt.return=Y,Y=mt):(mt=Bl($.type,$.key,$.props,null,Y.mode,mt),La(mt,$),mt.return=Y,Y=mt)}return m(Y);case C:t:{for(qt=$.key;H!==null;){if(H.key===qt)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){i(Y,H.sibling),mt=l(H,$.children||[]),mt.return=Y,Y=mt;break t}else{i(Y,H);break}else e(Y,H);H=H.sibling}mt=af($,Y.mode,mt),mt.return=Y,Y=mt}return m(Y);case xt:return $=br($),pe(Y,H,$,mt)}if(Ct($))return Ot(Y,H,$,mt);if(it($)){if(qt=it($),typeof qt!="function")throw Error(s(150));return $=qt.call($),Kt(Y,H,$,mt)}if(typeof $.then=="function")return pe(Y,H,Wl($),mt);if($.$$typeof===ct)return pe(Y,H,Xl(Y,$),mt);jl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,H!==null&&H.tag===6?(i(Y,H.sibling),mt=l(H,$),mt.return=Y,Y=mt):(i(Y,H),mt=nf($,Y.mode,mt),mt.return=Y,Y=mt),m(Y)):i(Y,H)}return function(Y,H,$,mt){try{Ro=0;var qt=pe(Y,H,$,mt);return hs=null,qt}catch(te){if(te===fs||te===ql)throw te;var Ae=Vn(29,te,null,Y.mode);return Ae.lanes=mt,Ae.return=Y,Ae}finally{}}}var Rr=Wm(!0),jm=Wm(!1),Oa=!1;function pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Pl(t),Um(t,null,i),e}return zl(t,r,e,i),Pl(t)}function Co(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Z(t,i)}}function gf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var vf=!1;function wo(){if(vf){var t=cs;if(t!==null)throw t}}function Do(t,e,i,r){vf=!1;var l=t.updateQueue;Oa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var L=E,W=L.next;L.next=null,m===null?c=W:m.next=W,m=L;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==m&&(E===null?st.firstBaseUpdate=W:E.next=W,st.lastBaseUpdate=L))}if(c!==null){var gt=l.baseState;m=0,st=W=L=null,E=c;do{var k=E.lane&-536870913,nt=k!==E.lane;if(nt?(be&k)===k:(r&k)===k){k!==0&&k===Er&&(vf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ot=t,Kt=E;k=e;var pe=i;switch(Kt.tag){case 1:if(Ot=Kt.payload,typeof Ot=="function"){gt=Ot.call(pe,gt,k);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Kt.payload,k=typeof Ot=="function"?Ot.call(pe,gt,k):Ot,k==null)break t;gt=O({},gt,k);break t;case 2:Oa=!0}}k=E.callback,k!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=l.callbacks,nt===null?l.callbacks=[k]:nt.push(k))}else nt={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(W=st=nt,L=gt):st=st.next=nt,m|=k;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,l.lastBaseUpdate=nt,l.shared.pending=null}}while(!0);st===null&&(L=gt),l.baseState=L,l.firstBaseUpdate=W,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),Xa|=m,t.lanes=m,t.memoizedState=gt}}function Zm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Km(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Zm(i[t],e)}var Ba=Vt(null),Zl=Vt(0);function Qm(t,e){t=da,Wt(Zl,t),Wt(Ba,e),da=t|e.baseLanes}function _f(){Wt(Zl,da),Wt(Ba,Ba.current)}function xf(){da=Zl.current,At(Ba),At(Zl)}var Tn=Vt(null),Un=null;function Fa(t){var e=t.alternate;Wt(bn,bn.current&1),Wt(Tn,t),Un===null&&(e===null||Ba.current!==null||e.memoizedState!==null)&&(Un=t)}function Sf(t){Wt(bn,bn.current),Wt(Tn,t),Un===null&&(Un=t)}function Jm(t){t.tag===22?(Wt(bn,bn.current),Wt(Tn,t),Un===null&&(Un=t)):Ia()}function Ia(){Wt(bn,bn.current),Wt(Tn,Tn.current)}function Jn(t){At(Tn),Un===t&&(Un=null),At(bn)}var bn=Vt(0);function Uo(t,e){Wt(Tn,Tn.current),Wt(bn,e)}function yf(t){At(bn),At(Tn),Un===t&&(Un=null)}function Kl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Xh(i)||kh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ua=0,de=null,ke=null,un=null,Ql=!1,ds=!1,Cr=!1,Jl=0,No=0,ps=null,ZS=0;function an(){throw Error(s(321))}function Mf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Qn(t[i],e[i]))return!1;return!0}function Ef(t,e,i,r,l,c){return ua=c,de=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?zg:Pg,Cr=!1,c=i(r,l),Cr=!1,ds&&(c=tg(e,i,r,l)),$m(t),c}function $m(t){Et.H=ru;var e=ke!==null&&ke.next!==null;if(ua=0,un=ke=de=null,Ql=!1,No=0,ps=null,e)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&Vl(t)&&(cn=!0))}function tg(t,e,i,r){de=t;var l=0;do{if(ds&&(ps=null),No=0,ds=!1,25<=l)throw Error(s(301));if(l+=1,un=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=iy,c=e(i,r)}while(ds);return c}function KS(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?Lo(e):e,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(de.flags|=1024),e}function Tf(){var t=Jl!==0;return Jl=0,t}function bf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Af(t){if(Ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ql=!1}ua=0,un=ke=de=null,ds=!1,No=Jl=0,ps=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?de.memoizedState=un=t:un=un.next=t,un}function sn(){if(ke===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var e=un===null?de.memoizedState:un.next;if(e!==null)un=e,ke=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},un===null?de.memoizedState=un=t:un=un.next=t}return un}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Lo(t){var e=No;return No+=1,ps===null&&(ps=[]),t=km(ps,t,e),e=de,(un===null?e.memoizedState:un.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?zg:Pg),t}function tu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Lo(t);if(t.$$typeof===dt)return;if(t.$$typeof===ct)return En(t)}throw Error(s(438,String(t)))}function Rf(t){var e=null,i=de.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=$l(),de.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Ee;return e.index++,i}function ca(t,e){return typeof e=="function"?e(t):e}function eu(t){var e=sn();return Cf(e,ke,t)}function Cf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=m=null,L=null,W=e,st=!1;do{var gt=W.lane&-536870913;if(gt!==W.lane?(be&gt)===gt:(ua&gt)===gt){var k=W.revertLane;if(k===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),gt===Er&&(st=!0);else if((ua&k)===k){W=W.next,k===Er&&(st=!0);continue}else gt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},L===null?(E=L=gt,m=c):L=L.next=gt,de.lanes|=k,Xa|=k;gt=W.action,Cr&&i(c,gt),c=W.hasEagerState?W.eagerState:i(c,gt)}else k={lane:gt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},L===null?(E=L=k,m=c):L=L.next=k,de.lanes|=gt,Xa|=gt;W=W.next}while(W!==null&&W!==e);if(L===null?m=c:L.next=E,!Qn(c,t.memoizedState)&&(cn=!0,st&&(i=cs,i!==null)))throw i;t.memoizedState=c,t.baseState=m,t.baseQueue=L,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function wf(t){var e=sn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);Qn(c,e.memoizedState)||(cn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function eg(t,e,i){var r=de,l=sn(),c=_e;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var m=!Qn((ke||l).memoizedState,i);if(m&&(l.memoizedState=i,cn=!0),l=l.queue,Nf(ag.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||m||un!==null&&(un.memoizedState.tag&1)!==0,ms(t?9:8,{destroy:void 0},ig.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));c||(ua&127)!==0||ng(r,e,i)}return i}function ng(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=de.updateQueue,e===null?(e=$l(),de.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function ig(t,e,i,r){e.value=i,e.getSnapshot=r,rg(e)&&sg(t)}function ag(t,e,i){return i(function(){rg(e)&&sg(t)})}function rg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Qn(t,i)}catch{return!0}}function sg(t){var e=vr(t,2);e!==null&&Yn(e,t,2)}function Df(t){var e=Pn();if(typeof t=="function"){var i=t;if(t=i(),Cr){dn(!0);try{i()}finally{dn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},e}function og(t,e,i,r){return t.baseState=i,Cf(t,ke,typeof r=="function"?r:ca)}function QS(t,e,i,r,l){if(au(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,lg(e,c)):(c.next=i.next,e.pending=i.next=c)}}function lg(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,m={};m.types=c!==null?c.types:null,Et.T=m;try{var E=i(l,r),L=Et.S;L!==null&&L(m,E),ug(t,e,E)}catch(W){Uf(t,e,W)}finally{c!==null&&m.types!==null&&(c.types=m.types),Et.T=c}}else try{c=i(l,r),ug(t,e,c)}catch(W){Uf(t,e,W)}}function ug(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){cg(t,e,r)},function(r){return Uf(t,e,r)}):cg(t,e,i)}function cg(t,e,i){e.status="fulfilled",e.value=i,fg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,lg(t,i)))}function Uf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,fg(e),e=e.next;while(e!==r)}t.action=null}function fg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function hg(t,e){return e}function dg(t,e){if(_e){var i=Ye.formState;if(i!==null){t:{var r=de;if(_e){if(Ze){e:{for(var l=Ze,c=pi;l.nodeType!==8;){if(!c){l=null;break e}if(l=gi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=gi(l.nextSibling),r=l.data==="F!";break t}}Ua(r)}r=!1}r&&(e=i[0])}}return i=Pn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hg,lastRenderedState:e},i.queue=r,i=Ng.bind(null,de,r),r.dispatch=i,r=Df(!1),c=Bf.bind(null,de,!1,r.queue),r=Pn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=QS.bind(null,de,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function pg(t){var e=sn();return mg(e,ke,t)}function mg(t,e,i){if(e=Cf(t,e,hg)[0],t=eu(ca)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Lo(e)}catch(m){throw m===fs?ql:m}else r=e;e=sn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(de.flags|=2048,ms(9,{destroy:void 0},JS.bind(null,l,i),null)),[r,c,t]}function JS(t,e){t.action=e}function gg(t){var e=sn(),i=ke;if(i!==null)return mg(e,i,t);sn(),e=e.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ms(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=de.updateQueue,e===null&&(e=$l(),de.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function vg(){return sn().memoizedState}function nu(t,e,i,r){var l=Pn();de.flags|=t,l.memoizedState=ms(1|e,{destroy:void 0},i,r===void 0?null:r)}function iu(t,e,i,r){var l=sn();r=r===void 0?null:r;var c=l.memoizedState.inst;ke!==null&&r!==null&&Mf(r,ke.memoizedState.deps)?l.memoizedState=ms(e,c,i,r):(de.flags|=t,l.memoizedState=ms(1|e,c,i,r))}function _g(t,e){nu(8390656,8,t,e)}function Nf(t,e){iu(2048,8,t,e)}function $S(t){de.flags|=4;var e=de.updateQueue;if(e===null)e=$l(),de.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function xg(t){var e=sn().memoizedState;return $S({ref:e,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function Sg(t,e){return iu(4,2,t,e)}function yg(t,e){return iu(4,4,t,e)}function Mg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Eg(t,e,i){i=i!=null?i.concat([t]):null,iu(4,4,Mg.bind(null,e,t),i)}function Lf(){}function Tg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Mf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function bg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Mf(e,r[1]))return r[0];if(r=t(),Cr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r}function Of(t,e,i){return i===void 0||(ua&1073741824)!==0&&(be&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=zv(),de.lanes|=t,Xa|=t,i)}function Ag(t,e,i,r){return Qn(i,e)?i:Ba.current!==null?(t=Of(t,i,r),Qn(t,e)||(cn=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(be&261930)===0?(cn=!0,t.memoizedState=i):(t=zv(),de.lanes|=t,Xa|=t,e)}function Rg(t,e,i,r,l){var c=St.p;St.p=c!==0&&8>c?c:8;var m=Et.T,E={};E.types=m!==null?m.types:null,Et.T=E,Bf(t,!1,e,i);try{var L=l(),W=Et.S;if(W!==null&&W(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var st=jS(L,r);Oo(t,e,st,ni(t))}else Oo(t,e,r,ni(t))}catch(gt){Oo(t,e,{then:function(){},status:"rejected",reason:gt},ni())}finally{St.p=c,m!==null&&E.types!==null&&(m.types=E.types),Et.T=m}}function ty(){}function zf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Cg(t).queue;Rg(t,l,e,U,i===null?ty:function(){return wg(t),i(r)})}function Cg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:U,baseState:U,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:U},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function wg(t){var e=Cg(t);e.next===null&&(e=t.alternate.memoizedState),Oo(t,e.next.queue,{},ni())}function Pf(){return En(Os)}function Dg(){return sn().memoizedState}function Ug(){return sn().memoizedState}function ey(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ni();t=za(i);var r=Pa(e,t,i);r!==null&&(Yn(r,e,i),Co(r,e,i)),e={cache:cf()},t.payload=e;return}e=e.return}}function ny(t,e,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},au(t)?Lg(e,i):(i=tf(t,e,i,r),i!==null&&(Yn(i,t,r),Og(i,e,r)))}function Ng(t,e,i){var r=ni();Oo(t,e,i,r)}function Oo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(au(t))Lg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var m=e.lastRenderedState,E=c(m,i);if(l.hasEagerState=!0,l.eagerState=E,Qn(E,m))return zl(t,e,l,0),Ye===null&&Ol(),!1}catch{}finally{}if(i=tf(t,e,l,r),i!==null)return Yn(i,t,r),Og(i,e,r),!0}return!1}function Bf(t,e,i,r){if(r={lane:2,revertLane:Rh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},au(t)){if(e)throw Error(s(479))}else e=tf(t,i,r,2),e!==null&&Yn(e,t,2)}function au(t){var e=t.alternate;return t===de||e!==null&&e===de}function Lg(t,e){ds=Ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Og(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Z(t,i)}}var ru={readContext:En,use:tu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},zg={readContext:En,use:tu,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:En,useEffect:_g,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,nu(4194308,4,Mg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return nu(4194308,4,t,e)},useInsertionEffect:function(t,e){nu(4,2,t,e)},useMemo:function(t,e){var i=Pn();e=e===void 0?null:e;var r=t();if(Cr){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Pn();if(i!==void 0){var l=i(e);if(Cr){dn(!0);try{i(e)}finally{dn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=ny.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:function(t){t=Df(t);var e=t.queue,i=Ng.bind(null,de,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Lf,useDeferredValue:function(t,e){var i=Pn();return Of(i,t,e)},useTransition:function(){var t=Df(!1);return t=Rg.bind(null,de,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=de,l=Pn();if(_e){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ye===null)throw Error(s(349));(be&127)!==0||ng(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,_g(ag.bind(null,r,c,t),[t]),r.flags|=2048,ms(9,{destroy:void 0},ig.bind(null,r,c,i,e),null),i},useId:function(){var t=Pn(),e=Ye.identifierPrefix;if(_e){var i=Fi,r=Bi;i=(r&~(1<<32-wn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Jl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=ZS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Pf,useFormState:dg,useActionState:dg,useOptimistic:function(t){var e=Pn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Bf.bind(null,de,!0,i),i.dispatch=e,[t,e]},useMemoCache:Rf,useCacheRefresh:function(){return Pn().memoizedState=ey.bind(null,de)},useEffectEvent:function(t){var e=Pn(),i={impl:t};return e.memoizedState=i,function(){if((Pe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Pg={readContext:En,use:tu,useCallback:Tg,useContext:En,useEffect:Nf,useImperativeHandle:Eg,useInsertionEffect:Sg,useLayoutEffect:yg,useMemo:bg,useReducer:eu,useRef:vg,useState:function(){return eu(ca)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=sn();return Ag(i,ke.memoizedState,t,e)},useTransition:function(){var t=eu(ca)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:Lo(t),e]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Pf,useFormState:pg,useActionState:pg,useOptimistic:function(t,e){var i=sn();return og(i,ke,t,e)},useMemoCache:Rf,useCacheRefresh:Ug,useEffectEvent:xg},iy={readContext:En,use:tu,useCallback:Tg,useContext:En,useEffect:Nf,useImperativeHandle:Eg,useInsertionEffect:Sg,useLayoutEffect:yg,useMemo:bg,useReducer:wf,useRef:vg,useState:function(){return wf(ca)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=sn();return ke===null?Of(i,t,e):Ag(i,ke.memoizedState,t,e)},useTransition:function(){var t=wf(ca)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:Lo(t),e]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:Pf,useFormState:gg,useActionState:gg,useOptimistic:function(t,e){var i=sn();return ke!==null?og(i,ke,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Rf,useCacheRefresh:Ug,useEffectEvent:xg};function Ff(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var If={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ni(),l=za(r);l.payload=e,i!=null&&(l.callback=i),e=Pa(t,l,r),e!==null&&(Yn(e,t,r),Co(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ni(),l=za(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Pa(t,l,r),e!==null&&(Yn(e,t,r),Co(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ni(),r=za(i);r.tag=2,e!=null&&(r.callback=e),e=Pa(t,r,i),e!==null&&(Yn(e,t,i),Co(e,t,i))}};function Bg(t,e,i,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):e.prototype&&e.prototype.isPureReactComponent?!So(i,r)||!So(l,c):!0}function Fg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&If.enqueueReplaceState(e,e.state,null)}function wr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Ig(t){Ll(t)}function Hg(t){console.error(t)}function Gg(t){Ll(t)}function su(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Vg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Hf(t,e,i){return i=za(i),i.tag=3,i.payload={element:null},i.callback=function(){su(t,e)},i}function Xg(t){return t=za(t),t.tag=3,t}function kg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Vg(e,i,r)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Vg(e,i,r),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function ay(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&yr(e,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?Ru():i.alternate===null&&rn===0&&(rn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Th(t,r,l)),!1;case 22:return i.flags|=65536,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Th(t,r,l)),!1}throw Error(s(435,i.tag))}return Th(t,r,l),Ru(),!1}if(_e)return e=Tn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==sf&&(t=Error(s(422),{cause:r}),Eo(fi(t,i)))):(r!==sf&&(e=Error(s(423),{cause:r}),Eo(fi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=fi(r,i),l=Hf(t.stateNode,r,l),gf(t,l),rn!==4&&(rn=2)),!1;var c=Error(s(520),{cause:r});if(c=fi(c,i),Vo===null?Vo=[c]:Vo.push(c),rn!==4&&(rn=2),e===null)return!0;r=fi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Hf(i.stateNode,r,t),gf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ka===null||!ka.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Xg(l),kg(l,t,i,r),gf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Gf=Error(s(461)),cn=!1;function mn(t,e,i,r){e.child=t===null?jm(e,null,i,r):Rr(e,t.child,i,r)}function qg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var m={};for(var E in r)E!=="ref"&&(m[E]=r[E])}else m=r;return Mr(e),r=Ef(t,e,i,m,c,l),E=Tf(),t!==null&&!cn?(bf(t,e,l),fa(t,e,l)):(_e&&E&&Il(e),e.flags|=1,mn(t,e,r,l),e.child)}function Yg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!ef(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Wg(t,e,c,r,l)):(t=Bl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Zf(t,l)){var m=c.memoizedProps;if(i=i.compare,i=i!==null?i:So,i(m,r)&&t.ref===e.ref)return fa(t,e,l)}return e.flags|=1,t=ra(c,r),t.ref=e.ref,t.return=e,e.child=t}function Wg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(So(c,r)&&t.ref===e.ref)if(cn=!1,e.pendingProps=r=c,Zf(t,l))(t.flags&131072)!==0&&(cn=!0);else return e.lanes=t.lanes,fa(t,e,l)}return Vf(t,e,i,r,l)}function jg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Zg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&kl(e,c!==null?c.cachePool:null),c!==null?Qm(e,c):_f(),Jm(e);else return r=e.lanes=536870912,Zg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(kl(e,c.cachePool),Qm(e,c),Ia(),e.memoizedState=null):(t!==null&&kl(e,null),_f(),Ia());return mn(t,e,l,i),e.child}function zo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Zg(t,e,i,r,l){var c=hf();return c=c===null?null:{parent:ln._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&kl(e,null),_f(),Jm(e),t!==null&&yr(t,e,r,!0),e.childLanes=l,null}function ou(t,e){return e=lu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Kg(t,e,i){return Rr(e,t.child,null,i),t=ou(e,e.pendingProps),t.flags|=2,Jn(e),e.memoizedState=null,t}function ry(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=ou(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},zo(null,t);if(Sf(e),(t=Ze)?(t=M_(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Lm(t),i.return=e,e.child=i,xn=e,Ze=null)):t=null,t===null)throw Ua(e);return e.lanes=536870912,null}return ou(e,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(Sf(e),l)if(e.flags&256)e.flags&=-257,e=Kg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(cn||yr(t,e,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Ba.current===null){if(r=Ye,r!==null&&(m=lt(r,i),m!==0&&m!==c.retryLane))throw c.retryLane=m,vr(t,m),Yn(r,t,m),Gf;Ru()}e=Kg(t,e,i)}else t=c.treeContext,Ze=gi(m.nextSibling),xn=e,_e=!0,Da=null,pi=!1,t!==null&&Pm(e,t),e=ou(e,r),e.flags|=134221824;return e}return t=ra(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function gs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Vf(t,e,i,r,l){return Mr(e),i=Ef(t,e,i,r,void 0,l),r=Tf(),t!==null&&!cn?(bf(t,e,l),fa(t,e,l)):(_e&&r&&Il(e),e.flags|=1,mn(t,e,i,l),e.child)}function Qg(t,e,i,r,l,c){return Mr(e),e.updateQueue=null,i=tg(e,r,i,l),$m(t),r=Tf(),t!==null&&!cn?(bf(t,e,c),fa(t,e,c)):(_e&&r&&Il(e),e.flags|=1,mn(t,e,i,c),e.child)}function Jg(t,e,i,r,l){if(Mr(e),e.stateNode===null){var c=ss,m=i.contextType;typeof m=="object"&&m!==null&&(c=En(m)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=If,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},pf(e),m=i.contextType,c.context=typeof m=="object"&&m!==null?En(m):ss,c.state=e.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Ff(e,i,m,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&If.enqueueReplaceState(c,c.state,null),Do(e,r,c,l),wo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,L=wr(i,E);c.props=L;var W=c.context,st=i.contextType;m=ss,typeof st=="object"&&st!==null&&(m=En(st));var gt=i.getDerivedStateFromProps;st=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||W!==m)&&Fg(e,c,r,m),Oa=!1;var k=e.memoizedState;c.state=k,Do(e,r,c,l),wo(),W=e.memoizedState,E||k!==W||Oa?(typeof gt=="function"&&(Ff(e,i,gt,r),W=e.memoizedState),(L=Oa||Bg(e,i,L,r,k,W,m))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=W),c.props=r,c.state=W,c.context=m,r=L):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,mf(t,e),m=e.memoizedProps,st=wr(i,m),c.props=st,gt=e.pendingProps,k=c.context,W=i.contextType,L=ss,typeof W=="object"&&W!==null&&(L=En(W)),E=i.getDerivedStateFromProps,(W=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==gt||k!==L)&&Fg(e,c,r,L),Oa=!1,k=e.memoizedState,c.state=k,Do(e,r,c,l),wo();var nt=e.memoizedState;m!==gt||k!==nt||Oa||t!==null&&t.dependencies!==null&&Vl(t.dependencies)?(typeof E=="function"&&(Ff(e,i,E,r),nt=e.memoizedState),(st=Oa||Bg(e,i,st,r,k,nt,L)||t!==null&&t.dependencies!==null&&Vl(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,nt,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,nt,L)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=nt),c.props=r,c.state=nt,c.context=L,r=st):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,gs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Rr(e,t.child,null,l),e.child=Rr(e,null,i,l)):mn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=fa(t,e,l),t}function $g(t,e,i,r){return xr(),e.flags|=256,mn(t,e,i,r),e.child}var Xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kf(t){return{baseLanes:t,cachePool:Vm()}}function qf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ei),t}function tv(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),m&&(l=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,t===null){if(_e){if(l?Fa(e):Ia(),(t=Ze)?(t=M_(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Lm(t),i.return=e,e.child=i,xn=e,Ze=null)):t=null,t===null)throw Ua(e);return kh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ia(),l=e.mode,c=lu({mode:"hidden",children:c},l),r=_r(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=kf(i),r.childLanes=qf(t,m,i),e.memoizedState=Xf,zo(null,r)):(Fa(e),Yf(e,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return sy(t,e,c,m,r,L,E,i)}return l?(Ia(),l=r.fallback,c=e.mode,E=t.child,L=E.sibling,r=ra(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,L!==null?l=ra(L,l):(l=_r(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,zo(null,r),r=e.child,l=t.child.memoizedState,l===null?l=kf(i):(c=l.cachePool,c!==null?(E=ln._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Vm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=qf(t,m,i),e.memoizedState=Xf,zo(t.child,r)):(Fa(e),i=t.child,t=i.sibling,i=ra(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(m=e.deletions,m===null?(e.deletions=[t],e.flags|=16):m.push(t)),e.child=i,e.memoizedState=null,i)}function Yf(t,e){return e=lu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function lu(t,e){return t=Vn(22,t,null,e),t.lanes=0,t}function uu(t,e,i){return Rr(e,t.child,null,i),t=Yf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function sy(t,e,i,r,l,c,m,E){if(i)return e.flags&256?(Fa(e),e.flags&=-257,uu(t,e,E)):e.memoizedState!==null?(Ia(),e.child=t.child,e.flags|=128,null):(Ia(),c=l.fallback,m=e.mode,l=lu({mode:"visible",children:l.children},m),c=_r(c,m,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Rr(e,t.child,null,E),l=e.child,l.memoizedState=kf(E),l.childLanes=qf(t,r,E),e.memoizedState=Xf,zo(null,l));if(Fa(e),kh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Eo({value:l,source:null,stack:null})),uu(t,e,E)}if(cn||yr(t,e,E,!1),r=(E&t.childLanes)!==0,cn||r){if(Ba.current!==null)return uu(t,e,E);if(r=Ye,r!==null&&(l=lt(r,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,vr(t,l),Yn(r,t,l),Gf;return Xh(c)||Ru(),uu(t,e,E)}return Xh(c)?(e.flags|=192,e.child=t.child,null):(t=m.treeContext,Ze=gi(c.nextSibling),xn=e,_e=!0,Da=null,pi=!1,t!==null&&Pm(e,t),e=Yf(e,l.children),e.flags|=134221824,e)}function ev(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Gl(t.return,e,i)}function nv(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Kl(i)===null&&(e=t),t=t.sibling}return e}function cu(t,e,i,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=i,m.tailMode=l,m.treeForkCount=c)}function Wf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function jf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=bn.current;if(e.flags&128)return Uo(e,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,e.flags|=128):m&=1,Uo(e,m),l==="backwards"&&t!==null?(Wf(t),mn(t,e,r,i),Wf(t)):mn(t,e,r,i),r=_e?Mo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ev(t,i,e);else if(t.tag===19)ev(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=nv(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Wf(e)),cu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}cu(e,!0,i,null,c,r);break;case"together":cu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=nv(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),cu(e,!1,l,i,c,r)}return e.child}function iv(t,e,i){var r=e.pendingProps;return Na(e,e.type,r.value),mn(t,e,r.children,i),e.child}function fa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Xa|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(yr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ra(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ra(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Zf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Vl(t)))}function oy(t,e,i){switch(e.tag){case 3:N(e,e.stateNode.containerInfo),Na(e,ln,t.memoizedState.cache),xr();break;case 27:case 5:et(e);break;case 4:N(e,e.stateNode.containerInfo);break;case 10:Na(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Sf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fa(e),e.flags|=128,null;r=yr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?tv(t,e,i):(Fa(e),t=fa(t,e,i),t!==null?t.sibling:null)}Fa(e);break;case 19:if(e.flags&128)return jf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(yr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return jf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Uo(e,bn.current),r)break;return null;case 22:return e.lanes=0,jg(t,e,i,e.pendingProps);case 24:Na(e,ln,t.memoizedState.cache)}return fa(t,e,i)}function av(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)cn=!0;else{if(!Zf(t,i)&&(e.flags&128)===0)return cn=!1,oy(t,e,i);cn=(t.flags&131072)!==0}else cn=!1,_e&&(e.flags&1048576)!==0&&zm(e,Mo,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=br(e.elementType),e.type=t,typeof t=="function")ef(t)?(r=wr(t,r),e.tag=1,e=Jg(null,e,t,r,i)):(e.tag=0,e=Vf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===q){e.tag=11,e=qg(null,e,t,r,i);break t}else if(l===J){e.tag=14,e=Yg(null,e,t,r,i);break t}else if(l===ct){e.tag=10,e.type=t,e=iv(null,e,i);break t}}throw e=Lt(t)||t,Error(s(306,e,""))}}return e;case 0:return Vf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=wr(r,e.pendingProps),Jg(t,e,r,l,i);case 3:t:{if(N(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,mf(t,e),Do(e,r,null,i);var m=e.memoizedState;if(r=m.cache,Na(e,ln,r),r!==c.cache&&uf(e,[ln],i,!0),wo(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=$g(t,e,r,i);break t}else if(r!==l){l=fi(Error(s(424)),e),Eo(l),e=$g(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=gi(t.firstChild),xn=e,_e=!0,Da=null,pi=!0,i=jm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(xr(),r===l){e=fa(t,e,i);break t}mn(t,e,r,i)}e=e.child}return e;case 26:return gs(t,e),t===null?(i=w_(e.type,null,e.pendingProps,null))?e.memoizedState=i:_e||(e.stateNode=l_(e.type,e.pendingProps,se.current,e)):e.memoizedState=w_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return et(e),t===null&&_e&&(r=e.stateNode=b_(e.type,e.pendingProps,se.current),xn=e,pi=!0,l=Ze,Wa(e.type)?(qh=l,Ze=gi(r.firstChild)):Ze=l),mn(t,e,e.pendingProps.children,i),gs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&_e&&((l=r=Ze)&&(r=eM(r,e.type,e.pendingProps,pi),r!==null?(e.stateNode=r,xn=e,Ze=gi(r.firstChild),pi=!1,l=!0):l=!1),l||Ua(e)),et(e),l=e.type,c=e.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,Ph(l,c)?r=null:m!==null&&Ph(l,m)&&(e.flags|=32),e.memoizedState!==null&&(l=Ef(t,e,KS,null,null,i),Os._currentValue=l),gs(t,e),mn(t,e,r,i),e.child;case 6:return t===null&&_e&&((t=i=Ze)&&(i=nM(i,e.pendingProps,pi),i!==null?(e.stateNode=i,xn=e,Ze=null,t=!0):t=!1),t||Ua(e)),null;case 13:return tv(t,e,i);case 4:return N(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Rr(e,null,r,i):mn(t,e,r,i),e.child;case 11:return qg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,gs(t,e),mn(t,e,r,i),e.child;case 8:return mn(t,e,e.pendingProps.children,i),e.child;case 12:return mn(t,e,e.pendingProps.children,i),e.child;case 10:return iv(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Mr(e),l=En(l),r=r(l),e.flags|=1,mn(t,e,r,i),e.child;case 14:return Yg(t,e,e.type,e.pendingProps,i);case 15:return Wg(t,e,e.type,e.pendingProps,i);case 19:return jf(t,e,i);case 31:return ry(t,e,i);case 22:return jg(t,e,i,e.pendingProps);case 24:return Mr(e),r=En(ln),t===null?(l=hf(),l===null&&(l=Ye,c=cf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},pf(e),Na(e,ln,l)):((t.lanes&i)!==0&&(mf(t,e),Do(e,null,null,i),wo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Na(e,ln,r)):(r=c.cache,Na(e,ln,r),r!==l.cache&&uf(e,[ln],i,!0))),mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:_e&&Il(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:gs(t,e),mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ha(t){t.flags|=4}function Kf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?L_(e,r):L_(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Iv())t.flags|=8192;else throw Ar=Yl,df}else t.flags&=-16777217}function rv(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!O_(e))if(Iv())t.flags|=8192;else throw Ar=Yl,df}function fu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?El():536870912,t.lanes|=e,ys|=e)}function Po(t,e){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ke(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function ly(t,e,i){var r=e.pendingProps;switch(rf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(e),null;case 1:return Ke(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),la(ln),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(us(e)?ha(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,of())),Ke(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ha(e),c!==null?(Ke(e),rv(e,c)):(Ke(e),Kf(e,l,null,r,i))):c?c!==t.memoizedState?(ha(e),Ke(e),rv(e,c)):(Ke(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(e),Ke(e),Kf(e,l,t,r,i)),null;case 27:if(pt(e),i=se.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}t=zt.current,us(e)?Bm(e):(t=b_(l,r,i),e.stateNode=t,ha(e))}return Ke(e),e.subtreeFlags&=-33554433,null;case 5:if(pt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ke(e),e.subtreeFlags&=-33554433,null}if(c=zt.current,us(e))Bm(e);else{var m=Wo(se.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Ut]=e,c[Zt]=r;t:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break t;for(;m.sibling===null;){if(m.return===null||m.return===e)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=c;t:switch(Rn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(e)}}return Ke(e),e.subtreeFlags&=-33554433,Kf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=se.current,us(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=xn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Ut]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||a_(t.nodeValue,i)),t||Ua(e,!0)}else t=Wo(t).createTextNode(r),t[Ut]=e,e.stateNode=t}return Ke(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=us(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),t=!1}else i=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Jn(e),e):(Jn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ke(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ut]=e}else xr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ke(e),l=!1}else l=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Jn(e),e):(Jn(e),null)}return Jn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),fu(e,e.updateQueue),Ke(e),null);case 4:return T(),t===null&&Uh(e.stateNode.containerInfo),e.flags|=67108864,Ke(e),null;case 10:return la(e.type),Ke(e),null;case 19:if(yf(e),r=e.memoizedState,r===null)return Ke(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Po(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Kl(t),c!==null){for(e.flags|=128,Po(r,!1),t=c.updateQueue,e.updateQueue=t,fu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Nm(i,t),i=i.sibling;return Uo(e,bn.current&1|2),_e&&sa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&G()>Eu&&(e.flags|=128,l=!0,Po(r,!1),e.lanes=4194304)}else{if(!l)if(t=Kl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,fu(e,t),Po(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!_e)return Ke(e),null}else 2*G()-r.renderingStartTime>Eu&&i!==536870912&&(e.flags|=128,l=!0,Po(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=bn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||_e?Uo(e,c):(i=c,Wt(Tn,e),Wt(bn,i),Un===null&&(Un=e)),_e&&sa(e,r.treeForkCount),t}return Ke(e),null;case 22:case 23:return Jn(e),xf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ke(e),e.subtreeFlags&6&&(e.flags|=8192)):Ke(e),i=e.updateQueue,i!==null&&fu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&At(Tr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),la(ln),Ke(e),null;case 25:return null;case 30:return e.flags|=33554432,Ke(e),null}throw Error(s(156,e.tag))}function uy(t,e){switch(rf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return la(ln),T(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return pt(e),null;case 31:if(e.memoizedState!==null){if(Jn(e),e.alternate===null)throw Error(s(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));xr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return T(),null;case 10:return la(e.type),null;case 22:case 23:return Jn(e),xf(),t!==null&&At(Tr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return la(ln),null;case 25:return null;default:return null}}function sv(t,e){switch(rf(e),e.tag){case 3:la(ln),T();break;case 26:case 27:case 5:pt(e);break;case 4:T();break;case 31:e.memoizedState!==null&&Jn(e);break;case 13:Jn(e);break;case 19:yf(e);break;case 10:la(e.type);break;case 22:case 23:Jn(e),xf(),t!==null&&At(Tr);break;case 24:la(ln)}}function Bo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,m=i.inst;r=c(),m.destroy=r}i=i.next}while(i!==l)}}catch(E){He(e,e.return,E)}}function Ha(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=e;var L=i,W=E;try{W()}catch(st){He(l,L,st)}}}r=r.next}while(r!==c)}}catch(st){He(e,e.return,st)}}function ov(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Km(e,i)}catch(r){He(t,t.return,r)}}}function lv(t,e,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){He(t,e,r)}}function Ii(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=m_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new ii(t);p(t.child,!1,$y,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){He(t,e,E)}}function An(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){He(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){He(t,e,l)}else i.current=null}function hu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)y_(t.stateNode,e[i])}function uv(t){for(var e=t.return;e!==null&&(Jf(e)&&y_(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function Fo(t){for(var e=t.return;e!==null&&(Jf(e)&&tM(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function Qf(t){return t.tag===5||t.tag===3||t.tag===27}function Jf(t){return t&&t.tag===7&&t.stateNode!==null}function $f(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){He(t,t.return,l)}}function th(t,e,i){try{var r=t.stateNode;zy(r,t.type,i,e),r[Zt]=e}catch(l){He(t,t.return,l)}}function cv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function eh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||cv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nh(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Pi)),hu(t,r),Le=!0;else if(l!==4&&(l===27&&(hu(t,r),r=null,Wa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(nh(t,e,i,r),t=t.sibling;t!==null;)nh(t,e,i,r),t=t.sibling}function du(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),hu(t,r),Le=!0;else if(l!==4&&(l===27&&(hu(t,r),r=null,Wa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(du(t,e,i,r),t=t.sibling;t!==null;)du(t,e,i,r),t=t.sibling}function fv(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Rn(e,r,i),e[Ut]=t,e[Zt]=i}catch(c){He(t,t.return,c)}}var pu=!1,$n=null;function hv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pu=!0)}var Hi=null;function dv(){var t=Hi;return Hi=null,t}var Xn=0;function vs(t,e,i,r,l){return Xn=0,pv(t.child,e,i,r,l)}function pv(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var E=Ih(m);r.push(E),E.view&&(c=!0)}else c||Ih(m).view&&(c=!0);pu=!0,d_(m,Xn===0?e:e+"_"+Xn,i),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||pv(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Gi(t,e){for(;t!==null;)t.tag===5?p_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Gi(t.child,e)),t=t.sibling}function mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=aa(e.default,e.share),e!=="none"&&(vs(t,i,e,null,!1)||Gi(t.child,!1))}t=t.sibling}}function ih(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ia(r,i),c=aa(r.default,i.paired?r.share:r.enter);c!=="none"?vs(t,l,c,null,!1)?(mu(t),i.paired||e||bs(t,r.onEnter)):Gi(t.child,!1):mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ih(t,e),t=t.sibling;else mu(t)}function ah(t){if($n!==null&&$n.size!==0){var e=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=aa(i.default,i.share);if(c!=="none"&&(vs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,bs(t,i.onShare)):Gi(t.child,!1)),e.delete(r),e.size===0)break}}}ah(t)}t=t.sibling}}}function rh(t){if(t.tag===30){var e=t.memoizedProps,i=ia(e,t.stateNode),r=$n!==null?$n.get(i):void 0,l=aa(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(vs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),bs(t,e.onShare)):bs(t,e.onExit):Gi(t.child,!1)),$n!==null&&ah(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rh(t),t=t.sibling;else $n!==null&&ah(t)}function mv(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ia(e,t.stateNode);e=aa(e.default,e.update),t.flags&=-5,e!=="none"&&vs(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&mv(t);t=t.sibling}}function sh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Gi(t.child,!1))}sh(t)}t=t.sibling}}function gu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),sh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gu(t),t=t.sibling;else sh(t)}function gv(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&gv(t),t=t.sibling}function oh(t,e,i,r,l,c,m){for(var E=!1;e!==null;){if(e.tag===5){var L=e.stateNode;if(c!==null&&Xn<c.length){var W=c[Xn],st=Ih(L);(W.view||st.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(st.clip)gt=!0;else{gt=W.rect;var k=st.rect;gt=gt.y!==k.y||gt.x!==k.x||gt.height!==k.height||gt.width!==k.width}gt&&(t.flags|=4),st.abs?st=!W.abs:(W=W.rect,st=st.rect,st=W.height!==st.height||W.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&d_(L,Xn===0?i:i+"_"+Xn,l),E&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(L,Xn===0?r:r+"_"+Xn,e.memoizedProps)),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&m?t.flags|=e.flags&32:oh(t,e.child,i,r,l,c,m)&&(E=!0));e=e.sibling}return E}function vv(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ia(i,r),c=aa(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Xn=0,l=oh(r,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&bs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&vv(t);t=t.sibling}}var Sn=!1,Fe=!1,Vi=!1,lh=!1,_v=typeof WeakSet=="function"?WeakSet:Set,yn=null,Xi=!1,Io=!1,vu=!1,uh=!1;function cy(t,e,i){if(t=t.containerInfo,Oh=zs,t=Mm(t),jc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,L=-1,W=-1,st=0,gt=0,k=t,nt=null;e:for(;;){for(var Ot;k!==r||c!==0&&k.nodeType!==3||(L=E+c),k!==m||l!==0&&k.nodeType!==3||(W=E+l),k.nodeType===3&&(E+=k.nodeValue.length),(Ot=k.firstChild)!==null;)nt=k,k=Ot;for(;;){if(k===t)break e;if(nt===r&&++st===c&&(L=E),nt===m&&++gt===l&&(W=E),(Ot=k.nextSibling)!==null)break;k=nt,nt=k.parentNode}k=Ot}r=L===-1||W===-1?null:{start:L,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(zh={focusedElem:t,selectionRange:r},zs=!1,i=(i&335544064)===i,yn=e,e=i?9270:1024;yn!==null;){if(t=yn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&rh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&hv(t),_u(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&rh(r),_u(i);continue}else if(r!==null&&r.memoizedState!==null){i&&hv(t),_u(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,yn=r):(i&&mv(t),_u(i))}}$n=null}function _u(t){for(;yn!==null;){var e=yn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var m=wr(e.type,l);i=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){He(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Vh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ia(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=aa(l.default,l.update),l!=="none"&&vs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,yn=r;break}yn=e.return}}function xv(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ki(t,i),r&4&&Bo(5,i);break;case 1:if(ki(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(m){He(i,i.return,m)}else{var l=wr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(m){He(i,i.return,m)}}r&64&&ov(i),r&512&&Ii(i,i.return);break;case 3:if(ki(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Km(t,e)}catch(m){He(i,i.return,m)}}break;case 27:e===null&&r&4&&fv(i);case 26:case 5:ki(t,i),e===null&&r&4&&$f(i),r&512&&Ii(i,i.return);break;case 12:ki(t,i);break;case 31:ki(t,i),r&4&&Ev(t,i);break;case 13:ki(t,i),r&4&&Tv(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=My.bind(null,i),iM(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Fe;e=Sn,l=Fe,Sn=r,(Fe=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ti(t,i,r)):ki(t,i),Sn=e,Fe=l}break;case 30:ki(t,i),r&512&&Ii(i,i.return);break;case 7:r&512&&Ii(i,i.return);default:ki(t,i)}}function ch(t,e){for(t=t.child;t!==null;)Sv(t,e),t=t.sibling}function Sv(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(L){He(t,t.return,L)}fh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Le=!0}catch(L){He(t,t.return,L)}break;case 18:try{var E=t.stateNode;e?h_(E,!0):h_(t.stateNode,!1)}catch(L){He(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&ch(t,e);break;default:ch(t,e)}}function fh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:Sv(i,r);break t;case 22:i.memoizedState===null&&fh(i,r);break t;default:fh(i,r)}}t=t.sibling}}function yv(t){var e=t.alternate;e!==null&&(t.alternate=null,yv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ne(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,kn=!1;function Mi(t,e,i){for(i=i.child;i!==null;)Mv(t,e,i),i=i.sibling}function Mv(t,e,i){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Te,i)}catch{}switch(i.tag){case 26:Fe||An(i,e),Mi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Fe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Fe||An(i,e),Fo(i);var r=$e,l=kn;Wa(i.type)&&($e=i.stateNode,kn=!1),Mi(t,e,i),A_(i.stateNode,i.type,i.memoizedProps),$e=r,kn=l;break;case 5:Fe||An(i,e),Fo(i);case 6:if(i.tag===6&&Fo(i),r=$e,l=kn,$e=null,Mi(t,e,i),$e=r,kn=l,$e!==null)if(kn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),Le=!0}catch(c){He(i,e,c)}else try{$e.removeChild(i.stateNode),Le=!0}catch(c){He(i,e,c)}break;case 18:$e!==null&&(kn?(t=$e,f_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ps(t)):f_($e,i.stateNode));break;case 4:r=$e,l=kn,$e=i.stateNode.containerInfo,kn=!0,Mi(t,e,i),$e=r,kn=l;break;case 0:case 11:case 14:case 15:Ha(2,i,e),Fe||Ha(4,i,e),Mi(t,e,i);break;case 1:Fe||(An(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&lv(i,e,r)),Mi(t,e,i);break;case 21:Mi(t,e,i);break;case 22:Fe=(r=Fe)||i.memoizedState!==null,Mi(t,e,i),Fe=r;break;case 30:An(i,e),Mi(t,e,i);break;case 7:Fe||An(i,e),Mi(t,e,i);break;default:Mi(t,e,i)}}function Ev(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ps(t)}catch(i){He(e,e.return,i)}}}function Tv(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ps(t)}catch(i){He(e,e.return,i)}}function fy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new _v),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new _v),e;default:throw Error(s(435,t.tag))}}function xu(t,e){var i=fy(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=Ey.bind(null,t,r);r.then(l,l)}})}function Bn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,E=e,L=E;t:for(;L!==null;){switch(L.tag){case 27:if(Wa(L.type)){$e=L.stateNode,kn=!1;break t}break;case 5:$e=L.stateNode,kn=!1;break t;case 3:case 4:$e=L.stateNode.containerInfo,kn=!0;break t}L=L.return}if($e===null)throw Error(s(160));Mv(m,E,c),$e=null,kn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)bv(e,t,i),e=e.sibling}var Ei=null;function bv(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Bn(e,t,i),Fn(t),l&4&&(Ha(3,t,t.return),Bo(3,t),Ha(5,t,t.return));break;case 1:Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||An(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Ei,Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||An(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=l_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Oe]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Rn(r,e,i),r[Ut]=t,Ne(r),e=r;break t;case"link":if(c=N_("link","href",l).get(e+(i.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=N_("meta","content",l).get(e+(i.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(m,1);break e}}r=l.createElement(e),Rn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Ut]=t,Ne(r),e=r}t.stateNode=e}else Sn||Zh(c,t.type,t.stateNode);else t.stateNode=U_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Fe||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Zh(c,t.type,t.stateNode):U_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&th(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(e,t,i),Fn(t),l&512&&(Fe||r===null||An(r,r.return)),r!==null&&l&4&&th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Vi,Vi=!1,Bn(e,t,i),Vi=c,Fn(t),l&512&&(Fe||r===null||An(r,r.return)),t.flags&32){e=t.stateNode;try{$r(e,""),Le=!0}catch(st){He(t,t.return,st)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,th(t,e,r!==null?r.memoizedProps:e)),l&1024&&(lh=!0);break;case 6:if(Bn(e,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Le=!0}catch(st){He(t,t.return,st)}}break;case 3:if(Le=!1,Ou=null,c=Ei,Ei=jo(e.containerInfo),Bn(e,t,i),Ei=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ps(e.containerInfo)}catch(st){He(t,t.return,st)}lh&&(lh=!1,Av(t)),Le=!1;break;case 4:l=Vi,Vi=Sn,r=Yp(),c=Ei,Ei=jo(t.stateNode.containerInfo),Bn(e,t,i),Fn(t),Ei=c,Le&&Io&&(vu=!0),Le=r,Vi=l;break;case 12:Bn(e,t,i),Fn(t);break;case 31:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 13:Bn(e,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mu=G()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var E=Sn,L=Fe,W=Vi;Sn=E||c,Vi=W||c,Fe=L||m,Bn(e,t,i),Fe=L,Vi=W,Sn=E,Fn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||m||Sn||Fe||(e=m||Fe,i=Sn,r=Fe,Sn=c||Sn,Fe=e,Ga(t,2),Sn=i,Fe=r),!c&&Vi||ch(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,xu(t,i))));break;case 19:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 30:l&512&&(Fe||r===null||An(r,r.return)),l=Yp(),c=Io,m=(i&335544064)===i,E=t.memoizedProps,Io=m&&aa(E.default,E.update)!=="none",Bn(e,t,i),Fn(t),m&&r!==null&&Le&&(t.flags|=4),Io=c,Le=l;break;case 21:break;case 7:l&512&&(Fe||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(e,t,i),Fn(t)}}function Fn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(cv(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Jf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Qf(l))break;l=l.return}var m=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,L=eh(t);du(t,L,E,m);break;case 5:var W=i.stateNode;i.flags&32&&($r(W,""),i.flags&=-33);var st=eh(t);du(t,st,W,m);break;case 3:case 4:var gt=i.stateNode.containerInfo,k=eh(t);nh(t,k,gt,m);break;default:throw Error(s(161))}}catch(nt){He(t,t.return,nt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Av(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Av(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,zs=!0,e.reset(),zs=!1),t=t.sibling}}function _s(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)Rv(e,t),e=e.sibling;else vv(e)}function Rv(t,e){var i=t.alternate;if(i===null)ih(t,!1);else switch(t.tag){case 3:if(uh=Xi=!1,dv(),_s(e,t),!Xi&&!vu){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];p_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),uh=!0}Hi=null;break;case 5:_s(e,t);break;case 4:r=Xi,Xi=!1,_s(e,t),Xi&&(vu=!0),Xi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?ih(t,!1):_s(e,t));break;case 30:r=Xi,l=dv(),Xi=!1,_s(e,t),Xi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;e=ia(c,m),m=ia(i.memoizedProps,m);var E=aa(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Xn=0,e=oh(t,i,e,m,E,c,!0),Xn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(bs(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),Xi=(t.flags&32)!==0?!0:r;break;default:_s(e,t)}}function ki(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)xv(t,e.alternate,e),e=e.sibling}function Ga(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ha(4,i,i.return),Ga(i,r);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&lv(i,i.return,l),Ga(i,r);break;case 27:(r&2)!==0&&A_(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||Fo(i),Ga(i,r);break;case 6:Fo(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Fe||l.parentNode.removeChild(l),Ga(i,r);break;case 22:i.memoizedState===null&&Ga(i,r);break;case 30:An(i,i.return),Ga(i,r);break;case 7:An(i,i.return);default:Ga(i,r)}t=t.sibling}}function Ti(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,m=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ti(l,c,i),Bo(4,c);break;case 1:if(Ti(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){He(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var L=r.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)Zm(W[l],L)}catch(st){He(r,r.return,st)}}E&&m&64&&ov(c),Ii(c,c.return);break;case 27:(i&2)!==0&&fv(c);case 5:c.tag!==5&&c.tag!==27||uv(c),Ti(l,c,i),E&&r===null&&m&4&&$f(c),Ii(c,c.return);break;case 6:uv(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Sn||Zh(jo(L.ownerDocument),c.type,L),Ti(l,c,i),E&&r===null&&m&4&&$f(c),Ii(c,c.return);break;case 12:Ti(l,c,i);break;case 31:Ti(l,c,i),E&&m&4&&Ev(l,c);break;case 13:Ti(l,c,i),E&&m&4&&Tv(l,c);break;case 22:c.memoizedState===null&&Ti(l,c,i),Ii(c,c.return);break;case 30:Ti(l,c,i),Ii(c,c.return);break;case 7:Ii(c,c.return);default:Ti(l,c,i)}e=e.sibling}}function hh(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&To(i))}function dh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&To(t))}function mi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)Cv(t,e,i,r),e=e.sibling;else l&&gv(e)}function Cv(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&gu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:mi(t,e,i,r),c&2048&&Bo(9,e);break;case 1:mi(t,e,i,r);break;case 3:mi(t,e,i,r),l&&uh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&To(c)));break;case 12:if(c&2048){mi(t,e,i,r),c=e.stateNode;try{var m=e.memoizedProps,E=m.id,L=m.onPostCommit;typeof L=="function"&&L(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){He(e,e.return,W)}}else mi(t,e,i,r);break;case 31:mi(t,e,i,r);break;case 13:mi(t,e,i,r);break;case 23:break;case 22:m=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&gu(E),m._visibility&2?mi(t,e,i,r):Ho(t,e)):(l&&E!==null&&E.memoizedState!==null&&gu(e),m._visibility&2?mi(t,e,i,r):(m._visibility|=2,xs(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&hh(E,e);break;case 24:mi(t,e,i,r),c&2048&&dh(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Gi(c.child,!0),Gi(e.child,!0))),mi(t,e,i,r);break;default:mi(t,e,i,r)}}function xs(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,m=e,E=i,L=r,W=m.flags;switch(m.tag){case 0:case 11:case 15:xs(c,m,E,L,l),Bo(8,m);break;case 23:break;case 22:var st=m.stateNode;m.memoizedState!==null?st._visibility&2?xs(c,m,E,L,l):Ho(c,m):(st._visibility|=2,xs(c,m,E,L,l)),l&&W&2048&&hh(m.alternate,m);break;case 24:xs(c,m,E,L,l),l&&W&2048&&dh(m.alternate,m);break;default:xs(c,m,E,L,l)}e=e.sibling}}function Ho(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Ho(i,r),l&2048&&hh(r.alternate,r);break;case 24:Ho(i,r),l&2048&&dh(r.alternate,r);break;default:Ho(i,r)}e=e.sibling}}var Dr=8192;function Ur(t,e,i){if(t.subtreeFlags&Dr)for(t=t.child;t!==null;)wv(t,e,i),t=t.sibling}function wv(t,e,i){switch(t.tag){case 26:Ur(t,e,i),t.flags&Dr&&(t.memoizedState!==null?vM(i,Ei,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&P_(i,t)));break;case 5:Ur(t,e,i),t.flags&Dr&&(t=t.stateNode,(e&335544128)===e&&P_(i,t));break;case 3:case 4:var r=Ei;Ei=jo(t.stateNode.containerInfo),Ur(t,e,i),Ei=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Dr,Dr=16777216,Ur(t,e,i),Dr=r):Ur(t,e,i));break;case 30:if((t.flags&Dr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Ur(t,e,i);break;default:Ur(t,e,i)}}function Dv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Go(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,Nv(r,t)}Dv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Uv(t),t=t.sibling}function Uv(t){switch(t.tag){case 0:case 11:case 15:Go(t),t.flags&2048&&Ha(9,t,t.return);break;case 3:Go(t);break;case 12:Go(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Su(t)):Go(t);break;default:Go(t)}}function Su(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,Nv(r,t)}Dv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ha(8,e,e.return),Su(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Su(e));break;default:Su(e)}t=t.sibling}}function Nv(t,e){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:Ha(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,yn=r;else t:for(i=t;yn!==null;){r=yn;var l=r.sibling,c=r.return;if(yv(r),r===i){yn=null;break t}if(l!==null){l.return=c,yn=l;break t}yn=c}}}var hy={getCacheForType:function(t){var e=En(ln),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return En(ln).controller.signal}},dy=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ye=null,ye=null,be=0,Ie=0,ti=null,Va=!1,Ss=!1,ph=!1,da=0,rn=0,Xa=0,Nr=0,yu=0,ei=0,ys=0,Vo=null,qn=null,mh=!1,Mu=0,Lv=0,Eu=1/0,Tu=null,ka=null,en=0,bi=null,Lr=null,qi=0,gh=0,vh=null,Ov=null,Ms=null,Es=null,Ts=null,Xo=0,bu=null;function ni(){return(Pe&2)!==0&&be!==0?be&-be:Et.T!==null?Rh():bt()}function zv(){if(ei===0)if((be&536870912)===0||_e){var t=ta;ta<<=1,(ta&3932160)===0&&(ta=262144),ei=t}else ei=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ei}function bs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=m_(ia(t.memoizedProps,i))),Es===null&&(Es=[]),Es.push(e.bind(null,r))}}function Yn(t,e,i){(t===Ye&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(As(t,0),qa(t,be,ei,!1)),pr(t,i),((Pe&2)===0||t!==Ye)&&(t===Ye&&((Pe&2)===0&&(Nr|=i),rn===4&&qa(t,be,ei,!1)),Yi(t))}function Pv(t,e,i){if((Pe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||ba(t,e),l=r?gy(t,e):xh(t,e,!0),c=r;do{if(l===0){Ss&&!r&&qa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!py(i)){l=xh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;t:{var E=t;l=Vo;var L=E.current.memoizedState.isDehydrated;if(L&&(As(E,m).flags|=256),m=xh(E,m,!1),m!==2&&m!==6){if(ph&&!L){E.errorRecoveryDisabledLanes|=c,Nr|=c,l=4;break t}c=qn,qn=l,c!==null&&(qn===null?qn=c:qn.push.apply(qn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){As(t,0),qa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:qa(r,e,ei,!Va);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=Mu+300-G(),10<l)){if(qa(r,e,ei,!Va),dr(r,0,!0)!==0)break t;qi=e,r.timeoutHandle=Fh(Bv.bind(null,r,i,qn,Tu,mh,e,ei,Nr,ys,Va,c,"Throttled",-0,0),l);break t}Bv(r,i,qn,Tu,mh,e,ei,Nr,ys,Va,c,null,-0,0)}}break}while(!0);Yi(t)}function Bv(t,e,i,r,l,c,m,E,L,W,st,gt,k,nt){t.timeoutHandle=-1;var Ot=e.subtreeFlags,Kt=(c&335544064)===c;if(gt=null,(Kt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},$n=null,wv(e,c,gt),Kt&&(Ot=gt,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Qo.bind(Ot),Kt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Mu-G():(c&4194048)===c?Lv-G():0,Ot=_M(gt,Ot),Ot!==null)){qi=c,t.cancelPendingCommit=Ot(qv.bind(null,t,e,c,i,r,l,m,E,L,W,st,gt,null,k,nt)),qa(t,c,m,!W);return}qv(t,e,c,i,r,l,m,E,L,W,st,gt)}function py(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Qn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function qa(t,e,i,r){e=Ml(t,e),e&=~yu,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-wn(l),m=1<<c;r[c]=-1,l&=~m}i!==0&&A(t,i,e)}function Au(){return(Pe&6)===0?(ko(0),!1):!0}function _h(){if(ye!==null){if(Ie===0)var t=ye.return;else t=ye,oa=Sr=null,Af(t),hs=null,Ro=0,t=ye;for(;t!==null;)sv(t.alternate,t),t=t.return;ye=null}}function As(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Fy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),qi=0,_h(),Ye=t,ye=i=ra(t.current,null),be=e,Ie=0,ti=null,Va=!1,Ss=ba(t,e),ph=!1,ys=ei=yu=Nr=Xa=rn=0,qn=Vo=null,mh=!1,da=Ml(t,e),Ol(),i}function Fv(t,e){de=null,Et.H=ru,e===fs||e===ql?(e=qm(),Ie=3):e===df?(e=qm(),Ie=4):Ie=e===Gf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ti=e,ye===null&&(rn=1,su(t,fi(e,t.current)))}function Iv(){var t=Tn.current;return t===null?!0:(be&4194048)===be?Un===null:(be&62914560)===be||(be&536870912)!==0?t===Un:!1}function Hv(){var t=Et.H;return Et.H=ru,t===null?ru:t}function Gv(){var t=Et.A;return Et.A=hy,t}function Ru(){rn=4,Va||(be&4194048)!==be&&Tn.current!==null||(Ss=!0),(Xa&134217727)===0&&(Nr&134217727)===0||Ye===null||qa(Ye,be,ei,!1)}function xh(t,e,i){var r=Pe;Pe|=2;var l=Hv(),c=Gv();(Ye!==t||be!==e)&&(Tu=null,As(t,e)),e=!1;var m=rn;t:do try{if(Ie!==0&&ye!==null){var E=ye,L=ti;switch(Ie){case 8:_h(),m=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(e=!0);var W=Ie;if(Ie=0,ti=null,Rs(t,E,L,W),i&&Ss){m=0;break t}break;default:W=Ie,Ie=0,ti=null,Rs(t,E,L,W)}}my(),m=rn;break}catch(st){Fv(t,st)}while(!0);return e&&t.shellSuspendCounter++,oa=Sr=null,Pe=r,Et.H=l,Et.A=c,ye===null&&(Ye=null,be=0,Ol()),m}function my(){for(;ye!==null;)Vv(ye)}function gy(t,e){var i=Pe;Pe|=2;var r=Hv(),l=Gv();Ye!==t||be!==e?(Tu=null,Eu=G()+500,As(t,e)):Ss=ba(t,e);t:do try{if(Ie!==0&&ye!==null){e=ye;var c=ti;e:switch(Ie){case 1:Ie=0,ti=null,Rs(t,e,c,1);break;case 2:case 9:if(Xm(c)){Ie=0,ti=null,Xv(e);break}e=function(){Ie!==2&&Ie!==9||Ye!==t||(Ie=7),Yi(t)},c.then(e,e);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Xm(c)?(Ie=0,ti=null,Xv(e)):(Ie=0,ti=null,Rs(t,e,c,7));break;case 5:var m=null;switch(ye.tag){case 26:m=ye.memoizedState;case 5:case 27:var E=ye;if(m?O_(m):E.stateNode.complete){Ie=0,ti=null;var L=E.sibling;if(L!==null)ye=L;else{var W=E.return;W!==null?(ye=W,Cu(W)):ye=null}break e}}Ie=0,ti=null,Rs(t,e,c,5);break;case 6:Ie=0,ti=null,Rs(t,e,c,6);break;case 8:_h(),rn=6;break t;default:throw Error(s(462))}}vy();break}catch(st){Fv(t,st)}while(!0);return oa=Sr=null,Et.H=r,Et.A=l,Pe=i,ye!==null?0:(Ye=null,be=0,Ol(),rn)}function vy(){for(;ye!==null&&!It();)Vv(ye)}function Vv(t){var e=av(t.alternate,t,da);t.memoizedProps=t.pendingProps,e===null?Cu(t):ye=e}function Xv(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Qg(i,e,e.pendingProps,e.type,void 0,be);break;case 11:e=Qg(i,e,e.pendingProps,e.type.render,e.ref,be);break;case 5:Af(e);var r=e;r===xn&&(_e?(Hl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Hl(r),_e=!0));default:sv(i,e),e=ye=Nm(e,da),e=av(i,e,da)}t.memoizedProps=t.pendingProps,e===null?Cu(t):ye=e}function Rs(t,e,i,r){oa=Sr=null,Af(e),hs=null,Ro=0;var l=e.return;try{if(ay(t,l,e,i,be)){rn=1,su(t,fi(i,t.current)),ye=null;return}}catch(c){if(l!==null)throw ye=l,c;rn=1,su(t,fi(i,t.current)),ye=null;return}e.flags&32768?(_e||r===1?t=!0:Ss||(be&536870912)!==0?t=!1:(Va=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),kv(e,t)):Cu(e)}function Cu(t){var e=t;do{if((e.flags&32768)!==0){kv(e,Va);return}t=e.return;var i=ly(e.alternate,e,da);if(i!==null){ye=i;return}if(e=e.sibling,e!==null){ye=e;return}ye=e=t}while(e!==null);rn===0&&(rn=5)}function kv(t,e){do{var i=uy(t.alternate,t);if(i!==null){i.flags&=32767,ye=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){ye=t;return}ye=t=i}while(t!==null);rn=6,ye=null}function qv(t,e,i,r,l,c,m,E,L,W,st,gt){t.cancelPendingCommit=null;do wu();while(en!==0);if((Pe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ye&&(ye=Ye=null,be=0),Lr=e,bi=t,qi=i,vh=l,Ov=r,_y(t,e,i,m,E,L,gt)}}function _y(t,e,i,r,l,c,m){var E=e.lanes|e.childLanes;if(gh=E,E|=$c,Dc(t,i,E,r,l,c),Es=null,(i&335544064)===i?(Ts=YS(t),r=10262):(Ts=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Ty(Tt,function(){return Eh(),null})):(t.callbackNode=null,t.callbackPriority=0),pu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=St.p,St.p=2,c=Pe,Pe|=4;try{cy(t,e,i)}finally{Pe=c,St.p=l,Et.T=r}}en=1,pu?Ms=ky(m,t.containerInfo,Ts,Sh,yh,Sy,Mh,Eh,xy):(Sh(),yh(),Mh())}function xy(t){if(en!==0){var e=bi.onRecoverableError;e(t,{componentStack:null})}}function Sy(){en===3&&(en=0,Rv(Lr,bi),en=4)}function Sh(){if(en===1){en=0;var t=bi,e=Lr,i=qi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=St.p;St.p=2;var c=Pe;Pe|=4;try{Io=vu=!1,bv(e,t,i),i=zh;var m=Mm(t.containerInfo),E=i.focusedElem,L=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&ym(E.ownerDocument.documentElement,E)){if(L!==null&&jc(E)){var W=L.start,st=L.end;if(st===void 0&&(st=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(st,E.value.length);else{var gt=E.ownerDocument||document,k=gt&&gt.defaultView||window;if(k.getSelection){var nt=k.getSelection(),Ot=E.textContent.length,Kt=Math.min(L.start,Ot),pe=L.end===void 0?Kt:Math.min(L.end,Ot);!nt.extend&&Kt>pe&&(m=pe,pe=Kt,Kt=m);var Y=Sm(E,Kt),H=Sm(E,pe);if(Y&&H&&(nt.rangeCount!==1||nt.anchorNode!==Y.node||nt.anchorOffset!==Y.offset||nt.focusNode!==H.node||nt.focusOffset!==H.offset)){var $=gt.createRange();$.setStart(Y.node,Y.offset),nt.removeAllRanges(),Kt>pe?(nt.addRange($),nt.extend(H.node,H.offset)):($.setEnd(H.node,H.offset),nt.addRange($))}}}}for(gt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var mt=gt[E];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}zs=!!Oh,zh=Oh=null}finally{Pe=c,St.p=l,Et.T=r}}t.current=e,en=2}}function yh(){if(en===2){en=0;var t=bi,e=Lr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=St.p;St.p=2;var l=Pe;Pe|=4;try{xv(t,e.alternate,e)}finally{Pe=l,St.p=r,Et.T=i}}en=3}}function Mh(){if(en===4||en===3){en=0;var t=Ms;Ms=null,he();var e=bi,i=Lr,r=qi,l=Ov,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?en=5:(en=0,Lr=bi=null,Yv(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ka=null),K(r),i=i.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Te,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=St.p,St.p=2,Et.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var L=l[E];m(L.value,{componentStack:L.stack})}}finally{Et.T=i,St.p=c}}if(l=Es,m=Ts,Ts=null,l!==null&&(Es=null,m===null&&(m=[]),t!==null))for(L=0;L<l.length;L++)i=(0,l[L])(m),i!==void 0&&t.finished.finally(i);(qi&3)!==0&&wu(),Yi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===bu?Xo++:(Xo=0,bu=e):(Xo=0,bu=null),ko(0)}}function Yv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,To(e)))}function wu(){return Ms!==null&&(Ms.skipTransition(),Ms=null),Sh(),yh(),Mh(),Eh()}function Eh(){if(en!==5)return!1;var t=bi,e=gh;gh=0;var i=K(qi),r=Et.T,l=St.p;try{St.p=32>i?32:i,Et.T=null,i=vh,vh=null;var c=bi,m=qi;if(en=0,Lr=bi=null,qi=0,(Pe&6)!==0)throw Error(s(331));var E=Pe;if(Pe|=4,Uv(c.current),Cv(c,c.current,m,i),Pe=E,ko(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Te,c)}catch{}return!0}finally{St.p=l,Et.T=r,Yv(t,e)}}function Wv(t,e,i){e=fi(i,e),e=Hf(t.stateNode,e,2),t=Pa(t,e,2),t!==null&&(pr(t,2),Yi(t))}function He(t,e,i){if(t.tag===3)Wv(t,t,i);else for(;e!==null;){if(e.tag===3){Wv(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(i,t),i=Xg(2),r=Pa(e,i,2),r!==null&&(kg(i,r,e,t),pr(r,2),Yi(r));break}}e=e.return}}function Th(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new dy;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ph=!0,l.add(i),t=yy.bind(null,t,e,i),e.then(t,t))}function yy(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ye===t&&(be&i)===i&&((rn===4||rn===3&&(be&62914560)===be&&300>G()-Mu)&&(Pe&2)===0?As(t,0):yu|=i,ys===be&&(ys=0)),Yi(t)}function jv(t,e){e===0&&(e=El()),t=vr(t,e),t!==null&&(pr(t,e),Yi(t))}function My(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),jv(t,i)}function Ey(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),jv(t,i)}function Ty(t,e){return oe(t,e)}var Cs=null,ws=null,bh=!1,Du=!1,Ah=!1,Ya=0;function Yi(t){t!==ws&&t.next===null&&(ws===null?Cs=ws=t:ws=ws.next=t),Du=!0,bh||(bh=!0,Ay())}function ko(t,e){if(!Ah&&Du){Ah=!0;do for(var i=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-wn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Jv(r,c))}else c=be,c=dr(r,r===Ye?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||ba(r,c)||(i=!0,Jv(r,c));r=r.next}while(i);Ah=!1}}function by(){Zv()}function Zv(){Du=bh=!1;var t=0;Ya!==0&&By()&&(t=Ya);for(var e=G(),i=null,r=Cs;r!==null;){var l=r.next,c=Kv(r,e);c===0?(r.next=null,i===null?Cs=l:i.next=l,l===null&&(ws=i)):(i=r,(t!==0||(c&3)!==0)&&(Du=!0)),r=l}en!==0&&en!==5||ko(t),Ya!==0&&(Ya=0)}function Kv(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-wn(c),E=1<<m,L=l[m];L===-1?((E&i)===0||(E&r)!==0)&&(l[m]=wc(E,e)):L<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ye,i=be,i=dr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Jt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||ba(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&Jt(r),K(i)){case 2:case 8:i=Yt;break;case 32:i=Tt;break;case 268435456:i=Qt;break;default:i=Tt}return r=Qv.bind(null,t),i=oe(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&Jt(r),t.callbackPriority=2,t.callbackNode=null,2}function Qv(t,e){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(wu()&&t.callbackNode!==i)return null;var r=be;return r=dr(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Pv(t,r,e),Kv(t,G()),t.callbackNode!=null&&t.callbackNode===i?Qv.bind(null,t):null)}function Jv(t,e){if(wu())return null;Pv(t,e,!0)}function Ay(){Iy(function(){(Pe&6)!==0?oe(Nt,by):Zv()})}function Rh(){if(Ya===0){var t=Er;t===0&&(t=fr,fr<<=1,(fr&261888)===0&&(fr=256)),Ya=t}return Ya}function $v(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Al(t)}function Ry(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=$v((l[Zt]||null).action),m=r.submitter;m&&(e=(e=m[Zt]||null)?$v(e.formAction):m.getAttribute("formAction"),e!==null&&(c=e,m=null));var E=new Dl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ya!==0){var L=new FormData(l,m);zf(i,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(l,m),zf(i,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var Ch=0;Ch<Jc.length;Ch++){var wh=Jc[Ch],Cy=wh.toLowerCase(),wy=wh[0].toUpperCase()+wh.slice(1);yi(Cy,"on"+wy)}yi(bm,"onAnimationEnd"),yi(Am,"onAnimationIteration"),yi(Rm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(FS,"onTransitionRun"),yi(IS,"onTransitionStart"),yi(HS,"onTransitionCancel"),yi(Cm,"onTransitionEnd"),nn("onMouseEnter",["mouseout","mouseover"]),nn("onMouseLeave",["mouseout","mouseover"]),nn("onPointerEnter",["pointerout","pointerover"]),nn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Dy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function t_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var m=r.length-1;0<=m;m--){var E=r[m],L=E.instance,W=E.currentTarget;if(E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=W;try{c(l)}catch(st){Ll(st)}l.currentTarget=null,c=L}else for(m=0;m<r.length;m++){if(E=r[m],L=E.instance,W=E.currentTarget,E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=W;try{c(l)}catch(st){Ll(st)}l.currentTarget=null,c=L}}}}function Me(t,e){var i=e[ee];i===void 0&&(i=e[ee]=new Set);var r=t+"__bubble";i.has(r)||(e_(e,t,2,!1),i.add(r))}function Dh(t,e,i){var r=0;e&&(r|=4),e_(i,t,r,e)}var Uu="_reactListening"+Math.random().toString(36).slice(2);function Uh(t){if(!t[Uu]){t[Uu]=!0,je.forEach(function(i){i!=="selectionchange"&&(Dy.has(i)||Dh(i,!1,t),Dh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Uu]||(e[Uu]=!0,Dh("selectionchange",!1,e))}}function e_(t,e,i,r){switch(k_(e)){case 2:var l=MM;break;case 8:l=EM;break;default:l=Qh}i=l.bind(null,e,i,t),l=void 0,!Fc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Nh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var E=r.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=r.return;m!==null;){var L=m.tag;if((L===3||L===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=ze(E),m===null)return;if(L=m.tag,L===5||L===6||L===26||L===27){r=c=m;continue t}E=E.parentNode}}r=r.return}em(function(){var W=c,st=Pc(i),gt=[];t:{var k=wm.get(t);if(k!==void 0){var nt=Dl,Ot=t;switch(t){case"keypress":if(Cl(i)===0)break t;case"keydown":case"keyup":nt=pS;break;case"focusin":Ot="focus",nt=Vc;break;case"focusout":Ot="blur",nt=Vc;break;case"beforeblur":case"afterblur":nt=Vc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=xS;break;case bm:case Am:case Rm:nt=rS;break;case Cm:nt=yS;break;case"scroll":case"scrollend":nt=tS;break;case"wheel":nt=ES;break;case"copy":case"cut":case"paste":nt=oS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=sm;break;case"submit":nt=vS;break;case"toggle":case"beforetoggle":nt=bS}var Kt=(e&4)!==0,pe=!Kt&&(t==="scroll"||t==="scrollend"),Y=Kt?k!==null?k+"Capture":null:k;Kt=[];for(var H=W,$;H!==null;){var mt=H;if($=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||$===null||Y===null||(mt=ho(H,Y),mt!=null&&Kt.push(Yo(H,mt,$))),pe)break;H=H.return}0<Kt.length&&(k=new nt(k,Ot,null,i,st),gt.push({event:k,listeners:Kt}))}}if((e&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",nt&&i!==zc&&(Ot=i.relatedTarget||i.fromElement)&&(ze(Ot)||Ot[re]))break t;(k||nt)&&(Ot=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,k?(nt=i.relatedTarget||i.toElement,k=W,nt=nt?ze(nt):null,nt!==null&&(pe=f(nt),Kt=nt.tag,nt!==pe||Kt!==5&&Kt!==27&&Kt!==6)&&(nt=null)):(k=null,nt=W),k!==nt&&(Kt=am,mt="onMouseLeave",Y="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=sm,mt="onPointerLeave",Y="onPointerEnter",H="pointer"),pe=k==null?Ot:pn(k),$=nt==null?Ot:pn(nt),Ot=new Kt(mt,H+"leave",k,i,st),Ot.target=pe,Ot.relatedTarget=$,mt=null,ze(st)===W&&(Kt=new Kt(Y,H+"enter",nt,i,st),Kt.target=$,Kt.relatedTarget=pe,mt=Kt),pe=mt,Kt=k&&nt?B(k,nt,Uy):null,k!==null&&n_(gt,Ot,k,Kt,!1),nt!==null&&pe!==null&&n_(gt,pe,nt,Kt,!0)))}t:{if(k=W?pn(W):window,nt=k.nodeName&&k.nodeName.toLowerCase(),nt==="select"||nt==="input"&&k.type==="file")var qt=pm;else if(hm(k))if(mm)qt=zS;else{qt=LS;var Ae=NS}else nt=k.nodeName,!nt||nt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?W&&Oc(W.elementType)&&(qt=pm):qt=OS;if(qt&&(qt=qt(t,W))){dm(gt,qt,i,st);break t}Ae&&Ae(t,k,W)}switch(Ae=W?pn(W):window,t){case"focusin":(hm(Ae)||Ae.contentEditable==="true")&&(is=Ae,Zc=W,yo=null);break;case"focusout":yo=Zc=is=null;break;case"mousedown":Kc=!0;break;case"contextmenu":case"mouseup":case"dragend":Kc=!1,Em(gt,i,st);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":Em(gt,i,st)}var te;if(kc)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else ns?cm(t,i)&&(ue="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ue="onCompositionStart");ue&&(om&&i.locale!=="ko"&&(ns||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&ns&&(te=nm()):(Ra=st,Ic="value"in Ra?Ra.value:Ra.textContent,ns=!0)),Ae=Nu(W,ue),0<Ae.length&&(ue=new rm(ue,t,null,i,st),gt.push({event:ue,listeners:Ae}),te?ue.data=te:(te=fm(i),te!==null&&(ue.data=te)))),(te=RS?CS(t,i):wS(t,i))&&(ue=Nu(W,"onBeforeInput"),0<ue.length&&(Ae=new rm("onBeforeInput","beforeinput",null,i,st),gt.push({event:Ae,listeners:ue}),Ae.data=te)),Ry(gt,t,W,i,st)}t_(gt,e)})}function Yo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Nu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=ho(t,i),l!=null&&r.unshift(Yo(t,l,c)),l=ho(t,e),l!=null&&r.push(Yo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function Uy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function n_(t,e,i,r,l){for(var c=e._reactName,m=[];i!==null&&i!==r;){var E=i,L=E.alternate,W=E.stateNode;if(E=E.tag,L!==null&&L===r)break;E!==5&&E!==26&&E!==27||W===null||(L=W,l?(W=ho(i,c),W!=null&&m.unshift(Yo(i,W,L))):l||(W=ho(i,c),W!=null&&m.push(Yo(i,W,L)))),i=i.return}m.length!==0&&t.push({event:e,listeners:m})}var Ny=/\r\n?/g,Ly=/\u0000|\uFFFD/g;function i_(t){return(typeof t=="string"?t:""+t).replace(Ny,`
`).replace(Ly,"")}function a_(t,e){return e=i_(e),i_(t)===e}function Ge(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||$r(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&$r(t,""+r);else return;break;case"className":bl(t,"class",r);break;case"tabIndex":bl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":bl(t,i,r);break;case"style":$p(t,r,c);return;case"data":if(e!=="object"){bl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ge(t,e,"name",l.name,l,null),Ge(t,e,"formEncType",l.formEncType,l,null),Ge(t,e,"formMethod",l.formMethod,l,null),Ge(t,e,"formTarget",l.formTarget,l,null)):(Ge(t,e,"encType",l.encType,l,null),Ge(t,e,"method",l.method,l,null),Ge(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Pi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Al(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Tl(t,"popover",r);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Tl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Jx.get(i)||i,Tl(t,i,r);else return}Le=!0}function Lh(t,e,i,r,l,c){switch(i){case"style":$p(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")$r(t,r);else if(typeof r=="number"||typeof r=="bigint")$r(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Zt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Le=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Tl(t,i,r)}return}Le=!0}function Rn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var m=i[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,c,m,i,null)}}l&&Ge(t,e,"srcSet",i.srcSet,i,null),r&&Ge(t,e,"src",i.src,i,null);return;case"input":Me("invalid",t);var E=c=m=l=null,L=null,W=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":m=st;break;case"checked":L=st;break;case"defaultChecked":W=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,e));break;default:Ge(t,e,r,st,i,null)}}Zp(t,c,E,L,W,m,l,!1);return;case"select":Me("invalid",t),r=m=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":r=E;default:Ge(t,e,l,E,i,null)}e=c,i=m,t.multiple=!!r,e!=null?Jr(t,!!r,e,!1):i!=null&&Jr(t,!!r,i,!0);return;case"textarea":Me("invalid",t),c=l=r=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ge(t,e,m,E,i,null)}Qp(t,r,l,c);return;case"option":for(L in i)if(i.hasOwnProperty(L)&&(r=i[L],r!=null))switch(L){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,e,L,r,i,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)Me(qo[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in i)if(i.hasOwnProperty(W)&&(r=i[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,W,r,i,null)}return;default:if(Oc(e)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&Lh(t,e,st,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ge(t,e,E,r,i,null))}var Oy={};function zy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,L=null,W=null,st=null;for(nt in i){var gt=i[nt];if(i.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":L=gt;default:r.hasOwnProperty(nt)||Ge(t,e,nt,null,r,gt)}}for(var k in r){var nt=r[k];if(gt=i[k],r.hasOwnProperty(k)&&(nt!=null||gt!=null))switch(k){case"type":nt!==gt&&(Le=!0),c=nt;break;case"name":nt!==gt&&(Le=!0),l=nt;break;case"checked":nt!==gt&&(Le=!0),W=nt;break;case"defaultChecked":nt!==gt&&(Le=!0),st=nt;break;case"value":nt!==gt&&(Le=!0),m=nt;break;case"defaultValue":nt!==gt&&(Le=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,e));break;default:nt!==gt&&Ge(t,e,k,nt,r,gt)}}Nc(t,m,E,L,W,st,c,l);return;case"select":nt=m=E=k=null;for(c in i)if(L=i[c],i.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":nt=L;default:r.hasOwnProperty(c)||Ge(t,e,c,null,r,L)}for(l in r)if(c=r[l],L=i[l],r.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(Le=!0),k=c;break;case"defaultValue":c!==L&&(Le=!0),E=c;break;case"multiple":c!==L&&(Le=!0),m=c;default:c!==L&&Ge(t,e,l,c,r,L)}e=E,i=m,r=nt,k!=null?Jr(t,!!i,k,!1):!!r!=!!i&&(e!=null?Jr(t,!!i,e,!0):Jr(t,!!i,i?[]:"",!1));return;case"textarea":nt=k=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ge(t,e,E,null,r,l)}for(m in r)if(l=r[m],c=i[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(Le=!0),k=l;break;case"defaultValue":l!==c&&(Le=!0),nt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ge(t,e,m,l,r,c)}Kp(t,k,nt);return;case"option":for(var Ot in i)if(k=i[Ot],i.hasOwnProperty(Ot)&&k!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ge(t,e,Ot,null,r,k)}for(L in r)if(k=r[L],nt=i[L],r.hasOwnProperty(L)&&k!==nt&&(k!=null||nt!=null))switch(L){case"selected":k!==nt&&(Le=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ge(t,e,L,k,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in i)k=i[Kt],i.hasOwnProperty(Kt)&&k!=null&&!r.hasOwnProperty(Kt)&&Ge(t,e,Kt,null,r,k);for(W in r)if(k=r[W],nt=i[W],r.hasOwnProperty(W)&&k!==nt&&(k!=null||nt!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(s(137,e));break;default:Ge(t,e,W,k,r,nt)}return;default:if(Oc(e)){for(var pe in i)k=i[pe],i.hasOwnProperty(pe)&&k!==void 0&&!r.hasOwnProperty(pe)&&Lh(t,e,pe,void 0,r,k);for(st in r)k=r[st],nt=i[st],!r.hasOwnProperty(st)||k===nt||k===void 0&&nt===void 0||Lh(t,e,st,k,r,nt);return}}for(var Y in i)k=i[Y],i.hasOwnProperty(Y)&&k!=null&&!r.hasOwnProperty(Y)&&Ge(t,e,Y,null,r,k);for(gt in r)k=r[gt],nt=i[gt],!r.hasOwnProperty(gt)||k===nt||k==null&&nt==null||Ge(t,e,gt,k,r,nt)}function r_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Py(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&r_(m)){for(m=0,E=l.responseEnd,r+=1;r<i.length;r++){var L=i[r],W=L.startTime;if(W>E)break;var st=L.transferSize,gt=L.initiatorType;st&&r_(gt)&&(L=L.responseEnd,m+=st*(L<E?1:(E-W)/(L-W)))}if(--r,e+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Oh=null,zh=null;function Wo(t){return t.nodeType===9?t:t.ownerDocument}function s_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function o_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function l_(t,e,i,r){return i=Wo(i).createElement(t),i[Ut]=r,i[Zt]=e,Rn(i,t,e),Ne(i),i}function Ph(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bh=null;function By(){var t=window.event;return t&&t.type==="popstate"?t===Bh?!1:(Bh=t,!0):(Bh=null,!1)}var Fh=typeof setTimeout=="function"?setTimeout:void 0,Fy=typeof clearTimeout=="function"?clearTimeout:void 0,u_=typeof Promise=="function"?Promise:void 0,c_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Fh,Iy=typeof queueMicrotask=="function"?queueMicrotask:typeof u_<"u"?function(t){return u_.resolve(null).then(t).catch(Hy)}:Fh;function Hy(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function f_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ps(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Yh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Yh(i);for(var c=i.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[Oe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=m}}else i==="body"&&Yh(t.ownerDocument.body);i=l}while(i);Ps(e)}function h_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function d_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function p_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Gy(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Ih(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Gy(e,i,t)}function Vy(t){return t.documentElement.clientHeight}function Xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function ky(t,e,i,r,l,c,m,E,L){var W=e.nodeType===9?e:e.ownerDocument;try{var st=W.startViewTransition({update:function(){var k=W.defaultView,nt=k.navigation&&k.navigation.transition,Ot=W.fonts.status;r();var Kt=[];if(Ot==="loaded"&&(Vy(W),W.fonts.status==="loading"&&Kt.push(W.fonts.ready)),Ot=Kt.length,t!==null)for(var pe=t.suspenseyImages,Y=0,H=0;H<pe.length;H++){var $=pe[H];if(!$.complete){var mt=$.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<k.innerHeight&&mt.left<k.innerWidth){if(Y+=z_($),Y>zu){Kt.length=Ot;break}$=new Promise(Xy.bind($)),Kt.push($)}}}if(0<Kt.length)return k=Promise.race([Promise.all(Kt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(nt?Promise.allSettled([nt.finished,k]):k).then(c,c);if(l(),nt)return nt.finished.then(c,c);c()},types:i});W.__reactViewTransition=st;var gt=[];return st.ready.then(function(){for(var k=W.documentElement.getAnimations({subtree:!0}),nt=0;nt<k.length;nt++){var Ot=k[nt],Kt=Ot.effect,pe=Kt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){gt.push(Ot),Ot=Kt.getKeyframes();for(var Y=pe=void 0,H=!0,$=0;$<Ot.length;$++){var mt=Ot[$],qt=mt.width;if(pe===void 0)pe=qt;else if(pe!==qt){H=!1;break}if(qt=mt.height,Y===void 0)Y=qt;else if(Y!==qt){H=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}H&&pe!==void 0&&Y!==void 0&&(Kt.setKeyframes(Ot),H=getComputedStyle(Kt.target,Kt.pseudoElement),H.width!==pe||H.height!==Y)&&(H=Ot[0],H.width=pe,H.height=Y,H=Ot[Ot.length-1],H.width=pe,H.height=Y,Kt.setKeyframes(Ot))}}m()},function(k){W.__reactViewTransition===st&&(W.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&L(k)}finally{r(),l(),m()}}),st.finished.finally(function(){for(var k=0;k<gt.length;k++)gt[k].cancel();W.__reactViewTransition===st&&(W.__reactViewTransition=null),E()}),st}catch{return r(),l(),m(),null}}function Or(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Or.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Or.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function m_(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(v_(c,t,e,i)===-1){var m=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(L){m.removeEventListener(t,e,i),typeof e=="function"?e.call(this,L):e.handleEvent(L)}),r!==null&&(l=m.removeEventListener.bind(m,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,qy,t,E,r)}this._eventListeners=c}};function qy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ii.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=v_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ds(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Yy,t,i,l),r.splice(e,1),c!==null&&c()}};function Yy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function g_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function v_(t,e,i,r){if(t.length===0)return-1;r=g_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&g_(c.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var e=S(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ii.prototype.focus=function(t){p(this._fragmentFiber.child,!0,__,t,void 0,void 0)};function __(t,e){return t.tag===6?!1:(t=y(t),aM(t,e))}ii.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,Hh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!__(e[i],t);i--);};function Hh(t,e){return e.push(t),!1}ii.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=Wo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Wy,t,void 0,void 0))};function Wy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,jy,t,void 0,void 0)};function jy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,Zy,t,void 0,void 0);for(var i=e=0;i<Ai.length;i++){var r=Ai[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ai[e++]=r}Ai.length=e}};function Zy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ai=[],Gh=!1;function Ky(t,e,i){Ai.push({fragmentInstance:t,observer:e,instance:i}),Gh||(Gh=!0,rM(function(){Gh=!1;var r=Ai;Ai=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Qy,t,void 0,void 0),t};function Qy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var e=S(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var e=S(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Hh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),L=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jy(t,e,i,r,l){var c=ze(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=S(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,I),e===null?e=!1:(p(e,!0,P,c,i),c=x,x=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,I),e===null?e=!1:(p(e,!0,D,c,r),c=x,z=x=null,e=c!==null)),e):!1}function x_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,Hh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),x_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),x_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function $y(t,e){return t=y(t),S_(t,e),!1}function S_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function y_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var m=0,E=0;E<Ai.length;E++){var L=Ai[E];(L.fragmentInstance!==e||L.observer!==c||L.instance!==t)&&(Ai[m++]=L)}Ai.length=m,c.observe(t)}),S_(t,e))}function tM(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ky(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Vh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Vh(i),ne(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function eM(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Oe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function nM(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=gi(t.nextSibling),t===null))return null;return t}function M_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=gi(t.nextSibling),t===null))return null;return t}function Xh(t){return t.data==="$?"||t.data==="$~"}function kh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iM(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var qh=null;function E_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return gi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function T_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function aM(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function rM(t){c_(function(){c_(function(e){return t(e)})})}function b_(t,e,i){switch(e=Wo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function A_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ge(t,e,r,null,Oy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Pi&&(t.onclick=null),ne(t)}function Yh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ne(t)}var vi=new Map,R_=new Set;function jo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var pa=St.d;St.d={f:sM,r:oM,D:lM,C:uM,L:cM,m:fM,X:dM,S:hM,M:pM};function sM(){var t=pa.f(),e=Au();return t||e}function oM(t){var e=ve(t);e!==null&&e.tag===5&&e.type==="form"?wg(e):pa.r(t)}var Us=typeof document>"u"?null:document;function C_(t,e,i){var r=Us;if(r&&typeof e=="string"&&e){var l=ui(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),R_.has(l)||(R_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Rn(e,"link",t),Ne(e),r.head.appendChild(e)))}}function lM(t){pa.D(t),C_("dns-prefetch",t,null)}function uM(t,e){pa.C(t,e),C_("preconnect",t,e)}function cM(t,e,i){pa.L(t,e,i);var r=Us;if(r&&t&&e){var l='link[rel="preload"][as="'+ui(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ui(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ui(i.imageSizes)+'"]')):l+='[href="'+ui(t)+'"]';var c=l;switch(e){case"style":c=Ns(t);break;case"script":c=Ls(t)}if(!(vi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),vi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Zo(c))||e==="script"&&r.querySelector(Ko(c))))){var m=r.createElement("link");Rn(m,"link",t),e==="style"&&(m[Ue]=!0,m.onload=m.onerror=function(){Aa(m)}),Ne(m),r.head.appendChild(m)}}}function fM(t,e){pa.m(t,e);var i=Us;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+ui(r)+'"][href="'+ui(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ls(t)}if(!vi.has(c)&&(t=O({rel:"modulepreload",href:t},e),vi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Ko(c)))return}r=i.createElement("link"),Rn(r,"link",t),Ne(r),i.head.appendChild(r)}}}function hM(t,e,i){pa.S(t,e,i);var r=Us;if(r&&t){var l=Zn(r).hoistableStyles,c=Ns(t);e=e||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=r.querySelector(Zo(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=vi.get(c))&&Wh(t,i);var L=m=r.createElement("link");Ne(L),Rn(L,"link",t),L._p=new Promise(function(W,st){L.onload=W,L.onerror=st}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Lu(m,e,r)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function dM(t,e){pa.X(t,e);var i=Us;if(i&&t){var r=Zn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Ko(l)),c||(t=O({src:t,async:!0},e),(e=vi.get(l))&&jh(t,e),c=i.createElement("script"),Ne(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function pM(t,e){pa.M(t,e);var i=Us;if(i&&t){var r=Zn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Ko(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=vi.get(l))&&jh(t,e),c=i.createElement("script"),Ne(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function w_(t,e,i,r){var l=(l=se.current)?jo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ns(i.href),e=Zn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ns(i.href);var c=Zn(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(Zo(t)))?c._p||(m.instance=c,m.state.loading=5):(c=vi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},vi.set(t,c)),mM(l,t,c,m.state))),e&&r===null)throw Error(s(528,""));return m}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ls(i),e=Zn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+ui(t)+'"'}function Zo(t){return'link[rel="stylesheet"]['+t+"]"}function D_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function mM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Ue]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Ue]=!0,e.onload=e.onerror=Aa.bind(null,e),Rn(e,"link",i),Ne(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ls(t){return'[src="'+ui(t)+'"]'}function Ko(t){return"script[async]"+t}function U_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+ui(i.href)+'"]');if(r)return e.instance=r,Ne(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ne(r),Rn(r,"style",l),Lu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ns(i.href);var c=t.querySelector(Zo(l));if(c)return e.state.loading|=4,e.instance=c,Ne(c),c;r=D_(i),(l=vi.get(l))&&Wh(r,l),c=(t.ownerDocument||t).createElement("link"),Ne(c);var m=c;return m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Rn(c,"link",r),e.state.loading|=4,Lu(c,i.precedence,t),e.instance=c;case"script":return c=Ls(i.src),(l=t.querySelector(Ko(c)))?(e.instance=l,Ne(l),l):(r=i,(l=vi.get(c))&&(r=O({},i),jh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ne(l),Rn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Lu(r,i.precedence,t));return e.instance}function Lu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var E=r[m];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Wh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function jh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Ou=null;function N_(t,e,i){if(Ou===null){var r=new Map,l=Ou=new Map;l.set(i,r)}else l=Ou,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Oe]||c[Ut]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(e)||"";m=t+m;var E=r.get(m);E?E.push(c):r.set(m,[c])}}return r}function Zh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function gM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function L_(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function O_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function z_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function P_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=z_(e),t.suspenseyImages.push(e)),t=xM.bind(t),e.decode().then(t,t))}function vM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ns(r.href),c=e.querySelector(Zo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Qo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Ne(c);return}c=e.ownerDocument||e,r=D_(r),(l=vi.get(l))&&Wh(r,l),c=c.createElement("link"),Ne(c);var m=c;m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Rn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Qo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var zu=0;function _M(t,e){return t.stylesheets&&t.count===0&&Bu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Bu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&zu===0&&(zu=62500*Py());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Bu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>zu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function B_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Bu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Qo(){this.count--,B_(this)}function xM(){this.imgCount--,B_(this)}var Pu=null;function Bu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Pu=new Map,e.forEach(SM,t),Pu=null,Qo.call(t))}function SM(t,e){if(!(e.state.loading&4)){var i=Pu.get(t);if(i)var r=i.get(null);else{i=new Map,Pu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),r=m)}r&&i.set(null,r)}l=e.instance,m=l.getAttribute("data-precedence"),c=i.get(m)||r,c===r&&i.set(null,l),i.set(m,l),this.count++,r=Qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Os={$$typeof:ct,Provider:null,Consumer:null,_currentValue:U,_currentValue2:U,_threadCount:0};function yM(t,e,i,r,l,c,m,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function F_(t,e,i,r,l,c,m,E,L,W,st,gt){return t=new yM(t,e,i,m,L,W,st,gt,E),e=1,c===!0&&(e|=24),c=Vn(3,null,null,e),t.current=c,c.stateNode=t,e=cf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},pf(c),t}function I_(t){return t?(t=ss,t):ss}function H_(t,e,i,r,l,c){l=I_(l),r.context===null?r.context=l:r.pendingContext=l,r=za(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Pa(t,r,e),i!==null&&(Yn(i,t,e),Co(i,t,e))}function G_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Kh(t,e){G_(t,e),(t=t.alternate)&&G_(t,e)}function V_(t){if(t.tag===13||t.tag===31){var e=vr(t,67108864);e!==null&&Yn(e,t,67108864),Kh(t,67108864)}}function X_(t){if(t.tag===13||t.tag===31){var e=ni();e=ut(e);var i=vr(t,e);i!==null&&Yn(i,t,e),Kh(t,e)}}var zs=!0;function MM(t,e,i,r){var l=Et.T;Et.T=null;var c=St.p;try{St.p=2,Qh(t,e,i,r)}finally{St.p=c,Et.T=l}}function EM(t,e,i,r){var l=Et.T;Et.T=null;var c=St.p;try{St.p=8,Qh(t,e,i,r)}finally{St.p=c,Et.T=l}}function Qh(t,e,i,r){if(zs){var l=Jh(r);if(l===null)Nh(t,e,r,Fu,i),q_(t,r);else if(bM(l,t,e,i,r))r.stopPropagation();else if(q_(t,r),e&4&&-1<TM.indexOf(t)){for(;l!==null;){var c=ve(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=li(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var L=1<<31-wn(m);E.entanglements[1]|=L,m&=~L}Yi(c),(Pe&6)===0&&(Eu=G()+500,ko(0))}}break;case 31:case 13:E=vr(c,2),E!==null&&Yn(E,c,2),Au(),Kh(c,2)}if(c=Jh(r),c===null&&Nh(t,e,r,Fu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Nh(t,e,r,null,i)}}function Jh(t){return t=Pc(t),$h(t)}var Fu=null;function $h(t){if(Fu=null,t=ze(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Fu=t,null}function k_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case Nt:return 2;case Yt:return 8;case Tt:case _t:return 32;case Qt:return 268435456;default:return 32}default:return 32}}var td=!1,ja=null,Za=null,Ka=null,Jo=new Map,$o=new Map,Qa=[],TM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function q_(t,e){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ka=null;break;case"pointerover":case"pointerout":Jo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(e.pointerId)}}function tl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=ve(e),e!==null&&V_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function bM(t,e,i,r,l){switch(e){case"focusin":return ja=tl(ja,t,e,i,r,l),!0;case"dragenter":return Za=tl(Za,t,e,i,r,l),!0;case"mouseover":return Ka=tl(Ka,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Jo.set(c,tl(Jo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,$o.set(c,tl($o.get(c)||null,t,e,i,r,l)),!0}return!1}function Y_(t){var e=ze(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,Ht(t.priority,function(){X_(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,Ht(t.priority,function(){X_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Iu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Jh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);zc=r,i.target.dispatchEvent(r),zc=null}else return e=ve(i),e!==null&&V_(e),t.blockedOn=i,!1;e.shift()}return!0}function W_(t,e,i){Iu(t)&&i.delete(e)}function AM(){td=!1,ja!==null&&Iu(ja)&&(ja=null),Za!==null&&Iu(Za)&&(Za=null),Ka!==null&&Iu(Ka)&&(Ka=null),Jo.forEach(W_),$o.forEach(W_)}function Hu(t,e){t.blockedOn===e&&(t.blockedOn=null,td||(td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,AM)))}var Gu=null;function j_(t){Gu!==t&&(Gu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Gu===t&&(Gu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if($h(r||i)===null)continue;break}var c=ve(i);c!==null&&(t.splice(e,3),e-=3,zf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ps(t){function e(L){return Hu(L,t)}ja!==null&&Hu(ja,t),Za!==null&&Hu(Za,t),Ka!==null&&Hu(Ka,t),Jo.forEach(e),$o.forEach(e);for(var i=0;i<Qa.length;i++){var r=Qa[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Qa.length&&(i=Qa[0],i.blockedOn===null);)Y_(i),i.blockedOn===null&&Qa.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],m=l[Zt]||null;if(typeof c=="function")m||j_(i);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Zt]||null)E=m.formAction;else if($h(l)!==null)continue}else E=m.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),j_(i)}}}function Z_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function ed(t){this._internalRoot=t}Vu.prototype.render=ed.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ni();H_(i,r,t,e,null,null)},Vu.prototype.unmount=ed.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;H_(t.current,2,null,t,null,null),Au(),e[re]=null}};function Vu(t){this._internalRoot=t}Vu.prototype.unstable_scheduleHydration=function(t){if(t){var e=bt();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Qa.length&&e!==0&&e<Qa[i].priority;i++);Qa.splice(i,0,t),i===0&&Y_(t)}};var K_=n.version;if(K_!=="19.3.1")throw Error(s(527,K_,"19.3.1"));St.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var RM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Te=Xu.inject(RM),tn=Xu}catch{}}return nl.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Ig,c=Hg,m=Gg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=F_(t,1,!1,null,null,i,r,null,l,c,m,Z_),t[re]=e.current,Uh(t),new ed(e)},nl.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Ig,m=Hg,E=Gg,L=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(L=i.formState)),e=F_(t,1,!0,e,i??null,r,l,L,c,m,E,Z_),e.context=I_(null),i=e.current,r=ni(),r=ut(r),l=za(r),l.callback=null,Pa(i,l,r),i=r,e.current.lanes=i,pr(e,i),Yi(e),t[re]=e.current,Uh(t),new Vu(e)},nl.version="19.3.1",nl}var s0;function BM(){if(s0)return ad.exports;s0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),ad.exports=PM(),ad.exports}var FM=BM();function gl(){const o=Je.useRef(null);return{ref:o,onPointerMove:a=>{const s=o.current;if(!s)return;const u=s.getBoundingClientRect();s.style.setProperty("--mx",`${(a.clientX-u.left)/u.width*100}%`),s.style.setProperty("--my",`${(a.clientY-u.top)/u.height*100}%`)}}}const Qi=(...o)=>o.filter(Boolean).join(" "),Mc={Target:()=>tt.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[tt.jsx("rect",{x:"6.5",y:"6.5",width:"11",height:"11",rx:"2.5",fill:"none",stroke:"currentColor",strokeWidth:"1.8"}),tt.jsx("path",{d:"M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]}),Search:()=>tt.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[tt.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),tt.jsx("path",{d:"M15.5 15.5 20.5 20.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),Check:()=>tt.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:tt.jsx("path",{d:"M5 12.5 10 17.5 19.5 7",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})}),Rings:()=>tt.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[tt.jsx("circle",{cx:"12",cy:"12",r:"9",fill:"none",stroke:"currentColor",strokeWidth:"1.4"}),tt.jsx("circle",{cx:"12",cy:"12",r:"5",fill:"none",stroke:"currentColor",strokeWidth:"1.4"})]})};function ld({variant:o="primary",className:n,children:a,...s}){const u=gl();return tt.jsxs("button",{...s,...u,className:Qi("pill",`pill--${o}`,n),children:[tt.jsx("span",{className:"pill__sheen","aria-hidden":"true"}),tt.jsx("span",{className:"pill__label",children:a})]})}function IM({icon:o,children:n,className:a,...s}){const u=gl();return tt.jsxs("button",{...s,...u,className:Qi("pill","pill--icon",a),children:[tt.jsx("span",{className:"pill__sheen","aria-hidden":"true"}),tt.jsx("span",{className:"pill__bubble",children:o}),tt.jsx("span",{className:"pill__label",children:n})]})}function o0({className:o,...n}){const a=gl();return tt.jsxs("label",{...a,className:Qi("pill","pill--field",o),children:[tt.jsx("span",{className:"pill__sheen","aria-hidden":"true"}),tt.jsx("span",{className:"pill__well",children:tt.jsx("input",{...n,className:"pill__input"})}),tt.jsx("span",{className:"pill__trail","aria-hidden":"true",children:tt.jsx(Mc.Search,{})})]})}function l0({checked:o,onChange:n,children:a,className:s}){const u=gl();return tt.jsxs("button",{...u,type:"button",role:"checkbox","aria-checked":o,onClick:()=>n(!o),className:Qi("pill","pill--select",o&&"is-on",s),children:[tt.jsx("span",{className:"pill__sheen","aria-hidden":"true"}),tt.jsx("span",{className:"pill__label",children:a}),tt.jsx("span",{className:"pill__check",children:o&&tt.jsx(Mc.Check,{})})]})}function u0({checked:o,onChange:n,children:a,className:s,size:u}){const f=gl();return tt.jsxs("button",{...f,type:"button",role:"switch","aria-checked":o,onClick:()=>n(!o),className:Qi("pill","pill--switch",o&&"is-on",u==="sm"&&"pill--sm",s),children:[tt.jsx("span",{className:"pill__sheen","aria-hidden":"true"}),tt.jsx("span",{className:"pill__label",children:a}),tt.jsx("span",{className:"pill__track",children:tt.jsx("span",{className:"pill__knob"})})]})}function ku({children:o,className:n,style:a,glass:s}){return tt.jsx("section",{className:Qi("frost",n),style:a,"data-glass":s,children:o})}function HM({name:o,a:n,b:a,selected:s,onSelect:u}){return tt.jsxs("button",{type:"button",className:Qi("swatch",s&&"is-selected"),style:{"--a":n,"--b":a},"aria-pressed":s,onClick:u,children:[tt.jsx("span",{className:"swatch__fill"}),tt.jsx("span",{className:"swatch__label",children:o})]})}function GM({values:o,value:n,onChange:a,unit:s,sub:u}){return tt.jsx("div",{className:"stepper",role:"radiogroup",children:o.map((f,h)=>tt.jsxs("div",{className:"stepper__cell",children:[h>0&&tt.jsx("span",{className:"stepper__line","aria-hidden":"true"}),tt.jsxs("button",{type:"button",role:"radio","aria-checked":f===n,className:Qi("stepper__value",f===n&&"is-active"),onClick:()=>a(f),children:[tt.jsxs("b",{children:[f,s]}),u&&tt.jsx("small",{children:u(f)})]})]},f))})}function c0({active:o,onClick:n,children:a,label:s}){return tt.jsxs("button",{type:"button",className:Qi("circle-chip",o&&"is-active"),"aria-pressed":o,onClick:n,children:[tt.jsx("span",{className:"circle-chip__disc",children:a}),tt.jsx("small",{children:s})]})}function VM({active:o,onClick:n,value:a,unit:s}){return tt.jsxs("button",{type:"button",className:Qi("hex-chip",o&&"is-active"),"aria-pressed":o,onClick:n,"aria-label":`${a}${s}`,children:[tt.jsx("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:tt.jsx("path",{d:"M50 5 89 27.5v45L50 95 11 72.5v-45Z"})}),tt.jsx("span",{children:a})]})}function ud({src:o,value:n,label:a}){return tt.jsxs("figure",{className:"poker",children:[tt.jsx("img",{src:o,alt:`${a}: ${n}`,width:140,height:131}),tt.jsx("figcaption",{children:a})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Op="180",XM=0,f0=1,kM=2,dx=1,qM=2,Sa=3,ur=0,Gn=1,ji=2,or=0,eo=1,h0=2,d0=3,p0=4,YM=5,Xr=100,WM=101,jM=102,ZM=103,KM=104,QM=200,JM=201,$M=202,tE=203,Xd=204,kd=205,eE=206,nE=207,iE=208,aE=209,rE=210,sE=211,oE=212,lE=213,uE=214,qd=0,Yd=1,Wd=2,io=3,jd=4,Zd=5,Kd=6,Qd=7,px=0,cE=1,fE=2,lr=0,hE=1,dE=2,pE=3,mE=4,gE=5,vE=6,_E=7,mx=300,ao=301,ro=302,Jd=303,$d=304,Ac=306,tp=1e3,qr=1001,ep=1002,Ni=1003,xE=1004,qu=1005,Zi=1006,cd=1007,Yr=1008,Ea=1009,gx=1010,vx=1011,cl=1012,zp=1013,Zr=1014,ya=1015,vl=1016,Pp=1017,Bp=1018,fl=1020,_x=35902,xx=35899,Sx=1021,yx=1022,Ui=1023,hl=1026,dl=1027,Mx=1028,Fp=1029,Ex=1030,Ip=1031,Hp=1033,vc=33776,_c=33777,xc=33778,Sc=33779,np=35840,ip=35841,ap=35842,rp=35843,sp=36196,op=37492,lp=37496,up=37808,cp=37809,fp=37810,hp=37811,dp=37812,pp=37813,mp=37814,gp=37815,vp=37816,_p=37817,xp=37818,Sp=37819,yp=37820,Mp=37821,Ep=36492,Tp=36494,bp=36495,Ap=36283,Rp=36284,Cp=36285,wp=36286,SE=3200,yE=3201,ME=0,EE=1,rr="",xi="srgb",Kr="srgb-linear",Ec="linear",qe="srgb",Bs=7680,m0=519,TE=512,bE=513,AE=514,Tx=515,RE=516,CE=517,wE=518,DE=519,g0=35044,v0="300 es",Ki=2e3,Tc=2001;class oo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _0=1234567;const ll=Math.PI/180,pl=180/Math.PI;function lo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[n&255]+Nn[n>>8&255]+"-"+Nn[n>>16&15|64]+Nn[n>>24&255]+"-"+Nn[a&63|128]+Nn[a>>8&255]+"-"+Nn[a>>16&255]+Nn[a>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Re(o,n,a){return Math.max(n,Math.min(a,o))}function Gp(o,n){return(o%n+n)%n}function UE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function NE(o,n,a){return o!==n?(a-o)/(n-o):0}function ul(o,n,a){return(1-a)*o+a*n}function LE(o,n,a,s){return ul(o,n,1-Math.exp(-a*s))}function OE(o,n=1){return n-Math.abs(Gp(o,n*2)-n)}function zE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function PE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function BE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function FE(o,n){return o+Math.random()*(n-o)}function IE(o){return o*(.5-Math.random())}function HE(o){o!==void 0&&(_0=o);let n=_0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function GE(o){return o*ll}function VE(o){return o*pl}function XE(o){return(o&o-1)===0&&o!==0}function kE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function qE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function YE(o,n,a,s,u){const f=Math.cos,h=Math.sin,d=f(a/2),v=h(a/2),g=f((n+s)/2),_=h((n+s)/2),p=f((n-s)/2),S=h((n-s)/2),M=f((s-n)/2),b=h((s-n)/2);switch(u){case"XYX":o.set(d*_,v*p,v*S,d*g);break;case"YZY":o.set(v*S,d*_,v*p,d*g);break;case"ZXZ":o.set(v*p,v*S,d*_,d*g);break;case"XZX":o.set(d*_,v*b,v*M,d*g);break;case"YXY":o.set(v*M,d*_,v*b,d*g);break;case"ZYZ":o.set(v*b,v*M,d*_,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function $s(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function In(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const x0={DEG2RAD:ll,RAD2DEG:pl,generateUUID:lo,clamp:Re,euclideanModulo:Gp,mapLinear:UE,inverseLerp:NE,lerp:ul,damp:LE,pingpong:OE,smoothstep:zE,smootherstep:PE,randInt:BE,randFloat:FE,randFloatSpread:IE,seededRandom:HE,degToRad:GE,radToDeg:VE,isPowerOfTwo:XE,ceilPowerOfTwo:kE,floorPowerOfTwo:qE,setQuaternionFromProperEuler:YE,normalize:In,denormalize:$s};class we{constructor(n=0,a=0){we.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Re(this.x,n.x,a.x),this.y=Re(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Re(this.x,n,a),this.y=Re(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Re(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _l{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let v=s[u+0],g=s[u+1],_=s[u+2],p=s[u+3];const S=f[h+0],M=f[h+1],b=f[h+2],R=f[h+3];if(d===0){n[a+0]=v,n[a+1]=g,n[a+2]=_,n[a+3]=p;return}if(d===1){n[a+0]=S,n[a+1]=M,n[a+2]=b,n[a+3]=R;return}if(p!==R||v!==S||g!==M||_!==b){let y=1-d;const x=v*S+g*M+_*b+p*R,z=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){const I=Math.sqrt(P),B=Math.atan2(I,x*z);y=Math.sin(y*B)/I,d=Math.sin(d*B)/I}const D=d*z;if(v=v*y+S*D,g=g*y+M*D,_=_*y+b*D,p=p*y+R*D,y===1-d){const I=1/Math.sqrt(v*v+g*g+_*_+p*p);v*=I,g*=I,_*=I,p*=I}}n[a]=v,n[a+1]=g,n[a+2]=_,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],v=s[u+1],g=s[u+2],_=s[u+3],p=f[h],S=f[h+1],M=f[h+2],b=f[h+3];return n[a]=d*b+_*p+v*M-g*S,n[a+1]=v*b+_*S+g*p-d*M,n[a+2]=g*b+_*M+d*S-v*p,n[a+3]=_*b-d*p-v*S-g*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,v=Math.sin,g=d(s/2),_=d(u/2),p=d(f/2),S=v(s/2),M=v(u/2),b=v(f/2);switch(h){case"XYZ":this._x=S*_*p+g*M*b,this._y=g*M*p-S*_*b,this._z=g*_*b+S*M*p,this._w=g*_*p-S*M*b;break;case"YXZ":this._x=S*_*p+g*M*b,this._y=g*M*p-S*_*b,this._z=g*_*b-S*M*p,this._w=g*_*p+S*M*b;break;case"ZXY":this._x=S*_*p-g*M*b,this._y=g*M*p+S*_*b,this._z=g*_*b+S*M*p,this._w=g*_*p-S*M*b;break;case"ZYX":this._x=S*_*p-g*M*b,this._y=g*M*p+S*_*b,this._z=g*_*b-S*M*p,this._w=g*_*p+S*M*b;break;case"YZX":this._x=S*_*p+g*M*b,this._y=g*M*p+S*_*b,this._z=g*_*b-S*M*p,this._w=g*_*p-S*M*b;break;case"XZY":this._x=S*_*p-g*M*b,this._y=g*M*p-S*_*b,this._z=g*_*b+S*M*p,this._w=g*_*p+S*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],v=a[9],g=a[2],_=a[6],p=a[10],S=s+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(_-v)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(_-v)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(v+_)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(v+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Re(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,v=a._y,g=a._z,_=a._w;return this._x=s*_+h*d+u*g-f*v,this._y=u*_+h*v+f*d-s*g,this._z=f*_+h*g+s*v-u*d,this._w=h*_-s*d-u*v-f*g,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const v=1-d*d;if(v<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(v),_=Math.atan2(g,d),p=Math.sin((1-a)*_)/g,S=Math.sin(a*_)/g;return this._w=h*p+this._w*S,this._x=s*p+this._x*S,this._y=u*p+this._y*S,this._z=f*p+this._z*S,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(n=0,a=0,s=0){ot.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(S0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(S0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,v=n.w,g=2*(h*u-d*s),_=2*(d*a-f*u),p=2*(f*s-h*a);return this.x=a+v*g+h*p-d*_,this.y=s+v*_+d*g-f*p,this.z=u+v*p+f*_-h*g,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Re(this.x,n.x,a.x),this.y=Re(this.y,n.y,a.y),this.z=Re(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Re(this.x,n,a),this.y=Re(this.y,n,a),this.z=Re(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,v=a.z;return this.x=u*v-f*d,this.y=f*h-s*v,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return fd.copy(this).projectOnVector(n),this.sub(fd)}reflect(n){return this.sub(fd.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Re(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fd=new ot,S0=new _l;class me{constructor(n,a,s,u,f,h,d,v,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,v,g)}set(n,a,s,u,f,h,d,v,g){const _=this.elements;return _[0]=n,_[1]=u,_[2]=d,_[3]=a,_[4]=f,_[5]=v,_[6]=s,_[7]=h,_[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],v=s[6],g=s[1],_=s[4],p=s[7],S=s[2],M=s[5],b=s[8],R=u[0],y=u[3],x=u[6],z=u[1],P=u[4],D=u[7],I=u[2],B=u[5],O=u[8];return f[0]=h*R+d*z+v*I,f[3]=h*y+d*P+v*B,f[6]=h*x+d*D+v*O,f[1]=g*R+_*z+p*I,f[4]=g*y+_*P+p*B,f[7]=g*x+_*D+p*O,f[2]=S*R+M*z+b*I,f[5]=S*y+M*P+b*B,f[8]=S*x+M*D+b*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],v=n[6],g=n[7],_=n[8];return a*h*_-a*d*g-s*f*_+s*d*v+u*f*g-u*h*v}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],v=n[6],g=n[7],_=n[8],p=_*h-d*g,S=d*v-_*f,M=g*f-h*v,b=a*p+s*S+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return n[0]=p*R,n[1]=(u*g-_*s)*R,n[2]=(d*s-u*h)*R,n[3]=S*R,n[4]=(_*a-u*v)*R,n[5]=(u*f-d*a)*R,n[6]=M*R,n[7]=(s*v-g*a)*R,n[8]=(h*a-s*f)*R,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const v=Math.cos(f),g=Math.sin(f);return this.set(s*v,s*g,-s*(v*h+g*d)+h+n,-u*g,u*v,-u*(-g*h+v*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(hd.makeScale(n,a)),this}rotate(n){return this.premultiply(hd.makeRotation(-n)),this}translate(n,a){return this.premultiply(hd.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const hd=new me;function bx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function bc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function WE(){const o=bc("canvas");return o.style.display="block",o}const y0={};function ml(o){o in y0||(y0[o]=!0,console.warn(o))}function jE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const M0=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZE(){const o={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===qe&&(u.r=Ma(u.r),u.g=Ma(u.g),u.b=Ma(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qe&&(u.r=no(u.r),u.g=no(u.g),u.b=no(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===rr?Ec:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return ml("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return ml("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Kr]:{primaries:n,whitePoint:s,transfer:Ec,toXYZ:M0,fromXYZ:E0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:n,whitePoint:s,transfer:qe,toXYZ:M0,fromXYZ:E0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const De=ZE();function Ma(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class KE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Fs===void 0&&(Fs=bc("canvas")),Fs.width=n.width,Fs.height=n.height;const u=Fs.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Fs}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=bc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ma(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ma(a[s]/255)*255):a[s]=Ma(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let QE=0;class Vp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=lo(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(dd(u[h].image)):f.push(dd(u[h]))}else f=dd(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function dd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?KE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let JE=0;const pd=new ot;class jn extends oo{constructor(n=jn.DEFAULT_IMAGE,a=jn.DEFAULT_MAPPING,s=qr,u=qr,f=Zi,h=Yr,d=Ui,v=Ea,g=jn.DEFAULT_ANISOTROPY,_=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=lo(),this.name="",this.source=new Vp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=v,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==mx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case tp:n.x=n.x-Math.floor(n.x);break;case qr:n.x=n.x<0?0:1;break;case ep:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case tp:n.y=n.y-Math.floor(n.y);break;case qr:n.y=n.y<0?0:1;break;case ep:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=mx;jn.DEFAULT_ANISOTROPY=1;class We{constructor(n=0,a=0,s=0,u=1){We.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const v=n.elements,g=v[0],_=v[4],p=v[8],S=v[1],M=v[5],b=v[9],R=v[2],y=v[6],x=v[10];if(Math.abs(_-S)<.01&&Math.abs(p-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(_+S)<.1&&Math.abs(p+R)<.1&&Math.abs(b+y)<.1&&Math.abs(g+M+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const P=(g+1)/2,D=(M+1)/2,I=(x+1)/2,B=(_+S)/4,O=(p+R)/4,X=(b+y)/4;return P>D&&P>I?P<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(P),u=B/s,f=O/s):D>I?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=B/u,f=X/u):I<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(I),s=O/f,u=X/f),this.set(s,u,f,a),this}let z=Math.sqrt((y-b)*(y-b)+(p-R)*(p-R)+(S-_)*(S-_));return Math.abs(z)<.001&&(z=1),this.x=(y-b)/z,this.y=(p-R)/z,this.z=(S-_)/z,this.w=Math.acos((g+M+x-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Re(this.x,n.x,a.x),this.y=Re(this.y,n.y,a.y),this.z=Re(this.z,n.z,a.z),this.w=Re(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Re(this.x,n,a),this.y=Re(this.y,n,a),this.z=Re(this.z,n,a),this.w=Re(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $E extends oo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new We(0,0,n,a),this.scissorTest=!1,this.viewport=new We(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new jn(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:Zi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new Vp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends $E{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Ax extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class tT extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xl{constructor(n=new ot(1/0,1/0,1/0),a=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ri.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ri.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ri.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ri):Ri.fromBufferAttribute(f,h),Ri.applyMatrix4(n.matrixWorld),this.expandByPoint(Ri);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Yu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Yu.copy(s.boundingBox)),Yu.applyMatrix4(n.matrixWorld),this.union(Yu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ri),Ri.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(il),Wu.subVectors(this.max,il),Is.subVectors(n.a,il),Hs.subVectors(n.b,il),Gs.subVectors(n.c,il),$a.subVectors(Hs,Is),tr.subVectors(Gs,Hs),zr.subVectors(Is,Gs);let a=[0,-$a.z,$a.y,0,-tr.z,tr.y,0,-zr.z,zr.y,$a.z,0,-$a.x,tr.z,0,-tr.x,zr.z,0,-zr.x,-$a.y,$a.x,0,-tr.y,tr.x,0,-zr.y,zr.x,0];return!md(a,Is,Hs,Gs,Wu)||(a=[1,0,0,0,1,0,0,0,1],!md(a,Is,Hs,Gs,Wu))?!1:(ju.crossVectors($a,tr),a=[ju.x,ju.y,ju.z],md(a,Is,Hs,Gs,Wu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ri).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ri).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ma),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ma=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ri=new ot,Yu=new xl,Is=new ot,Hs=new ot,Gs=new ot,$a=new ot,tr=new ot,zr=new ot,il=new ot,Wu=new ot,ju=new ot,Pr=new ot;function md(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Pr.fromArray(o,f);const d=u.x*Math.abs(Pr.x)+u.y*Math.abs(Pr.y)+u.z*Math.abs(Pr.z),v=n.dot(Pr),g=a.dot(Pr),_=s.dot(Pr);if(Math.max(-Math.max(v,g,_),Math.min(v,g,_))>d)return!1}return!0}const eT=new xl,al=new ot,gd=new ot;class Xp{constructor(n=new ot,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):eT.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;al.subVectors(n,this.center);const a=al.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(al,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(gd.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(al.copy(n.center).add(gd)),this.expandByPoint(al.copy(n.center).sub(gd))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const ga=new ot,vd=new ot,Zu=new ot,er=new ot,_d=new ot,Ku=new ot,xd=new ot;class nT{constructor(n=new ot,a=new ot(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,ga)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=ga.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(ga.copy(this.origin).addScaledVector(this.direction,a),ga.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){vd.copy(n).add(a).multiplyScalar(.5),Zu.copy(a).sub(n).normalize(),er.copy(this.origin).sub(vd);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Zu),d=er.dot(this.direction),v=-er.dot(Zu),g=er.lengthSq(),_=Math.abs(1-h*h);let p,S,M,b;if(_>0)if(p=h*v-d,S=h*d-v,b=f*_,p>=0)if(S>=-b)if(S<=b){const R=1/_;p*=R,S*=R,M=p*(p+h*S+2*d)+S*(h*p+S+2*v)+g}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*v)+g;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*v)+g;else S<=-b?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-v),f),M=-p*p+S*(S+2*v)+g):S<=b?(p=0,S=Math.min(Math.max(-f,-v),f),M=S*(S+2*v)+g):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-v),f),M=-p*p+S*(S+2*v)+g);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*v)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(vd).addScaledVector(Zu,S),M}intersectSphere(n,a){ga.subVectors(n.center,this.origin);const s=ga.dot(this.direction),u=ga.dot(ga)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,v=s+h;return v<0?null:d<0?this.at(v,a):this.at(d,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,v;const g=1/this.direction.x,_=1/this.direction.y,p=1/this.direction.z,S=this.origin;return g>=0?(s=(n.min.x-S.x)*g,u=(n.max.x-S.x)*g):(s=(n.max.x-S.x)*g,u=(n.min.x-S.x)*g),_>=0?(f=(n.min.y-S.y)*_,h=(n.max.y-S.y)*_):(f=(n.max.y-S.y)*_,h=(n.min.y-S.y)*_),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(n.min.z-S.z)*p,v=(n.max.z-S.z)*p):(d=(n.max.z-S.z)*p,v=(n.min.z-S.z)*p),s>v||d>u)||((d>s||s!==s)&&(s=d),(v<u||u!==u)&&(u=v),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,ga)!==null}intersectTriangle(n,a,s,u,f){_d.subVectors(a,n),Ku.subVectors(s,n),xd.crossVectors(_d,Ku);let h=this.direction.dot(xd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;er.subVectors(this.origin,n);const v=d*this.direction.dot(Ku.crossVectors(er,Ku));if(v<0)return null;const g=d*this.direction.dot(_d.cross(er));if(g<0||v+g>h)return null;const _=-d*er.dot(xd);return _<0?null:this.at(_/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gn{constructor(n,a,s,u,f,h,d,v,g,_,p,S,M,b,R,y){gn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,v,g,_,p,S,M,b,R,y)}set(n,a,s,u,f,h,d,v,g,_,p,S,M,b,R,y){const x=this.elements;return x[0]=n,x[4]=a,x[8]=s,x[12]=u,x[1]=f,x[5]=h,x[9]=d,x[13]=v,x[2]=g,x[6]=_,x[10]=p,x[14]=S,x[3]=M,x[7]=b,x[11]=R,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Vs.setFromMatrixColumn(n,0).length(),f=1/Vs.setFromMatrixColumn(n,1).length(),h=1/Vs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),v=Math.cos(u),g=Math.sin(u),_=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const S=h*_,M=h*p,b=d*_,R=d*p;a[0]=v*_,a[4]=-v*p,a[8]=g,a[1]=M+b*g,a[5]=S-R*g,a[9]=-d*v,a[2]=R-S*g,a[6]=b+M*g,a[10]=h*v}else if(n.order==="YXZ"){const S=v*_,M=v*p,b=g*_,R=g*p;a[0]=S+R*d,a[4]=b*d-M,a[8]=h*g,a[1]=h*p,a[5]=h*_,a[9]=-d,a[2]=M*d-b,a[6]=R+S*d,a[10]=h*v}else if(n.order==="ZXY"){const S=v*_,M=v*p,b=g*_,R=g*p;a[0]=S-R*d,a[4]=-h*p,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*_,a[9]=R-S*d,a[2]=-h*g,a[6]=d,a[10]=h*v}else if(n.order==="ZYX"){const S=h*_,M=h*p,b=d*_,R=d*p;a[0]=v*_,a[4]=b*g-M,a[8]=S*g+R,a[1]=v*p,a[5]=R*g+S,a[9]=M*g-b,a[2]=-g,a[6]=d*v,a[10]=h*v}else if(n.order==="YZX"){const S=h*v,M=h*g,b=d*v,R=d*g;a[0]=v*_,a[4]=R-S*p,a[8]=b*p+M,a[1]=p,a[5]=h*_,a[9]=-d*_,a[2]=-g*_,a[6]=M*p+b,a[10]=S-R*p}else if(n.order==="XZY"){const S=h*v,M=h*g,b=d*v,R=d*g;a[0]=v*_,a[4]=-p,a[8]=g*_,a[1]=S*p+R,a[5]=h*_,a[9]=M*p-b,a[2]=b*p-M,a[6]=d*_,a[10]=R*p+S}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(iT,n,aT)}lookAt(n,a,s){const u=this.elements;return ai.subVectors(n,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),nr.crossVectors(s,ai),nr.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),nr.crossVectors(s,ai)),nr.normalize(),Qu.crossVectors(ai,nr),u[0]=nr.x,u[4]=Qu.x,u[8]=ai.x,u[1]=nr.y,u[5]=Qu.y,u[9]=ai.y,u[2]=nr.z,u[6]=Qu.z,u[10]=ai.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],v=s[8],g=s[12],_=s[1],p=s[5],S=s[9],M=s[13],b=s[2],R=s[6],y=s[10],x=s[14],z=s[3],P=s[7],D=s[11],I=s[15],B=u[0],O=u[4],X=u[8],w=u[12],C=u[1],V=u[5],rt=u[9],ht=u[13],vt=u[2],ct=u[6],q=u[10],at=u[14],j=u[3],J=u[7],xt=u[11],Pt=u[15];return f[0]=h*B+d*C+v*vt+g*j,f[4]=h*O+d*V+v*ct+g*J,f[8]=h*X+d*rt+v*q+g*xt,f[12]=h*w+d*ht+v*at+g*Pt,f[1]=_*B+p*C+S*vt+M*j,f[5]=_*O+p*V+S*ct+M*J,f[9]=_*X+p*rt+S*q+M*xt,f[13]=_*w+p*ht+S*at+M*Pt,f[2]=b*B+R*C+y*vt+x*j,f[6]=b*O+R*V+y*ct+x*J,f[10]=b*X+R*rt+y*q+x*xt,f[14]=b*w+R*ht+y*at+x*Pt,f[3]=z*B+P*C+D*vt+I*j,f[7]=z*O+P*V+D*ct+I*J,f[11]=z*X+P*rt+D*q+I*xt,f[15]=z*w+P*ht+D*at+I*Pt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],v=n[9],g=n[13],_=n[2],p=n[6],S=n[10],M=n[14],b=n[3],R=n[7],y=n[11],x=n[15];return b*(+f*v*p-u*g*p-f*d*S+s*g*S+u*d*M-s*v*M)+R*(+a*v*M-a*g*S+f*h*S-u*h*M+u*g*_-f*v*_)+y*(+a*g*p-a*d*M-f*h*p+s*h*M+f*d*_-s*g*_)+x*(-u*d*_-a*v*p+a*d*S+u*h*p-s*h*S+s*v*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],v=n[6],g=n[7],_=n[8],p=n[9],S=n[10],M=n[11],b=n[12],R=n[13],y=n[14],x=n[15],z=p*y*g-R*S*g+R*v*M-d*y*M-p*v*x+d*S*x,P=b*S*g-_*y*g-b*v*M+h*y*M+_*v*x-h*S*x,D=_*R*g-b*p*g+b*d*M-h*R*M-_*d*x+h*p*x,I=b*p*v-_*R*v-b*d*S+h*R*S+_*d*y-h*p*y,B=a*z+s*P+u*D+f*I;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return n[0]=z*O,n[1]=(R*S*f-p*y*f-R*u*M+s*y*M+p*u*x-s*S*x)*O,n[2]=(d*y*f-R*v*f+R*u*g-s*y*g-d*u*x+s*v*x)*O,n[3]=(p*v*f-d*S*f-p*u*g+s*S*g+d*u*M-s*v*M)*O,n[4]=P*O,n[5]=(_*y*f-b*S*f+b*u*M-a*y*M-_*u*x+a*S*x)*O,n[6]=(b*v*f-h*y*f-b*u*g+a*y*g+h*u*x-a*v*x)*O,n[7]=(h*S*f-_*v*f+_*u*g-a*S*g-h*u*M+a*v*M)*O,n[8]=D*O,n[9]=(b*p*f-_*R*f-b*s*M+a*R*M+_*s*x-a*p*x)*O,n[10]=(h*R*f-b*d*f+b*s*g-a*R*g-h*s*x+a*d*x)*O,n[11]=(_*d*f-h*p*f-_*s*g+a*p*g+h*s*M-a*d*M)*O,n[12]=I*O,n[13]=(_*R*u-b*p*u+b*s*S-a*R*S-_*s*y+a*p*y)*O,n[14]=(b*d*u-h*R*u-b*s*v+a*R*v+h*s*y-a*d*y)*O,n[15]=(h*p*u-_*d*u+_*s*v-a*p*v-h*s*S+a*d*S)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,v=n.z,g=f*h,_=f*d;return this.set(g*h+s,g*d-u*v,g*v+u*d,0,g*d+u*v,_*d+s,_*v-u*h,0,g*v-u*d,_*v+u*h,f*v*v+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,v=a._w,g=f+f,_=h+h,p=d+d,S=f*g,M=f*_,b=f*p,R=h*_,y=h*p,x=d*p,z=v*g,P=v*_,D=v*p,I=s.x,B=s.y,O=s.z;return u[0]=(1-(R+x))*I,u[1]=(M+D)*I,u[2]=(b-P)*I,u[3]=0,u[4]=(M-D)*B,u[5]=(1-(S+x))*B,u[6]=(y+z)*B,u[7]=0,u[8]=(b+P)*O,u[9]=(y-z)*O,u[10]=(1-(S+R))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Vs.set(u[0],u[1],u[2]).length();const h=Vs.set(u[4],u[5],u[6]).length(),d=Vs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ci.copy(this);const g=1/f,_=1/h,p=1/d;return Ci.elements[0]*=g,Ci.elements[1]*=g,Ci.elements[2]*=g,Ci.elements[4]*=_,Ci.elements[5]*=_,Ci.elements[6]*=_,Ci.elements[8]*=p,Ci.elements[9]*=p,Ci.elements[10]*=p,a.setFromRotationMatrix(Ci),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Ki,v=!1){const g=this.elements,_=2*f/(a-n),p=2*f/(s-u),S=(a+n)/(a-n),M=(s+u)/(s-u);let b,R;if(v)b=f/(h-f),R=h*f/(h-f);else if(d===Ki)b=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===Tc)b=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=S,g[12]=0,g[1]=0,g[5]=p,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=b,g[14]=R,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Ki,v=!1){const g=this.elements,_=2/(a-n),p=2/(s-u),S=-(a+n)/(a-n),M=-(s+u)/(s-u);let b,R;if(v)b=1/(h-f),R=h/(h-f);else if(d===Ki)b=-2/(h-f),R=-(h+f)/(h-f);else if(d===Tc)b=-1/(h-f),R=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=0,g[12]=S,g[1]=0,g[5]=p,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=b,g[14]=R,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Vs=new ot,Ci=new gn,iT=new ot(0,0,0),aT=new ot(1,1,1),nr=new ot,Qu=new ot,ai=new ot,T0=new gn,b0=new _l;class Ta{constructor(n=0,a=0,s=0,u=Ta.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],v=u[1],g=u[5],_=u[9],p=u[2],S=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(v,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Re(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-_,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return T0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(T0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return b0.setFromEuler(this),this.setFromQuaternion(b0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ta.DEFAULT_ORDER="XYZ";class Rx{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let rT=0;const A0=new ot,Xs=new _l,va=new gn,Ju=new ot,rl=new ot,sT=new ot,oT=new _l,R0=new ot(1,0,0),C0=new ot(0,1,0),w0=new ot(0,0,1),D0={type:"added"},lT={type:"removed"},ks={type:"childadded",child:null},Sd={type:"childremoved",child:null};class oi extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const n=new ot,a=new Ta,s=new _l,u=new ot(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new gn},normalMatrix:{value:new me}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.premultiply(Xs),this}rotateX(n){return this.rotateOnAxis(R0,n)}rotateY(n){return this.rotateOnAxis(C0,n)}rotateZ(n){return this.rotateOnAxis(w0,n)}translateOnAxis(n,a){return A0.copy(n).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(R0,n)}translateY(n){return this.translateOnAxis(C0,n)}translateZ(n){return this.translateOnAxis(w0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Ju.copy(n):Ju.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(rl,Ju,this.up):va.lookAt(Ju,rl,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(va),this.quaternion.premultiply(Xs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(D0),ks.child=n,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(lT),Sd.child=n,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),va.multiply(n.parent.matrixWorld)),n.applyMatrix4(va),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(D0),ks.child=n,this.dispatchEvent(ks),ks.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,n,sT),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,oT,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,v){return d[v.uuid]===void 0&&(d[v.uuid]=v.toJSON(n)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const v=d.shapes;if(Array.isArray(v))for(let g=0,_=v.length;g<_;g++){const p=v[g];f(n.shapes,p)}else f(n.shapes,v)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let v=0,g=this.material.length;v<g;v++)d.push(f(n.materials,this.material[v]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const v=this.animations[d];u.animations.push(f(n.animations,v))}}if(a){const d=h(n.geometries),v=h(n.materials),g=h(n.textures),_=h(n.images),p=h(n.shapes),S=h(n.skeletons),M=h(n.animations),b=h(n.nodes);d.length>0&&(s.geometries=d),v.length>0&&(s.materials=v),g.length>0&&(s.textures=g),_.length>0&&(s.images=_),p.length>0&&(s.shapes=p),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function h(d){const v=[];for(const g in d){const _=d[g];delete _.metadata,v.push(_)}return v}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}oi.DEFAULT_UP=new ot(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new ot,_a=new ot,yd=new ot,xa=new ot,qs=new ot,Ys=new ot,U0=new ot,Md=new ot,Ed=new ot,Td=new ot,bd=new We,Ad=new We,Rd=new We;class Di{constructor(n=new ot,a=new ot,s=new ot){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),wi.subVectors(n,a),u.cross(wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){wi.subVectors(u,a),_a.subVectors(s,a),yd.subVectors(n,a);const h=wi.dot(wi),d=wi.dot(_a),v=wi.dot(yd),g=_a.dot(_a),_=_a.dot(yd),p=h*g-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(g*v-d*_)*S,b=(h*_-d*v)*S;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(n,a,s,u,f,h,d,v){return this.getBarycoord(n,a,s,u,xa)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,xa.x),v.addScaledVector(h,xa.y),v.addScaledVector(d,xa.z),v)}static getInterpolatedAttribute(n,a,s,u,f,h){return bd.setScalar(0),Ad.setScalar(0),Rd.setScalar(0),bd.fromBufferAttribute(n,a),Ad.fromBufferAttribute(n,s),Rd.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(bd,f.x),h.addScaledVector(Ad,f.y),h.addScaledVector(Rd,f.z),h}static isFrontFacing(n,a,s,u){return wi.subVectors(s,a),_a.subVectors(n,a),wi.cross(_a).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return wi.subVectors(this.c,this.b),_a.subVectors(this.a,this.b),wi.cross(_a).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Di.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Di.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Di.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Di.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Di.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;qs.subVectors(u,s),Ys.subVectors(f,s),Md.subVectors(n,s);const v=qs.dot(Md),g=Ys.dot(Md);if(v<=0&&g<=0)return a.copy(s);Ed.subVectors(n,u);const _=qs.dot(Ed),p=Ys.dot(Ed);if(_>=0&&p<=_)return a.copy(u);const S=v*p-_*g;if(S<=0&&v>=0&&_<=0)return h=v/(v-_),a.copy(s).addScaledVector(qs,h);Td.subVectors(n,f);const M=qs.dot(Td),b=Ys.dot(Td);if(b>=0&&M<=b)return a.copy(f);const R=M*g-v*b;if(R<=0&&g>=0&&b<=0)return d=g/(g-b),a.copy(s).addScaledVector(Ys,d);const y=_*b-M*p;if(y<=0&&p-_>=0&&M-b>=0)return U0.subVectors(f,u),d=(p-_)/(p-_+(M-b)),a.copy(u).addScaledVector(U0,d);const x=1/(y+R+S);return h=R*x,d=S*x,a.copy(s).addScaledVector(qs,h).addScaledVector(Ys,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const Cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},$u={h:0,s:0,l:0};function Cd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Ve{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=xi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,De.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=De.workingColorSpace){return this.r=n,this.g=a,this.b=s,De.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=De.workingColorSpace){if(n=Gp(n,1),a=Re(a,0,1),s=Re(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=Cd(h,f,n+1/3),this.g=Cd(h,f,n),this.b=Cd(h,f,n-1/3)}return De.colorSpaceToWorking(this,u),this}setStyle(n,a=xi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=xi){const s=Cx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ma(n.r),this.g=Ma(n.g),this.b=Ma(n.b),this}copyLinearToSRGB(n){return this.r=no(n.r),this.g=no(n.g),this.b=no(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=xi){return De.workingToColorSpace(Ln.copy(this),n),Math.round(Re(Ln.r*255,0,255))*65536+Math.round(Re(Ln.g*255,0,255))*256+Math.round(Re(Ln.b*255,0,255))}getHexString(n=xi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=De.workingColorSpace){De.workingToColorSpace(Ln.copy(this),a);const s=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let v,g;const _=(d+h)/2;if(d===h)v=0,g=0;else{const p=h-d;switch(g=_<=.5?p/(h+d):p/(2-h-d),h){case s:v=(u-f)/p+(u<f?6:0);break;case u:v=(f-s)/p+2;break;case f:v=(s-u)/p+4;break}v/=6}return n.h=v,n.s=g,n.l=_,n}getRGB(n,a=De.workingColorSpace){return De.workingToColorSpace(Ln.copy(this),a),n.r=Ln.r,n.g=Ln.g,n.b=Ln.b,n}getStyle(n=xi){De.workingToColorSpace(Ln.copy(this),n);const a=Ln.r,s=Ln.g,u=Ln.b;return n!==xi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(ir),this.setHSL(ir.h+n,ir.s+a,ir.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(ir),n.getHSL($u);const s=ul(ir.h,$u.h,a),u=ul(ir.s,$u.s,a),f=ul(ir.l,$u.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Ve;Ve.NAMES=Cx;let uT=0;class Rc extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=eo,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=kd,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Xd&&(s.blendSrc=this.blendSrc),this.blendDst!==kd&&(s.blendDst=this.blendDst),this.blendEquation!==Xr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const v=f[d];delete v.metadata,h.push(v)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class wx extends Rc{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.combine=px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const hn=new ot,tc=new we;let cT=0;class Li{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cT++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=g0,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)tc.fromBufferAttribute(this,a),tc.applyMatrix3(n),this.setXY(a,tc.x,tc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=$s(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=In(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=$s(a,this.array)),a}setX(n,a){return this.normalized&&(a=In(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=$s(a,this.array)),a}setY(n,a){return this.normalized&&(a=In(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=$s(a,this.array)),a}setZ(n,a){return this.normalized&&(a=In(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=$s(a,this.array)),a}setW(n,a){return this.normalized&&(a=In(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=In(a,this.array),s=In(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=In(a,this.array),s=In(s,this.array),u=In(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=In(a,this.array),s=In(s,this.array),u=In(u,this.array),f=In(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==g0&&(n.usage=this.usage),n}}class Dx extends Li{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Ux extends Li{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Oi extends Li{constructor(n,a,s){super(new Float32Array(n),a,s)}}let fT=0;const _i=new gn,wd=new oi,Ws=new ot,ri=new xl,sl=new xl,Mn=new ot;class Ji extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(bx(n)?Ux:Dx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return _i.makeRotationFromQuaternion(n),this.applyMatrix4(_i),this}rotateX(n){return _i.makeRotationX(n),this.applyMatrix4(_i),this}rotateY(n){return _i.makeRotationY(n),this.applyMatrix4(_i),this}rotateZ(n){return _i.makeRotationZ(n),this.applyMatrix4(_i),this}translate(n,a,s){return _i.makeTranslation(n,a,s),this.applyMatrix4(_i),this}scale(n,a,s){return _i.makeScale(n,a,s),this.applyMatrix4(_i),this}lookAt(n){return wd.lookAt(n),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Oi(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(n){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];sl.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(ri.min,sl.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,sl.max),ri.expandByPoint(Mn)):(ri.expandByPoint(sl.min),ri.expandByPoint(sl.max))}ri.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)Mn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],v=this.morphTargetsRelative;for(let g=0,_=d.count;g<_;g++)Mn.fromBufferAttribute(d,g),v&&(Ws.fromBufferAttribute(n,g),Mn.add(Ws)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],v=[];for(let X=0;X<s.count;X++)d[X]=new ot,v[X]=new ot;const g=new ot,_=new ot,p=new ot,S=new we,M=new we,b=new we,R=new ot,y=new ot;function x(X,w,C){g.fromBufferAttribute(s,X),_.fromBufferAttribute(s,w),p.fromBufferAttribute(s,C),S.fromBufferAttribute(f,X),M.fromBufferAttribute(f,w),b.fromBufferAttribute(f,C),_.sub(g),p.sub(g),M.sub(S),b.sub(S);const V=1/(M.x*b.y-b.x*M.y);isFinite(V)&&(R.copy(_).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(V),y.copy(p).multiplyScalar(M.x).addScaledVector(_,-b.x).multiplyScalar(V),d[X].add(R),d[w].add(R),d[C].add(R),v[X].add(y),v[w].add(y),v[C].add(y))}let z=this.groups;z.length===0&&(z=[{start:0,count:n.count}]);for(let X=0,w=z.length;X<w;++X){const C=z[X],V=C.start,rt=C.count;for(let ht=V,vt=V+rt;ht<vt;ht+=3)x(n.getX(ht+0),n.getX(ht+1),n.getX(ht+2))}const P=new ot,D=new ot,I=new ot,B=new ot;function O(X){I.fromBufferAttribute(u,X),B.copy(I);const w=d[X];P.copy(w),P.sub(I.multiplyScalar(I.dot(w))).normalize(),D.crossVectors(B,w);const V=D.dot(v[X])<0?-1:1;h.setXYZW(X,P.x,P.y,P.z,V)}for(let X=0,w=z.length;X<w;++X){const C=z[X],V=C.start,rt=C.count;for(let ht=V,vt=V+rt;ht<vt;ht+=3)O(n.getX(ht+0)),O(n.getX(ht+1)),O(n.getX(ht+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Li(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const u=new ot,f=new ot,h=new ot,d=new ot,v=new ot,g=new ot,_=new ot,p=new ot;if(n)for(let S=0,M=n.count;S<M;S+=3){const b=n.getX(S+0),R=n.getX(S+1),y=n.getX(S+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,R),h.fromBufferAttribute(a,y),_.subVectors(h,f),p.subVectors(u,f),_.cross(p),d.fromBufferAttribute(s,b),v.fromBufferAttribute(s,R),g.fromBufferAttribute(s,y),d.add(_),v.add(_),g.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(R,v.x,v.y,v.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let S=0,M=a.count;S<M;S+=3)u.fromBufferAttribute(a,S+0),f.fromBufferAttribute(a,S+1),h.fromBufferAttribute(a,S+2),_.subVectors(h,f),p.subVectors(u,f),_.cross(p),s.setXYZ(S+0,_.x,_.y,_.z),s.setXYZ(S+1,_.x,_.y,_.z),s.setXYZ(S+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Mn.fromBufferAttribute(n,a),Mn.normalize(),n.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function n(d,v){const g=d.array,_=d.itemSize,p=d.normalized,S=new g.constructor(v.length*_);let M=0,b=0;for(let R=0,y=v.length;R<y;R++){d.isInterleavedBufferAttribute?M=v[R]*d.data.stride+d.offset:M=v[R]*_;for(let x=0;x<_;x++)S[b++]=g[M++]}return new Li(S,_,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Ji,s=this.index.array,u=this.attributes;for(const d in u){const v=u[d],g=n(v,s);a.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const v=[],g=f[d];for(let _=0,p=g.length;_<p;_++){const S=g[_],M=n(S,s);v.push(M)}a.morphAttributes[d]=v}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,v=h.length;d<v;d++){const g=h[d];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const g in v)v[g]!==void 0&&(n[g]=v[g]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const v in s){const g=s[v];n.data.attributes[v]=g.toJSON(n.data)}const u={};let f=!1;for(const v in this.morphAttributes){const g=this.morphAttributes[v],_=[];for(let p=0,S=g.length;p<S;p++){const M=g[p];_.push(M.toJSON(n.data))}_.length>0&&(u[v]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere=d.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const g in u){const _=u[g];this.setAttribute(g,_.clone(a))}const f=n.morphAttributes;for(const g in f){const _=[],p=f[g];for(let S=0,M=p.length;S<M;S++)_.push(p[S].clone(a));this.morphAttributes[g]=_}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let g=0,_=h.length;g<_;g++){const p=h[g];this.addGroup(p.start,p.count,p.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const v=n.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const N0=new gn,Br=new nT,ec=new Xp,L0=new ot,nc=new ot,ic=new ot,ac=new ot,Dd=new ot,rc=new ot,O0=new ot,sc=new ot;class Wn extends oi{constructor(n=new Ji,a=new wx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){rc.set(0,0,0);for(let v=0,g=f.length;v<g;v++){const _=d[v],p=f[v];_!==0&&(Dd.fromBufferAttribute(p,n),h?rc.addScaledVector(Dd,_):rc.addScaledVector(Dd.sub(a),_))}a.add(rc)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ec.copy(s.boundingSphere),ec.applyMatrix4(f),Br.copy(n.ray).recast(n.near),!(ec.containsPoint(Br.origin)===!1&&(Br.intersectSphere(ec,L0)===null||Br.origin.distanceToSquared(L0)>(n.far-n.near)**2))&&(N0.copy(f).invert(),Br.copy(n.ray).applyMatrix4(N0),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Br)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,v=f.attributes.position,g=f.attributes.uv,_=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],x=h[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,I=P;D<I;D+=3){const B=d.getX(D),O=d.getX(D+1),X=d.getX(D+2);u=oc(this,x,n,s,g,_,p,B,O,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const z=d.getX(y),P=d.getX(y+1),D=d.getX(y+2);u=oc(this,h,n,s,g,_,p,z,P,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(v!==void 0)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],x=h[y.materialIndex],z=Math.max(y.start,M.start),P=Math.min(v.count,Math.min(y.start+y.count,M.start+M.count));for(let D=z,I=P;D<I;D+=3){const B=D,O=D+1,X=D+2;u=oc(this,x,n,s,g,_,p,B,O,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(v.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const z=y,P=y+1,D=y+2;u=oc(this,h,n,s,g,_,p,z,P,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function hT(o,n,a,s,u,f,h,d){let v;if(n.side===Gn?v=s.intersectTriangle(h,f,u,!0,d):v=s.intersectTriangle(u,f,h,n.side===ur,d),v===null)return null;sc.copy(d),sc.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(sc);return g<a.near||g>a.far?null:{distance:g,point:sc.clone(),object:o}}function oc(o,n,a,s,u,f,h,d,v,g){o.getVertexPosition(d,nc),o.getVertexPosition(v,ic),o.getVertexPosition(g,ac);const _=hT(o,n,a,s,nc,ic,ac,O0);if(_){const p=new ot;Di.getBarycoord(O0,nc,ic,ac,p),u&&(_.uv=Di.getInterpolatedAttribute(u,d,v,g,p,new we)),f&&(_.uv1=Di.getInterpolatedAttribute(f,d,v,g,p,new we)),h&&(_.normal=Di.getInterpolatedAttribute(h,d,v,g,p,new ot),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const S={a:d,b:v,c:g,normal:new ot,materialIndex:0};Di.getNormal(nc,ic,ac,S.normal),_.face=S,_.barycoord=p}return _}class Sl extends Ji{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const v=[],g=[],_=[],p=[];let S=0,M=0;b("z","y","x",-1,-1,s,a,n,h,f,0),b("z","y","x",1,-1,s,a,-n,h,f,1),b("x","z","y",1,1,n,s,a,u,h,2),b("x","z","y",1,-1,n,s,-a,u,h,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(v),this.setAttribute("position",new Oi(g,3)),this.setAttribute("normal",new Oi(_,3)),this.setAttribute("uv",new Oi(p,2));function b(R,y,x,z,P,D,I,B,O,X,w){const C=D/O,V=I/X,rt=D/2,ht=I/2,vt=B/2,ct=O+1,q=X+1;let at=0,j=0;const J=new ot;for(let xt=0;xt<q;xt++){const Pt=xt*V-ht;for(let ae=0;ae<ct;ae++){const Ee=ae*C-rt;J[R]=Ee*z,J[y]=Pt*P,J[x]=vt,g.push(J.x,J.y,J.z),J[R]=0,J[y]=0,J[x]=B>0?1:-1,_.push(J.x,J.y,J.z),p.push(ae/O),p.push(1-xt/X),at+=1}}for(let xt=0;xt<X;xt++)for(let Pt=0;Pt<O;Pt++){const ae=S+Pt+ct*xt,Ee=S+Pt+ct*(xt+1),F=S+(Pt+1)+ct*(xt+1),dt=S+(Pt+1)+ct*xt;v.push(ae,Ee,dt),v.push(Ee,F,dt),j+=6}d.addGroup(M,j,w),M+=j,S+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Sl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function so(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Hn(o){const n={};for(let a=0;a<o.length;a++){const s=so(o[a]);for(const u in s)n[u]=s[u]}return n}function dT(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Nx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:De.workingColorSpace}const pT={clone:so,merge:Hn};var mT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Rc{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mT,this.fragmentShader=gT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=so(n.uniforms),this.uniformsGroups=dT(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class Lx extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ar=new ot,z0=new we,P0=new we;class Si extends Lx{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=pl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ar.x,ar.y).multiplyScalar(-n/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ar.x,ar.y).multiplyScalar(-n/ar.z)}getViewSize(n,a){return this.getViewBounds(n,z0,P0),a.subVectors(P0,z0)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(ll*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const v=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/v,a-=h.offsetY*s/g,u*=h.width/v,s*=h.height/g}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const js=-90,Zs=1;class vT extends oi{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Si(js,Zs,n,a);u.layers=this.layers,this.add(u);const f=new Si(js,Zs,n,a);f.layers=this.layers,this.add(f);const h=new Si(js,Zs,n,a);h.layers=this.layers,this.add(h);const d=new Si(js,Zs,n,a);d.layers=this.layers,this.add(d);const v=new Si(js,Zs,n,a);v.layers=this.layers,this.add(v);const g=new Si(js,Zs,n,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,v]=a;for(const g of a)this.remove(g);if(n===Ki)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(n===Tc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const g of a)this.add(g),g.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,v,g,_]=this.children,p=n.getRenderTarget(),S=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,v),n.setRenderTarget(s,4,u),n.render(a,g),s.texture.generateMipmaps=R,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(p,S,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Ox extends jn{constructor(n=[],a=ao,s,u,f,h,d,v,g,_){super(n,a,s,u,f,h,d,v,g,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class _T extends cr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new Ox(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Sl(5,5,5),f=new si({name:"CubemapFromEquirect",uniforms:so(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Gn,blending:or});f.uniforms.tEquirect.value=a;const h=new Wn(u,f),d=a.minFilter;return a.minFilter===Yr&&(a.minFilter=Zi),new vT(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class lc extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xT={type:"move"};class Ud{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,v=this._grip,g=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(g&&n.hand){h=!0;for(const R of n.hand.values()){const y=a.getJointPose(R,s),x=this._getHandJoint(g,R);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const _=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],S=_.position.distanceTo(p.position),M=.02,b=.005;g.inputState.pinching&&S>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!g.inputState.pinching&&S<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else v!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(xT)))}return d!==null&&(d.visible=u!==null),v!==null&&(v.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new lc;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class Nd extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ta,this.environmentIntensity=1,this.environmentRotation=new Ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class B0 extends Li{constructor(n,a,s,u=1){super(n,a,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(n){return super.copy(n),this.meshPerAttribute=n.meshPerAttribute,this}toJSON(){const n=super.toJSON();return n.meshPerAttribute=this.meshPerAttribute,n.isInstancedBufferAttribute=!0,n}}const Ld=new ot,ST=new ot,yT=new me;class Gr{constructor(n=new ot(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Ld.subVectors(s,a).cross(ST.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Ld),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||yT.getNormalMatrix(n),u=this.coplanarPoint(Ld).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new Xp,MT=new we(.5,.5),uc=new ot;class zx{constructor(n=new Gr,a=new Gr,s=new Gr,u=new Gr,f=new Gr,h=new Gr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Ki,s=!1){const u=this.planes,f=n.elements,h=f[0],d=f[1],v=f[2],g=f[3],_=f[4],p=f[5],S=f[6],M=f[7],b=f[8],R=f[9],y=f[10],x=f[11],z=f[12],P=f[13],D=f[14],I=f[15];if(u[0].setComponents(g-h,M-_,x-b,I-z).normalize(),u[1].setComponents(g+h,M+_,x+b,I+z).normalize(),u[2].setComponents(g+d,M+p,x+R,I+P).normalize(),u[3].setComponents(g-d,M-p,x-R,I-P).normalize(),s)u[4].setComponents(v,S,y,D).normalize(),u[5].setComponents(g-v,M-S,x-y,I-D).normalize();else if(u[4].setComponents(g-v,M-S,x-y,I-D).normalize(),a===Ki)u[5].setComponents(g+v,M+S,x+y,I+D).normalize();else if(a===Tc)u[5].setComponents(v,S,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Fr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(n){Fr.center.set(0,0,0);const a=MT.distanceTo(n.center);return Fr.radius=.7071067811865476+a,Fr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(uc.x=u.normal.x>0?n.max.x:n.min.x,uc.y=u.normal.y>0?n.max.y:n.min.y,uc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(uc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Px extends jn{constructor(n,a,s=Zr,u,f,h,d=Ni,v=Ni,g,_=hl,p=1){if(_!==hl&&_!==dl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:n,height:a,depth:p};super(S,u,f,h,d,v,_,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Vp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Bx extends jn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Wr extends Ji{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),v=Math.floor(u),g=d+1,_=v+1,p=n/d,S=a/v,M=[],b=[],R=[],y=[];for(let x=0;x<_;x++){const z=x*S-h;for(let P=0;P<g;P++){const D=P*p-f;b.push(D,-z,0),R.push(0,0,1),y.push(P/d),y.push(1-x/v)}}for(let x=0;x<v;x++)for(let z=0;z<d;z++){const P=z+g*x,D=z+g*(x+1),I=z+1+g*(x+1),B=z+1+g*x;M.push(P,D,B),M.push(D,I,B)}this.setIndex(M),this.setAttribute("position",new Oi(b,3)),this.setAttribute("normal",new Oi(R,3)),this.setAttribute("uv",new Oi(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Wr(n.width,n.height,n.widthSegments,n.heightSegments)}}class kp extends Ji{constructor(n=1,a=32,s=16,u=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:n,widthSegments:a,heightSegments:s,phiStart:u,phiLength:f,thetaStart:h,thetaLength:d},a=Math.max(3,Math.floor(a)),s=Math.max(2,Math.floor(s));const v=Math.min(h+d,Math.PI);let g=0;const _=[],p=new ot,S=new ot,M=[],b=[],R=[],y=[];for(let x=0;x<=s;x++){const z=[],P=x/s;let D=0;x===0&&h===0?D=.5/a:x===s&&v===Math.PI&&(D=-.5/a);for(let I=0;I<=a;I++){const B=I/a;p.x=-n*Math.cos(u+B*f)*Math.sin(h+P*d),p.y=n*Math.cos(h+P*d),p.z=n*Math.sin(u+B*f)*Math.sin(h+P*d),b.push(p.x,p.y,p.z),S.copy(p).normalize(),R.push(S.x,S.y,S.z),y.push(B+D,1-P),z.push(g++)}_.push(z)}for(let x=0;x<s;x++)for(let z=0;z<a;z++){const P=_[x][z+1],D=_[x][z],I=_[x+1][z],B=_[x+1][z+1];(x!==0||h>0)&&M.push(P,D,B),(x!==s-1||v<Math.PI)&&M.push(D,I,B)}this.setIndex(M),this.setAttribute("position",new Oi(b,3)),this.setAttribute("normal",new Oi(R,3)),this.setAttribute("uv",new Oi(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new kp(n.radius,n.widthSegments,n.heightSegments,n.phiStart,n.phiLength,n.thetaStart,n.thetaLength)}}class ET extends Rc{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=SE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class TT extends Rc{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class Fx extends Lx{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,v=u-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=_*this.view.offsetY,v=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class bT extends Ji{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(n){return super.copy(n),this.instanceCount=n.instanceCount,this}toJSON(){const n=super.toJSON();return n.instanceCount=this.instanceCount,n.isInstancedBufferGeometry=!0,n}}class AT extends Si{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}function F0(o,n,a,s){const u=RT(s);switch(a){case Sx:return o*n;case Mx:return o*n/u.components*u.byteLength;case Fp:return o*n/u.components*u.byteLength;case Ex:return o*n*2/u.components*u.byteLength;case Ip:return o*n*2/u.components*u.byteLength;case yx:return o*n*3/u.components*u.byteLength;case Ui:return o*n*4/u.components*u.byteLength;case Hp:return o*n*4/u.components*u.byteLength;case vc:case _c:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case xc:case Sc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case ip:case rp:return Math.max(o,16)*Math.max(n,8)/4;case np:case ap:return Math.max(o,8)*Math.max(n,8)/2;case sp:case op:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case lp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case up:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case cp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case fp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case hp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case dp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case mp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case gp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case vp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case xp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case Sp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case yp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Mp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case Ep:case Tp:case bp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Cp:case wp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function RT(o){switch(o){case Ea:case gx:return{byteLength:1,components:1};case cl:case vx:case vl:return{byteLength:2,components:1};case Pp:case Bp:return{byteLength:2,components:4};case Zr:case zp:case ya:return{byteLength:4,components:1};case _x:case xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Op}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Op);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ix(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function CT(o){const n=new WeakMap;function a(d,v){const g=d.array,_=d.usage,p=g.byteLength,S=o.createBuffer();o.bindBuffer(v,S),o.bufferData(v,g,_),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,v,g){const _=v.array,p=v.updateRanges;if(o.bindBuffer(g,d),p.length===0)o.bufferSubData(g,0,_);else{p.sort((M,b)=>M.start-b.start);let S=0;for(let M=1;M<p.length;M++){const b=p[S],R=p[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++S,p[S]=R)}p.length=S+1;for(let M=0,b=p.length;M<b;M++){const R=p[M];o.bufferSubData(g,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}v.clearUpdateRanges()}v.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const v=n.get(d);v&&(o.deleteBuffer(v.buffer),n.delete(d))}function h(d,v){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=n.get(d);(!_||_.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=n.get(d);if(g===void 0)n.set(d,a(d,v));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,v),g.version=d.version}}return{get:u,remove:f,update:h}}var wT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DT=`#ifdef USE_ALPHAHASH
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
#endif`,UT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zT=`#ifdef USE_AOMAP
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
#endif`,PT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BT=`#ifdef USE_BATCHING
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
#endif`,FT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VT=`#ifdef USE_IRIDESCENCE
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
#endif`,XT=`#ifdef USE_BUMPMAP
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
#endif`,kT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ZT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,JT=`#define PI 3.141592653589793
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
} // validated`,$T=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,v1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,R1=`struct PhysicalMaterial {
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
}`,C1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ib=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ab=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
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
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wb=`uniform sampler2D t2D;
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
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`#include <common>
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
}`,zb=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ib=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`uniform float scale;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Xb=`uniform vec3 diffuse;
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
}`,kb=`#define LAMBERT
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
}`,qb=`#define LAMBERT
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
}`,Yb=`#define MATCAP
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
}`,Wb=`#define MATCAP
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
}`,jb=`#define NORMAL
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
}`,Zb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,Qb=`#define PHONG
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
}`,Jb=`#define STANDARD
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
}`,$b=`#define STANDARD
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
}`,tA=`#define TOON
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
}`,eA=`#define TOON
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
}`,nA=`uniform float size;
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
}`,iA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,rA=`uniform vec3 color;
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
}`,sA=`uniform float rotation;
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
}`,oA=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:wT,alphahash_pars_fragment:DT,alphamap_fragment:UT,alphamap_pars_fragment:NT,alphatest_fragment:LT,alphatest_pars_fragment:OT,aomap_fragment:zT,aomap_pars_fragment:PT,batching_pars_vertex:BT,batching_vertex:FT,begin_vertex:IT,beginnormal_vertex:HT,bsdfs:GT,iridescence_fragment:VT,bumpmap_pars_fragment:XT,clipping_planes_fragment:kT,clipping_planes_pars_fragment:qT,clipping_planes_pars_vertex:YT,clipping_planes_vertex:WT,color_fragment:jT,color_pars_fragment:ZT,color_pars_vertex:KT,color_vertex:QT,common:JT,cube_uv_reflection_fragment:$T,defaultnormal_vertex:t1,displacementmap_pars_vertex:e1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:a1,colorspace_fragment:r1,colorspace_pars_fragment:s1,envmap_fragment:o1,envmap_common_pars_fragment:l1,envmap_pars_fragment:u1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:f1,fog_vertex:h1,fog_pars_vertex:d1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:v1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:x1,lights_pars_begin:S1,lights_toon_fragment:M1,lights_toon_pars_fragment:E1,lights_phong_fragment:T1,lights_phong_pars_fragment:b1,lights_physical_fragment:A1,lights_physical_pars_fragment:R1,lights_fragment_begin:C1,lights_fragment_maps:w1,lights_fragment_end:D1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:O1,map_fragment:z1,map_pars_fragment:P1,map_particle_fragment:B1,map_particle_pars_fragment:F1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:H1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:X1,morphtarget_pars_vertex:k1,morphtarget_vertex:q1,normal_fragment_begin:Y1,normal_fragment_maps:W1,normal_pars_fragment:j1,normal_pars_vertex:Z1,normal_vertex:K1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:tb,iridescence_pars_fragment:eb,opaque_fragment:nb,packing:ib,premultiplied_alpha_fragment:ab,project_vertex:rb,dithering_fragment:sb,dithering_pars_fragment:ob,roughnessmap_fragment:lb,roughnessmap_pars_fragment:ub,shadowmap_pars_fragment:cb,shadowmap_pars_vertex:fb,shadowmap_vertex:hb,shadowmask_pars_fragment:db,skinbase_vertex:pb,skinning_pars_vertex:mb,skinning_vertex:gb,skinnormal_vertex:vb,specularmap_fragment:_b,specularmap_pars_fragment:xb,tonemapping_fragment:Sb,tonemapping_pars_fragment:yb,transmission_fragment:Mb,transmission_pars_fragment:Eb,uv_pars_fragment:Tb,uv_pars_vertex:bb,uv_vertex:Ab,worldpos_vertex:Rb,background_vert:Cb,background_frag:wb,backgroundCube_vert:Db,backgroundCube_frag:Ub,cube_vert:Nb,cube_frag:Lb,depth_vert:Ob,depth_frag:zb,distanceRGBA_vert:Pb,distanceRGBA_frag:Bb,equirect_vert:Fb,equirect_frag:Ib,linedashed_vert:Hb,linedashed_frag:Gb,meshbasic_vert:Vb,meshbasic_frag:Xb,meshlambert_vert:kb,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:Wb,meshnormal_vert:jb,meshnormal_frag:Zb,meshphong_vert:Kb,meshphong_frag:Qb,meshphysical_vert:Jb,meshphysical_frag:$b,meshtoon_vert:tA,meshtoon_frag:eA,points_vert:nA,points_frag:iA,shadow_vert:aA,shadow_frag:rA,sprite_vert:sA,sprite_frag:oA},Gt={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Wi={basic:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Hn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Hn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Hn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Hn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Hn([Gt.points,Gt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Hn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Hn([Gt.common,Gt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Hn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Hn([Gt.sprite,Gt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Hn([Gt.common,Gt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Hn([Gt.lights,Gt.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Wi.physical={uniforms:Hn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const cc={r:0,b:0,g:0},Ir=new Ta,lA=new gn;function uA(o,n,a,s,u,f,h){const d=new Ve(0);let v=f===!0?0:1,g,_,p=null,S=0,M=null;function b(P){let D=P.isScene===!0?P.background:null;return D&&D.isTexture&&(D=(P.backgroundBlurriness>0?a:n).get(D)),D}function R(P){let D=!1;const I=b(P);I===null?x(d,v):I&&I.isColor&&(x(I,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(P,D){const I=b(D);I&&(I.isCubeTexture||I.mapping===Ac)?(_===void 0&&(_=new Wn(new Sl(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:so(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,O,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Ir.copy(D.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),_.material.uniforms.envMap.value=I,_.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(lA.makeRotationFromEuler(Ir)),_.material.toneMapped=De.getTransfer(I.colorSpace)!==qe,(p!==I||S!==I.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=I,S=I.version,M=o.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):I&&I.isTexture&&(g===void 0&&(g=new Wn(new Wr(2,2),new si({name:"BackgroundMaterial",uniforms:so(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=I,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=De.getTransfer(I.colorSpace)!==qe,I.matrixAutoUpdate===!0&&I.updateMatrix(),g.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||S!==I.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=I,S=I.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function x(P,D){P.getRGB(cc,Nx(o)),s.buffers.color.setClear(cc.r,cc.g,cc.b,D,h)}function z(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,D=1){d.set(P),v=D,x(d,v)},getClearAlpha:function(){return v},setClearAlpha:function(P){v=P,x(d,v)},render:R,addToRenderList:y,dispose:z}}function cA(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=S(null);let f=u,h=!1;function d(C,V,rt,ht,vt){let ct=!1;const q=p(ht,rt,V);f!==q&&(f=q,g(f.object)),ct=M(C,ht,rt,vt),ct&&b(C,ht,rt,vt),vt!==null&&n.update(vt,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,D(C,V,rt,ht),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(vt).buffer))}function v(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function p(C,V,rt){const ht=rt.wireframe===!0;let vt=s[C.id];vt===void 0&&(vt={},s[C.id]=vt);let ct=vt[V.id];ct===void 0&&(ct={},vt[V.id]=ct);let q=ct[ht];return q===void 0&&(q=S(v()),ct[ht]=q),q}function S(C){const V=[],rt=[],ht=[];for(let vt=0;vt<a;vt++)V[vt]=0,rt[vt]=0,ht[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:rt,attributeDivisors:ht,object:C,attributes:{},index:null}}function M(C,V,rt,ht){const vt=f.attributes,ct=V.attributes;let q=0;const at=rt.getAttributes();for(const j in at)if(at[j].location>=0){const xt=vt[j];let Pt=ct[j];if(Pt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(Pt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(Pt=C.instanceColor)),xt===void 0||xt.attribute!==Pt||Pt&&xt.data!==Pt.data)return!0;q++}return f.attributesNum!==q||f.index!==ht}function b(C,V,rt,ht){const vt={},ct=V.attributes;let q=0;const at=rt.getAttributes();for(const j in at)if(at[j].location>=0){let xt=ct[j];xt===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor));const Pt={};Pt.attribute=xt,xt&&xt.data&&(Pt.data=xt.data),vt[j]=Pt,q++}f.attributes=vt,f.attributesNum=q,f.index=ht}function R(){const C=f.newAttributes;for(let V=0,rt=C.length;V<rt;V++)C[V]=0}function y(C){x(C,0)}function x(C,V){const rt=f.newAttributes,ht=f.enabledAttributes,vt=f.attributeDivisors;rt[C]=1,ht[C]===0&&(o.enableVertexAttribArray(C),ht[C]=1),vt[C]!==V&&(o.vertexAttribDivisor(C,V),vt[C]=V)}function z(){const C=f.newAttributes,V=f.enabledAttributes;for(let rt=0,ht=V.length;rt<ht;rt++)V[rt]!==C[rt]&&(o.disableVertexAttribArray(rt),V[rt]=0)}function P(C,V,rt,ht,vt,ct,q){q===!0?o.vertexAttribIPointer(C,V,rt,vt,ct):o.vertexAttribPointer(C,V,rt,ht,vt,ct)}function D(C,V,rt,ht){R();const vt=ht.attributes,ct=rt.getAttributes(),q=V.defaultAttributeValues;for(const at in ct){const j=ct[at];if(j.location>=0){let J=vt[at];if(J===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){const xt=J.normalized,Pt=J.itemSize,ae=n.get(J);if(ae===void 0)continue;const Ee=ae.buffer,F=ae.type,dt=ae.bytesPerElement,Q=F===o.INT||F===o.UNSIGNED_INT||J.gpuType===zp;if(J.isInterleavedBufferAttribute){const it=J.data,Mt=it.stride,Lt=J.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<j.locationSize;Ct++)x(j.location+Ct,it.meshPerAttribute);C.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<j.locationSize;Ct++)y(j.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let Ct=0;Ct<j.locationSize;Ct++)P(j.location+Ct,Pt/j.locationSize,F,xt,Mt*dt,(Lt+Pt/j.locationSize*Ct)*dt,Q)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<j.locationSize;it++)x(j.location+it,J.meshPerAttribute);C.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<j.locationSize;it++)y(j.location+it);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let it=0;it<j.locationSize;it++)P(j.location+it,Pt/j.locationSize,F,xt,Pt*dt,Pt/j.locationSize*it*dt,Q)}}else if(q!==void 0){const xt=q[at];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(j.location,xt);break;case 3:o.vertexAttrib3fv(j.location,xt);break;case 4:o.vertexAttrib4fv(j.location,xt);break;default:o.vertexAttrib1fv(j.location,xt)}}}}z()}function I(){X();for(const C in s){const V=s[C];for(const rt in V){const ht=V[rt];for(const vt in ht)_(ht[vt].object),delete ht[vt];delete V[rt]}delete s[C]}}function B(C){if(s[C.id]===void 0)return;const V=s[C.id];for(const rt in V){const ht=V[rt];for(const vt in ht)_(ht[vt].object),delete ht[vt];delete V[rt]}delete s[C.id]}function O(C){for(const V in s){const rt=s[V];if(rt[C.id]===void 0)continue;const ht=rt[C.id];for(const vt in ht)_(ht[vt].object),delete ht[vt];delete rt[C.id]}}function X(){w(),h=!0,f!==u&&(f=u,g(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:X,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:y,disableUnusedAttributes:z}}function fA(o,n,a){let s;function u(g){s=g}function f(g,_){o.drawArrays(s,g,_),a.update(_,s,1)}function h(g,_,p){p!==0&&(o.drawArraysInstanced(s,g,_,p),a.update(_,s,p))}function d(g,_,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,_,0,p);let M=0;for(let b=0;b<p;b++)M+=_[b];a.update(M,s,1)}function v(g,_,p,S){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)h(g[b],_[b],S[b]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,_,0,S,0,p);let b=0;for(let R=0;R<p;R++)b+=_[R]*S[R];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=v}function hA(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(O){return!(O!==Ui&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const X=O===vl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Ea&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ya&&!X)}function v(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const _=v(g);_!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);const p=a.logarithmicDepthBuffer===!0,S=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=b>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:z,maxVaryings:P,maxFragmentUniforms:D,vertexTextures:I,maxSamples:B}}function dA(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Gr,d=new me,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||s!==0||u;return u=S,s=p.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){a=_(p,S,0)},this.setState=function(p,S,M){const b=p.clippingPlanes,R=p.clipIntersection,y=p.clipShadows,x=o.get(p);if(!u||b===null||b.length===0||f&&!y)f?_(null):g();else{const z=f?0:s,P=z*4;let D=x.clippingState||null;v.value=D,D=_(b,S,P,M);for(let I=0;I!==P;++I)D[I]=a[I];x.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function g(){v.value!==a&&(v.value=a,v.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(p,S,M,b){const R=p!==null?p.length:0;let y=null;if(R!==0){if(y=v.value,b!==!0||y===null){const x=M+R*4,z=S.matrixWorldInverse;d.getNormalMatrix(z),(y===null||y.length<x)&&(y=new Float32Array(x));for(let P=0,D=M;P!==R;++P,D+=4)h.copy(p[P]).applyMatrix4(z,d),h.normal.toArray(y,D),y[D+3]=h.constant}v.value=y,v.needsUpdate=!0}return n.numPlanes=R,n.numIntersection=0,y}}function pA(o){let n=new WeakMap;function a(h,d){return d===Jd?h.mapping=ao:d===$d&&(h.mapping=ro),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Jd||d===$d)if(n.has(h)){const v=n.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const g=new _T(v.height);return g.fromEquirectangularTexture(o,h),n.set(h,g),h.addEventListener("dispose",u),a(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const to=4,I0=[.125,.215,.35,.446,.526,.582],kr=20,Od=new Fx,H0=new Ve;let zd=null,Pd=0,Bd=0,Fd=!1;const Vr=(1+Math.sqrt(5))/2,Ks=1/Vr,G0=[new ot(-Vr,Ks,0),new ot(Vr,Ks,0),new ot(-Ks,0,Vr),new ot(Ks,0,Vr),new ot(0,Vr,-Ks),new ot(0,Vr,Ks),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],mA=new ot;class V0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100,f={}){const{size:h=256,position:d=mA}=f;zd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(n,s,u,v,d),a>0&&this._blur(v,0,0,a),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(zd,Pd,Bd),this._renderer.xr.enabled=Fd,n.scissorTest=!1,fc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===ao||n.mapping===ro?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),zd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:vl,format:Ui,colorSpace:Kr,depthBuffer:!1},u=X0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gA(f)),this._blurMaterial=vA(f,n,a)}return u}_compileMaterial(n){const a=new Wn(this._lodPlanes[0],n);this._renderer.compile(a,Od)}_sceneToCubeUV(n,a,s,u,f){const v=new Si(90,1,a,s),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(H0),p.toneMapping=lr,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new wx({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),y=new Wn(new Sl,R);let x=!1;const z=n.background;z?z.isColor&&(R.color.copy(z),n.background=null,x=!0):(R.color.copy(H0),x=!0);for(let P=0;P<6;P++){const D=P%3;D===0?(v.up.set(0,g[P],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x+_[P],f.y,f.z)):D===1?(v.up.set(0,0,g[P]),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y+_[P],f.z)):(v.up.set(0,g[P],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y,f.z+_[P]));const I=this._cubeSize;fc(u,D*I,P>2?I:0,I,I),p.setRenderTarget(u),x&&p.render(y,v),p.render(n,v)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=S,n.background=z}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===ao||n.mapping===ro;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=k0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Wn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const v=this._cubeSize;fc(a,0,0,3*v,2*v),s.setRenderTarget(a),s.render(h,Od)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=G0[(u-f-1)%G0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const v=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,p=new Wn(this._lodPlanes[u],g),S=g.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*kr-1),R=f/b,y=isFinite(f)?1+Math.floor(_*R):kr;y>kr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${kr}`);const x=[];let z=0;for(let O=0;O<kr;++O){const X=O/R,w=Math.exp(-X*X/2);x.push(w),O===0?z+=w:O<y&&(z+=2*w)}for(let O=0;O<x.length;O++)x[O]=x[O]/z;S.envMap.value=n.texture,S.samples.value=y,S.weights.value=x,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:P}=this;S.dTheta.value=b,S.mipInt.value=P-s;const D=this._sizeLods[u],I=3*D*(u>P-to?u-P+to:0),B=4*(this._cubeSize-D);fc(a,I,B,3*D,2*D),v.setRenderTarget(a),v.render(p,Od)}}function gA(o){const n=[],a=[],s=[];let u=o;const f=o-to+1+I0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let v=1/d;h>o-to?v=I0[h-o+to-1]:h===0&&(v=0),s.push(v);const g=1/(d-2),_=-g,p=1+g,S=[_,_,p,_,p,p,_,_,p,p,_,p],M=6,b=6,R=3,y=2,x=1,z=new Float32Array(R*b*M),P=new Float32Array(y*b*M),D=new Float32Array(x*b*M);for(let B=0;B<M;B++){const O=B%3*2/3-1,X=B>2?0:-1,w=[O,X,0,O+2/3,X,0,O+2/3,X+1,0,O,X,0,O+2/3,X+1,0,O,X+1,0];z.set(w,R*b*B),P.set(S,y*b*B);const C=[B,B,B,B,B,B];D.set(C,x*b*B)}const I=new Ji;I.setAttribute("position",new Li(z,R)),I.setAttribute("uv",new Li(P,y)),I.setAttribute("faceIndex",new Li(D,x)),n.push(I),u>to&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function X0(o,n,a){const s=new cr(o,n,a);return s.texture.mapping=Ac,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function vA(o,n,a){const s=new Float32Array(kr),u=new ot(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:qp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function k0(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function q0(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function qp(){return`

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
	`}function _A(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const v=d.mapping,g=v===Jd||v===$d,_=v===ao||v===ro;if(g||_){let p=n.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return a===null&&(a=new V0(o)),p=g?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return g&&M&&M.height>0||_&&M&&u(M)?(a===null&&(a=new V0(o)),p=g?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let v=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&v++;return v===g}function f(d){const v=d.target;v.removeEventListener("dispose",f);const g=n.get(v);g!==void 0&&(n.delete(v),g.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function xA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&ml("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function SA(o,n,a,s){const u={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&n.remove(S.index);for(const b in S.attributes)n.remove(S.attributes[b]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(n.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,a.memory.geometries--}function d(p,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,a.memory.geometries++),S}function v(p){const S=p.attributes;for(const M in S)n.update(S[M],o.ARRAY_BUFFER)}function g(p){const S=[],M=p.index,b=p.attributes.position;let R=0;if(M!==null){const z=M.array;R=M.version;for(let P=0,D=z.length;P<D;P+=3){const I=z[P+0],B=z[P+1],O=z[P+2];S.push(I,B,B,O,O,I)}}else if(b!==void 0){const z=b.array;R=b.version;for(let P=0,D=z.length/3-1;P<D;P+=3){const I=P+0,B=P+1,O=P+2;S.push(I,B,B,O,O,I)}}else return;const y=new(bx(S)?Ux:Dx)(S,1);y.version=R;const x=f.get(p);x&&n.remove(x),f.set(p,y)}function _(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:d,update:v,getWireframeAttribute:_}}function yA(o,n,a){let s;function u(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function v(S,M){o.drawElements(s,M,f,S*h),a.update(M,s,1)}function g(S,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,S*h,b),a.update(M,s,b))}function _(S,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,b);let y=0;for(let x=0;x<b;x++)y+=M[x];a.update(y,s,1)}function p(S,M,b,R){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<S.length;x++)g(S[x]/h,M[x],R[x]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,R,0,b);let x=0;for(let z=0;z<b;z++)x+=M[z]*R[z];a.update(x,s,1)}}this.setMode=u,this.setIndex=d,this.render=v,this.renderInstances=g,this.renderMultiDraw=_,this.renderMultiDrawInstances=p}function MA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function EA(o,n,a){const s=new WeakMap,u=new We;function f(h,d,v){const g=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=_!==void 0?_.length:0;let S=s.get(d);if(S===void 0||S.count!==p){let C=function(){X.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var M=C;S!==void 0&&S.texture.dispose();const b=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],z=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let D=0;b===!0&&(D=1),R===!0&&(D=2),y===!0&&(D=3);let I=d.attributes.position.count*D,B=1;I>n.maxTextureSize&&(B=Math.ceil(I/n.maxTextureSize),I=n.maxTextureSize);const O=new Float32Array(I*B*4*p),X=new Ax(O,I,B,p);X.type=ya,X.needsUpdate=!0;const w=D*4;for(let V=0;V<p;V++){const rt=x[V],ht=z[V],vt=P[V],ct=I*B*4*V;for(let q=0;q<rt.count;q++){const at=q*w;b===!0&&(u.fromBufferAttribute(rt,q),O[ct+at+0]=u.x,O[ct+at+1]=u.y,O[ct+at+2]=u.z,O[ct+at+3]=0),R===!0&&(u.fromBufferAttribute(ht,q),O[ct+at+4]=u.x,O[ct+at+5]=u.y,O[ct+at+6]=u.z,O[ct+at+7]=0),y===!0&&(u.fromBufferAttribute(vt,q),O[ct+at+8]=u.x,O[ct+at+9]=u.y,O[ct+at+10]=u.z,O[ct+at+11]=vt.itemSize===4?u.w:1)}}S={count:p,texture:X,size:new we(I,B)},s.set(d,S),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let y=0;y<g.length;y++)b+=g[y];const R=d.morphTargetsRelative?1:1-b;v.getUniforms().setValue(o,"morphTargetBaseInfluence",R),v.getUniforms().setValue(o,"morphTargetInfluences",g)}v.getUniforms().setValue(o,"morphTargetsTexture",S.texture,a),v.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function TA(o,n,a,s){let u=new WeakMap;function f(v){const g=s.render.frame,_=v.geometry,p=n.get(v,_);if(u.get(p)!==g&&(n.update(p),u.set(p,g)),v.isInstancedMesh&&(v.hasEventListener("dispose",d)===!1&&v.addEventListener("dispose",d),u.get(v)!==g&&(a.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&a.update(v.instanceColor,o.ARRAY_BUFFER),u.set(v,g))),v.isSkinnedMesh){const S=v.skeleton;u.get(S)!==g&&(S.update(),u.set(S,g))}return p}function h(){u=new WeakMap}function d(v){const g=v.target;g.removeEventListener("dispose",d),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:h}}const Hx=new jn,Y0=new Px(1,1),Gx=new Ax,Vx=new tT,Xx=new Ox,W0=[],j0=[],Z0=new Float32Array(16),K0=new Float32Array(9),Q0=new Float32Array(4);function uo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=W0[u];if(f===void 0&&(f=new Float32Array(u),W0[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function vn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function _n(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Cc(o,n){let a=j0[n];a===void 0&&(a=new Int32Array(n),j0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function bA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function AA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2fv(this.addr,n),_n(a,n)}}function RA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(vn(a,n))return;o.uniform3fv(this.addr,n),_n(a,n)}}function CA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4fv(this.addr,n),_n(a,n)}}function wA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;Q0.set(s),o.uniformMatrix2fv(this.addr,!1,Q0),_n(a,s)}}function DA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;K0.set(s),o.uniformMatrix3fv(this.addr,!1,K0),_n(a,s)}}function UA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;Z0.set(s),o.uniformMatrix4fv(this.addr,!1,Z0),_n(a,s)}}function NA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function LA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2iv(this.addr,n),_n(a,n)}}function OA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3iv(this.addr,n),_n(a,n)}}function zA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4iv(this.addr,n),_n(a,n)}}function PA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function BA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2uiv(this.addr,n),_n(a,n)}}function FA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3uiv(this.addr,n),_n(a,n)}}function IA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4uiv(this.addr,n),_n(a,n)}}function HA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Y0.compareFunction=Tx,f=Y0):f=Hx,a.setTexture2D(n||f,u)}function GA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Vx,u)}function VA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||Xx,u)}function XA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||Gx,u)}function kA(o){switch(o){case 5126:return bA;case 35664:return AA;case 35665:return RA;case 35666:return CA;case 35674:return wA;case 35675:return DA;case 35676:return UA;case 5124:case 35670:return NA;case 35667:case 35671:return LA;case 35668:case 35672:return OA;case 35669:case 35673:return zA;case 5125:return PA;case 36294:return BA;case 36295:return FA;case 36296:return IA;case 35678:case 36198:case 36298:case 36306:case 35682:return HA;case 35679:case 36299:case 36307:return GA;case 35680:case 36300:case 36308:case 36293:return VA;case 36289:case 36303:case 36311:case 36292:return XA}}function qA(o,n){o.uniform1fv(this.addr,n)}function YA(o,n){const a=uo(n,this.size,2);o.uniform2fv(this.addr,a)}function WA(o,n){const a=uo(n,this.size,3);o.uniform3fv(this.addr,a)}function jA(o,n){const a=uo(n,this.size,4);o.uniform4fv(this.addr,a)}function ZA(o,n){const a=uo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function KA(o,n){const a=uo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function QA(o,n){const a=uo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function JA(o,n){o.uniform1iv(this.addr,n)}function $A(o,n){o.uniform2iv(this.addr,n)}function tR(o,n){o.uniform3iv(this.addr,n)}function eR(o,n){o.uniform4iv(this.addr,n)}function nR(o,n){o.uniform1uiv(this.addr,n)}function iR(o,n){o.uniform2uiv(this.addr,n)}function aR(o,n){o.uniform3uiv(this.addr,n)}function rR(o,n){o.uniform4uiv(this.addr,n)}function sR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||Hx,f[h])}function oR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||Vx,f[h])}function lR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||Xx,f[h])}function uR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||Gx,f[h])}function cR(o){switch(o){case 5126:return qA;case 35664:return YA;case 35665:return WA;case 35666:return jA;case 35674:return ZA;case 35675:return KA;case 35676:return QA;case 5124:case 35670:return JA;case 35667:case 35671:return $A;case 35668:case 35672:return tR;case 35669:case 35673:return eR;case 5125:return nR;case 36294:return iR;case 36295:return aR;case 36296:return rR;case 35678:case 36198:case 36298:case 36306:case 35682:return sR;case 35679:case 36299:case 36307:return oR;case 35680:case 36300:case 36308:case 36293:return lR;case 36289:case 36303:case 36311:case 36292:return uR}}class fR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=kA(a.type)}}class hR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=cR(a.type)}}class dR{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const Id=/(\w+)(\])?(\[|\.)?/g;function J0(o,n){o.seq.push(n),o.map[n.id]=n}function pR(o,n,a){const s=o.name,u=s.length;for(Id.lastIndex=0;;){const f=Id.exec(s),h=Id.lastIndex;let d=f[1];const v=f[2]==="]",g=f[3];if(v&&(d=d|0),g===void 0||g==="["&&h+2===u){J0(a,g===void 0?new fR(d,o,n):new hR(d,o,n));break}else{let p=a.map[d];p===void 0&&(p=new dR(d),J0(a,p)),a=p}}}class yc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);pR(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],v=s[d.id];v.needsUpdate!==!1&&d.setValue(n,v.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function $0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const mR=37297;let gR=0;function vR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const tx=new me;function _R(o){De._getMatrix(tx,De.workingColorSpace,o);const n=`mat3( ${tx.elements.map(a=>a.toFixed(4))} )`;switch(De.getTransfer(o)){case Ec:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function ex(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+vR(o.getShaderSource(n),d)}else return f}function xR(o,n){const a=_R(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function SR(o,n){let a;switch(n){case hE:a="Linear";break;case dE:a="Reinhard";break;case pE:a="Cineon";break;case mE:a="ACESFilmic";break;case vE:a="AgX";break;case _E:a="Neutral";break;case gE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const hc=new ot;function yR(){De.getLuminanceCoefficients(hc);const o=hc.x.toFixed(4),n=hc.y.toFixed(4),a=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function ER(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function TR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function ol(o){return o!==""}function nx(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ix(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const bR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(o){return o.replace(bR,RR)}const AR=new Map;function RR(o,n){let a=ge[n];if(a===void 0){const s=AR.get(n);if(s!==void 0)a=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Dp(a)}const CR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ax(o){return o.replace(CR,wR)}function wR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function rx(o){let n=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function DR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===dx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===qM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Sa&&(n="SHADOWMAP_TYPE_VSM"),n}function UR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case ro:n="ENVMAP_TYPE_CUBE";break;case Ac:n="ENVMAP_TYPE_CUBE_UV";break}return n}function NR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ro:n="ENVMAP_MODE_REFRACTION";break}return n}function LR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case px:n="ENVMAP_BLENDING_MULTIPLY";break;case cE:n="ENVMAP_BLENDING_MIX";break;case fE:n="ENVMAP_BLENDING_ADD";break}return n}function OR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function zR(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const v=DR(a),g=UR(a),_=NR(a),p=LR(a),S=OR(a),M=MR(a),b=ER(f),R=u.createProgram();let y,x,z=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ol).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ol).join(`
`),x.length>0&&(x+=`
`)):(y=[rx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),x=[rx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+_:"",a.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==lr?"#define TONE_MAPPING":"",a.toneMapping!==lr?ge.tonemapping_pars_fragment:"",a.toneMapping!==lr?SR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,xR("linearToOutputTexel",a.outputColorSpace),yR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ol).join(`
`)),h=Dp(h),h=nx(h,a),h=ix(h,a),d=Dp(d),d=nx(d,a),d=ix(d,a),h=ax(h),d=ax(d),a.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",a.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=z+y+h,D=z+x+d,I=$0(u,u.VERTEX_SHADER,P),B=$0(u,u.FRAGMENT_SHADER,D);u.attachShader(R,I),u.attachShader(R,B),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function O(V){if(o.debug.checkShaderErrors){const rt=u.getProgramInfoLog(R)||"",ht=u.getShaderInfoLog(I)||"",vt=u.getShaderInfoLog(B)||"",ct=rt.trim(),q=ht.trim(),at=vt.trim();let j=!0,J=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(j=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,I,B);else{const xt=ex(u,I,"vertex"),Pt=ex(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ct+`
`+xt+`
`+Pt)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(q===""||at==="")&&(J=!1);J&&(V.diagnostics={runnable:j,programLog:ct,vertexShader:{log:q,prefix:y},fragmentShader:{log:at,prefix:x}})}u.deleteShader(I),u.deleteShader(B),X=new yc(u,R),w=TR(u,R)}let X;this.getUniforms=function(){return X===void 0&&O(this),X};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(R,mR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=gR++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=I,this.fragmentShader=B,this}let PR=0;class BR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new FR(n),a.set(n,s)),s}}class FR{constructor(n){this.id=PR++,this.code=n,this.usedTimes=0}}function IR(o,n,a,s,u,f,h){const d=new Rx,v=new BR,g=new Set,_=[],p=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return g.add(w),w===0?"uv":`uv${w}`}function y(w,C,V,rt,ht){const vt=rt.fog,ct=ht.geometry,q=w.isMeshStandardMaterial?rt.environment:null,at=(w.isMeshStandardMaterial?a:n).get(w.envMap||q),j=at&&at.mapping===Ac?at.image.height:null,J=b[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const xt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Pt=xt!==void 0?xt.length:0;let ae=0;ct.morphAttributes.position!==void 0&&(ae=1),ct.morphAttributes.normal!==void 0&&(ae=2),ct.morphAttributes.color!==void 0&&(ae=3);let Ee,F,dt,Q;if(J){const Te=Wi[J];Ee=Te.vertexShader,F=Te.fragmentShader}else Ee=w.vertexShader,F=w.fragmentShader,v.update(w),dt=v.getVertexShaderID(w),Q=v.getFragmentShaderID(w);const it=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Lt=ht.isInstancedMesh===!0,Ct=ht.isBatchedMesh===!0,Et=!!w.map,St=!!w.matcap,U=!!at,le=!!w.aoMap,Bt=!!w.lightMap,Vt=!!w.bumpMap,At=!!w.normalMap,Wt=!!w.displacementMap,zt=!!w.emissiveMap,ie=!!w.metalnessMap,se=!!w.roughnessMap,xe=w.anisotropy>0,N=w.clearcoat>0,T=w.dispersion>0,et=w.iridescence>0,pt=w.sheen>0,yt=w.transmission>0,ft=xe&&!!w.anisotropyMap,kt=N&&!!w.clearcoatMap,Dt=N&&!!w.clearcoatNormalMap,jt=N&&!!w.clearcoatRoughnessMap,$t=et&&!!w.iridescenceMap,Rt=et&&!!w.iridescenceThicknessMap,Ft=pt&&!!w.sheenColorMap,oe=pt&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,It=!!w.specularColorMap,he=!!w.specularIntensityMap,G=yt&&!!w.transmissionMap,wt=yt&&!!w.thicknessMap,Nt=!!w.gradientMap,Yt=!!w.alphaMap,Tt=w.alphaTest>0,_t=!!w.alphaHash,Qt=!!w.extensions;let fe=lr;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fe=o.toneMapping);const Xe={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Ee,fragmentShader:F,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Ct,batchingColor:Ct&&ht._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&ht.instanceColor!==null,instancingMorph:Lt&&ht.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:it===null?o.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Kr,alphaToCoverage:!!w.alphaToCoverage,map:Et,matcap:St,envMap:U,envMapMode:U&&at.mapping,envMapCubeUVHeight:j,aoMap:le,lightMap:Bt,bumpMap:Vt,normalMap:At,displacementMap:S&&Wt,emissiveMap:zt,normalMapObjectSpace:At&&w.normalMapType===EE,normalMapTangentSpace:At&&w.normalMapType===ME,metalnessMap:ie,roughnessMap:se,anisotropy:xe,anisotropyMap:ft,clearcoat:N,clearcoatMap:kt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:jt,dispersion:T,iridescence:et,iridescenceMap:$t,iridescenceThicknessMap:Rt,sheen:pt,sheenColorMap:Ft,sheenRoughnessMap:oe,specularMap:Jt,specularColorMap:It,specularIntensityMap:he,transmission:yt,transmissionMap:G,thicknessMap:wt,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===eo&&w.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Tt,alphaHash:_t,combine:w.combine,mapUv:Et&&R(w.map.channel),aoMapUv:le&&R(w.aoMap.channel),lightMapUv:Bt&&R(w.lightMap.channel),bumpMapUv:Vt&&R(w.bumpMap.channel),normalMapUv:At&&R(w.normalMap.channel),displacementMapUv:Wt&&R(w.displacementMap.channel),emissiveMapUv:zt&&R(w.emissiveMap.channel),metalnessMapUv:ie&&R(w.metalnessMap.channel),roughnessMapUv:se&&R(w.roughnessMap.channel),anisotropyMapUv:ft&&R(w.anisotropyMap.channel),clearcoatMapUv:kt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:oe&&R(w.sheenRoughnessMap.channel),specularMapUv:Jt&&R(w.specularMap.channel),specularColorMapUv:It&&R(w.specularColorMap.channel),specularIntensityMapUv:he&&R(w.specularIntensityMap.channel),transmissionMapUv:G&&R(w.transmissionMap.channel),thicknessMapUv:wt&&R(w.thicknessMap.channel),alphaMapUv:Yt&&R(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(At||xe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:ht.isPoints===!0&&!!ct.attributes.uv&&(Et||Yt),fog:!!vt,useFog:w.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:ht.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:ae,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:Et&&w.map.isVideoTexture===!0&&De.getTransfer(w.map.colorSpace)===qe,decodeVideoTextureEmissive:zt&&w.emissiveMap.isVideoTexture===!0&&De.getTransfer(w.emissiveMap.colorSpace)===qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ji,flipSided:w.side===Gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xe.vertexUv1s=g.has(1),Xe.vertexUv2s=g.has(2),Xe.vertexUv3s=g.has(3),g.clear(),Xe}function x(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const V in w.defines)C.push(V),C.push(w.defines[V]);return w.isRawShaderMaterial===!1&&(z(C,w),P(C,w),C.push(o.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function z(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function P(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const C=b[w.type];let V;if(C){const rt=Wi[C];V=pT.clone(rt.uniforms)}else V=w.uniforms;return V}function I(w,C){let V;for(let rt=0,ht=_.length;rt<ht;rt++){const vt=_[rt];if(vt.cacheKey===C){V=vt,++V.usedTimes;break}}return V===void 0&&(V=new zR(o,C,w,f),_.push(V)),V}function B(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function O(w){v.remove(w)}function X(){v.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:D,acquireProgram:I,releaseProgram:B,releaseShaderCache:O,programs:_,dispose:X}}function HR(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,v){o.get(h)[d]=v}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function GR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function sx(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ox(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(p,S,M,b,R,y){let x=o[n];return x===void 0?(x={id:p.id,object:p,geometry:S,material:M,groupOrder:b,renderOrder:p.renderOrder,z:R,group:y},o[n]=x):(x.id=p.id,x.object=p,x.geometry=S,x.material=M,x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=R,x.group=y),n++,x}function d(p,S,M,b,R,y){const x=h(p,S,M,b,R,y);M.transmission>0?s.push(x):M.transparent===!0?u.push(x):a.push(x)}function v(p,S,M,b,R,y){const x=h(p,S,M,b,R,y);M.transmission>0?s.unshift(x):M.transparent===!0?u.unshift(x):a.unshift(x)}function g(p,S){a.length>1&&a.sort(p||GR),s.length>1&&s.sort(S||sx),u.length>1&&u.sort(S||sx)}function _(){for(let p=n,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:v,finish:_,sort:g}}function VR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new ox,o.set(s,[h])):u>=f.length?(h=new ox,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function XR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ot,color:new Ve};break;case"SpotLight":a={position:new ot,direction:new ot,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ot,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ot,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":a={color:new Ve,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[n.id]=a,a}}}function kR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let qR=0;function YR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function WR(o){const n=new XR,a=kR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ot);const u=new ot,f=new gn,h=new gn;function d(g){let _=0,p=0,S=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,b=0,R=0,y=0,x=0,z=0,P=0,D=0,I=0,B=0,O=0;g.sort(YR);for(let w=0,C=g.length;w<C;w++){const V=g[w],rt=V.color,ht=V.intensity,vt=V.distance,ct=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=rt.r*ht,p+=rt.g*ht,S+=rt.b*ht;else if(V.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(V.sh.coefficients[q],ht);O++}else if(V.isDirectionalLight){const q=n.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const at=V.shadow,j=a.get(V);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.directionalShadow[M]=j,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=V.shadow.matrix,z++}s.directional[M]=q,M++}else if(V.isSpotLight){const q=n.get(V);q.position.setFromMatrixPosition(V.matrixWorld),q.color.copy(rt).multiplyScalar(ht),q.distance=vt,q.coneCos=Math.cos(V.angle),q.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),q.decay=V.decay,s.spot[R]=q;const at=V.shadow;if(V.map&&(s.spotLightMap[I]=V.map,I++,at.updateMatrices(V),V.castShadow&&B++),s.spotLightMatrix[R]=at.matrix,V.castShadow){const j=a.get(V);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,s.spotShadow[R]=j,s.spotShadowMap[R]=ct,D++}R++}else if(V.isRectAreaLight){const q=n.get(V);q.color.copy(rt).multiplyScalar(ht),q.halfWidth.set(V.width*.5,0,0),q.halfHeight.set(0,V.height*.5,0),s.rectArea[y]=q,y++}else if(V.isPointLight){const q=n.get(V);if(q.color.copy(V.color).multiplyScalar(V.intensity),q.distance=V.distance,q.decay=V.decay,V.castShadow){const at=V.shadow,j=a.get(V);j.shadowIntensity=at.intensity,j.shadowBias=at.bias,j.shadowNormalBias=at.normalBias,j.shadowRadius=at.radius,j.shadowMapSize=at.mapSize,j.shadowCameraNear=at.camera.near,j.shadowCameraFar=at.camera.far,s.pointShadow[b]=j,s.pointShadowMap[b]=ct,s.pointShadowMatrix[b]=V.shadow.matrix,P++}s.point[b]=q,b++}else if(V.isHemisphereLight){const q=n.get(V);q.skyColor.copy(V.color).multiplyScalar(ht),q.groundColor.copy(V.groundColor).multiplyScalar(ht),s.hemi[x]=q,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=p,s.ambient[2]=S;const X=s.hash;(X.directionalLength!==M||X.pointLength!==b||X.spotLength!==R||X.rectAreaLength!==y||X.hemiLength!==x||X.numDirectionalShadows!==z||X.numPointShadows!==P||X.numSpotShadows!==D||X.numSpotMaps!==I||X.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=y,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=z,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=D+I-B,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=O,X.directionalLength=M,X.pointLength=b,X.spotLength=R,X.rectAreaLength=y,X.hemiLength=x,X.numDirectionalShadows=z,X.numPointShadows=P,X.numSpotShadows=D,X.numSpotMaps=I,X.numLightProbes=O,s.version=qR++)}function v(g,_){let p=0,S=0,M=0,b=0,R=0;const y=_.matrixWorldInverse;for(let x=0,z=g.length;x<z;x++){const P=g[x];if(P.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(P.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(P.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),b++}else if(P.isPointLight){const D=s.point[S];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(y),S++}else if(P.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(y),R++}}}return{setup:d,setupView:v,state:s}}function lx(o){const n=new WR(o),a=[],s=[];function u(_){g.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function h(_){s.push(_)}function d(){n.setup(a)}function v(_){n.setupView(a,_)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:v,pushLight:f,pushShadow:h}}function jR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new lx(o),n.set(u,[d])):f>=h.length?(d=new lx(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const ZR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KR=`uniform sampler2D shadow_pass;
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
}`;function QR(o,n,a){let s=new zx;const u=new we,f=new we,h=new We,d=new ET({depthPacking:yE}),v=new TT,g={},_=a.maxTextureSize,p={[ur]:Gn,[Gn]:ur,[ji]:ji},S=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:ZR,fragmentShader:KR}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ji;b.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Wn(b,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dx;let x=this.type;this.render=function(B,O,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const w=o.getRenderTarget(),C=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(or),rt.buffers.depth.getReversed()===!0?rt.buffers.color.setClear(0,0,0,0):rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const ht=x!==Sa&&this.type===Sa,vt=x===Sa&&this.type!==Sa;for(let ct=0,q=B.length;ct<q;ct++){const at=B[ct],j=at.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;u.copy(j.mapSize);const J=j.getFrameExtents();if(u.multiply(J),f.copy(j.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/J.x),u.x=f.x*J.x,j.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/J.y),u.y=f.y*J.y,j.mapSize.y=f.y)),j.map===null||ht===!0||vt===!0){const Pt=this.type!==Sa?{minFilter:Ni,magFilter:Ni}:{};j.map!==null&&j.map.dispose(),j.map=new cr(u.x,u.y,Pt),j.map.texture.name=at.name+".shadowMap",j.camera.updateProjectionMatrix()}o.setRenderTarget(j.map),o.clear();const xt=j.getViewportCount();for(let Pt=0;Pt<xt;Pt++){const ae=j.getViewport(Pt);h.set(f.x*ae.x,f.y*ae.y,f.x*ae.z,f.y*ae.w),rt.viewport(h),j.updateMatrices(at,Pt),s=j.getFrustum(),D(O,X,j.camera,at,this.type)}j.isPointLightShadow!==!0&&this.type===Sa&&z(j,X),j.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(w,C,V)};function z(B,O){const X=n.update(R);S.defines.VSM_SAMPLES!==B.blurSamples&&(S.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new cr(u.x,u.y)),S.uniforms.shadow_pass.value=B.map.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(O,null,X,S,R,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(O,null,X,M,R,null)}function P(B,O,X,w){let C=null;const V=X.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(V!==void 0)C=V;else if(C=X.isPointLight===!0?v:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const rt=C.uuid,ht=O.uuid;let vt=g[rt];vt===void 0&&(vt={},g[rt]=vt);let ct=vt[ht];ct===void 0&&(ct=C.clone(),vt[ht]=ct,O.addEventListener("dispose",I)),C=ct}if(C.visible=O.visible,C.wireframe=O.wireframe,w===Sa?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:p[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,X.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const rt=o.properties.get(C);rt.light=X}return C}function D(B,O,X,w,C){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Sa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,B.matrixWorld);const ht=n.update(B),vt=B.material;if(Array.isArray(vt)){const ct=ht.groups;for(let q=0,at=ct.length;q<at;q++){const j=ct[q],J=vt[j.materialIndex];if(J&&J.visible){const xt=P(B,J,w,C);B.onBeforeShadow(o,B,O,X,ht,xt,j),o.renderBufferDirect(X,null,ht,xt,B,j),B.onAfterShadow(o,B,O,X,ht,xt,j)}}}else if(vt.visible){const ct=P(B,vt,w,C);B.onBeforeShadow(o,B,O,X,ht,ct,null),o.renderBufferDirect(X,null,ht,ct,B,null),B.onAfterShadow(o,B,O,X,ht,ct,null)}}const rt=B.children;for(let ht=0,vt=rt.length;ht<vt;ht++)D(rt[ht],O,X,w,C)}function I(B){B.target.removeEventListener("dispose",I);for(const X in g){const w=g[X],C=B.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const JR={[qd]:Yd,[Wd]:Kd,[jd]:Qd,[io]:Zd,[Yd]:qd,[Kd]:Wd,[Qd]:jd,[Zd]:io};function $R(o,n){function a(){let G=!1;const wt=new We;let Nt=null;const Yt=new We(0,0,0,0);return{setMask:function(Tt){Nt!==Tt&&!G&&(o.colorMask(Tt,Tt,Tt,Tt),Nt=Tt)},setLocked:function(Tt){G=Tt},setClear:function(Tt,_t,Qt,fe,Xe){Xe===!0&&(Tt*=fe,_t*=fe,Qt*=fe),wt.set(Tt,_t,Qt,fe),Yt.equals(wt)===!1&&(o.clearColor(Tt,_t,Qt,fe),Yt.copy(wt))},reset:function(){G=!1,Nt=null,Yt.set(-1,0,0,0)}}}function s(){let G=!1,wt=!1,Nt=null,Yt=null,Tt=null;return{setReversed:function(_t){if(wt!==_t){const Qt=n.get("EXT_clip_control");_t?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),wt=_t;const fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return wt},setTest:function(_t){_t?it(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(_t){Nt!==_t&&!G&&(o.depthMask(_t),Nt=_t)},setFunc:function(_t){if(wt&&(_t=JR[_t]),Yt!==_t){switch(_t){case qd:o.depthFunc(o.NEVER);break;case Yd:o.depthFunc(o.ALWAYS);break;case Wd:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case jd:o.depthFunc(o.EQUAL);break;case Zd:o.depthFunc(o.GEQUAL);break;case Kd:o.depthFunc(o.GREATER);break;case Qd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Yt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){Tt!==_t&&(wt&&(_t=1-_t),o.clearDepth(_t),Tt=_t)},reset:function(){G=!1,Nt=null,Yt=null,Tt=null,wt=!1}}}function u(){let G=!1,wt=null,Nt=null,Yt=null,Tt=null,_t=null,Qt=null,fe=null,Xe=null;return{setTest:function(Te){G||(Te?it(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Te){wt!==Te&&!G&&(o.stencilMask(Te),wt=Te)},setFunc:function(Te,tn,dn){(Nt!==Te||Yt!==tn||Tt!==dn)&&(o.stencilFunc(Te,tn,dn),Nt=Te,Yt=tn,Tt=dn)},setOp:function(Te,tn,dn){(_t!==Te||Qt!==tn||fe!==dn)&&(o.stencilOp(Te,tn,dn),_t=Te,Qt=tn,fe=dn)},setLocked:function(Te){G=Te},setClear:function(Te){Xe!==Te&&(o.clearStencil(Te),Xe=Te)},reset:function(){G=!1,wt=null,Nt=null,Yt=null,Tt=null,_t=null,Qt=null,fe=null,Xe=null}}}const f=new a,h=new s,d=new u,v=new WeakMap,g=new WeakMap;let _={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,x=null,z=null,P=null,D=null,I=null,B=null,O=new Ve(0,0,0),X=0,w=!1,C=null,V=null,rt=null,ht=null,vt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,at=0;const j=o.getParameter(o.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=at>=2);let J=null,xt={};const Pt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),Ee=new We().fromArray(Pt),F=new We().fromArray(ae);function dt(G,wt,Nt,Yt){const Tt=new Uint8Array(4),_t=o.createTexture();o.bindTexture(G,_t),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qt=0;Qt<Nt;Qt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Yt,0,o.RGBA,o.UNSIGNED_BYTE,Tt):o.texImage2D(wt+Qt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Tt);return _t}const Q={};Q[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),Q[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Q[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),it(o.DEPTH_TEST),h.setFunc(io),Vt(!1),At(f0),it(o.CULL_FACE),le(or);function it(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function Mt(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function Lt(G,wt){return p[G]!==wt?(o.bindFramebuffer(G,wt),p[G]=wt,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=wt),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function Ct(G,wt){let Nt=M,Yt=!1;if(G){Nt=S.get(wt),Nt===void 0&&(Nt=[],S.set(wt,Nt));const Tt=G.textures;if(Nt.length!==Tt.length||Nt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Qt=Tt.length;_t<Qt;_t++)Nt[_t]=o.COLOR_ATTACHMENT0+_t;Nt.length=Tt.length,Yt=!0}}else Nt[0]!==o.BACK&&(Nt[0]=o.BACK,Yt=!0);Yt&&o.drawBuffers(Nt)}function Et(G){return b!==G?(o.useProgram(G),b=G,!0):!1}const St={[Xr]:o.FUNC_ADD,[WM]:o.FUNC_SUBTRACT,[jM]:o.FUNC_REVERSE_SUBTRACT};St[ZM]=o.MIN,St[KM]=o.MAX;const U={[QM]:o.ZERO,[JM]:o.ONE,[$M]:o.SRC_COLOR,[Xd]:o.SRC_ALPHA,[rE]:o.SRC_ALPHA_SATURATE,[iE]:o.DST_COLOR,[eE]:o.DST_ALPHA,[tE]:o.ONE_MINUS_SRC_COLOR,[kd]:o.ONE_MINUS_SRC_ALPHA,[aE]:o.ONE_MINUS_DST_COLOR,[nE]:o.ONE_MINUS_DST_ALPHA,[sE]:o.CONSTANT_COLOR,[oE]:o.ONE_MINUS_CONSTANT_COLOR,[lE]:o.CONSTANT_ALPHA,[uE]:o.ONE_MINUS_CONSTANT_ALPHA};function le(G,wt,Nt,Yt,Tt,_t,Qt,fe,Xe,Te){if(G===or){R===!0&&(Mt(o.BLEND),R=!1);return}if(R===!1&&(it(o.BLEND),R=!0),G!==YM){if(G!==y||Te!==w){if((x!==Xr||D!==Xr)&&(o.blendEquation(o.FUNC_ADD),x=Xr,D=Xr),Te)switch(G){case eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h0:o.blendFunc(o.ONE,o.ONE);break;case d0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case p0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case h0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case d0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case p0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}z=null,P=null,I=null,B=null,O.set(0,0,0),X=0,y=G,w=Te}return}Tt=Tt||wt,_t=_t||Nt,Qt=Qt||Yt,(wt!==x||Tt!==D)&&(o.blendEquationSeparate(St[wt],St[Tt]),x=wt,D=Tt),(Nt!==z||Yt!==P||_t!==I||Qt!==B)&&(o.blendFuncSeparate(U[Nt],U[Yt],U[_t],U[Qt]),z=Nt,P=Yt,I=_t,B=Qt),(fe.equals(O)===!1||Xe!==X)&&(o.blendColor(fe.r,fe.g,fe.b,Xe),O.copy(fe),X=Xe),y=G,w=!1}function Bt(G,wt){G.side===ji?Mt(o.CULL_FACE):it(o.CULL_FACE);let Nt=G.side===Gn;wt&&(Nt=!Nt),Vt(Nt),G.blending===eo&&G.transparent===!1?le(or):le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const Yt=G.stencilWrite;d.setTest(Yt),Yt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(G){C!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),C=G)}function At(G){G!==XM?(it(o.CULL_FACE),G!==V&&(G===f0?o.cullFace(o.BACK):G===kM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),V=G}function Wt(G){G!==rt&&(q&&o.lineWidth(G),rt=G)}function zt(G,wt,Nt){G?(it(o.POLYGON_OFFSET_FILL),(ht!==wt||vt!==Nt)&&(o.polygonOffset(wt,Nt),ht=wt,vt=Nt)):Mt(o.POLYGON_OFFSET_FILL)}function ie(G){G?it(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function se(G){G===void 0&&(G=o.TEXTURE0+ct-1),J!==G&&(o.activeTexture(G),J=G)}function xe(G,wt,Nt){Nt===void 0&&(J===null?Nt=o.TEXTURE0+ct-1:Nt=J);let Yt=xt[Nt];Yt===void 0&&(Yt={type:void 0,texture:void 0},xt[Nt]=Yt),(Yt.type!==G||Yt.texture!==wt)&&(J!==Nt&&(o.activeTexture(Nt),J=Nt),o.bindTexture(G,wt||Q[G]),Yt.type=G,Yt.texture=wt)}function N(){const G=xt[J];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(G){Ee.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Ee.copy(G))}function oe(G){F.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),F.copy(G))}function Jt(G,wt){let Nt=g.get(wt);Nt===void 0&&(Nt=new WeakMap,g.set(wt,Nt));let Yt=Nt.get(G);Yt===void 0&&(Yt=o.getUniformBlockIndex(wt,G.name),Nt.set(G,Yt))}function It(G,wt){const Yt=g.get(wt).get(G);v.get(wt)!==Yt&&(o.uniformBlockBinding(wt,Yt,G.__bindingPointIndex),v.set(wt,Yt))}function he(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},J=null,xt={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,x=null,z=null,P=null,D=null,I=null,B=null,O=new Ve(0,0,0),X=0,w=!1,C=null,V=null,rt=null,ht=null,vt=null,Ee.set(0,0,o.canvas.width,o.canvas.height),F.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:it,disable:Mt,bindFramebuffer:Lt,drawBuffers:Ct,useProgram:Et,setBlending:le,setMaterial:Bt,setFlipSided:Vt,setCullFace:At,setLineWidth:Wt,setPolygonOffset:zt,setScissorTest:ie,activeTexture:se,bindTexture:xe,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:et,texImage2D:$t,texImage3D:Rt,updateUBOMapping:Jt,uniformBlockBinding:It,texStorage2D:Dt,texStorage3D:jt,texSubImage2D:pt,texSubImage3D:yt,compressedTexSubImage2D:ft,compressedTexSubImage3D:kt,scissor:Ft,viewport:oe,reset:he}}function t2(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new we,_=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return M?new OffscreenCanvas(N,T):bc("canvas")}function R(N,T,et){let pt=1;const yt=xe(N);if((yt.width>et||yt.height>et)&&(pt=et/Math.max(yt.width,yt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ft=Math.floor(pt*yt.width),kt=Math.floor(pt*yt.height);p===void 0&&(p=b(ft,kt));const Dt=T?b(ft,kt):p;return Dt.width=ft,Dt.height=kt,Dt.getContext("2d").drawImage(N,0,0,ft,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ft+"x"+kt+")."),Dt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function y(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function z(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(N,T,et,pt,yt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ft=T;if(T===o.RED&&(et===o.FLOAT&&(ft=o.R32F),et===o.HALF_FLOAT&&(ft=o.R16F),et===o.UNSIGNED_BYTE&&(ft=o.R8)),T===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.R8UI),et===o.UNSIGNED_SHORT&&(ft=o.R16UI),et===o.UNSIGNED_INT&&(ft=o.R32UI),et===o.BYTE&&(ft=o.R8I),et===o.SHORT&&(ft=o.R16I),et===o.INT&&(ft=o.R32I)),T===o.RG&&(et===o.FLOAT&&(ft=o.RG32F),et===o.HALF_FLOAT&&(ft=o.RG16F),et===o.UNSIGNED_BYTE&&(ft=o.RG8)),T===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RG8UI),et===o.UNSIGNED_SHORT&&(ft=o.RG16UI),et===o.UNSIGNED_INT&&(ft=o.RG32UI),et===o.BYTE&&(ft=o.RG8I),et===o.SHORT&&(ft=o.RG16I),et===o.INT&&(ft=o.RG32I)),T===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGB8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGB16UI),et===o.UNSIGNED_INT&&(ft=o.RGB32UI),et===o.BYTE&&(ft=o.RGB8I),et===o.SHORT&&(ft=o.RGB16I),et===o.INT&&(ft=o.RGB32I)),T===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(ft=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(ft=o.RGBA16UI),et===o.UNSIGNED_INT&&(ft=o.RGBA32UI),et===o.BYTE&&(ft=o.RGBA8I),et===o.SHORT&&(ft=o.RGBA16I),et===o.INT&&(ft=o.RGBA32I)),T===o.RGB&&(et===o.UNSIGNED_INT_5_9_9_9_REV&&(ft=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(ft=o.R11F_G11F_B10F)),T===o.RGBA){const kt=yt?Ec:De.getTransfer(pt);et===o.FLOAT&&(ft=o.RGBA32F),et===o.HALF_FLOAT&&(ft=o.RGBA16F),et===o.UNSIGNED_BYTE&&(ft=kt===qe?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT_4_4_4_4&&(ft=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(ft=o.RGB5_A1)}return(ft===o.R16F||ft===o.R32F||ft===o.RG16F||ft===o.RG32F||ft===o.RGBA16F||ft===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ft}function D(N,T){let et;return N?T===null||T===Zr||T===fl?et=o.DEPTH24_STENCIL8:T===ya?et=o.DEPTH32F_STENCIL8:T===cl&&(et=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zr||T===fl?et=o.DEPTH_COMPONENT24:T===ya?et=o.DEPTH_COMPONENT32F:T===cl&&(et=o.DEPTH_COMPONENT16),et}function I(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ni&&N.minFilter!==Zi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function B(N){const T=N.target;T.removeEventListener("dispose",B),X(T),T.isVideoTexture&&_.delete(T)}function O(N){const T=N.target;T.removeEventListener("dispose",O),C(T)}function X(N){const T=s.get(N);if(T.__webglInit===void 0)return;const et=N.source,pt=S.get(et);if(pt){const yt=pt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&w(N),Object.keys(pt).length===0&&S.delete(et)}s.remove(N)}function w(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const et=N.source,pt=S.get(et);delete pt[T.__cacheKey],h.memory.textures--}function C(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let yt=0;yt<T.__webglFramebuffer[pt].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[pt][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)o.deleteFramebuffer(T.__webglFramebuffer[pt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const et=N.textures;for(let pt=0,yt=et.length;pt<yt;pt++){const ft=s.get(et[pt]);ft.__webglTexture&&(o.deleteTexture(ft.__webglTexture),h.memory.textures--),s.remove(et[pt])}s.remove(N)}let V=0;function rt(){V=0}function ht(){const N=V;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),V+=1,N}function vt(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ct(N,T){const et=s.get(N);if(N.isVideoTexture&&ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&et.__version!==N.version){const pt=N.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(et,N,T);return}}else N.isExternalTexture&&(et.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+T)}function q(N,T){const et=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){Q(et,N,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+T)}function at(N,T){const et=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&et.__version!==N.version){Q(et,N,T);return}a.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+T)}function j(N,T){const et=s.get(N);if(N.version>0&&et.__version!==N.version){it(et,N,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+T)}const J={[tp]:o.REPEAT,[qr]:o.CLAMP_TO_EDGE,[ep]:o.MIRRORED_REPEAT},xt={[Ni]:o.NEAREST,[xE]:o.NEAREST_MIPMAP_NEAREST,[qu]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[cd]:o.LINEAR_MIPMAP_NEAREST,[Yr]:o.LINEAR_MIPMAP_LINEAR},Pt={[TE]:o.NEVER,[DE]:o.ALWAYS,[bE]:o.LESS,[Tx]:o.LEQUAL,[AE]:o.EQUAL,[wE]:o.GEQUAL,[RE]:o.GREATER,[CE]:o.NOTEQUAL};function ae(N,T){if(T.type===ya&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===Zi||T.magFilter===cd||T.magFilter===qu||T.magFilter===Yr||T.minFilter===Zi||T.minFilter===cd||T.minFilter===qu||T.minFilter===Yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,J[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,J[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,J[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,xt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,xt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ni||T.minFilter!==qu&&T.minFilter!==Yr||T.type===ya&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const et=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(N,T){let et=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B));const pt=T.source;let yt=S.get(pt);yt===void 0&&(yt={},S.set(pt,yt));const ft=vt(T);if(ft!==N.__cacheKey){yt[ft]===void 0&&(yt[ft]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),yt[ft].usedTimes++;const kt=yt[N.__cacheKey];kt!==void 0&&(yt[N.__cacheKey].usedTimes--,kt.usedTimes===0&&w(T)),N.__cacheKey=ft,N.__webglTexture=yt[ft].texture}return et}function F(N,T,et){return Math.floor(Math.floor(N/et)/T)}function dt(N,T,et,pt){const ft=N.updateRanges;if(ft.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,et,pt,T.data);else{ft.sort((Rt,Ft)=>Rt.start-Ft.start);let kt=0;for(let Rt=1;Rt<ft.length;Rt++){const Ft=ft[kt],oe=ft[Rt],Jt=Ft.start+Ft.count,It=F(oe.start,T.width,4),he=F(Ft.start,T.width,4);oe.start<=Jt+1&&It===he&&F(oe.start+oe.count-1,T.width,4)===It?Ft.count=Math.max(Ft.count,oe.start+oe.count-Ft.start):(++kt,ft[kt]=oe)}ft.length=kt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),$t=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,Ft=ft.length;Rt<Ft;Rt++){const oe=ft[Rt],Jt=Math.floor(oe.start/4),It=Math.ceil(oe.count/4),he=Jt%T.width,G=Math.floor(Jt/T.width),wt=It,Nt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,he),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),a.texSubImage2D(o.TEXTURE_2D,0,he,G,wt,Nt,et,pt,T.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,$t)}}function Q(N,T,et){let pt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=o.TEXTURE_3D);const yt=Ee(N,T),ft=T.source;a.bindTexture(pt,N.__webglTexture,o.TEXTURE0+et);const kt=s.get(ft);if(ft.version!==kt.__version||yt===!0){a.activeTexture(o.TEXTURE0+et);const Dt=De.getPrimaries(De.workingColorSpace),jt=T.colorSpace===rr?null:De.getPrimaries(T.colorSpace),$t=T.colorSpace===rr||Dt===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Rt=R(T.image,!1,u.maxTextureSize);Rt=se(T,Rt);const Ft=f.convert(T.format,T.colorSpace),oe=f.convert(T.type);let Jt=P(T.internalFormat,Ft,oe,T.colorSpace,T.isVideoTexture);ae(pt,T);let It;const he=T.mipmaps,G=T.isVideoTexture!==!0,wt=kt.__version===void 0||yt===!0,Nt=ft.dataReady,Yt=I(T,Rt);if(T.isDepthTexture)Jt=D(T.format===dl,T.type),wt&&(G?a.texStorage2D(o.TEXTURE_2D,1,Jt,Rt.width,Rt.height):a.texImage2D(o.TEXTURE_2D,0,Jt,Rt.width,Rt.height,0,Ft,oe,null));else if(T.isDataTexture)if(he.length>0){G&&wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Jt,he[0].width,he[0].height);for(let Tt=0,_t=he.length;Tt<_t;Tt++)It=he[Tt],G?Nt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,It.width,It.height,Ft,oe,It.data):a.texImage2D(o.TEXTURE_2D,Tt,Jt,It.width,It.height,0,Ft,oe,It.data);T.generateMipmaps=!1}else G?(wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Jt,Rt.width,Rt.height),Nt&&dt(T,Rt,Ft,oe)):a.texImage2D(o.TEXTURE_2D,0,Jt,Rt.width,Rt.height,0,Ft,oe,Rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Jt,he[0].width,he[0].height,Rt.depth);for(let Tt=0,_t=he.length;Tt<_t;Tt++)if(It=he[Tt],T.format!==Ui)if(Ft!==null)if(G){if(Nt)if(T.layerUpdates.size>0){const Qt=F0(It.width,It.height,T.format,T.type);for(const fe of T.layerUpdates){const Xe=It.data.subarray(fe*Qt/It.data.BYTES_PER_ELEMENT,(fe+1)*Qt/It.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,fe,It.width,It.height,1,Ft,Xe)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,It.width,It.height,Rt.depth,Ft,It.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,Jt,It.width,It.height,Rt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Nt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,It.width,It.height,Rt.depth,Ft,oe,It.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Tt,Jt,It.width,It.height,Rt.depth,0,Ft,oe,It.data)}else{G&&wt&&a.texStorage2D(o.TEXTURE_2D,Yt,Jt,he[0].width,he[0].height);for(let Tt=0,_t=he.length;Tt<_t;Tt++)It=he[Tt],T.format!==Ui?Ft!==null?G?Nt&&a.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,It.width,It.height,Ft,It.data):a.compressedTexImage2D(o.TEXTURE_2D,Tt,Jt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Nt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,It.width,It.height,Ft,oe,It.data):a.texImage2D(o.TEXTURE_2D,Tt,Jt,It.width,It.height,0,Ft,oe,It.data)}else if(T.isDataArrayTexture)if(G){if(wt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Yt,Jt,Rt.width,Rt.height,Rt.depth),Nt)if(T.layerUpdates.size>0){const Tt=F0(Rt.width,Rt.height,T.format,T.type);for(const _t of T.layerUpdates){const Qt=Rt.data.subarray(_t*Tt/Rt.data.BYTES_PER_ELEMENT,(_t+1)*Tt/Rt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Rt.width,Rt.height,1,Ft,oe,Qt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,oe,Rt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,Rt.width,Rt.height,Rt.depth,0,Ft,oe,Rt.data);else if(T.isData3DTexture)G?(wt&&a.texStorage3D(o.TEXTURE_3D,Yt,Jt,Rt.width,Rt.height,Rt.depth),Nt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,oe,Rt.data)):a.texImage3D(o.TEXTURE_3D,0,Jt,Rt.width,Rt.height,Rt.depth,0,Ft,oe,Rt.data);else if(T.isFramebufferTexture){if(wt)if(G)a.texStorage2D(o.TEXTURE_2D,Yt,Jt,Rt.width,Rt.height);else{let Tt=Rt.width,_t=Rt.height;for(let Qt=0;Qt<Yt;Qt++)a.texImage2D(o.TEXTURE_2D,Qt,Jt,Tt,_t,0,Ft,oe,null),Tt>>=1,_t>>=1}}else if(he.length>0){if(G&&wt){const Tt=xe(he[0]);a.texStorage2D(o.TEXTURE_2D,Yt,Jt,Tt.width,Tt.height)}for(let Tt=0,_t=he.length;Tt<_t;Tt++)It=he[Tt],G?Nt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ft,oe,It):a.texImage2D(o.TEXTURE_2D,Tt,Jt,Ft,oe,It);T.generateMipmaps=!1}else if(G){if(wt){const Tt=xe(Rt);a.texStorage2D(o.TEXTURE_2D,Yt,Jt,Tt.width,Tt.height)}Nt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ft,oe,Rt)}else a.texImage2D(o.TEXTURE_2D,0,Jt,Ft,oe,Rt);y(T)&&x(pt),kt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function it(N,T,et){if(T.image.length!==6)return;const pt=Ee(N,T),yt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+et);const ft=s.get(yt);if(yt.version!==ft.__version||pt===!0){a.activeTexture(o.TEXTURE0+et);const kt=De.getPrimaries(De.workingColorSpace),Dt=T.colorSpace===rr?null:De.getPrimaries(T.colorSpace),jt=T.colorSpace===rr||kt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const $t=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,Ft=[];for(let _t=0;_t<6;_t++)!$t&&!Rt?Ft[_t]=R(T.image[_t],!0,u.maxCubemapSize):Ft[_t]=Rt?T.image[_t].image:T.image[_t],Ft[_t]=se(T,Ft[_t]);const oe=Ft[0],Jt=f.convert(T.format,T.colorSpace),It=f.convert(T.type),he=P(T.internalFormat,Jt,It,T.colorSpace),G=T.isVideoTexture!==!0,wt=ft.__version===void 0||pt===!0,Nt=yt.dataReady;let Yt=I(T,oe);ae(o.TEXTURE_CUBE_MAP,T);let Tt;if($t){G&&wt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,oe.width,oe.height);for(let _t=0;_t<6;_t++){Tt=Ft[_t].mipmaps;for(let Qt=0;Qt<Tt.length;Qt++){const fe=Tt[Qt];T.format!==Ui?Jt!==null?G?Nt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,0,0,fe.width,fe.height,Jt,fe.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,he,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,0,0,fe.width,fe.height,Jt,It,fe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt,he,fe.width,fe.height,0,Jt,It,fe.data)}}}else{if(Tt=T.mipmaps,G&&wt){Tt.length>0&&Yt++;const _t=xe(Ft[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Yt,he,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Rt){G?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ft[_t].width,Ft[_t].height,Jt,It,Ft[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,Ft[_t].width,Ft[_t].height,0,Jt,It,Ft[_t].data);for(let Qt=0;Qt<Tt.length;Qt++){const Xe=Tt[Qt].image[_t].image;G?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,0,0,Xe.width,Xe.height,Jt,It,Xe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,he,Xe.width,Xe.height,0,Jt,It,Xe.data)}}else{G?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Jt,It,Ft[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,Jt,It,Ft[_t]);for(let Qt=0;Qt<Tt.length;Qt++){const fe=Tt[Qt];G?Nt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,0,0,Jt,It,fe.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Qt+1,he,Jt,It,fe.image[_t])}}}y(T)&&x(o.TEXTURE_CUBE_MAP),ft.__version=yt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Mt(N,T,et,pt,yt,ft){const kt=f.convert(et.format,et.colorSpace),Dt=f.convert(et.type),jt=P(et.internalFormat,kt,Dt,et.colorSpace),$t=s.get(T),Rt=s.get(et);if(Rt.__renderTarget=T,!$t.__hasExternalTextures){const Ft=Math.max(1,T.width>>ft),oe=Math.max(1,T.height>>ft);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,ft,jt,Ft,oe,T.depth,0,kt,Dt,null):a.texImage2D(yt,ft,jt,Ft,oe,0,kt,Dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,yt,Rt.__webglTexture,0,Wt(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,yt,Rt.__webglTexture,ft),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(N,T,et){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const pt=T.depthTexture,yt=pt&&pt.isDepthTexture?pt.type:null,ft=D(T.stencilBuffer,yt),kt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=Wt(T);zt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,ft,T.width,T.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ft,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,N)}else{const pt=T.textures;for(let yt=0;yt<pt.length;yt++){const ft=pt[yt],kt=f.convert(ft.format,ft.colorSpace),Dt=f.convert(ft.type),jt=P(ft.internalFormat,kt,Dt,ft.colorSpace),$t=Wt(T);et&&zt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,jt,T.width,T.height):zt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,jt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,jt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ct(T.depthTexture,0);const yt=pt.__webglTexture,ft=Wt(T);if(T.depthTexture.format===hl)zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===dl)zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,ft):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Et(N){const T=s.get(N),et=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",yt)};pt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=pt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const pt=N.texture.mipmaps;pt&&pt.length>0?Ct(T.__webglFramebuffer[0],N):Ct(T.__webglFramebuffer,N)}else if(et){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=o.createRenderbuffer(),Lt(T.__webglDepthbuffer[pt],N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,ft)}}else{const pt=N.texture.mipmaps;if(pt&&pt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Lt(T.__webglDepthbuffer,N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ft),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,ft)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function St(N,T,et){const pt=s.get(N);T!==void 0&&Mt(pt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&Et(N)}function U(N){const T=N.texture,et=s.get(N),pt=s.get(T);N.addEventListener("dispose",O);const yt=N.textures,ft=N.isWebGLCubeRenderTarget===!0,kt=yt.length>1;if(kt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=T.version,h.memory.textures++),ft){et.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer[Dt]=[];for(let jt=0;jt<T.mipmaps.length;jt++)et.__webglFramebuffer[Dt][jt]=o.createFramebuffer()}else et.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)et.__webglFramebuffer[Dt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Dt=0,jt=yt.length;Dt<jt;Dt++){const $t=s.get(yt[Dt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&zt(N)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Dt=0;Dt<yt.length;Dt++){const jt=yt[Dt];et.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[Dt]);const $t=f.convert(jt.format,jt.colorSpace),Rt=f.convert(jt.type),Ft=P(jt.internalFormat,$t,Rt,jt.colorSpace,N.isXRRenderTarget===!0),oe=Wt(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,oe,Ft,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,et.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt(et.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ft){a.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(et.__webglFramebuffer[Dt][jt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt);else Mt(et.__webglFramebuffer[Dt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);y(T)&&x(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(kt){for(let Dt=0,jt=yt.length;Dt<jt;Dt++){const $t=yt[Dt],Rt=s.get($t);let Ft=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ft=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ft,Rt.__webglTexture),ae(Ft,$t),Mt(et.__webglFramebuffer,N,$t,o.COLOR_ATTACHMENT0+Dt,Ft,0),y($t)&&x(Ft)}a.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Dt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Dt,pt.__webglTexture),ae(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(et.__webglFramebuffer[jt],N,T,o.COLOR_ATTACHMENT0,Dt,jt);else Mt(et.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Dt,0);y(T)&&x(Dt),a.unbindTexture()}N.depthBuffer&&Et(N)}function le(N){const T=N.textures;for(let et=0,pt=T.length;et<pt;et++){const yt=T[et];if(y(yt)){const ft=z(N),kt=s.get(yt).__webglTexture;a.bindTexture(ft,kt),x(ft),a.unbindTexture()}}}const Bt=[],Vt=[];function At(N){if(N.samples>0){if(zt(N)===!1){const T=N.textures,et=N.width,pt=N.height;let yt=o.COLOR_BUFFER_BIT;const ft=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=s.get(N),Dt=T.length>1;if(Dt)for(let $t=0;$t<T.length;$t++)a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const jt=N.texture.mipmaps;jt&&jt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let $t=0;$t<T.length;$t++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[$t]);const Rt=s.get(T[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Rt,0)}o.blitFramebuffer(0,0,et,pt,0,0,et,pt,yt,o.NEAREST),v===!0&&(Bt.length=0,Vt.length=0,Bt.push(o.COLOR_ATTACHMENT0+$t),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Bt.push(ft),Vt.push(ft),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Vt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Bt))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let $t=0;$t<T.length;$t++){a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,kt.__webglColorRenderbuffer[$t]);const Rt=s.get(T[$t]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,Rt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&v){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Wt(N){return Math.min(u.maxSamples,N.samples)}function zt(N){const T=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ie(N){const T=h.render.frame;_.get(N)!==T&&(_.set(N,T),N.update())}function se(N,T){const et=N.colorSpace,pt=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||et!==Kr&&et!==rr&&(De.getTransfer(et)===qe?(pt!==Ui||yt!==Ea)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),T}function xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=ht,this.resetTextureUnits=rt,this.setTexture2D=ct,this.setTexture2DArray=q,this.setTexture3D=at,this.setTextureCube=j,this.rebindTextures=St,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=zt}function e2(o,n){function a(s,u=rr){let f;const h=De.getTransfer(u);if(s===Ea)return o.UNSIGNED_BYTE;if(s===Pp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Bp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===_x)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xx)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===gx)return o.BYTE;if(s===vx)return o.SHORT;if(s===cl)return o.UNSIGNED_SHORT;if(s===zp)return o.INT;if(s===Zr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===vl)return o.HALF_FLOAT;if(s===Sx)return o.ALPHA;if(s===yx)return o.RGB;if(s===Ui)return o.RGBA;if(s===hl)return o.DEPTH_COMPONENT;if(s===dl)return o.DEPTH_STENCIL;if(s===Mx)return o.RED;if(s===Fp)return o.RED_INTEGER;if(s===Ex)return o.RG;if(s===Ip)return o.RG_INTEGER;if(s===Hp)return o.RGBA_INTEGER;if(s===vc||s===_c||s===xc||s===Sc)if(h===qe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===vc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===vc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===xc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Sc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===np||s===ip||s===ap||s===rp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===np)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ip)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ap)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sp||s===op||s===lp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===sp||s===op)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===lp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===up||s===cp||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===up)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===cp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===hp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===vp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===xp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Sp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ep||s===Tp||s===bp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===Ep)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Tp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ap||s===Rp||s===Cp||s===wp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Ap)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Rp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Cp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===wp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===fl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const n2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i2=`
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

}`;class a2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Bx(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new si({vertexShader:n2,fragmentShader:i2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Wn(new Wr(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class r2 extends oo{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",v=1,g=null,_=null,p=null,S=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new a2,x={},z=a.getContextAttributes();let P=null,D=null;const I=[],B=[],O=new we;let X=null;const w=new Si;w.viewport=new We;const C=new Si;C.viewport=new We;const V=[w,C],rt=new AT;let ht=null,vt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=I[Q];return it===void 0&&(it=new Ud,I[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=I[Q];return it===void 0&&(it=new Ud,I[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=I[Q];return it===void 0&&(it=new Ud,I[Q]=it),it.getHandSpace()};function ct(Q){const it=B.indexOf(Q.inputSource);if(it===-1)return;const Mt=I[it];Mt!==void 0&&(Mt.update(Q.inputSource,Q.frame,g||h),Mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){u.removeEventListener("select",ct),u.removeEventListener("selectstart",ct),u.removeEventListener("selectend",ct),u.removeEventListener("squeeze",ct),u.removeEventListener("squeezestart",ct),u.removeEventListener("squeezeend",ct),u.removeEventListener("end",q),u.removeEventListener("inputsourceschange",at);for(let Q=0;Q<I.length;Q++){const it=B[Q];it!==null&&(B[Q]=null,I[Q].disconnect(it))}ht=null,vt=null,y.reset();for(const Q in x)delete x[Q];n.setRenderTarget(P),M=null,S=null,p=null,u=null,D=null,dt.stop(),s.isPresenting=!1,n.setPixelRatio(X),n.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){f=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){d=Q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(Q){g=Q},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(Q){if(u=Q,u!==null){if(P=n.getRenderTarget(),u.addEventListener("select",ct),u.addEventListener("selectstart",ct),u.addEventListener("selectend",ct),u.addEventListener("squeeze",ct),u.addEventListener("squeezestart",ct),u.addEventListener("squeezeend",ct),u.addEventListener("end",q),u.addEventListener("inputsourceschange",at),z.xrCompatible!==!0&&await a.makeXRCompatible(),X=n.getPixelRatio(),n.getSize(O),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,Ct=null;z.depth&&(Ct=z.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,Mt=z.stencil?dl:hl,Lt=z.stencil?fl:Zr);const Et={colorFormat:a.RGBA8,depthFormat:Ct,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(Et),u.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),D=new cr(S.textureWidth,S.textureHeight,{format:Ui,type:Ea,depthTexture:new Px(S.textureWidth,S.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:z.stencil,colorSpace:n.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,Mt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new cr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Ea,colorSpace:n.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(v),g=null,h=await u.requestReferenceSpace(d),dt.setContext(u),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(Q){for(let it=0;it<Q.removed.length;it++){const Mt=Q.removed[it],Lt=B.indexOf(Mt);Lt>=0&&(B[Lt]=null,I[Lt].disconnect(Mt))}for(let it=0;it<Q.added.length;it++){const Mt=Q.added[it];let Lt=B.indexOf(Mt);if(Lt===-1){for(let Et=0;Et<I.length;Et++)if(Et>=B.length){B.push(Mt),Lt=Et;break}else if(B[Et]===null){B[Et]=Mt,Lt=Et;break}if(Lt===-1)break}const Ct=I[Lt];Ct&&Ct.connect(Mt)}}const j=new ot,J=new ot;function xt(Q,it,Mt){j.setFromMatrixPosition(it.matrixWorld),J.setFromMatrixPosition(Mt.matrixWorld);const Lt=j.distanceTo(J),Ct=it.projectionMatrix.elements,Et=Mt.projectionMatrix.elements,St=Ct[14]/(Ct[10]-1),U=Ct[14]/(Ct[10]+1),le=(Ct[9]+1)/Ct[5],Bt=(Ct[9]-1)/Ct[5],Vt=(Ct[8]-1)/Ct[0],At=(Et[8]+1)/Et[0],Wt=St*Vt,zt=St*At,ie=Lt/(-Vt+At),se=ie*-Vt;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(se),Q.translateZ(ie),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ct[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const xe=St+ie,N=U+ie,T=Wt-se,et=zt+(Lt-se),pt=le*U/N*xe,yt=Bt*U/N*xe;Q.projectionMatrix.makePerspective(T,et,pt,yt,xe,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Pt(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(u===null)return;let it=Q.near,Mt=Q.far;y.texture!==null&&(y.depthNear>0&&(it=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),rt.near=C.near=w.near=it,rt.far=C.far=w.far=Mt,(ht!==rt.near||vt!==rt.far)&&(u.updateRenderState({depthNear:rt.near,depthFar:rt.far}),ht=rt.near,vt=rt.far),rt.layers.mask=Q.layers.mask|6,w.layers.mask=rt.layers.mask&3,C.layers.mask=rt.layers.mask&5;const Lt=Q.parent,Ct=rt.cameras;Pt(rt,Lt);for(let Et=0;Et<Ct.length;Et++)Pt(Ct[Et],Lt);Ct.length===2?xt(rt,w,C):rt.projectionMatrix.copy(w.projectionMatrix),ae(Q,rt,Lt)};function ae(Q,it,Mt){Mt===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(Mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=pl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(S===null&&M===null))return v},this.setFoveation=function(Q){v=Q,S!==null&&(S.fixedFoveation=Q),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(rt)},this.getCameraTexture=function(Q){return x[Q]};let Ee=null;function F(Q,it){if(_=it.getViewerPose(g||h),b=it,_!==null){const Mt=_.views;M!==null&&(n.setRenderTargetFramebuffer(D,M.framebuffer),n.setRenderTarget(D));let Lt=!1;Mt.length!==rt.cameras.length&&(rt.cameras.length=0,Lt=!0);for(let U=0;U<Mt.length;U++){const le=Mt[U];let Bt=null;if(M!==null)Bt=M.getViewport(le);else{const At=p.getViewSubImage(S,le);Bt=At.viewport,U===0&&(n.setRenderTargetTextures(D,At.colorTexture,At.depthStencilTexture),n.setRenderTarget(D))}let Vt=V[U];Vt===void 0&&(Vt=new Si,Vt.layers.enable(U),Vt.viewport=new We,V[U]=Vt),Vt.matrix.fromArray(le.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(le.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),U===0&&(rt.matrix.copy(Vt.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),Lt===!0&&rt.cameras.push(Vt)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=s.getBinding();const U=p.getDepthInformation(Mt[0]);U&&U.isValid&&U.texture&&y.init(U,u.renderState)}if(Ct&&Ct.includes("camera-access")&&R){n.state.unbindTexture(),p=s.getBinding();for(let U=0;U<Mt.length;U++){const le=Mt[U].camera;if(le){let Bt=x[le];Bt||(Bt=new Bx,x[le]=Bt);const Vt=p.getCameraImage(le);Bt.sourceTexture=Vt}}}}for(let Mt=0;Mt<I.length;Mt++){const Lt=B[Mt],Ct=I[Mt];Lt!==null&&Ct!==void 0&&Ct.update(Lt,it,g||h)}Ee&&Ee(Q,it),it.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:it}),b=null}const dt=new Ix;dt.setAnimationLoop(F),this.setAnimationLoop=function(Q){Ee=Q},this.dispose=function(){}}}const Hr=new Ta,s2=new gn;function o2(o,n){function a(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,Nx(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function u(y,x,z,P,D){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(y,x):x.isMeshToonMaterial?(f(y,x),p(y,x)):x.isMeshPhongMaterial?(f(y,x),_(y,x)):x.isMeshStandardMaterial?(f(y,x),S(y,x),x.isMeshPhysicalMaterial&&M(y,x,D)):x.isMeshMatcapMaterial?(f(y,x),b(y,x)):x.isMeshDepthMaterial?f(y,x):x.isMeshDistanceMaterial?(f(y,x),R(y,x)):x.isMeshNormalMaterial?f(y,x):x.isLineBasicMaterial?(h(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?v(y,x,z,P):x.isSpriteMaterial?g(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,a(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,a(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,a(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Gn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,a(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Gn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,a(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,a(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const z=n.get(x),P=z.envMap,D=z.envMapRotation;P&&(y.envMap.value=P,Hr.copy(D),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),y.envMapRotation.value.setFromMatrix4(s2.makeRotationFromEuler(Hr)),y.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,y.aoMapTransform))}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,a(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function v(y,x,z,P){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*z,y.scale.value=P*.5,x.map&&(y.map.value=x.map,a(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,a(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function g(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,a(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,a(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function _(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function p(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function S(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,z){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Gn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=z.texture,y.transmissionSamplerSize.value.set(z.width,z.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,x){x.matcap&&(y.matcap.value=x.matcap)}function R(y,x){const z=n.get(x).light;y.referencePosition.value.setFromMatrixPosition(z.matrixWorld),y.nearDistance.value=z.shadow.camera.near,y.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function l2(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(z,P){const D=P.program;s.uniformBlockBinding(z,D)}function g(z,P){let D=u[z.id];D===void 0&&(b(z),D=_(z),u[z.id]=D,z.addEventListener("dispose",y));const I=P.program;s.updateUBOMapping(z,I);const B=n.render.frame;f[z.id]!==B&&(S(z),f[z.id]=B)}function _(z){const P=p();z.__bindingPointIndex=P;const D=o.createBuffer(),I=z.__size,B=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,I,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,D),D}function p(){for(let z=0;z<d;z++)if(h.indexOf(z)===-1)return h.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(z){const P=u[z.id],D=z.uniforms,I=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let B=0,O=D.length;B<O;B++){const X=Array.isArray(D[B])?D[B]:[D[B]];for(let w=0,C=X.length;w<C;w++){const V=X[w];if(M(V,B,w,I)===!0){const rt=V.__offset,ht=Array.isArray(V.value)?V.value:[V.value];let vt=0;for(let ct=0;ct<ht.length;ct++){const q=ht[ct],at=R(q);typeof q=="number"||typeof q=="boolean"?(V.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,rt+vt,V.__data)):q.isMatrix3?(V.__data[0]=q.elements[0],V.__data[1]=q.elements[1],V.__data[2]=q.elements[2],V.__data[3]=0,V.__data[4]=q.elements[3],V.__data[5]=q.elements[4],V.__data[6]=q.elements[5],V.__data[7]=0,V.__data[8]=q.elements[6],V.__data[9]=q.elements[7],V.__data[10]=q.elements[8],V.__data[11]=0):(q.toArray(V.__data,vt),vt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(z,P,D,I){const B=z.value,O=P+"_"+D;if(I[O]===void 0)return typeof B=="number"||typeof B=="boolean"?I[O]=B:I[O]=B.clone(),!0;{const X=I[O];if(typeof B=="number"||typeof B=="boolean"){if(X!==B)return I[O]=B,!0}else if(X.equals(B)===!1)return X.copy(B),!0}return!1}function b(z){const P=z.uniforms;let D=0;const I=16;for(let O=0,X=P.length;O<X;O++){const w=Array.isArray(P[O])?P[O]:[P[O]];for(let C=0,V=w.length;C<V;C++){const rt=w[C],ht=Array.isArray(rt.value)?rt.value:[rt.value];for(let vt=0,ct=ht.length;vt<ct;vt++){const q=ht[vt],at=R(q),j=D%I,J=j%at.boundary,xt=j+J;D+=J,xt!==0&&I-xt<at.storage&&(D+=I-xt),rt.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=D,D+=at.storage}}}const B=D%I;return B>0&&(D+=I-B),z.__size=D,z.__cache={},this}function R(z){const P={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(P.boundary=4,P.storage=4):z.isVector2?(P.boundary=8,P.storage=8):z.isVector3||z.isColor?(P.boundary=16,P.storage=12):z.isVector4?(P.boundary=16,P.storage=16):z.isMatrix3?(P.boundary=48,P.storage=48):z.isMatrix4?(P.boundary=64,P.storage=64):z.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z),P}function y(z){const P=z.target;P.removeEventListener("dispose",y);const D=h.indexOf(P.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function x(){for(const z in u)o.deleteBuffer(u[z]);h=[],u={},f={}}return{bind:v,update:g,dispose:x}}class u2{constructor(n={}){const{canvas:a=WE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let y=null,x=null;const z=[],P=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1;this._outputColorSpace=xi;let B=0,O=0,X=null,w=-1,C=null;const V=new We,rt=new We;let ht=null;const vt=new Ve(0);let ct=0,q=a.width,at=a.height,j=1,J=null,xt=null;const Pt=new We(0,0,q,at),ae=new We(0,0,q,at);let Ee=!1;const F=new zx;let dt=!1,Q=!1;const it=new gn,Mt=new ot,Lt=new We,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function St(){return X===null?j:1}let U=s;function le(A,Z){return a.getContext(A,Z)}try{const A={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:v,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Op}`),a.addEventListener("webglcontextlost",Nt,!1),a.addEventListener("webglcontextrestored",Yt,!1),a.addEventListener("webglcontextcreationerror",Tt,!1),U===null){const Z="webgl2";if(U=le(Z,A),U===null)throw le(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Bt,Vt,At,Wt,zt,ie,se,xe,N,T,et,pt,yt,ft,kt,Dt,jt,$t,Rt,Ft,oe,Jt,It,he;function G(){Bt=new xA(U),Bt.init(),Jt=new e2(U,Bt),Vt=new hA(U,Bt,n,Jt),At=new $R(U,Bt),Vt.reversedDepthBuffer&&S&&At.buffers.depth.setReversed(!0),Wt=new MA(U),zt=new HR,ie=new t2(U,Bt,At,zt,Vt,Jt,Wt),se=new pA(D),xe=new _A(D),N=new CT(U),It=new cA(U,N),T=new SA(U,N,Wt,It),et=new TA(U,T,N,Wt),Rt=new EA(U,Vt,ie),Dt=new dA(zt),pt=new IR(D,se,xe,Bt,Vt,It,Dt),yt=new o2(D,zt),ft=new VR,kt=new jR(Bt),$t=new uA(D,se,xe,At,et,M,v),jt=new QR(D,et,Vt),he=new l2(U,Wt,Vt,At),Ft=new fA(U,Bt,Wt),oe=new yA(U,Bt,Wt),Wt.programs=pt.programs,D.capabilities=Vt,D.extensions=Bt,D.properties=zt,D.renderLists=ft,D.shadowMap=jt,D.state=At,D.info=Wt}G();const wt=new r2(D,U);this.xr=wt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(q,at,!1))},this.getSize=function(A){return A.set(q,at)},this.setSize=function(A,Z,lt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,at=Z,a.width=Math.floor(A*j),a.height=Math.floor(Z*j),lt===!0&&(a.style.width=A+"px",a.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(q*j,at*j).floor()},this.setDrawingBufferSize=function(A,Z,lt){q=A,at=Z,j=lt,a.width=Math.floor(A*lt),a.height=Math.floor(Z*lt),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Pt)},this.setViewport=function(A,Z,lt,ut){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,Z,lt,ut),At.viewport(V.copy(Pt).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,Z,lt,ut){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,Z,lt,ut),At.scissor(rt.copy(ae).multiplyScalar(j).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){At.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,lt=!0){let ut=0;if(A){let K=!1;if(X!==null){const bt=X.texture.format;K=bt===Hp||bt===Ip||bt===Fp}if(K){const bt=X.texture.type,Ht=bt===Ea||bt===Zr||bt===cl||bt===fl||bt===Pp||bt===Bp,Xt=$t.getClearColor(),Ut=$t.getClearAlpha(),Zt=Xt.r,re=Xt.g,ee=Xt.b;Ht?(b[0]=Zt,b[1]=re,b[2]=ee,b[3]=Ut,U.clearBufferuiv(U.COLOR,0,b)):(R[0]=Zt,R[1]=re,R[2]=ee,R[3]=Ut,U.clearBufferiv(U.COLOR,0,R))}else ut|=U.COLOR_BUFFER_BIT}Z&&(ut|=U.DEPTH_BUFFER_BIT),lt&&(ut|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Nt,!1),a.removeEventListener("webglcontextrestored",Yt,!1),a.removeEventListener("webglcontextcreationerror",Tt,!1),$t.dispose(),ft.dispose(),kt.dispose(),zt.dispose(),se.dispose(),xe.dispose(),et.dispose(),It.dispose(),he.dispose(),pt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",dn),wt.removeEventListener("sessionend",wn),$i.stop()};function Nt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=Wt.autoReset,Z=jt.enabled,lt=jt.autoUpdate,ut=jt.needsUpdate,K=jt.type;G(),Wt.autoReset=A,jt.enabled=Z,jt.autoUpdate=lt,jt.needsUpdate=ut,jt.type=K}function Tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){const Z=A.target;Z.removeEventListener("dispose",_t),Qt(Z)}function Qt(A){fe(A),zt.remove(A)}function fe(A){const Z=zt.get(A).programs;Z!==void 0&&(Z.forEach(function(lt){pt.releaseProgram(lt)}),A.isShaderMaterial&&pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,lt,ut,K,bt){Z===null&&(Z=Ct);const Ht=K.isMesh&&K.matrixWorld.determinant()<0,Xt=Ml(A,Z,lt,ut,K);At.setMaterial(ut,Ht);let Ut=lt.index,Zt=1;if(ut.wireframe===!0){if(Ut=T.getWireframeAttribute(lt),Ut===void 0)return;Zt=2}const re=lt.drawRange,ee=lt.attributes.position;let Se=re.start*Zt,Be=(re.start+re.count)*Zt;bt!==null&&(Se=Math.max(Se,bt.start*Zt),Be=Math.min(Be,(bt.start+bt.count)*Zt)),Ut!==null?(Se=Math.max(Se,0),Be=Math.min(Be,Ut.count)):ee!=null&&(Se=Math.max(Se,0),Be=Math.min(Be,ee.count));const Qe=Be-Se;if(Qe<0||Qe===1/0)return;It.setup(K,ut,Xt,lt,Ut);let Oe,Ue=Ft;if(Ut!==null&&(Oe=N.get(Ut),Ue=oe,Ue.setIndex(Oe)),K.isMesh)ut.wireframe===!0?(At.setLineWidth(ut.wireframeLinewidth*St()),Ue.setMode(U.LINES)):Ue.setMode(U.TRIANGLES);else if(K.isLine){let ne=ut.linewidth;ne===void 0&&(ne=1),At.setLineWidth(ne*St()),K.isLineSegments?Ue.setMode(U.LINES):K.isLineLoop?Ue.setMode(U.LINE_LOOP):Ue.setMode(U.LINE_STRIP)}else K.isPoints?Ue.setMode(U.POINTS):K.isSprite&&Ue.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ml("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const ne=K._multiDrawStarts,ze=K._multiDrawCounts,ve=K._multiDrawCount,pn=Ut?N.get(Ut).bytesPerElement:1,Zn=zt.get(ut).currentProgram.getUniforms();for(let Ne=0;Ne<ve;Ne++)Zn.setValue(U,"_gl_DrawID",Ne),Ue.render(ne[Ne]/pn,ze[Ne])}else if(K.isInstancedMesh)Ue.renderInstances(Se,Qe,K.count);else if(lt.isInstancedBufferGeometry){const ne=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,ze=Math.min(lt.instanceCount,ne);Ue.renderInstances(Se,Qe,ze)}else Ue.render(Se,Qe)};function Xe(A,Z,lt){A.transparent===!0&&A.side===ji&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,li(A,Z,lt),A.side=ur,A.needsUpdate=!0,li(A,Z,lt),A.side=ji):li(A,Z,lt)}this.compile=function(A,Z,lt=null){lt===null&&(lt=A),x=kt.get(lt),x.init(Z),P.push(x),lt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),A!==lt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ut=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const bt=K.material;if(bt)if(Array.isArray(bt))for(let Ht=0;Ht<bt.length;Ht++){const Xt=bt[Ht];Xe(Xt,lt,K),ut.add(Xt)}else Xe(bt,lt,K),ut.add(bt)}),x=P.pop(),ut},this.compileAsync=function(A,Z,lt=null){const ut=this.compile(A,Z,lt);return new Promise(K=>{function bt(){if(ut.forEach(function(Ht){zt.get(Ht).currentProgram.isReady()&&ut.delete(Ht)}),ut.size===0){K(A);return}setTimeout(bt,10)}Bt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Te=null;function tn(A){Te&&Te(A)}function dn(){$i.stop()}function wn(){$i.start()}const $i=new Ix;$i.setAnimationLoop(tn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){Te=A,wt.setAnimationLoop(A),A===null?$i.stop():$i.start()},wt.addEventListener("sessionstart",dn),wt.addEventListener("sessionend",wn),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(Z),Z=wt.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,Z,X),x=kt.get(A,P.length),x.init(Z),P.push(x),it.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F.setFromProjectionMatrix(it,Ki,Z.reversedDepth),Q=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,Q),y=ft.get(A,z.length),y.init(),z.push(y),wt.enabled===!0&&wt.isPresenting===!0){const bt=D.xr.getDepthSensingMesh();bt!==null&&co(bt,Z,-1/0,D.sortObjects)}co(A,Z,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(J,xt),Et=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Et&&$t.addToRenderList(y,A),this.info.render.frame++,dt===!0&&Dt.beginShadows();const lt=x.state.shadowsArray;jt.render(lt,A,Z),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=y.opaque,K=y.transmissive;if(x.setupLights(),Z.isArrayCamera){const bt=Z.cameras;if(K.length>0)for(let Ht=0,Xt=bt.length;Ht<Xt;Ht++){const Ut=bt[Ht];fr(ut,K,A,Ut)}Et&&$t.render(A);for(let Ht=0,Xt=bt.length;Ht<Xt;Ht++){const Ut=bt[Ht];yl(y,A,Ut,Ut.viewport)}}else K.length>0&&fr(ut,K,A,Z),Et&&$t.render(A),yl(y,A,Z);X!==null&&O===0&&(ie.updateMultisampleRenderTarget(X),ie.updateRenderTargetMipmap(X)),A.isScene===!0&&A.onAfterRender(D,A,Z),It.resetDefaultState(),w=-1,C=null,P.pop(),P.length>0?(x=P[P.length-1],dt===!0&&Dt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,z.pop(),z.length>0?y=z[z.length-1]:y=null};function co(A,Z,lt,ut){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)lt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||F.intersectsSprite(A)){ut&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(it);const Ht=et.update(A),Xt=A.material;Xt.visible&&y.push(A,Ht,Xt,lt,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||F.intersectsObject(A))){const Ht=et.update(A),Xt=A.material;if(ut&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Lt.copy(Ht.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(it)),Array.isArray(Xt)){const Ut=Ht.groups;for(let Zt=0,re=Ut.length;Zt<re;Zt++){const ee=Ut[Zt],Se=Xt[ee.materialIndex];Se&&Se.visible&&y.push(A,Ht,Se,lt,Lt.z,ee)}}else Xt.visible&&y.push(A,Ht,Xt,lt,Lt.z,null)}}const bt=A.children;for(let Ht=0,Xt=bt.length;Ht<Xt;Ht++)co(bt[Ht],Z,lt,ut)}function yl(A,Z,lt,ut){const K=A.opaque,bt=A.transmissive,Ht=A.transparent;x.setupLightsView(lt),dt===!0&&Dt.setGlobalState(D.clippingPlanes,lt),ut&&At.viewport(V.copy(ut)),K.length>0&&ta(K,Z,lt),bt.length>0&&ta(bt,Z,lt),Ht.length>0&&ta(Ht,Z,lt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function fr(A,Z,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new cr(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?vl:Ea,minFilter:Yr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const bt=x.state.transmissionRenderTarget[ut.id],Ht=ut.viewport||V;bt.setSize(Ht.z*D.transmissionResolutionScale,Ht.w*D.transmissionResolutionScale);const Xt=D.getRenderTarget(),Ut=D.getActiveCubeFace(),Zt=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(vt),ct=D.getClearAlpha(),ct<1&&D.setClearColor(16777215,.5),D.clear(),Et&&$t.render(lt);const re=D.toneMapping;D.toneMapping=lr;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),dt===!0&&Dt.setGlobalState(D.clippingPlanes,ut),ta(A,lt,ut),ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Be=0,Qe=Z.length;Be<Qe;Be++){const Oe=Z[Be],Ue=Oe.object,ne=Oe.geometry,ze=Oe.material,ve=Oe.group;if(ze.side===ji&&Ue.layers.test(ut.layers)){const pn=ze.side;ze.side=Gn,ze.needsUpdate=!0,hr(Ue,lt,ut,ne,ze,ve),ze.side=pn,ze.needsUpdate=!0,Se=!0}}Se===!0&&(ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt))}D.setRenderTarget(Xt,Ut,Zt),D.setClearColor(vt,ct),ee!==void 0&&(ut.viewport=ee),D.toneMapping=re}function ta(A,Z,lt){const ut=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,bt=A.length;K<bt;K++){const Ht=A[K],Xt=Ht.object,Ut=Ht.geometry,Zt=Ht.group;let re=Ht.material;re.allowOverride===!0&&ut!==null&&(re=ut),Xt.layers.test(lt.layers)&&hr(Xt,Z,lt,Ut,re,Zt)}}function hr(A,Z,lt,ut,K,bt){A.onBeforeRender(D,Z,lt,ut,K,bt),A.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(D,Z,lt,ut,A,bt),K.transparent===!0&&K.side===ji&&K.forceSinglePass===!1?(K.side=Gn,K.needsUpdate=!0,D.renderBufferDirect(lt,Z,ut,K,A,bt),K.side=ur,K.needsUpdate=!0,D.renderBufferDirect(lt,Z,ut,K,A,bt),K.side=ji):D.renderBufferDirect(lt,Z,ut,K,A,bt),A.onAfterRender(D,Z,lt,ut,K,bt)}function li(A,Z,lt){Z.isScene!==!0&&(Z=Ct);const ut=zt.get(A),K=x.state.lights,bt=x.state.shadowsArray,Ht=K.state.version,Xt=pt.getParameters(A,K.state,bt,Z,lt),Ut=pt.getProgramCacheKey(Xt);let Zt=ut.programs;ut.environment=A.isMeshStandardMaterial?Z.environment:null,ut.fog=Z.fog,ut.envMap=(A.isMeshStandardMaterial?xe:se).get(A.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",_t),Zt=new Map,ut.programs=Zt);let re=Zt.get(Ut);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===Ht)return ba(A,Xt),re}else Xt.uniforms=pt.getUniforms(A),A.onBeforeCompile(Xt,D),re=pt.acquireProgram(Xt,Ut),Zt.set(Ut,re),ut.uniforms=Xt.uniforms;const ee=ut.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),ba(A,Xt),ut.needsLights=El(A),ut.lightsStateVersion=Ht,ut.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function dr(A){if(A.uniformsList===null){const Z=A.currentProgram.getUniforms();A.uniformsList=yc.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function ba(A,Z){const lt=zt.get(A);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function Ml(A,Z,lt,ut,K){Z.isScene!==!0&&(Z=Ct),ie.resetTextureUnits();const bt=Z.fog,Ht=ut.isMeshStandardMaterial?Z.environment:null,Xt=X===null?D.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Kr,Ut=(ut.isMeshStandardMaterial?xe:se).get(ut.envMap||Ht),Zt=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,re=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ee=!!lt.morphAttributes.position,Se=!!lt.morphAttributes.normal,Be=!!lt.morphAttributes.color;let Qe=lr;ut.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Qe=D.toneMapping);const Oe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ue=Oe!==void 0?Oe.length:0,ne=zt.get(ut),ze=x.state.lights;if(dt===!0&&(Q===!0||A!==C)){const nn=A===C&&ut.id===w;Dt.setState(ut,A,nn)}let ve=!1;ut.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==ze.state.version||ne.outputColorSpace!==Xt||K.isBatchedMesh&&ne.batching===!1||!K.isBatchedMesh&&ne.batching===!0||K.isBatchedMesh&&ne.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ne.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ne.instancing===!1||!K.isInstancedMesh&&ne.instancing===!0||K.isSkinnedMesh&&ne.skinning===!1||!K.isSkinnedMesh&&ne.skinning===!0||K.isInstancedMesh&&ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ne.instancingMorph===!1&&K.morphTexture!==null||ne.envMap!==Ut||ut.fog===!0&&ne.fog!==bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Dt.numPlanes||ne.numIntersection!==Dt.numIntersection)||ne.vertexAlphas!==Zt||ne.vertexTangents!==re||ne.morphTargets!==ee||ne.morphNormals!==Se||ne.morphColors!==Be||ne.toneMapping!==Qe||ne.morphTargetsCount!==Ue)&&(ve=!0):(ve=!0,ne.__version=ut.version);let pn=ne.currentProgram;ve===!0&&(pn=li(ut,Z,K));let Zn=!1,Ne=!1,Aa=!1;const je=pn.getUniforms(),On=ne.uniforms;if(At.useProgram(pn.program)&&(Zn=!0,Ne=!0,Aa=!0),ut.id!==w&&(w=ut.id,Ne=!0),Zn||C!==A){At.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),je.setValue(U,"projectionMatrix",A.projectionMatrix),je.setValue(U,"viewMatrix",A.matrixWorldInverse);const Dn=je.map.cameraPosition;Dn!==void 0&&Dn.setValue(U,Mt.setFromMatrixPosition(A.matrixWorld)),Vt.logarithmicDepthBuffer&&je.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&je.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Ne=!0,Aa=!0)}if(K.isSkinnedMesh){je.setOptional(U,K,"bindMatrix"),je.setOptional(U,K,"bindMatrixInverse");const nn=K.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),je.setValue(U,"boneTexture",nn.boneTexture,ie))}K.isBatchedMesh&&(je.setOptional(U,K,"batchingTexture"),je.setValue(U,"batchingTexture",K._matricesTexture,ie),je.setOptional(U,K,"batchingIdTexture"),je.setValue(U,"batchingIdTexture",K._indirectTexture,ie),je.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&je.setValue(U,"batchingColorTexture",K._colorsTexture,ie));const on=lt.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Rt.update(K,lt,pn),(Ne||ne.receiveShadow!==K.receiveShadow)&&(ne.receiveShadow=K.receiveShadow,je.setValue(U,"receiveShadow",K.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(On.envMap.value=Ut,On.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&Z.environment!==null&&(On.envMapIntensity.value=Z.environmentIntensity),Ne&&(je.setValue(U,"toneMappingExposure",D.toneMappingExposure),ne.needsLights&&wc(On,Aa),bt&&ut.fog===!0&&yt.refreshFogUniforms(On,bt),yt.refreshMaterialUniforms(On,ut,j,at,x.state.transmissionRenderTarget[A.id]),yc.upload(U,dr(ne),On,ie)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(yc.upload(U,dr(ne),On,ie),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&je.setValue(U,"center",K.center),je.setValue(U,"modelViewMatrix",K.modelViewMatrix),je.setValue(U,"normalMatrix",K.normalMatrix),je.setValue(U,"modelMatrix",K.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const nn=ut.uniformsGroups;for(let Dn=0,Qr=nn.length;Dn<Qr;Dn++){const zi=nn[Dn];he.update(zi,pn),he.bind(zi,pn)}}return pn}function wc(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function El(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,Z,lt){const ut=zt.get(A);ut.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=Z,zt.get(A.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){const lt=zt.get(A);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0};const fo=U.createFramebuffer();this.setRenderTarget=function(A,Z=0,lt=0){X=A,B=Z,O=lt;let ut=!0,K=null,bt=!1,Ht=!1;if(A){const Ut=zt.get(A);if(Ut.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(U.FRAMEBUFFER,null),ut=!1;else if(Ut.__webglFramebuffer===void 0)ie.setupRenderTarget(A);else if(Ut.__hasExternalTextures)ie.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ee=A.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&zt.has(ee)&&(A.width!==ee.image.width||A.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(A)}}const Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);const re=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[Z])?K=re[Z][lt]:K=re[Z],bt=!0):A.samples>0&&ie.useMultisampledRTT(A)===!1?K=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?K=re[lt]:K=re,V.copy(A.viewport),rt.copy(A.scissor),ht=A.scissorTest}else V.copy(Pt).multiplyScalar(j).floor(),rt.copy(ae).multiplyScalar(j).floor(),ht=Ee;if(lt!==0&&(K=fo),At.bindFramebuffer(U.FRAMEBUFFER,K)&&ut&&At.drawBuffers(A,K),At.viewport(V),At.scissor(rt),At.setScissorTest(ht),bt){const Ut=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut.__webglTexture,lt)}else if(Ht){const Ut=Z;for(let Zt=0;Zt<A.textures.length;Zt++){const re=zt.get(A.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,re.__webglTexture,lt,Ut)}}else if(A!==null&&lt!==0){const Ut=zt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,lt)}w=-1},this.readRenderTargetPixels=function(A,Z,lt,ut,K,bt,Ht,Xt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Ut){At.bindFramebuffer(U.FRAMEBUFFER,Ut);try{const Zt=A.textures[Xt],re=Zt.format,ee=Zt.type;if(!Vt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-ut&&lt>=0&&lt<=A.height-K&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xt),U.readPixels(Z,lt,ut,K,Jt.convert(re),Jt.convert(ee),bt))}finally{const Zt=X!==null?zt.get(X).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,lt,ut,K,bt,Ht,Xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Ut)if(Z>=0&&Z<=A.width-ut&&lt>=0&&lt<=A.height-K){At.bindFramebuffer(U.FRAMEBUFFER,Ut);const Zt=A.textures[Xt],re=Zt.format,ee=Zt.type;if(!Vt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.bufferData(U.PIXEL_PACK_BUFFER,bt.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Xt),U.readPixels(Z,lt,ut,K,Jt.convert(re),Jt.convert(ee),0);const Be=X!==null?zt.get(X).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Be);const Qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jE(U,Qe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,bt),U.deleteBuffer(Se),U.deleteSync(Qe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,lt=0){const ut=Math.pow(2,-lt),K=Math.floor(A.image.width*ut),bt=Math.floor(A.image.height*ut),Ht=Z!==null?Z.x:0,Xt=Z!==null?Z.y:0;ie.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,lt,0,0,Ht,Xt,K,bt),At.unbindTexture()};const pr=U.createFramebuffer(),Dc=U.createFramebuffer();this.copyTextureToTexture=function(A,Z,lt=null,ut=null,K=0,bt=null){bt===null&&(K!==0?(ml("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=K,K=0):bt=0);let Ht,Xt,Ut,Zt,re,ee,Se,Be,Qe;const Oe=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(lt!==null)Ht=lt.max.x-lt.min.x,Xt=lt.max.y-lt.min.y,Ut=lt.isBox3?lt.max.z-lt.min.z:1,Zt=lt.min.x,re=lt.min.y,ee=lt.isBox3?lt.min.z:0;else{const on=Math.pow(2,-K);Ht=Math.floor(Oe.width*on),Xt=Math.floor(Oe.height*on),A.isDataArrayTexture?Ut=Oe.depth:A.isData3DTexture?Ut=Math.floor(Oe.depth*on):Ut=1,Zt=0,re=0,ee=0}ut!==null?(Se=ut.x,Be=ut.y,Qe=ut.z):(Se=0,Be=0,Qe=0);const Ue=Jt.convert(Z.format),ne=Jt.convert(Z.type);let ze;Z.isData3DTexture?(ie.setTexture3D(Z,0),ze=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ie.setTexture2DArray(Z,0),ze=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(Z,0),ze=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);const ve=U.getParameter(U.UNPACK_ROW_LENGTH),pn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ne=U.getParameter(U.UNPACK_SKIP_ROWS),Aa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Oe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Oe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,re),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);const je=A.isDataArrayTexture||A.isData3DTexture,On=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){const on=zt.get(A),nn=zt.get(Z),Dn=zt.get(on.__renderTarget),Qr=zt.get(nn.__renderTarget);At.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let zi=0;zi<Ut;zi++)je&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,K,ee+zi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(Z).__webglTexture,bt,Qe+zi)),U.blitFramebuffer(Zt,re,Ht,Xt,Se,Be,Ht,Xt,U.DEPTH_BUFFER_BIT,U.NEAREST);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||zt.has(A)){const on=zt.get(A),nn=zt.get(Z);At.bindFramebuffer(U.READ_FRAMEBUFFER,pr),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dc);for(let Dn=0;Dn<Ut;Dn++)je?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,on.__webglTexture,K,ee+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,on.__webglTexture,K),On?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,bt,Qe+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,bt),K!==0?U.blitFramebuffer(Zt,re,Ht,Xt,Se,Be,Ht,Xt,U.COLOR_BUFFER_BIT,U.NEAREST):On?U.copyTexSubImage3D(ze,bt,Se,Be,Qe+Dn,Zt,re,Ht,Xt):U.copyTexSubImage2D(ze,bt,Se,Be,Zt,re,Ht,Xt);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else On?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(ze,bt,Se,Be,Qe,Ht,Xt,Ut,Ue,ne,Oe.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(ze,bt,Se,Be,Qe,Ht,Xt,Ut,Ue,Oe.data):U.texSubImage3D(ze,bt,Se,Be,Qe,Ht,Xt,Ut,Ue,ne,Oe):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,bt,Se,Be,Ht,Xt,Ue,ne,Oe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,bt,Se,Be,Oe.width,Oe.height,Ue,Oe.data):U.texSubImage2D(U.TEXTURE_2D,bt,Se,Be,Ht,Xt,Ue,ne,Oe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Aa),bt===0&&Z.generateMipmaps&&U.generateMipmap(ze),At.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),At.unbindTexture()},this.resetState=function(){B=0,O=0,X=null,At.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=De._getDrawingBufferColorSpace(n),a.unpackColorSpace=De._getUnpackColorSpace()}}const kx=14,Qs=(o,n)=>{const a=.5-.5*Math.cos(2*Math.PI*5/kx);return[o,{cy:o.cy+(n.cy-o.cy)/a,r:o.r+(n.r-o.r)/a}]},Js={top:Qs({cy:.207,r:.159},{cy:.157,r:.179}),topRing:Qs({cy:.244,r:.111},{cy:.161,r:.106}),mid:Qs({cy:.402,r:.135},{cy:.402,r:.15}),seed:Qs({cy:.67,r:.139},{cy:.545,r:.102}),bottom:Qs({cy:.728,r:.173},{cy:.82,r:.185}),bottomRing:Qs({cy:.69,r:.14},{cy:.82,r:.139})},dc={lagoon:{bg:"#000514",glow:"#0A2FB8",top:"#2E8CFF",mid:"#1D3BFF",seed:"#12F2FF",bottom:"#0FB8FF",accent:"#1EE68E"},mint:{bg:"#00100C",glow:"#0B6B5A",top:"#2EE0C0",mid:"#14A38A",seed:"#8CFFE0",bottom:"#1FD6A0",accent:"#C8FF6A"},sunset:{bg:"#140306",glow:"#B8340A",top:"#FF8A3A",mid:"#FF3F5E",seed:"#FFD36B",bottom:"#FF6A2A",accent:"#FFE08A"},violet:{bg:"#08031A",glow:"#4A1FC0",top:"#9A6BFF",mid:"#5B2BFF",seed:"#E08CFF",bottom:"#7A4DFF",accent:"#FF7AD8"},night:{bg:"#00020A",glow:"#081E6E",top:"#2A5FD0",mid:"#1A2AA8",seed:"#5FB4FF",bottom:"#2A6FD8",accent:"#5AD0C0"},ember:{bg:"#0C0402",glow:"#7A2A06",top:"#E0702A",mid:"#A8300E",seed:"#FFB04A",bottom:"#D8581A",accent:"#FFD06A"}},c2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",f2=`
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;          // render target px
uniform float uTime;
uniform float uPeriod;
uniform vec4 uCam;         // camera: x, y (frame units), dolly (- = closer), roll (rad)
uniform vec3 uBg, uGlow, uTop, uMid, uSeed, uBottom, uAccent;
// keyframes: (cyA, rA, cyB, rB) in frame-height units
uniform vec4 kTop, kTopRing, kMid, kSeed, kBottom, kBottomRing;

float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }

vec2 key(vec4 k, float p){ return vec2(mix(k.x, k.z, p), mix(k.y, k.w, p)); }

// glass sphere: tinted body, fresnel rim, crisp edge line, top/bottom caustic, halo
vec3 sphere(vec2 q, vec2 c, float r, vec3 col, float body, float halo, float px){
  float d = length(q - c);
  float inside = 1. - smoothstep(r - px, r + px, d);
  float x = clamp(d / r, 0., 1.);
  vec2 rel = (q - c) / r;
  vec3 o = vec3(0.);
  // body: denser toward the rim (looking through more glass), faint vertical gradient
  o += col * inside * body * (0.35 + 0.65 * pow(x, 3.0)) * (0.85 + 0.25 * rel.y);
  // fresnel rim glow inside the edge
  o += col * inside * pow(x, 14.) * 0.7;
  // crisp outline
  o += mix(col, vec3(1.), 0.3) * exp(-pow((d - r) / (px * 1.4), 2.)) * 0.38;
  // caustic crescents (light focused at the bottom & a thin cap at the top)
  float bottomCap = exp(-pow((rel.y - 0.78) / 0.09, 2.)) * smoothstep(0.75, 0.2, abs(rel.x));
  float topCap = exp(-pow((rel.y + 0.9) / 0.05, 2.)) * smoothstep(0.6, 0.1, abs(rel.x));
  o += mix(col, vec3(1.), 0.25) * inside * (bottomCap * 0.75 + topCap * 0.35);
  // outer halo
  o += col * halo * 0.6 * exp(-max(d - r, 0.) / (r * 0.3)) * (1. - inside);
  return o;
}

// glowing concentric ring + bright core (the iris)
vec3 iris(vec2 q, vec2 c, float r, vec2 core, vec3 col, float t, float px, float bias){
  float d = length(q - c);
  vec3 o = vec3(0.);
  // off-centre iris glows mostly on its lower arc; once centred (bias 0) it is uniform
  float arc = mix(1., 0.25 + 0.95 * smoothstep(-0.3, 0.9, (q.y - c.y) / r), bias);
  o += col * exp(-pow((d - r) / (r * 0.11), 2.)) * 0.9 * arc;                   // main ring
  o += col * (1. - smoothstep(0., r, d)) * 0.28;                           // filled lens
  o += mix(col, vec3(1.), 0.5) * exp(-length(q - core) / (r * 0.16)) * 1.3; // core
  // slow outward pulse ring
  float ph = fract(t / 3.5);
  float pr = r * (0.25 + ph * 1.1);
  o += col * exp(-pow((d - pr) / (r * 0.05), 2.)) * (1. - ph) * 0.35;
  return o;
}

// Each element lives at a depth z (+ toward the viewer). Positions/radii are the ones
// observed through the base camera (0, 0.5, dolly 0), so camera 01 reproduces the
// reference framing exactly; other cameras re-project them with perspective.
vec3 proj(vec2 obs, float r, float z){
  float d0 = 1. - z;                       // depth seen by the base camera
  vec2 w = vec2(obs.x, obs.y - 0.5) * d0;  // world position (relative to frame centre)
  float d = max(1. + uCam.z - z, 0.08);    // depth seen by the current camera
  vec2 s = (w - vec2(uCam.x, uCam.y - 0.5)) / d;
  return vec3(s + vec2(0., 0.5), r * d0 / d);
}

void main(){
  float H = uRes.y;
  // frame coordinates: y in frame heights from the top, x centred
  vec2 frag = vUv * uRes;
  vec2 q = vec2((frag.x - uRes.x * 0.5) / H, (uRes.y - frag.y) / H);
  // camera roll around the screen centre
  float cr = cos(-uCam.w), sr = sin(-uCam.w);
  vec2 qc = q - vec2(0., 0.5);
  q = vec2(cr * qc.x - sr * qc.y, sr * qc.x + cr * qc.y) + vec2(0., 0.5);
  float px = 1.2 / H;

  float t = uTime;
  float p = 0.5 - 0.5 * cos(6.2831853 * t / uPeriod);
  float breathe = 0.5 + 0.5 * sin(6.2831853 * t / (uPeriod * 0.5));

  vec2 kt = key(kTop, p), ktr = key(kTopRing, p), km = key(kMid, p);
  vec2 ks = key(kSeed, p), kb = key(kBottom, p), kbr = key(kBottomRing, p);
  // depths: top sphere is farthest, bottom sphere nearest
  vec3 T = proj(vec2(0., kt.x), kt.y, -0.30);
  vec3 TR = proj(vec2(0., ktr.x), ktr.y, -0.28);
  vec3 TC = proj(vec2(0., ktr.x + 0.02 * (1. - p)), 0., -0.28);
  vec3 M = proj(vec2(0., km.x), km.y, -0.08);
  vec3 S = proj(vec2(0., ks.x), ks.y, 0.06);
  vec3 B = proj(vec2(0., kb.x), kb.y, 0.18);
  vec3 BR = proj(vec2(0., kbr.x), kbr.y, 0.18);
  vec3 BC = proj(vec2(0., kbr.x - 0.03 * (1. - p)), 0., 0.18);
  vec3 G1 = proj(vec2(0., 0.5), 1., -0.9);                 // far light column
  vec3 G2 = proj(vec2(0., mix(0.78, 0.74, p)), 1., -0.2);  // halo behind the lower spheres

  // background: navy field with a column of light behind the spheres
  vec3 col = uBg;
  col += uGlow * 0.16 * exp(-pow((q.x - G1.x) / (0.2 * G1.z), 2.)) * smoothstep(0.9, 0.0, abs(q.y - G1.y));
  col += uGlow * 0.45 * exp(-length((q - G2.xy) / (vec2(0.24, 0.2) * G2.z)) * 2.2) * (0.85 + 0.3 * breathe);
  col += uGlow * 0.2 * exp(-length(q - T.xy) / (0.16 * T.z / max(kt.y, 1e-3) * kt.y));

  // spheres, back to front (additive light)
  col += sphere(q, B.xy, B.z, uBottom, 0.45, 0.5 + 0.15 * breathe, px);
  // bottom sphere is filled with light, strongest in its upper half
  float inB = 1. - smoothstep(B.z - px, B.z + px, length(q - B.xy));
  col += mix(uBottom, uSeed, 0.7) * inB * exp(-length((q - (B.xy - vec2(0., B.z * 0.3))) / vec2(B.z * 0.8, B.z * 0.6))) * 2.0;
  // broad green arc: the hidden seed sphere's lower rim glowing through the bottom sphere
  float seedRim = exp(-pow((length(q - S.xy) - S.z) / (S.z * 0.13), 2.)) * smoothstep(S.y - S.z * 0.35, S.y + S.z * 0.25, q.y);
  col += uAccent * inB * seedRim * (1.4 - 0.9 * p);
  col += iris(q, BR.xy, BR.z, BC.xy, mix(uSeed, uAccent, mix(0.45, 0.75, p)), t, px, 1. - p) * mix(0.22, 0.85, p);
  // seed sphere: green crescent when still inside the bottom sphere, bright cyan once free
  vec3 seedCol = mix(uAccent, uSeed, smoothstep(0.25, 0.9, p));
  col += sphere(q, S.xy, S.z, seedCol, 0.55 + 0.5 * p, 0.25 + 0.25 * p, px) * mix(0.3, 1.0, smoothstep(0.05, 0.6, p));
  col += sphere(q, M.xy, M.z, uMid, 1.7, 0.45, px);
  col += sphere(q, T.xy, T.z, uTop, 0.3, 0.3, px);
  col += iris(q, TR.xy, TR.z, TC.xy, mix(uTop, uSeed, 0.55), t + 1.7, px, 1. - p) * 1.5;

  // filmic shoulder so overlaps bloom instead of clipping, then vignette + dither
  // saturation-preserving tone map (keeps the neon blues/cyans vivid), a little white bloom on top
  float Lm = max(max(col.r, col.g), col.b);
  vec3 mapped = col * (1. - exp(-Lm * 1.6)) / max(Lm, 1e-4);
  col = mix(mapped, 1. - exp(-col * 1.6), 0.2);
  float vig = smoothstep(1.1, 0.25, length((vUv - 0.5) * vec2(uRes.x / uRes.y, 1.) * 1.4));
  col *= 0.35 + 0.65 * vig;
  col += (h21(frag + t) - 0.5) / 255.;
  gl_FragColor = vec4(col, 1.);
}`,jr=20,qx=Array.from({length:jr},(o,n)=>{const a=n/(jr-1);return[.15*Math.sin(n*.9),.5+.1*Math.sin(n*.7),-.3*Math.sin(a*Math.PI)*(n%2?1:.65),.07*Math.sin(n*1.3)]}),ux=qx.map((o,n)=>`CAM ${String(n+1).padStart(2,"0")}`),h2=(o,n,a,s,u)=>.5*(2*n+(-o+a)*u+(2*o-5*n+4*a-s)*u*u+(-o+3*n-3*a+s)*u*u*u);function cx(o){const n=jr-1,a=Math.min(Math.max(o,0),n),s=Math.min(Math.floor(a),n-1),u=a-s,f=h=>qx[Math.min(Math.max(h,0),n)];return[0,1,2,3].map(h=>h2(f(s-1)[h],f(s)[h],f(s+1)[h],f(s+2)[h],u))}const Up="lumen:camera",Np="lumen:camera-go";De.enabled=!1;const pc={lagoon:{zenith:"#5B9DB8",horizon:"#C3DCDD",sun:"#FFF4DE",grassLight:"#7DB443",grassDark:"#1F5C22",sunDir:[.45,.55,-.7],stars:0,exposure:1},mint:{zenith:"#78C2C4",horizon:"#DDF1E8",sun:"#F4FFF4",grassLight:"#8CC651",grassDark:"#24672C",sunDir:[-.3,.6,-.75],stars:0,exposure:1.05},sunset:{zenith:"#4C6EA6",horizon:"#F5B57A",sun:"#FFB46E",grassLight:"#A3A440",grassDark:"#2F4A1C",sunDir:[.5,.08,-.86],stars:0,exposure:.95},violet:{zenith:"#4E46A8",horizon:"#D7B3E6",sun:"#F7D2FF",grassLight:"#6E8F5C",grassDark:"#1D3A2E",sunDir:[-.45,.12,-.88],stars:.25,exposure:.85},night:{zenith:"#070E24",horizon:"#243A66",sun:"#BFD3FF",grassLight:"#2F5A55",grassDark:"#08201E",sunDir:[.35,.4,-.85],stars:1,exposure:.6},ember:{zenith:"#2A1B17",horizon:"#E08A4C",sun:"#FF9A52",grassLight:"#7E6A2C",grassDark:"#211D0E",sunDir:[-.55,.04,-.84],stars:.35,exposure:.8}},sr=8;function mc(o,n){const a=Math.sin(o*127.1+n*311.7)*43758.5453;return a-Math.floor(a)}function d2(o,n){const a=Math.floor(o),s=Math.floor(n),u=o-a,f=n-s,h=u*u*(3-2*u),d=f*f*(3-2*f),v=mc(a,s),g=mc(a+1,s),_=mc(a,s+1),p=mc(a+1,s+1);return v+(g-v)*h+(_-v)*d+(v-g-_+p)*h*d}function fx(o,n,a=4){let s=0,u=.5,f=1;for(let h=0;h<a;h++)s+=u*d2(o*f,n*f),f*=2.03,u*=.5;return s}const Hd=(o,n,a)=>{const s=Math.min(1,Math.max(0,(a-o)/(n-o)));return s*s*(3-2*s)};function hx(o,n){const a=Hd(6,140,-n);let s=(fx(o*.0065+3.1,n*.0065+1.7)-.35)*46*Math.pow(a,1.25);return s+=22*Math.exp(-((o-70)**2)/(2*55**2))*Hd(25,120,-n),s+=7*Math.exp(-((o+60)**2)/(2*70**2))*Hd(40,160,-n),s+=(fx(o*.045,n*.045,3)-.5)*1.1,s+=.012*o,s}const Yx=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),u.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x), u.y); }
float fbm2(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*vn(p); p*=2.02; a*=.5; } return v; }
`,Wx=`
uniform vec3 uHorizon; uniform vec3 uZenith; uniform float uFog; uniform float uExposure;
vec3 applyFog(vec3 col, vec3 wp){
  float d = length(wp - cameraPosition);
  float f = 1. - exp(-pow(d * uFog, 1.35));
  // aerial perspective: distant ground picks up the horizon/zenith blend
  vec3 air = mix(uHorizon, uZenith, 0.18);
  return mix(col, air, clamp(f, 0., 1.));
}
`,p2=`
varying vec3 vDir;
void main(){ vec4 wp = modelMatrix * vec4(position,1.); vDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp; gl_Position.z = gl_Position.w; }`,m2=`
varying vec3 vDir;
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uStars; uniform float uExposure; uniform float uTime;
${Yx}
void main(){
  vec3 d = normalize(vDir);
  float y = max(d.y, 0.);
  vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.6, pow(y, 0.8)));
  float s = max(dot(d, normalize(uSunDir)), 0.);
  col += uSun * (pow(s, 900.) * 1.5 + pow(s, 24.) * 0.22 + pow(s, 4.) * 0.08);
  // faint high haze bands
  col += vec3(1.) * 0.035 * smoothstep(0.55, 1.0, fbm2(vec2(atan(d.x, d.z) * 3., y * 9.) + uTime * 0.004)) * (1. - y);
  if (uStars > 0.) {
    vec2 g = floor(vec2(atan(d.x, d.z), d.y) * 420.);
    float st = step(0.9975, h21(g)) * smoothstep(0.05, 0.4, y);
    col += st * uStars * (0.6 + 0.4 * sin(uTime * 2. + h21(g + 3.) * 30.));
  }
  gl_FragColor = vec4(col * uExposure, 1.);
}`,g2=`
varying vec3 vWp; varying vec3 vN;
void main(){ vec4 wp = modelMatrix * vec4(position,1.); vWp = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp; }`,v2=`
varying vec3 vWp; varying vec3 vN;
uniform vec3 uGrassLight; uniform vec3 uGrassDark; uniform vec3 uSun; uniform vec3 uSunDir;
${Yx}
${Wx}
void main(){
  vec3 n = normalize(vN);
  float diff = clamp(dot(n, normalize(uSunDir)) * 0.75 + 0.35, 0., 1.);
  // grass streaks: stretched noise, stronger up close
  float streak = fbm2(vWp.xz * vec2(1.6, 0.35));
  float patches = fbm2(vWp.xz * 0.03);
  vec3 col = mix(uGrassDark, uGrassLight, clamp(diff * 0.85 + (patches - 0.5) * 0.35, 0., 1.));
  col *= 0.86 + streak * 0.28;
  col += uSun * pow(diff, 6.) * 0.06;
  col = applyFog(col, vWp);
  gl_FragColor = vec4(col * uExposure, 1.);
}`,_2=`
attribute vec3 aOffset; attribute vec4 aParams; // rot, width, height, shade
uniform float uTime; uniform vec2 uWind;
varying float vY; varying float vShade; varying vec3 vWp;
void main(){
  float rot = aParams.x; float w = aParams.y; float h = aParams.z;
  vec3 p = vec3(position.x * w * (1. - position.y * 0.85), position.y * h, 0.);
  float c = cos(rot), s = sin(rot);
  p = vec3(p.x * c, p.y, p.x * s);
  float gust = sin(uTime * 1.3 + aOffset.x * 0.18 + aOffset.z * 0.27) * 0.6 + sin(uTime * 2.7 + aOffset.z * 0.9) * 0.25;
  float bend = position.y * position.y * h * 0.42 * (0.55 + gust);
  p.xz += uWind * bend;
  p.y -= bend * 0.18;
  vec4 wp = modelMatrix * vec4(p + aOffset, 1.);
  vWp = wp.xyz; vY = position.y; vShade = aParams.w;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,x2=`
varying float vY; varying float vShade; varying vec3 vWp;
uniform vec3 uGrassLight; uniform vec3 uGrassDark; uniform vec3 uSun;
${Wx}
void main(){
  vec3 col = mix(uGrassDark * 0.7, uGrassLight * 1.12, pow(vY, 1.3)) * vShade;
  col += uSun * pow(vY, 6.) * 0.12;
  col = applyFog(col, vWp);
  gl_FragColor = vec4(col * uExposure, 1.);
}`,S2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",y2=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene; uniform vec2 uRes; uniform int uCount;
uniform vec4 uRect[${sr}];   // x, y (bottom-left, px), w, h
uniform vec4 uGlass[${sr}];  // strength px, edge band px, frost px, chroma px
uniform float uRadius[${sr}];
uniform vec3 uSunDir2;
uniform vec2 uTilt;    // camera / cursor tilt (-1..1): shifts what the glass bends
uniform float uSpeed;  // camera speed: more dispersion while moving

float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }

vec3 frost(vec2 uv, float r){
  if (r < 0.5) return texture2D(uScene, uv).rgb;
  vec2 px = r / uRes;
  vec3 c = texture2D(uScene, uv).rgb * 0.2;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    c += texture2D(uScene, uv + vec2(cos(a), sin(a)) * px).rgb * 0.06;
    c += texture2D(uScene, uv + vec2(cos(a + 0.39), sin(a + 0.39)) * px * 0.5).rgb * 0.04;
  }
  return c;
}

void main(){
  vec2 frag = vUv * uRes;
  vec3 col = texture2D(uScene, vUv).rgb;
  for (int i = 0; i < ${sr}; i++) {
    if (i >= uCount) break;
    vec4 R = uRect[i]; vec4 G = uGlass[i];
    vec2 half_ = R.zw * 0.5; vec2 c = R.xy + half_; vec2 p = frag - c;
    float rad = min(uRadius[i], min(half_.x, half_.y));
    float d = sdRound(p, half_, rad);
    if (d < 0.) {
      float depth = -d;
      // outward normal from the SDF gradient
      float e = 1.0;
      vec2 n = normalize(vec2(sdRound(p + vec2(e, 0.), half_, rad) - sdRound(p - vec2(e, 0.), half_, rad),
                              sdRound(p + vec2(0., e), half_, rad) - sdRound(p - vec2(0., e), half_, rad)) + 1e-5);
      float t = clamp(1. - depth / G.y, 0., 1.);
      float bend = t * t * (3. - 2. * t);
      bend = pow(bend, 1.6);
      // thick-glass refraction: rim pixels look inward, centre is very slightly magnified
      vec2 off = -n * bend * G.x - p * 0.035;
      // viewing angle follows the active camera + cursor: the bent image slides and the lens
      // shifts toward the tilt, stronger at the rim (thick glass)
      off += uTilt * G.x * (0.35 + 0.9 * bend);
      float disp = 1. + uSpeed * 2.5;
      vec2 ch = (-n * bend * G.w + (p / max(half_, vec2(1.))) * G.w * 0.25 + uTilt * G.w * 0.6) * disp;
      float fr = G.z * (0.6 + bend * 0.8);
      vec3 g;
      g.r = frost((frag + off - ch) / uRes, fr).r;
      g.g = frost((frag + off) / uRes, fr).g;
      g.b = frost((frag + off + ch * 1.6) / uRes, fr).b;
      // glass body: lift + faint cool tint, brighter where it bends
      g = mix(g, vec3(1.), 0.05 + bend * 0.10);
      g *= vec3(0.99, 1.0, 1.02);
      // specular rim facing the sun, thin inner line on every edge
      vec2 L = normalize(vec2(uSunDir2.x * 0.4 + uTilt.x * 1.4, 0.8 + uTilt.y * 1.1));
      float spec = pow(max(dot(n, L), 0.), 6.) * bend;
      g += spec * 0.35;
      g += (1. - smoothstep(0., 2.5, depth)) * 0.18;
      col = g;
      break;
    }
  }
  gl_FragColor = vec4(col, 1.);
}`,M2=()=>new URLSearchParams(location.search).get("bg")==="meadow"?"meadow":"orbs";function E2({scene:o}){const n=Je.useRef(null),a=Je.useRef(o);return a.current=o,Je.useEffect(()=>{const s=n.current;if(!s)return;let u;try{u=new u2({antialias:!1,powerPreference:"high-performance"})}catch{return}const f=M2(),h=new URLSearchParams(location.search),d=h.has("bgTime")?Number(h.get("bgTime")):null,v=h.has("cam")?Number(h.get("cam"))-1:null;document.documentElement.classList.add("webgl-glass"),document.documentElement.dataset.bg=f;const g=window.matchMedia("(prefers-reduced-motion: reduce)").matches,_=window.innerWidth<700;u.setPixelRatio(Math.min(window.devicePixelRatio,_?1.5:1.25)),u.outputColorSpace=Kr,s.appendChild(u.domElement);const p=St=>new Ve(St),S=[],M=new Nd,b=dc[a.current]??dc.lagoon,R=St=>new We(St[0].cy,St[0].r,St[1].cy,St[1].r),y={uRes:{value:new we(1,1)},uTime:{value:d??0},uPeriod:{value:kx},uCam:{value:new We(0,.5,0,0)},uBg:{value:p(b.bg)},uGlow:{value:p(b.glow)},uTop:{value:p(b.top)},uMid:{value:p(b.mid)},uSeed:{value:p(b.seed)},uBottom:{value:p(b.bottom)},uAccent:{value:p(b.accent)},kTop:{value:R(Js.top)},kTopRing:{value:R(Js.topRing)},kMid:{value:R(Js.mid)},kSeed:{value:R(Js.seed)},kBottom:{value:R(Js.bottom)},kBottomRing:{value:R(Js.bottomRing)}};if(f==="orbs"){const St=new Wr(2,2);S.push(St),M.add(new Wn(St,new si({vertexShader:c2,fragmentShader:f2,uniforms:y,depthTest:!1,depthWrite:!1})))}const x=new Nd,z=new Si(42,1,.1,3e3),P=new ot(0,2.4,10),D=new ot(6,6,-120);z.position.copy(P);const I=pc[a.current]??pc.lagoon,B={uZenith:{value:p(I.zenith)},uHorizon:{value:p(I.horizon)},uSun:{value:p(I.sun)},uSunDir:{value:new ot(...I.sunDir)},uGrassLight:{value:p(I.grassLight)},uGrassDark:{value:p(I.grassDark)},uStars:{value:I.stars},uExposure:{value:I.exposure},uFog:{value:.0042},uTime:{value:0},uWind:{value:new we(.8,-.35)}};if(f==="meadow"){const St=new kp(1500,48,24),U=new Wn(St,new si({vertexShader:p2,fragmentShader:m2,uniforms:B,side:Gn,depthWrite:!1}));U.frustumCulled=!1,x.add(U);const le=900,Bt=700,Vt=220,At=260,Wt=new Wr(le,Bt,Vt,At);Wt.rotateX(-Math.PI/2),Wt.translate(0,0,-Bt/2+20);const zt=Wt.attributes.position;for(let ft=0;ft<zt.count;ft++)zt.setY(ft,hx(zt.getX(ft),zt.getZ(ft)));Wt.computeVertexNormals(),x.add(new Wn(Wt,new si({vertexShader:g2,fragmentShader:v2,uniforms:B})));const ie=_?22e3:52e3,se=new Ji;se.setAttribute("position",new Oi([-.5,0,0,.5,0,0,-.5,.5,0,.5,.5,0,0,1,0],3)),se.setIndex([0,1,2,2,1,3,2,3,4]);const xe=new bT;xe.index=se.index,xe.attributes.position=se.attributes.position;const N=new Float32Array(ie*3),T=new Float32Array(ie*4);let et=1234567;const pt=()=>(et=et*16807%2147483647)/2147483647;for(let ft=0;ft<ie;ft++){const kt=9-70*Math.pow(pt(),1.7),Dt=14+(9-kt)*.75,jt=(pt()*2-1)*Dt;N.set([jt,hx(jt,kt)-.02,kt],ft*3),T.set([pt()*Math.PI,.05+pt()*.05,.35+pt()*.55,.75+pt()*.4],ft*4)}xe.setAttribute("aOffset",new B0(N,3)),xe.setAttribute("aParams",new B0(T,4)),xe.instanceCount=ie;const yt=new Wn(xe,new si({vertexShader:_2,fragmentShader:x2,uniforms:B,side:ji}));yt.frustumCulled=!1,x.add(yt),S.push(St,Wt,xe,se)}const O=new cr(2,2,{depthBuffer:f==="meadow",samples:f==="meadow"?4:0}),X=new si({vertexShader:S2,fragmentShader:y2,uniforms:{uScene:{value:O.texture},uRes:{value:new we(1,1)},uCount:{value:0},uRect:{value:Array.from({length:sr},()=>new We)},uGlass:{value:Array.from({length:sr},()=>new We)},uRadius:{value:new Array(sr).fill(0)},uSunDir2:{value:B.uSunDir.value},uTilt:{value:new we},uSpeed:{value:0}},depthTest:!1,depthWrite:!1}),w=new Nd,C=new Wr(2,2);S.push(C,O),w.add(new Wn(C,X));const V=new Fx(-1,1,1,-1,0,1),rt=()=>{const St=window.innerWidth,U=window.innerHeight;u.setSize(St,U,!1),u.domElement.style.width="100%",u.domElement.style.height="100%",z.aspect=St/U,z.fov=St<700?58:42,z.updateProjectionMatrix();const le=u.getPixelRatio(),Bt=Math.floor(St*le),Vt=Math.floor(U*le);O.setSize(Bt,Vt),X.uniforms.uRes.value.set(Bt,Vt),y.uRes.value.set(Bt,Vt)};rt(),window.addEventListener("resize",rt);const ht=new we(0,0),vt=new we(0,0),ct=St=>ht.set(St.clientX/window.innerWidth*2-1,St.clientY/window.innerHeight*2-1);window.addEventListener("pointermove",ct,{passive:!0});const q=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight);let at=v??0,j=v??0,J=-1;const xt=new We(...cx(at)),Pt=St=>{const U=Math.min(jr-1,Math.max(0,St.detail.index)),le=q();le>150&&window.scrollTo({top:U/(jr-1)*le,behavior:g?"auto":"smooth"}),j=U};window.addEventListener(Np,Pt);const ae=new WeakMap,Ee=()=>{const St=u.getPixelRatio(),U=window.innerHeight,le=document.querySelectorAll("[data-glass]");let Bt=0;for(const Vt of le){if(Bt>=sr)break;const At=Vt.getBoundingClientRect();if(At.bottom<0||At.top>U||At.width===0)continue;let Wt=ae.get(Vt);Wt===void 0&&(Wt=parseFloat(getComputedStyle(Vt).borderTopLeftRadius)||0,ae.set(Vt,Wt));const[zt,ie,se,xe]=(Vt.dataset.glass||"24 60 6 2").split(/\s+/).map(Number);X.uniforms.uRect.value[Bt].set(At.left*St,(U-At.bottom)*St,At.width*St,At.height*St),X.uniforms.uGlass.value[Bt].set(zt*St,ie*St,se*St,xe*St),X.uniforms.uRadius.value[Bt]=Math.min(Wt,At.height/2,At.width/2)*St,Bt++}X.uniforms.uCount.value=Bt},F=St=>{const U=g?1:1-Math.exp(-St*2.6);if(f==="orbs"){const Bt=dc[a.current]??dc.lagoon;y.uBg.value.lerp(p(Bt.bg),U),y.uGlow.value.lerp(p(Bt.glow),U),y.uTop.value.lerp(p(Bt.top),U),y.uMid.value.lerp(p(Bt.mid),U),y.uSeed.value.lerp(p(Bt.seed),U),y.uBottom.value.lerp(p(Bt.bottom),U),y.uAccent.value.lerp(p(Bt.accent),U);return}const le=pc[a.current]??pc.lagoon;B.uZenith.value.lerp(p(le.zenith),U),B.uHorizon.value.lerp(p(le.horizon),U),B.uSun.value.lerp(p(le.sun),U),B.uGrassLight.value.lerp(p(le.grassLight),U),B.uGrassDark.value.lerp(p(le.grassDark),U),B.uSunDir.value.lerp(new ot(...le.sunDir),U),B.uStars.value+=(le.stars-B.uStars.value)*U,B.uExposure.value+=(le.exposure-B.uExposure.value)*U};let dt=0,Q=performance.now(),it=!0,Mt=0;const Lt=St=>{if(dt=requestAnimationFrame(Lt),!it)return;const U=Math.min(.05,(St-Q)/1e3);Q=St,!g&&d===null&&(B.uTime.value+=U,y.uTime.value+=U),F(U),vt.lerp(ht,g?0:1-Math.exp(-U*2.5)),Mt=Mt*.95+(U>.045?1:0)*.05,Mt>.6&&u.getPixelRatio()>.6&&(u.setPixelRatio(Math.max(.6,u.getPixelRatio()*.75)),rt(),Mt=0);const le=q();let Bt=j;v===null&&le>150&&(Bt=window.scrollY/le*(jr-1),j=Bt),at+=(Bt-at)*(g?1:1-Math.exp(-U*3.2));const Vt=Math.round(at);Vt!==J&&(J=Vt,window.dispatchEvent(new CustomEvent(Up,{detail:{index:Vt,u:at}})));const[At,Wt,zt,ie]=cx(at),se=new We(At+vt.x*.06,Wt+vt.y*.04,zt,ie+vt.x*.02),xe=Math.hypot(se.x-xt.x,se.y-xt.y,se.z-xt.z)/Math.max(U,.001);X.uniforms.uSpeed.value+=(Math.min(xe*.6,1)-X.uniforms.uSpeed.value)*.2,X.uniforms.uTilt.value.set(x0.clamp(se.x*2.2+Math.sin(se.w)*1.5,-1,1),x0.clamp(-(se.y-.5)*2.6-se.z*.8,-1,1)),xt.copy(se),f==="orbs"?(y.uCam.value.copy(se),u.setRenderTarget(O),u.render(M,V)):(z.position.set(P.x+se.x*18,P.y-(se.y-.5)*12,P.z+se.z*22),z.up.set(Math.sin(se.w),Math.cos(se.w),0),z.lookAt(D.x+se.x*40,D.y-(se.y-.5)*40,D.z),u.setRenderTarget(O),u.render(x,z)),u.setRenderTarget(null),Ee(),u.render(w,V)};dt=requestAnimationFrame(Lt);const Ct=()=>{it=!document.hidden,Q=performance.now()};document.addEventListener("visibilitychange",Ct);const Et=St=>{St.preventDefault(),it=!1,document.documentElement.classList.remove("webgl-glass"),u.domElement.style.display="none"};return u.domElement.addEventListener("webglcontextlost",Et),()=>{cancelAnimationFrame(dt),window.removeEventListener("resize",rt),window.removeEventListener("pointermove",ct),window.removeEventListener(Np,Pt),document.removeEventListener("visibilitychange",Ct),document.documentElement.classList.remove("webgl-glass"),S.forEach(St=>St.dispose()),u.dispose(),u.domElement.remove()}},[]),tt.jsx("div",{ref:n,className:"gl-bg","aria-hidden":"true"})}const Gd=["MON","TUE","WED","THU","FRI","SAT","SUN"],T2={MON:[24,17,23,"cloud"],TUE:[21,15,19,"rain"],WED:[25,18,24,"cloud"],THU:[28,23,26,"sun"],FRI:[30,22,31,"sun"],SAT:[26,19,25,"cloud"],SUN:[22,16,20,"rain"]};function b2({c:o}){return o==="sun"?tt.jsxs("svg",{viewBox:"0 0 48 48","aria-hidden":"true",children:[tt.jsx("circle",{cx:"24",cy:"24",r:"8",fill:"none",stroke:"currentColor",strokeWidth:"2.6"}),Array.from({length:8},(n,a)=>{const s=a*Math.PI/4;return tt.jsx("line",{x1:24+Math.cos(s)*13,y1:24+Math.sin(s)*13,x2:24+Math.cos(s)*18,y2:24+Math.sin(s)*18,stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round"},a)})]}):tt.jsxs("svg",{viewBox:"0 0 48 48","aria-hidden":"true",children:[tt.jsx("path",{d:"M15 32h19a7 7 0 0 0 0-14 10 10 0 0 0-19-2 8 8 0 0 0 0 16Z",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinejoin:"round"}),o==="rain"&&[17,24,31].map(n=>tt.jsx("line",{x1:n,y1:"37",x2:n-2,y2:"43",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round"},n))]})}function A2(){const o=(new Date().getDay()+6)%7,[n,a]=Je.useState(Gd[o]),[s,u,f,h]=T2[n],d=Je.useMemo(()=>{const v=new Date;v.setDate(v.getDate()+(Gd.indexOf(n)-o));const g=v.toLocaleDateString("en-US",{weekday:"long"}),_=v.toLocaleDateString("en-US",{month:"short"});return`${g} ${v.getDate()}, ${_} ${v.getFullYear()}`},[n,o]);return tt.jsxs("section",{className:"weather","data-glass":"48 120 1.4 5.5","aria-label":"Weather",children:[tt.jsxs("div",{className:"weather__top",children:[tt.jsxs("div",{children:[tt.jsx("p",{className:"weather__date",children:d}),tt.jsxs("p",{className:"weather__temp","aria-live":"polite",children:[tt.jsxs("span",{className:"weather__num",children:[s,"°"]}),tt.jsx("span",{className:"weather__unit",children:"C"})]})]}),tt.jsxs("div",{className:"weather__side",children:[tt.jsx("span",{className:"weather__icon",children:tt.jsx(b2,{c:h})}),tt.jsxs("p",{children:["Feels like ",f,"°"]}),tt.jsxs("div",{className:"weather__chips",children:[tt.jsxs("span",{"aria-label":`High ${s} degrees`,children:["↑ ",s,"°"]}),tt.jsxs("span",{"aria-label":`Low ${u} degrees`,children:["↓ ",u,"°"]})]})]})]}),tt.jsx("div",{className:"weather__days",role:"tablist","aria-label":"Day",children:Gd.map(v=>tt.jsx("button",{role:"tab","aria-selected":v===n,className:v===n?"is-active":"",onClick:()=>a(v),children:v},v))})]})}function R2(){const[o,n]=Je.useState(0);Je.useEffect(()=>{const s=u=>n(u.detail.index);return window.addEventListener(Up,s),()=>window.removeEventListener(Up,s)},[]);const a=s=>window.dispatchEvent(new CustomEvent(Np,{detail:{index:s}}));return tt.jsxs("nav",{className:"cam-rail","data-glass":"10 18 3 1.5","aria-label":"Cameras",children:[tt.jsx("span",{className:"cam-rail__label","aria-live":"polite",children:ux[o]}),tt.jsx("ol",{children:Array.from({length:jr},(s,u)=>tt.jsx("li",{children:tt.jsx("button",{className:u===o?"is-active":"","aria-label":ux[u],"aria-current":u===o?"true":void 0,onClick:()=>a(u)})},u))})]})}const gc=o=>`/prototype/assets/${o}`,Vd=[{id:"sunset",name:"Sunset",a:"#FFC04D",b:"#FF5A4E"},{id:"lagoon",name:"Lagoon",a:"#6E7BFF",b:"#5FD3FF"},{id:"mint",name:"Mint",a:"#3EE0B0",b:"#2FBF7F"},{id:"violet",name:"Violet",a:"#5B3BFF",b:"#A98BFF"},{id:"night",name:"Night",a:"#0E1A3A",b:"#3C8DFF"},{id:"ember",name:"Ember",a:"#0A0A0A",b:"#F2913A"}],C2=[{id:1,name:"Ceiling light",room:"Living",on:!0},{id:2,name:"Floor lamp",room:"Living",on:!1},{id:3,name:"Air purifier",room:"Bedroom",on:!0},{id:4,name:"Desk light",room:"Studio",on:!0},{id:5,name:"Speaker",room:"Studio",on:!1},{id:6,name:"Kettle",room:"Kitchen",on:!1},{id:7,name:"Under-cabinet strip",room:"Kitchen",on:!0}];function w2(){const[o,n]=Je.useState("home"),[a,s]=Je.useState("lagoon"),[u,f]=Je.useState("lagoon"),[h,d]=Je.useState(!0),[v,g]=Je.useState(!0),[_,p]=Je.useState(""),[S,M]=Je.useState(C2),[b,R]=Je.useState(!1),[y,x]=Je.useState(!1),[z,P]=Je.useState(null),[D,I]=Je.useState(22),[B,O]=Je.useState(20),[X,w]=Je.useState(35),[C,V]=Je.useState(10),[rt,ht]=Je.useState(50),vt=Vd.find(J=>J.id===u),ct=J=>{P(J),window.clearTimeout(ct.t),ct.t=window.setTimeout(()=>P(null),2200)},q=Je.useMemo(()=>S.filter(J=>(!b||J.on)&&`${J.name} ${J.room}`.toLowerCase().includes(_.trim().toLowerCase())),[S,_,b]),at=S.filter(J=>J.on).length,j=J=>{g(J),M(xt=>xt.map(Pt=>/light|lamp|strip/i.test(Pt.name)?{...Pt,on:J}:Pt))};return tt.jsxs("div",{className:"app",style:{"--scene-a":vt.a,"--scene-b":vt.b},children:[tt.jsx("div",{className:"backdrop","aria-hidden":"true"}),tt.jsx(E2,{scene:u}),tt.jsx(R2,{}),tt.jsxs("header",{className:"top",children:[tt.jsxs("div",{children:[tt.jsx("h1",{children:"Lumen Home"}),tt.jsxs("p",{className:"muted",children:["Liquid Glass control kit · ",at," ",at===1?"device":"devices"," on"]})]}),tt.jsx("nav",{className:"tabs","aria-label":"Sections","data-glass":"8 16 5 1",children:["home","climate","devices"].map(J=>tt.jsx("button",{className:o===J?"is-active":"","aria-current":o===J?"page":void 0,onClick:()=>n(J),children:J[0].toUpperCase()+J.slice(1)},J))})]}),o==="home"&&tt.jsxs("main",{className:"home",children:[tt.jsx(A2,{}),tt.jsxs("section",{className:"stage","aria-label":"Quick controls",children:[tt.jsx("h2",{className:"eyebrow",children:"Quick controls"}),tt.jsxs("div",{className:"pill-grid",children:[tt.jsx(ld,{variant:"primary",onClick:()=>{f(a),ct(`Scene “${Vd.find(J=>J.id===a).name}” started`)},children:"Start scene"}),tt.jsx(ld,{variant:"secondary",onClick:()=>ct("Schedule saved for 19:00"),children:"Schedule"}),tt.jsx(IM,{icon:tt.jsx(Mc.Target,{}),onClick:()=>{x(!0),ct("Pinging hub devices…"),setTimeout(()=>x(!1),1600)},className:y?"is-busy":"",children:y?"Locating…":"Locate"}),tt.jsx(o0,{placeholder:"Find device","aria-label":"Find device",value:_,onChange:J=>p(J.target.value),onKeyDown:J=>J.key==="Enter"&&n("devices")}),tt.jsx(l0,{checked:h,onChange:d,children:"Away mode"}),tt.jsx(u0,{checked:v,onChange:j,children:"All lights"})]})]}),tt.jsxs(ku,{className:"scenes",glass:"20 56 9 1.5",children:[tt.jsxs("div",{className:"panel-head",children:[tt.jsx("h2",{children:"Light scenes"}),tt.jsx("span",{className:"muted",children:"Pick, then Start scene"})]}),tt.jsxs("div",{className:"scenes__body",children:[tt.jsx("div",{className:"swatch-grid",children:Vd.map(J=>tt.jsx(HM,{name:J.name,a:J.a,b:J.b,selected:a===J.id,onSelect:()=>s(J.id)},J.id))}),tt.jsxs("div",{className:"hero",children:[tt.jsx("div",{className:"hero__glow","aria-hidden":"true"}),tt.jsx("img",{className:"hero__block",src:gc("glass_block.png"),alt:"",width:453,height:338}),tt.jsxs("p",{className:"hero__caption",children:[tt.jsx("b",{children:vt.name}),tt.jsx("span",{className:"muted",children:"active scene"})]})]})]})]})]}),o==="climate"&&tt.jsxs("main",{className:"climate",children:[tt.jsxs(ku,{glass:"20 56 9 1.5",children:[tt.jsxs("div",{className:"panel-head",children:[tt.jsx("h2",{children:"Climate"}),tt.jsx("span",{className:"muted",children:"Living room"})]}),tt.jsx(GM,{values:[16,20,24,28],value:B,onChange:J=>{O(J),I(J)},unit:"°",sub:J=>({16:"Sleep",20:"Eco",24:"Comfort",28:"Warm"})[J]??""}),tt.jsx("h3",{className:"section",children:"Target"}),tt.jsxs("div",{className:"chip-row",children:[tt.jsxs("div",{className:"big-chip","aria-live":"polite",children:[tt.jsx("button",{"aria-label":"Lower temperature",onClick:()=>I(J=>Math.max(12,J-1)),children:"−"}),tt.jsxs("span",{className:"big-chip__num",children:[D,"°"]}),tt.jsx("button",{"aria-label":"Raise temperature",onClick:()=>I(J=>Math.min(30,J+1)),children:"+"})]}),tt.jsxs("label",{className:"slider-chip",children:[tt.jsx("input",{type:"range",min:0,max:100,value:X,onChange:J=>w(+J.target.value),style:{"--v":`${X}%`},"aria-label":"Fan strength"}),tt.jsxs("span",{children:["Fan ",X<34?"soft":X<67?"medium":"strong"]})]})]}),tt.jsx("h3",{className:"section",children:"Sleep timer · hours"}),tt.jsxs("div",{className:"circle-row",children:[[6,10,14].map(J=>tt.jsx(c0,{active:C===J,onClick:()=>V(J),label:`${J}h`,children:J},J)),tt.jsx(c0,{active:C===null,onClick:()=>V(null),label:"Off",children:tt.jsx(Mc.Rings,{})})]}),tt.jsx("h3",{className:"section",children:"Humidity · %"}),tt.jsx("div",{className:"hex-row",children:[40,50,60].map(J=>tt.jsx(VM,{value:J,unit:"%",active:rt===J,onClick:()=>ht(J)},J))})]}),tt.jsxs(ku,{className:"energy",glass:"20 56 9 1.5",children:[tt.jsxs("div",{className:"panel-head",children:[tt.jsx("h2",{children:"Energy this week"}),tt.jsx("span",{className:"muted",children:"kWh"})]}),tt.jsxs("div",{className:"poker-row",children:[tt.jsx(ud,{src:gc("chip_16.png"),value:"16 kWh",label:"Mon"}),tt.jsx(ud,{src:gc("chip_12.png"),value:"12 kWh",label:"Tue"}),tt.jsx(ud,{src:gc("chip_24.png"),value:"24 kWh",label:"Wed"})]}),tt.jsx(ld,{variant:"secondary",onClick:()=>ct("Eco plan applied: −8% this week"),children:"Eco plan"})]})]}),o==="devices"&&tt.jsxs("main",{className:"devices",children:[tt.jsxs("div",{className:"devices__bar",children:[tt.jsx(o0,{placeholder:"Search devices or rooms","aria-label":"Search devices",value:_,onChange:J=>p(J.target.value)}),tt.jsx(l0,{checked:b,onChange:R,children:"Only on"})]}),tt.jsx(ku,{glass:"20 56 9 1.5",children:tt.jsxs("ul",{className:"device-list",children:[q.map(J=>tt.jsxs("li",{children:[tt.jsxs("div",{children:[tt.jsx("b",{children:J.name}),tt.jsx("span",{className:"muted",children:J.room})]}),tt.jsx(u0,{size:"sm",checked:J.on,onChange:xt=>M(Pt=>Pt.map(ae=>ae.id===J.id?{...ae,on:xt}:ae)),children:J.on?"On":"Off"})]},J.id)),q.length===0&&tt.jsxs("li",{className:"empty muted",children:["No devices match “",_,"”."]})]})})]}),tt.jsx("div",{className:`toast ${z?"is-shown":""}`,role:"status","aria-live":"polite",children:z})]})}FM.createRoot(document.getElementById("root")).render(tt.jsx(Je.StrictMode,{children:tt.jsx(w2,{})}));
