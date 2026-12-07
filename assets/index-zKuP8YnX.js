var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.0`})),u=o(((e,t)=>{t.exports=l()})),d=c(u()),f=e=>typeof e==`string`,p=()=>{let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n},m=e=>e==null?``:``+e,h=(e,t,n)=>{e.forEach(e=>{t[e]&&(n[e]=t[e])})},g=/###/g,_=e=>e&&e.indexOf(`###`)>-1?e.replace(g,`.`):e,v=e=>!e||f(e),y=(e,t,n)=>{let r=f(t)?t.split(`.`):t,i=0;for(;i<r.length-1;){if(v(e))return{};let t=_(r[i]);!e[t]&&n&&(e[t]=new n),e=Object.prototype.hasOwnProperty.call(e,t)?e[t]:{},++i}return v(e)?{}:{obj:e,k:_(r[i])}},b=(e,t,n)=>{let{obj:r,k:i}=y(e,t,Object);if(r!==void 0||t.length===1){r[i]=n;return}let a=t[t.length-1],o=t.slice(0,t.length-1),s=y(e,o,Object);for(;s.obj===void 0&&o.length;)a=`${o[o.length-1]}.${a}`,o=o.slice(0,o.length-1),s=y(e,o,Object),s?.obj&&s.obj[`${s.k}.${a}`]!==void 0&&(s.obj=void 0);s.obj[`${s.k}.${a}`]=n},ee=(e,t,n,r)=>{let{obj:i,k:a}=y(e,t,Object);i[a]=i[a]||[],i[a].push(n)},x=(e,t)=>{let{obj:n,k:r}=y(e,t);if(n&&Object.prototype.hasOwnProperty.call(n,r))return n[r]},te=(e,t,n)=>{let r=x(e,n);return r===void 0?x(t,n):r},ne=(e,t,n)=>{for(let r in t)r!==`__proto__`&&r!==`constructor`&&(r in e?f(e[r])||e[r]instanceof String||f(t[r])||t[r]instanceof String?n&&(e[r]=t[r]):ne(e[r],t[r],n):e[r]=t[r]);return e},S=e=>e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,`\\$&`),re={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`,"/":`&#x2F;`},C=e=>f(e)?e.replace(/[&<>"'\/]/g,e=>re[e]):e,ie=class{constructor(e){this.capacity=e,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(e){let t=this.regExpMap.get(e);if(t!==void 0)return t;let n=new RegExp(e);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(e,n),this.regExpQueue.push(e),n}},ae=[` `,`,`,`?`,`!`,`;`],oe=new ie(20),se=(e,t,n)=>{t||=``,n||=``;let r=ae.filter(e=>t.indexOf(e)<0&&n.indexOf(e)<0);if(r.length===0)return!0;let i=oe.getRegExp(`(${r.map(e=>e===`?`?`\\?`:e).join(`|`)})`),a=!i.test(e);if(!a){let t=e.indexOf(n);t>0&&!i.test(e.substring(0,t))&&(a=!0)}return a},ce=(e,t,n=`.`)=>{if(!e)return;if(e[t])return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0;let r=t.split(n),i=e;for(let e=0;e<r.length;){if(!i||typeof i!=`object`)return;let t,a=``;for(let o=e;o<r.length;++o)if(o!==e&&(a+=n),a+=r[o],t=i[a],t!==void 0){if([`string`,`number`,`boolean`].indexOf(typeof t)>-1&&o<r.length-1)continue;e+=o-e+1;break}i=t}return i},le=e=>e?.replace(/_/g,`-`),ue={type:`logger`,log(e){this.output(`log`,e)},warn(e){this.output(`warn`,e)},error(e){this.output(`error`,e)},output(e,t){console?.[e]?.apply?.(console,t)}},de=new class e{constructor(e,t={}){this.init(e,t)}init(e,t={}){this.prefix=t.prefix||`i18next:`,this.logger=e||ue,this.options=t,this.debug=t.debug}log(...e){return this.forward(e,`log`,``,!0)}warn(...e){return this.forward(e,`warn`,``,!0)}error(...e){return this.forward(e,`error`,``)}deprecate(...e){return this.forward(e,`warn`,`WARNING DEPRECATED: `,!0)}forward(e,t,n,r){return r&&!this.debug?null:(f(e[0])&&(e[0]=`${n}${this.prefix} ${e[0]}`),this.logger[t](e))}create(t){return new e(this.logger,{prefix:`${this.prefix}:${t}:`,...this.options})}clone(t){return t||=this.options,t.prefix=t.prefix||this.prefix,new e(this.logger,t)}},fe=class{constructor(){this.observers={}}on(e,t){return e.split(` `).forEach(e=>{this.observers[e]||(this.observers[e]=new Map);let n=this.observers[e].get(t)||0;this.observers[e].set(t,n+1)}),this}off(e,t){if(this.observers[e]){if(!t){delete this.observers[e];return}this.observers[e].delete(t)}}emit(e,...t){this.observers[e]&&Array.from(this.observers[e].entries()).forEach(([e,n])=>{for(let r=0;r<n;r++)e(...t)}),this.observers[`*`]&&Array.from(this.observers[`*`].entries()).forEach(([n,r])=>{for(let i=0;i<r;i++)n.apply(n,[e,...t])})}},pe=class extends fe{constructor(e,t={ns:[`translation`],defaultNS:`translation`}){super(),this.data=e||{},this.options=t,this.options.keySeparator===void 0&&(this.options.keySeparator=`.`),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(e){this.options.ns.indexOf(e)<0&&this.options.ns.push(e)}removeNamespaces(e){let t=this.options.ns.indexOf(e);t>-1&&this.options.ns.splice(t,1)}getResource(e,t,n,r={}){let i=r.keySeparator===void 0?this.options.keySeparator:r.keySeparator,a=r.ignoreJSONStructure===void 0?this.options.ignoreJSONStructure:r.ignoreJSONStructure,o;e.indexOf(`.`)>-1?o=e.split(`.`):(o=[e,t],n&&(Array.isArray(n)?o.push(...n):f(n)&&i?o.push(...n.split(i)):o.push(n)));let s=x(this.data,o);return!s&&!t&&!n&&e.indexOf(`.`)>-1&&(e=o[0],t=o[1],n=o.slice(2).join(`.`)),s||!a||!f(n)?s:ce(this.data?.[e]?.[t],n,i)}addResource(e,t,n,r,i={silent:!1}){let a=i.keySeparator===void 0?this.options.keySeparator:i.keySeparator,o=[e,t];n&&(o=o.concat(a?n.split(a):n)),e.indexOf(`.`)>-1&&(o=e.split(`.`),r=t,t=o[1]),this.addNamespaces(t),b(this.data,o,r),i.silent||this.emit(`added`,e,t,n,r)}addResources(e,t,n,r={silent:!1}){for(let r in n)(f(n[r])||Array.isArray(n[r]))&&this.addResource(e,t,r,n[r],{silent:!0});r.silent||this.emit(`added`,e,t,n)}addResourceBundle(e,t,n,r,i,a={silent:!1,skipCopy:!1}){let o=[e,t];e.indexOf(`.`)>-1&&(o=e.split(`.`),r=n,n=t,t=o[1]),this.addNamespaces(t);let s=x(this.data,o)||{};a.skipCopy||(n=JSON.parse(JSON.stringify(n))),r?ne(s,n,i):s={...s,...n},b(this.data,o,s),a.silent||this.emit(`added`,e,t,n)}removeResourceBundle(e,t){this.hasResourceBundle(e,t)&&delete this.data[e][t],this.removeNamespaces(t),this.emit(`removed`,e,t)}hasResourceBundle(e,t){return this.getResource(e,t)!==void 0}getResourceBundle(e,t){return t||=this.options.defaultNS,this.getResource(e,t)}getDataByLanguage(e){return this.data[e]}hasLanguageSomeTranslations(e){let t=this.getDataByLanguage(e);return!!(t&&Object.keys(t)||[]).find(e=>t[e]&&Object.keys(t[e]).length>0)}toJSON(){return this.data}},me={processors:{},addPostProcessor(e){this.processors[e.name]=e},handle(e,t,n,r,i){return e.forEach(e=>{t=this.processors[e]?.process(t,n,r,i)??t}),t}},he=Symbol(`i18next/PATH_KEY`);function ge(){let e=[],t=Object.create(null),n;return t.get=(r,i)=>(n?.revoke?.(),i===he?e:(e.push(i),n=Proxy.revocable(r,t),n.proxy)),Proxy.revocable(Object.create(null),t).proxy}function _e(e,t){let{[he]:n}=e(ge()),r=t?.keySeparator??`.`,i=t?.nsSeparator??`:`;if(n.length>1&&i){let e=t?.ns,a=Array.isArray(e)?e:null;if(a&&a.length>1&&a.slice(1).includes(n[0]))return`${n[0]}${i}${n.slice(1).join(r)}`}return n.join(r)}var ve={},ye=e=>!f(e)&&typeof e!=`boolean`&&typeof e!=`number`,be=class e extends fe{constructor(e,t={}){super(),h([`resourceStore`,`languageUtils`,`pluralResolver`,`interpolator`,`backendConnector`,`i18nFormat`,`utils`],e,this),this.options=t,this.options.keySeparator===void 0&&(this.options.keySeparator=`.`),this.logger=de.create(`translator`)}changeLanguage(e){e&&(this.language=e)}exists(e,t={interpolation:{}}){let n={...t};if(e==null)return!1;let r=this.resolve(e,n);if(r?.res===void 0)return!1;let i=ye(r.res);return!(n.returnObjects===!1&&i)}extractFromKey(e,t){let n=t.nsSeparator===void 0?this.options.nsSeparator:t.nsSeparator;n===void 0&&(n=`:`);let r=t.keySeparator===void 0?this.options.keySeparator:t.keySeparator,i=t.ns||this.options.defaultNS||[],a=n&&e.indexOf(n)>-1,o=!this.options.userDefinedKeySeparator&&!t.keySeparator&&!this.options.userDefinedNsSeparator&&!t.nsSeparator&&!se(e,n,r);if(a&&!o){let t=e.match(this.interpolator.nestingRegexp);if(t&&t.length>0)return{key:e,namespaces:f(i)?[i]:i};let a=e.split(n);(n!==r||n===r&&this.options.ns.indexOf(a[0])>-1)&&(i=a.shift()),e=a.join(r)}return{key:e,namespaces:f(i)?[i]:i}}translate(t,n,r){let i=typeof n==`object`?{...n}:n;if(typeof i!=`object`&&this.options.overloadTranslationOptionHandler&&(i=this.options.overloadTranslationOptionHandler(arguments)),typeof i==`object`&&(i={...i}),i||={},t==null)return``;typeof t==`function`&&(t=_e(t,{...this.options,...i})),Array.isArray(t)||(t=[String(t)]),t=t.map(e=>typeof e==`function`?_e(e,{...this.options,...i}):String(e));let a=i.returnDetails===void 0?this.options.returnDetails:i.returnDetails,o=i.keySeparator===void 0?this.options.keySeparator:i.keySeparator,{key:s,namespaces:c}=this.extractFromKey(t[t.length-1],i),l=c[c.length-1],u=i.nsSeparator===void 0?this.options.nsSeparator:i.nsSeparator;u===void 0&&(u=`:`);let d=i.lng||this.language,p=i.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(d?.toLowerCase()===`cimode`)return p?a?{res:`${l}${u}${s}`,usedKey:s,exactUsedKey:s,usedLng:d,usedNS:l,usedParams:this.getUsedParamsDetails(i)}:`${l}${u}${s}`:a?{res:s,usedKey:s,exactUsedKey:s,usedLng:d,usedNS:l,usedParams:this.getUsedParamsDetails(i)}:s;let m=this.resolve(t,i),h=m?.res,g=m?.usedKey||s,_=m?.exactUsedKey||s,v=[`[object Number]`,`[object Function]`,`[object RegExp]`],y=i.joinArrays===void 0?this.options.joinArrays:i.joinArrays,b=!this.i18nFormat||this.i18nFormat.handleAsObject,ee=i.count!==void 0&&!f(i.count),x=e.hasDefaultValue(i),te=ee?this.pluralResolver.getSuffix(d,i.count,i):``,ne=i.ordinal&&ee?this.pluralResolver.getSuffix(d,i.count,{ordinal:!1}):``,S=ee&&!i.ordinal&&i.count===0,re=S&&i[`defaultValue${this.options.pluralSeparator}zero`]||i[`defaultValue${te}`]||i[`defaultValue${ne}`]||i.defaultValue,C=h;b&&!h&&x&&(C=re);let ie=ye(C),ae=Object.prototype.toString.apply(C);if(b&&C&&ie&&v.indexOf(ae)<0&&!(f(y)&&Array.isArray(C))){if(!i.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn(`accessing an object - but returnObjects options is not enabled!`);let e=this.options.returnedObjectHandler?this.options.returnedObjectHandler(g,C,{...i,ns:c}):`key '${s} (${this.language})' returned an object instead of string.`;return a?(m.res=e,m.usedParams=this.getUsedParamsDetails(i),m):e}if(o){let e=Array.isArray(C),t=e?[]:{},n=e?_:g;for(let e in C)if(Object.prototype.hasOwnProperty.call(C,e)){let r=`${n}${o}${e}`;t[e]=x&&!h?this.translate(r,{...i,defaultValue:ye(re)?re[e]:void 0,joinArrays:!1,ns:c}):this.translate(r,{...i,joinArrays:!1,ns:c}),t[e]===r&&(t[e]=C[e])}h=t}}else if(b&&f(y)&&Array.isArray(h))h=h.join(y),h&&=this.extendTranslation(h,t,i,r);else{let e=!1,n=!1;!this.isValidLookup(h)&&x&&(e=!0,h=re),this.isValidLookup(h)||(n=!0,h=s);let a=(i.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&n?void 0:h,c=x&&re!==h&&this.options.updateMissing;if(n||e||c){if(this.logger.log(c?`updateKey`:`missingKey`,d,l,s,c?re:h),o){let e=this.resolve(s,{...i,keySeparator:!1});e&&e.res&&this.logger.warn(`Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.`)}let e=[],t=this.languageUtils.getFallbackCodes(this.options.fallbackLng,i.lng||this.language);if(this.options.saveMissingTo===`fallback`&&t&&t[0])for(let n=0;n<t.length;n++)e.push(t[n]);else this.options.saveMissingTo===`all`?e=this.languageUtils.toResolveHierarchy(i.lng||this.language):e.push(i.lng||this.language);let n=(e,t,n)=>{let r=x&&n!==h?n:a;this.options.missingKeyHandler?this.options.missingKeyHandler(e,l,t,r,c,i):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(e,l,t,r,c,i),this.emit(`missingKey`,e,l,t,h)};this.options.saveMissing&&(this.options.saveMissingPlurals&&ee?e.forEach(e=>{let t=this.pluralResolver.getSuffixes(e,i);S&&i[`defaultValue${this.options.pluralSeparator}zero`]&&t.indexOf(`${this.options.pluralSeparator}zero`)<0&&t.push(`${this.options.pluralSeparator}zero`),t.forEach(t=>{n([e],s+t,i[`defaultValue${t}`]||re)})}):n(e,s,re))}h=this.extendTranslation(h,t,i,m,r),n&&h===s&&this.options.appendNamespaceToMissingKey&&(h=`${l}${u}${s}`),(n||e)&&this.options.parseMissingKeyHandler&&(h=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${l}${u}${s}`:s,e?h:void 0,i))}return a?(m.res=h,m.usedParams=this.getUsedParamsDetails(i),m):h}extendTranslation(e,t,n,r,i){if(this.i18nFormat?.parse)e=this.i18nFormat.parse(e,{...this.options.interpolation.defaultVariables,...n},n.lng||this.language||r.usedLng,r.usedNS,r.usedKey,{resolved:r});else if(!n.skipInterpolation){n.interpolation&&this.interpolator.init({...n,interpolation:{...this.options.interpolation,...n.interpolation}});let a=f(e)&&(n?.interpolation?.skipOnVariables===void 0?this.options.interpolation.skipOnVariables:n.interpolation.skipOnVariables),o;if(a){let t=e.match(this.interpolator.nestingRegexp);o=t&&t.length}let s=n.replace&&!f(n.replace)?n.replace:n;if(this.options.interpolation.defaultVariables&&(s={...this.options.interpolation.defaultVariables,...s}),e=this.interpolator.interpolate(e,s,n.lng||this.language||r.usedLng,n),a){let t=e.match(this.interpolator.nestingRegexp),r=t&&t.length;o<r&&(n.nest=!1)}!n.lng&&r&&r.res&&(n.lng=this.language||r.usedLng),n.nest!==!1&&(e=this.interpolator.nest(e,(...e)=>i?.[0]===e[0]&&!n.context?(this.logger.warn(`It seems you are nesting recursively key: ${e[0]} in key: ${t[0]}`),null):this.translate(...e,t),n)),n.interpolation&&this.interpolator.reset()}let a=n.postProcess||this.options.postProcess,o=f(a)?[a]:a;return e!=null&&o?.length&&n.applyPostProcessor!==!1&&(e=me.handle(o,e,t,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...r,usedParams:this.getUsedParamsDetails(n)},...n}:n,this)),e}resolve(e,t={}){let n,r,i,a,o;return f(e)&&(e=[e]),Array.isArray(e)&&(e=e.map(e=>typeof e==`function`?_e(e,{...this.options,...t}):e)),e.forEach(e=>{if(this.isValidLookup(n))return;let s=this.extractFromKey(e,t),c=s.key;r=c;let l=s.namespaces;this.options.fallbackNS&&(l=l.concat(this.options.fallbackNS));let u=t.count!==void 0&&!f(t.count),d=u&&!t.ordinal&&t.count===0,p=t.context!==void 0&&(f(t.context)||typeof t.context==`number`)&&t.context!==``,m=t.lngs?t.lngs:this.languageUtils.toResolveHierarchy(t.lng||this.language,t.fallbackLng);l.forEach(e=>{this.isValidLookup(n)||(o=e,!ve[`${m[0]}-${e}`]&&this.utils?.hasLoadedNamespace&&!this.utils?.hasLoadedNamespace(o)&&(ve[`${m[0]}-${e}`]=!0,this.logger.warn(`key "${r}" for languages "${m.join(`, `)}" won't get resolved as namespace "${o}" was not yet loaded`,`This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!`)),m.forEach(r=>{if(this.isValidLookup(n))return;a=r;let o=[c];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(o,c,r,e,t);else{let e;u&&(e=this.pluralResolver.getSuffix(r,t.count,t));let n=`${this.options.pluralSeparator}zero`,i=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(u&&(t.ordinal&&e.indexOf(i)===0&&o.push(c+e.replace(i,this.options.pluralSeparator)),o.push(c+e),d&&o.push(c+n)),p){let r=`${c}${this.options.contextSeparator||`_`}${t.context}`;o.push(r),u&&(t.ordinal&&e.indexOf(i)===0&&o.push(r+e.replace(i,this.options.pluralSeparator)),o.push(r+e),d&&o.push(r+n))}}let s;for(;s=o.pop();)this.isValidLookup(n)||(i=s,n=this.getResource(r,e,s,t))}))})}),{res:n,usedKey:r,exactUsedKey:i,usedLng:a,usedNS:o}}isValidLookup(e){return e!==void 0&&!(!this.options.returnNull&&e===null)&&!(!this.options.returnEmptyString&&e===``)}getResource(e,t,n,r={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(e,t,n,r):this.resourceStore.getResource(e,t,n,r)}getUsedParamsDetails(e={}){let t=[`defaultValue`,`ordinal`,`context`,`replace`,`lng`,`lngs`,`fallbackLng`,`ns`,`keySeparator`,`nsSeparator`,`returnObjects`,`returnDetails`,`joinArrays`,`postProcess`,`interpolation`],n=e.replace&&!f(e.replace),r=n?e.replace:e;if(n&&e.count!==void 0&&(r.count=e.count),this.options.interpolation.defaultVariables&&(r={...this.options.interpolation.defaultVariables,...r}),!n){r={...r};for(let e of t)delete r[e]}return r}static hasDefaultValue(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&t.substring(0,12)===`defaultValue`&&e[t]!==void 0)return!0;return!1}},xe=class{constructor(e){this.options=e,this.supportedLngs=this.options.supportedLngs||!1,this.logger=de.create(`languageUtils`)}getScriptPartFromCode(e){if(e=le(e),!e||e.indexOf(`-`)<0)return null;let t=e.split(`-`);return t.length===2||(t.pop(),t[t.length-1].toLowerCase()===`x`)?null:this.formatLanguageCode(t.join(`-`))}getLanguagePartFromCode(e){if(e=le(e),!e||e.indexOf(`-`)<0)return e;let t=e.split(`-`);return this.formatLanguageCode(t[0])}formatLanguageCode(e){if(f(e)&&e.indexOf(`-`)>-1){let t;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return t&&this.options.lowerCaseLng&&(t=t.toLowerCase()),t||(this.options.lowerCaseLng?e.toLowerCase():e)}return this.options.cleanCode||this.options.lowerCaseLng?e.toLowerCase():e}isSupportedCode(e){return(this.options.load===`languageOnly`||this.options.nonExplicitSupportedLngs)&&(e=this.getLanguagePartFromCode(e)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(e)>-1}getBestMatchFromCodes(e){if(!e)return null;let t;return e.forEach(e=>{if(t)return;let n=this.formatLanguageCode(e);(!this.options.supportedLngs||this.isSupportedCode(n))&&(t=n)}),!t&&this.options.supportedLngs&&e.forEach(e=>{if(t)return;let n=this.getScriptPartFromCode(e);if(this.isSupportedCode(n))return t=n;let r=this.getLanguagePartFromCode(e);if(this.isSupportedCode(r))return t=r;t=this.options.supportedLngs.find(e=>{if(e===r||!(e.indexOf(`-`)<0&&r.indexOf(`-`)<0)&&(e.indexOf(`-`)>0&&r.indexOf(`-`)<0&&e.substring(0,e.indexOf(`-`))===r||e.indexOf(r)===0&&r.length>1))return e})}),t||=this.getFallbackCodes(this.options.fallbackLng)[0],t}getFallbackCodes(e,t){if(!e)return[];if(typeof e==`function`&&(e=e(t)),f(e)&&(e=[e]),Array.isArray(e))return e;if(!t)return e.default||[];let n=e[t];return n||=e[this.getScriptPartFromCode(t)],n||=e[this.formatLanguageCode(t)],n||=e[this.getLanguagePartFromCode(t)],n||=e.default,n||[]}toResolveHierarchy(e,t){let n=this.getFallbackCodes((t===!1?[]:t)||this.options.fallbackLng||[],e),r=[],i=e=>{e&&(this.isSupportedCode(e)?r.push(e):this.logger.warn(`rejecting language code not found in supportedLngs: ${e}`))};return f(e)&&(e.indexOf(`-`)>-1||e.indexOf(`_`)>-1)?(this.options.load!==`languageOnly`&&i(this.formatLanguageCode(e)),this.options.load!==`languageOnly`&&this.options.load!==`currentOnly`&&i(this.getScriptPartFromCode(e)),this.options.load!==`currentOnly`&&i(this.getLanguagePartFromCode(e))):f(e)&&i(this.formatLanguageCode(e)),n.forEach(e=>{r.indexOf(e)<0&&i(this.formatLanguageCode(e))}),r}},Se={zero:0,one:1,two:2,few:3,many:4,other:5},Ce={select:e=>e===1?`one`:`other`,resolvedOptions:()=>({pluralCategories:[`one`,`other`]})},we=class{constructor(e,t={}){this.languageUtils=e,this.options=t,this.logger=de.create(`pluralResolver`),this.pluralRulesCache={}}clearCache(){this.pluralRulesCache={}}getRule(e,t={}){let n=le(e===`dev`?`en`:e),r=t.ordinal?`ordinal`:`cardinal`,i=JSON.stringify({cleanedCode:n,type:r});if(i in this.pluralRulesCache)return this.pluralRulesCache[i];let a;try{a=new Intl.PluralRules(n,{type:r})}catch{if(typeof Intl>`u`)return this.logger.error(`No Intl support, please use an Intl polyfill!`),Ce;if(!e.match(/-|_/))return Ce;let n=this.languageUtils.getLanguagePartFromCode(e);a=this.getRule(n,t)}return this.pluralRulesCache[i]=a,a}needsPlural(e,t={}){let n=this.getRule(e,t);return n||=this.getRule(`dev`,t),n?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(e,t,n={}){return this.getSuffixes(e,n).map(e=>`${t}${e}`)}getSuffixes(e,t={}){let n=this.getRule(e,t);return n||=this.getRule(`dev`,t),n?n.resolvedOptions().pluralCategories.sort((e,t)=>Se[e]-Se[t]).map(e=>`${this.options.prepend}${t.ordinal?`ordinal${this.options.prepend}`:``}${e}`):[]}getSuffix(e,t,n={}){let r=this.getRule(e,n);return r?`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:``}${r.select(t)}`:(this.logger.warn(`no plural rule found for: ${e}`),this.getSuffix(`dev`,t,n))}},w=(e,t,n,r=`.`,i=!0)=>{let a=te(e,t,n);return!a&&i&&f(n)&&(a=ce(e,n,r),a===void 0&&(a=ce(t,n,r))),a},T=e=>e.replace(/\$/g,`$$$$`),Te=class{constructor(e={}){this.logger=de.create(`interpolator`),this.options=e,this.format=e?.interpolation?.format||(e=>e),this.init(e)}init(e={}){e.interpolation||={escapeValue:!0};let{escape:t,escapeValue:n,useRawValueToEscape:r,prefix:i,prefixEscaped:a,suffix:o,suffixEscaped:s,formatSeparator:c,unescapeSuffix:l,unescapePrefix:u,nestingPrefix:d,nestingPrefixEscaped:f,nestingSuffix:p,nestingSuffixEscaped:m,nestingOptionsSeparator:h,maxReplaces:g,alwaysFormat:_}=e.interpolation;this.escape=t===void 0?C:t,this.escapeValue=n===void 0||n,this.useRawValueToEscape=r!==void 0&&r,this.prefix=i?S(i):a||`{{`,this.suffix=o?S(o):s||`}}`,this.formatSeparator=c||`,`,this.unescapePrefix=l?``:u||`-`,this.unescapeSuffix=this.unescapePrefix?``:l||``,this.nestingPrefix=d?S(d):f||S(`$t(`),this.nestingSuffix=p?S(p):m||S(`)`),this.nestingOptionsSeparator=h||`,`,this.maxReplaces=g||1e3,this.alwaysFormat=_!==void 0&&_,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){let e=(e,t)=>e?.source===t?(e.lastIndex=0,e):new RegExp(t,`g`);this.regexp=e(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=e(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=e(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(e,t,n,r){let i,a,o,s=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},c=e=>{if(e.indexOf(this.formatSeparator)<0){let i=w(t,s,e,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(i,void 0,n,{...r,...t,interpolationkey:e}):i}let i=e.split(this.formatSeparator),a=i.shift().trim(),o=i.join(this.formatSeparator).trim();return this.format(w(t,s,a,this.options.keySeparator,this.options.ignoreJSONStructure),o,n,{...r,...t,interpolationkey:a})};this.resetRegExp();let l=r?.missingInterpolationHandler||this.options.missingInterpolationHandler,u=r?.interpolation?.skipOnVariables===void 0?this.options.interpolation.skipOnVariables:r.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:e=>T(e)},{regex:this.regexp,safeValue:e=>this.escapeValue?T(this.escape(e)):T(e)}].forEach(t=>{for(o=0;i=t.regex.exec(e);){let n=i[1].trim();if(a=c(n),a===void 0){if(typeof l==`function`){let t=l(e,i,r);a=f(t)?t:``}else if(r&&Object.prototype.hasOwnProperty.call(r,n))a=``;else if(u){a=i[0];continue}else this.logger.warn(`missed to pass in variable ${n} for interpolating ${e}`),a=``}else!f(a)&&!this.useRawValueToEscape&&(a=m(a));let s=t.safeValue(a);if(e=e.replace(i[0],s),u?(t.regex.lastIndex+=a.length,t.regex.lastIndex-=i[0].length):t.regex.lastIndex=0,o++,o>=this.maxReplaces)break}}),e}nest(e,t,n={}){let r,i,a,o=(e,t)=>{let n=this.nestingOptionsSeparator;if(e.indexOf(n)<0)return e;let r=e.split(RegExp(`${S(n)}[ ]*{`)),i=`{${r[1]}`;e=r[0],i=this.interpolate(i,a);let o=i.match(/'/g),s=i.match(/"/g);((o?.length??0)%2==0&&!s||(s?.length??0)%2!=0)&&(i=i.replace(/'/g,`"`));try{a=JSON.parse(i),t&&(a={...t,...a})}catch(t){return this.logger.warn(`failed parsing options string in nesting for key ${e}`,t),`${e}${n}${i}`}return a.defaultValue&&a.defaultValue.indexOf(this.prefix)>-1&&delete a.defaultValue,e};for(;r=this.nestingRegexp.exec(e);){let s=[];a={...n},a=a.replace&&!f(a.replace)?a.replace:a,a.applyPostProcessor=!1,delete a.defaultValue;let c=/{.*}/.test(r[1])?r[1].lastIndexOf(`}`)+1:r[1].indexOf(this.formatSeparator);if(c!==-1&&(s=r[1].slice(c).split(this.formatSeparator).map(e=>e.trim()).filter(Boolean),r[1]=r[1].slice(0,c)),i=t(o.call(this,r[1].trim(),a),a),i&&r[0]===e&&!f(i))return i;f(i)||(i=m(i)),i||=(this.logger.warn(`missed to resolve ${r[1]} for nesting ${e}`),``),s.length&&(i=s.reduce((e,t)=>this.format(e,t,n.lng,{...n,interpolationkey:r[1].trim()}),i.trim())),e=e.replace(r[0],i),this.regexp.lastIndex=0}return e}},Ee=e=>{let t=e.toLowerCase().trim(),n={};if(e.indexOf(`(`)>-1){let r=e.split(`(`);t=r[0].toLowerCase().trim();let i=r[1].substring(0,r[1].length-1);t===`currency`&&i.indexOf(`:`)<0?n.currency||=i.trim():t===`relativetime`&&i.indexOf(`:`)<0?n.range||=i.trim():i.split(`;`).forEach(e=>{if(e){let[t,...r]=e.split(`:`),i=r.join(`:`).trim().replace(/^'+|'+$/g,``),a=t.trim();n[a]||(n[a]=i),i===`false`&&(n[a]=!1),i===`true`&&(n[a]=!0),isNaN(i)||(n[a]=parseInt(i,10))}})}return{formatName:t,formatOptions:n}},De=e=>{let t={};return(n,r,i)=>{let a=i;i&&i.interpolationkey&&i.formatParams&&i.formatParams[i.interpolationkey]&&i[i.interpolationkey]&&(a={...a,[i.interpolationkey]:void 0});let o=r+JSON.stringify(a),s=t[o];return s||(s=e(le(r),i),t[o]=s),s(n)}},Oe=e=>(t,n,r)=>e(le(n),r)(t),ke=class{constructor(e={}){this.logger=de.create(`formatter`),this.options=e,this.init(e)}init(e,t={interpolation:{}}){this.formatSeparator=t.interpolation.formatSeparator||`,`;let n=t.cacheInBuiltFormats?De:Oe;this.formats={number:n((e,t)=>{let n=new Intl.NumberFormat(e,{...t});return e=>n.format(e)}),currency:n((e,t)=>{let n=new Intl.NumberFormat(e,{...t,style:`currency`});return e=>n.format(e)}),datetime:n((e,t)=>{let n=new Intl.DateTimeFormat(e,{...t});return e=>n.format(e)}),relativetime:n((e,t)=>{let n=new Intl.RelativeTimeFormat(e,{...t});return e=>n.format(e,t.range||`day`)}),list:n((e,t)=>{let n=new Intl.ListFormat(e,{...t});return e=>n.format(e)})}}add(e,t){this.formats[e.toLowerCase().trim()]=t}addCached(e,t){this.formats[e.toLowerCase().trim()]=De(t)}format(e,t,n,r={}){let i=t.split(this.formatSeparator);if(i.length>1&&i[0].indexOf(`(`)>1&&i[0].indexOf(`)`)<0&&i.find(e=>e.indexOf(`)`)>-1)){let e=i.findIndex(e=>e.indexOf(`)`)>-1);i[0]=[i[0],...i.splice(1,e)].join(this.formatSeparator)}return i.reduce((e,t)=>{let{formatName:i,formatOptions:a}=Ee(t);if(this.formats[i]){let t=e;try{let o=r?.formatParams?.[r.interpolationkey]||{},s=o.locale||o.lng||r.locale||r.lng||n;t=this.formats[i](e,s,{...a,...r,...o})}catch(e){this.logger.warn(e)}return t}return this.logger.warn(`there was no format function for ${i}`),e},e)}},E=(e,t)=>{e.pending[t]!==void 0&&(delete e.pending[t],e.pendingCount--)},Ae=class extends fe{constructor(e,t,n,r={}){super(),this.backend=e,this.store=t,this.services=n,this.languageUtils=n.languageUtils,this.options=r,this.logger=de.create(`backendConnector`),this.waitingReads=[],this.maxParallelReads=r.maxParallelReads||10,this.readingCalls=0,this.maxRetries=r.maxRetries>=0?r.maxRetries:5,this.retryTimeout=r.retryTimeout>=1?r.retryTimeout:350,this.state={},this.queue=[],this.backend?.init?.(n,r.backend,r)}queueLoad(e,t,n,r){let i={},a={},o={},s={};return e.forEach(e=>{let r=!0;t.forEach(t=>{let o=`${e}|${t}`;!n.reload&&this.store.hasResourceBundle(e,t)?this.state[o]=2:this.state[o]<0||(this.state[o]===1?a[o]===void 0&&(a[o]=!0):(this.state[o]=1,r=!1,a[o]===void 0&&(a[o]=!0),i[o]===void 0&&(i[o]=!0),s[t]===void 0&&(s[t]=!0)))}),r||(o[e]=!0)}),(Object.keys(i).length||Object.keys(a).length)&&this.queue.push({pending:a,pendingCount:Object.keys(a).length,loaded:{},errors:[],callback:r}),{toLoad:Object.keys(i),pending:Object.keys(a),toLoadLanguages:Object.keys(o),toLoadNamespaces:Object.keys(s)}}loaded(e,t,n){let r=e.split(`|`),i=r[0],a=r[1];t&&this.emit(`failedLoading`,i,a,t),!t&&n&&this.store.addResourceBundle(i,a,n,void 0,void 0,{skipCopy:!0}),this.state[e]=t?-1:2,t&&n&&(this.state[e]=0);let o={};this.queue.forEach(n=>{ee(n.loaded,[i],a),E(n,e),t&&n.errors.push(t),n.pendingCount===0&&!n.done&&(Object.keys(n.loaded).forEach(e=>{o[e]||(o[e]={});let t=n.loaded[e];t.length&&t.forEach(t=>{o[e][t]===void 0&&(o[e][t]=!0)})}),n.done=!0,n.errors.length?n.callback(n.errors):n.callback())}),this.emit(`loaded`,o),this.queue=this.queue.filter(e=>!e.done)}read(e,t,n,r=0,i=this.retryTimeout,a){if(!e.length)return a(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:e,ns:t,fcName:n,tried:r,wait:i,callback:a});return}this.readingCalls++;let o=(o,s)=>{if(this.readingCalls--,this.waitingReads.length>0){let e=this.waitingReads.shift();this.read(e.lng,e.ns,e.fcName,e.tried,e.wait,e.callback)}if(o&&s&&r<this.maxRetries){setTimeout(()=>{this.read.call(this,e,t,n,r+1,i*2,a)},i);return}a(o,s)},s=this.backend[n].bind(this.backend);if(s.length===2){try{let n=s(e,t);n&&typeof n.then==`function`?n.then(e=>o(null,e)).catch(o):o(null,n)}catch(e){o(e)}return}return s(e,t,o)}prepareLoading(e,t,n={},r){if(!this.backend)return this.logger.warn(`No backend was added via i18next.use. Will not load resources.`),r&&r();f(e)&&(e=this.languageUtils.toResolveHierarchy(e)),f(t)&&(t=[t]);let i=this.queueLoad(e,t,n,r);if(!i.toLoad.length)return i.pending.length||r(),null;i.toLoad.forEach(e=>{this.loadOne(e)})}load(e,t,n){this.prepareLoading(e,t,{},n)}reload(e,t,n){this.prepareLoading(e,t,{reload:!0},n)}loadOne(e,t=``){let n=e.split(`|`),r=n[0],i=n[1];this.read(r,i,`read`,void 0,void 0,(n,a)=>{n&&this.logger.warn(`${t}loading namespace ${i} for language ${r} failed`,n),!n&&a&&this.logger.log(`${t}loaded namespace ${i} for language ${r}`,a),this.loaded(e,n,a)})}saveMissing(e,t,n,r,i,a={},o=()=>{}){if(this.services?.utils?.hasLoadedNamespace&&!this.services?.utils?.hasLoadedNamespace(t)){this.logger.warn(`did not save key "${n}" as the namespace "${t}" was not yet loaded`,`This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!`);return}if(n!=null&&n!==``){if(this.backend?.create){let s={...a,isUpdate:i},c=this.backend.create.bind(this.backend);if(c.length<6)try{let i;i=c.length===5?c(e,t,n,r,s):c(e,t,n,r),i&&typeof i.then==`function`?i.then(e=>o(null,e)).catch(o):o(null,i)}catch(e){o(e)}else c(e,t,n,r,o,s)}e&&e[0]&&this.store.addResource(e[0],t,n,r)}}},je=()=>({debug:!1,initAsync:!0,ns:[`translation`],defaultNS:[`translation`],fallbackLng:[`dev`],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:`all`,preload:!1,simplifyPluralSuffix:!0,keySeparator:`.`,nsSeparator:`:`,pluralSeparator:`_`,contextSeparator:`_`,partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:`fallback`,saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:e=>{let t={};if(typeof e[1]==`object`&&(t=e[1]),f(e[1])&&(t.defaultValue=e[1]),f(e[2])&&(t.tDescription=e[2]),typeof e[2]==`object`||typeof e[3]==`object`){let n=e[3]||e[2];Object.keys(n).forEach(e=>{t[e]=n[e]})}return t},interpolation:{escapeValue:!0,format:e=>e,prefix:`{{`,suffix:`}}`,formatSeparator:`,`,unescapePrefix:`-`,nestingPrefix:`$t(`,nestingSuffix:`)`,nestingOptionsSeparator:`,`,maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),Me=e=>(f(e.ns)&&(e.ns=[e.ns]),f(e.fallbackLng)&&(e.fallbackLng=[e.fallbackLng]),f(e.fallbackNS)&&(e.fallbackNS=[e.fallbackNS]),e.supportedLngs?.indexOf?.(`cimode`)<0&&(e.supportedLngs=e.supportedLngs.concat([`cimode`])),typeof e.initImmediate==`boolean`&&(e.initAsync=e.initImmediate),e),Ne=()=>{},Pe=e=>{Object.getOwnPropertyNames(Object.getPrototypeOf(e)).forEach(t=>{typeof e[t]==`function`&&(e[t]=e[t].bind(e))})},Fe=`__i18next_supportNoticeShown`,Ie=()=>!!(typeof globalThis<`u`&&globalThis[Fe]||typeof process<`u`&&{}.I18NEXT_NO_SUPPORT_NOTICE||typeof process<`u`),Le=()=>{typeof globalThis<`u`&&(globalThis[Fe]=!0)},Re=e=>!!(e?.modules?.backend?.name?.indexOf(`Locize`)>0||e?.modules?.backend?.constructor?.name?.indexOf(`Locize`)>0||e?.options?.backend?.backends&&e.options.backend.backends.some(e=>e?.name?.indexOf(`Locize`)>0||e?.constructor?.name?.indexOf(`Locize`)>0)||e?.options?.backend?.projectId||e?.options?.backend?.backendOptions&&e.options.backend.backendOptions.some(e=>e?.projectId)),ze=class e extends fe{constructor(e={},t){if(super(),this.options=Me(e),this.services={},this.logger=de,this.modules={external:[]},Pe(this),t&&!this.isInitialized&&!e.isClone){if(!this.options.initAsync)return this.init(e,t),this;setTimeout(()=>{this.init(e,t)},0)}}init(e={},t){this.isInitializing=!0,typeof e==`function`&&(t=e,e={}),e.defaultNS==null&&e.ns&&(f(e.ns)?e.defaultNS=e.ns:e.ns.indexOf(`translation`)<0&&(e.defaultNS=e.ns[0]));let n=je();this.options={...n,...this.options,...Me(e)},this.options.interpolation={...n.interpolation,...this.options.interpolation},e.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=e.keySeparator),e.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=e.nsSeparator),typeof this.options.overloadTranslationOptionHandler!=`function`&&(this.options.overloadTranslationOptionHandler=n.overloadTranslationOptionHandler),this.options.showSupportNotice!==!1&&!Re(this)&&!Ie()&&(typeof console<`u`&&console.info!==void 0&&console.info(`🌐 i18next is made possible by our own product, Locize — consider powering your project with managed localization (AI, CDN, integrations): https://locize.com 💙`),Le());let r=e=>e?typeof e==`function`?new e:e:null;if(!this.options.isClone){this.modules.logger?de.init(r(this.modules.logger),this.options):de.init(null,this.options);let e;e=this.modules.formatter?this.modules.formatter:ke;let t=new xe(this.options);this.store=new pe(this.options.resources,this.options);let i=this.services;i.logger=de,i.resourceStore=this.store,i.languageUtils=t,i.pluralResolver=new we(t,{prepend:this.options.pluralSeparator,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),this.options.interpolation.format&&this.options.interpolation.format!==n.interpolation.format&&this.logger.deprecate(`init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting`),e&&(!this.options.interpolation.format||this.options.interpolation.format===n.interpolation.format)&&(i.formatter=r(e),i.formatter.init&&i.formatter.init(i,this.options),this.options.interpolation.format=i.formatter.format.bind(i.formatter)),i.interpolator=new Te(this.options),i.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},i.backendConnector=new Ae(r(this.modules.backend),i.resourceStore,i,this.options),i.backendConnector.on(`*`,(e,...t)=>{this.emit(e,...t)}),this.modules.languageDetector&&(i.languageDetector=r(this.modules.languageDetector),i.languageDetector.init&&i.languageDetector.init(i,this.options.detection,this.options)),this.modules.i18nFormat&&(i.i18nFormat=r(this.modules.i18nFormat),i.i18nFormat.init&&i.i18nFormat.init(this)),this.translator=new be(this.services,this.options),this.translator.on(`*`,(e,...t)=>{this.emit(e,...t)}),this.modules.external.forEach(e=>{e.init&&e.init(this)})}if(this.format=this.options.interpolation.format,t||=Ne,this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){let e=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);e.length>0&&e[0]!==`dev`&&(this.options.lng=e[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn(`init: no languageDetector is used and no lng is defined`),[`getResource`,`hasResourceBundle`,`getResourceBundle`,`getDataByLanguage`].forEach(e=>{this[e]=(...t)=>this.store[e](...t)}),[`addResource`,`addResources`,`addResourceBundle`,`removeResourceBundle`].forEach(e=>{this[e]=(...t)=>(this.store[e](...t),this)});let i=p(),a=()=>{let e=(e,n)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn(`init: i18next is already initialized. You should call init just once!`),this.isInitialized=!0,this.options.isClone||this.logger.log(`initialized`,this.options),this.emit(`initialized`,this.options),i.resolve(n),t(e,n)};if(this.languages&&!this.isInitialized)return e(null,this.t.bind(this));this.changeLanguage(this.options.lng,e)};return this.options.resources||!this.options.initAsync?a():setTimeout(a,0),i}loadResources(e,t=Ne){let n=t,r=f(e)?e:this.language;if(typeof e==`function`&&(n=e),!this.options.resources||this.options.partialBundledLanguages){if(r?.toLowerCase()===`cimode`&&(!this.options.preload||this.options.preload.length===0))return n();let e=[],t=t=>{t&&t!==`cimode`&&this.services.languageUtils.toResolveHierarchy(t).forEach(t=>{t!==`cimode`&&e.indexOf(t)<0&&e.push(t)})};r?t(r):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(e=>t(e)),this.options.preload?.forEach?.(e=>t(e)),this.services.backendConnector.load(e,this.options.ns,e=>{!e&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),n(e)})}else n(null)}reloadResources(e,t,n){let r=p();return typeof e==`function`&&(n=e,e=void 0),typeof t==`function`&&(n=t,t=void 0),e||=this.languages,t||=this.options.ns,n||=Ne,this.services.backendConnector.reload(e,t,e=>{r.resolve(),n(e)}),r}use(e){if(!e)throw Error(`You are passing an undefined module! Please check the object you are passing to i18next.use()`);if(!e.type)throw Error(`You are passing a wrong module! Please check the object you are passing to i18next.use()`);return e.type===`backend`&&(this.modules.backend=e),(e.type===`logger`||e.log&&e.warn&&e.error)&&(this.modules.logger=e),e.type===`languageDetector`&&(this.modules.languageDetector=e),e.type===`i18nFormat`&&(this.modules.i18nFormat=e),e.type===`postProcessor`&&me.addPostProcessor(e),e.type===`formatter`&&(this.modules.formatter=e),e.type===`3rdParty`&&this.modules.external.push(e),this}setResolvedLanguage(e){if(e&&this.languages&&!([`cimode`,`dev`].indexOf(e)>-1)){for(let e=0;e<this.languages.length;e++){let t=this.languages[e];if(!([`cimode`,`dev`].indexOf(t)>-1)&&this.store.hasLanguageSomeTranslations(t)){this.resolvedLanguage=t;break}}!this.resolvedLanguage&&this.languages.indexOf(e)<0&&this.store.hasLanguageSomeTranslations(e)&&(this.resolvedLanguage=e,this.languages.unshift(e))}}changeLanguage(e,t){this.isLanguageChangingTo=e;let n=p();this.emit(`languageChanging`,e);let r=e=>{this.language=e,this.languages=this.services.languageUtils.toResolveHierarchy(e),this.resolvedLanguage=void 0,this.setResolvedLanguage(e)},i=(i,a)=>{a?this.isLanguageChangingTo===e&&(r(a),this.translator.changeLanguage(a),this.isLanguageChangingTo=void 0,this.emit(`languageChanged`,a),this.logger.log(`languageChanged`,a)):this.isLanguageChangingTo=void 0,n.resolve((...e)=>this.t(...e)),t&&t(i,(...e)=>this.t(...e))},a=t=>{!e&&!t&&this.services.languageDetector&&(t=[]);let n=f(t)?t:t&&t[0],a=this.store.hasLanguageSomeTranslations(n)?n:this.services.languageUtils.getBestMatchFromCodes(f(t)?[t]:t);a&&(this.language||r(a),this.translator.language||this.translator.changeLanguage(a),this.services.languageDetector?.cacheUserLanguage?.(a)),this.loadResources(a,e=>{i(e,a)})};return!e&&this.services.languageDetector&&!this.services.languageDetector.async?a(this.services.languageDetector.detect()):!e&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(a):this.services.languageDetector.detect(a):a(e),n}getFixedT(e,t,n){let r=(e,t,...i)=>{let a;a=typeof t==`object`?{...t}:this.options.overloadTranslationOptionHandler([e,t].concat(i)),a.lng=a.lng||r.lng,a.lngs=a.lngs||r.lngs,a.ns=a.ns||r.ns,a.keyPrefix!==``&&(a.keyPrefix=a.keyPrefix||n||r.keyPrefix);let o={...this.options,...a};typeof a.keyPrefix==`function`&&(a.keyPrefix=_e(a.keyPrefix,o));let s=this.options.keySeparator||`.`,c;return a.keyPrefix&&Array.isArray(e)?c=e.map(e=>(typeof e==`function`&&(e=_e(e,o)),`${a.keyPrefix}${s}${e}`)):(typeof e==`function`&&(e=_e(e,o)),c=a.keyPrefix?`${a.keyPrefix}${s}${e}`:e),this.t(c,a)};return f(e)?r.lng=e:r.lngs=e,r.ns=t,r.keyPrefix=n,r}t(...e){return this.translator?.translate(...e)}exists(...e){return this.translator?.exists(...e)}setDefaultNamespace(e){this.options.defaultNS=e}hasLoadedNamespace(e,t={}){if(!this.isInitialized)return this.logger.warn(`hasLoadedNamespace: i18next was not initialized`,this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn(`hasLoadedNamespace: i18n.languages were undefined or empty`,this.languages),!1;let n=t.lng||this.resolvedLanguage||this.languages[0],r=this.options?this.options.fallbackLng:!1,i=this.languages[this.languages.length-1];if(n.toLowerCase()===`cimode`)return!0;let a=(e,t)=>{let n=this.services.backendConnector.state[`${e}|${t}`];return n===-1||n===0||n===2};if(t.precheck){let e=t.precheck(this,a);if(e!==void 0)return e}return!!(this.hasResourceBundle(n,e)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages||a(n,e)&&(!r||a(i,e)))}loadNamespaces(e,t){let n=p();return this.options.ns?(f(e)&&(e=[e]),e.forEach(e=>{this.options.ns.indexOf(e)<0&&this.options.ns.push(e)}),this.loadResources(e=>{n.resolve(),t&&t(e)}),n):(t&&t(),Promise.resolve())}loadLanguages(e,t){let n=p();f(e)&&(e=[e]);let r=this.options.preload||[],i=e.filter(e=>r.indexOf(e)<0&&this.services.languageUtils.isSupportedCode(e));return i.length?(this.options.preload=r.concat(i),this.loadResources(e=>{n.resolve(),t&&t(e)}),n):(t&&t(),Promise.resolve())}dir(e){if(e||=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language),!e)return`rtl`;try{let t=new Intl.Locale(e);if(t&&t.getTextInfo){let e=t.getTextInfo();if(e&&e.direction)return e.direction}}catch{}let t=`ar.shu.sqr.ssh.xaa.yhd.yud.aao.abh.abv.acm.acq.acw.acx.acy.adf.ads.aeb.aec.afb.ajp.apc.apd.arb.arq.ars.ary.arz.auz.avl.ayh.ayl.ayn.ayp.bbz.pga.he.iw.ps.pbt.pbu.pst.prp.prd.ug.ur.ydd.yds.yih.ji.yi.hbo.men.xmn.fa.jpr.peo.pes.prs.dv.sam.ckb`.split(`.`),n=this.services?.languageUtils||new xe(je());return e.toLowerCase().indexOf(`-latn`)>1?`ltr`:t.indexOf(n.getLanguagePartFromCode(e))>-1||e.toLowerCase().indexOf(`-arab`)>1?`rtl`:`ltr`}static createInstance(t={},n){let r=new e(t,n);return r.createInstance=e.createInstance,r}cloneInstance(t={},n=Ne){let r=t.forkResourceStore;r&&delete t.forkResourceStore;let i={...this.options,...t,isClone:!0},a=new e(i);if((t.debug!==void 0||t.prefix!==void 0)&&(a.logger=a.logger.clone(t)),[`store`,`services`,`language`].forEach(e=>{a[e]=this[e]}),a.services={...this.services},a.services.utils={hasLoadedNamespace:a.hasLoadedNamespace.bind(a)},r&&(a.store=new pe(Object.keys(this.store.data).reduce((e,t)=>(e[t]={...this.store.data[t]},e[t]=Object.keys(e[t]).reduce((n,r)=>(n[r]={...e[t][r]},n),e[t]),e),{}),i),a.services.resourceStore=a.store),t.interpolation){let e={...je().interpolation,...this.options.interpolation,...t.interpolation},n={...i,interpolation:e};a.services.interpolator=new Te(n)}return a.translator=new be(a.services,i),a.translator.on(`*`,(e,...t)=>{a.emit(e,...t)}),a.init(i,n),a.translator.options=i,a.translator.backendConnector.services.utils={hasLoadedNamespace:a.hasLoadedNamespace.bind(a)},a}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}.createInstance();ze.createInstance,ze.dir,ze.init,ze.loadResources,ze.reloadResources,ze.use,ze.changeLanguage,ze.getFixedT,ze.t,ze.exists,ze.setDefaultNamespace,ze.hasLoadedNamespace,ze.loadNamespaces,ze.loadLanguages;var Be=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,Ve={"&amp;":`&`,"&#38;":`&`,"&lt;":`<`,"&#60;":`<`,"&gt;":`>`,"&#62;":`>`,"&apos;":`'`,"&#39;":`'`,"&quot;":`"`,"&#34;":`"`,"&nbsp;":` `,"&#160;":` `,"&copy;":`©`,"&#169;":`©`,"&reg;":`®`,"&#174;":`®`,"&hellip;":`…`,"&#8230;":`…`,"&#x2F;":`/`,"&#47;":`/`},He=e=>Ve[e],Ue={bindI18n:`languageChanged`,bindI18nStore:``,transEmptyNodeValue:``,transSupportBasicHtmlNodes:!0,transWrapTextNodes:``,transKeepBasicHtmlNodesFor:[`br`,`strong`,`i`,`p`],useSuspense:!0,unescape:e=>e.replace(Be,He)},We=(e={})=>{Ue={...Ue,...e}},Ge={type:`3rdParty`,init(e){We(e.options.react)}},Ke=(0,d.createContext)();function qe({i18n:e,defaultNS:t,children:n}){let r=(0,d.useMemo)(()=>({i18n:e,defaultNS:t}),[e,t]);return(0,d.createElement)(Ke.Provider,{value:r},n)}var{slice:Je,forEach:Ye}=[];function Xe(e){return Ye.call(Je.call(arguments,1),t=>{if(t)for(let n in t)e[n]===void 0&&(e[n]=t[n])}),e}function Ze(e){return typeof e==`string`&&[/<\s*script.*?>/i,/<\s*\/\s*script\s*>/i,/<\s*img.*?on\w+\s*=/i,/<\s*\w+\s*on\w+\s*=.*?>/i,/javascript\s*:/i,/vbscript\s*:/i,/expression\s*\(/i,/eval\s*\(/i,/alert\s*\(/i,/document\.cookie/i,/document\.write\s*\(/i,/window\.location/i,/innerHTML/i].some(t=>t.test(e))}var Qe=/^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,$e=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{path:`/`},r=`${e}=${encodeURIComponent(t)}`;if(n.maxAge>0){let e=n.maxAge-0;if(Number.isNaN(e))throw Error(`maxAge should be a Number`);r+=`; Max-Age=${Math.floor(e)}`}if(n.domain){if(!Qe.test(n.domain))throw TypeError(`option domain is invalid`);r+=`; Domain=${n.domain}`}if(n.path){if(!Qe.test(n.path))throw TypeError(`option path is invalid`);r+=`; Path=${n.path}`}if(n.expires){if(typeof n.expires.toUTCString!=`function`)throw TypeError(`option expires is invalid`);r+=`; Expires=${n.expires.toUTCString()}`}if(n.httpOnly&&(r+=`; HttpOnly`),n.secure&&(r+=`; Secure`),n.sameSite)switch(typeof n.sameSite==`string`?n.sameSite.toLowerCase():n.sameSite){case!0:r+=`; SameSite=Strict`;break;case`lax`:r+=`; SameSite=Lax`;break;case`strict`:r+=`; SameSite=Strict`;break;case`none`:r+=`; SameSite=None`;break;default:throw TypeError(`option sameSite is invalid`)}return n.partitioned&&(r+=`; Partitioned`),r},et={create(e,t,n,r){let i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{path:`/`,sameSite:`strict`};n&&(i.expires=new Date,i.expires.setTime(i.expires.getTime()+n*60*1e3)),r&&(i.domain=r),document.cookie=$e(e,t,i)},read(e){let t=`${e}=`,n=document.cookie.split(`;`);for(let e=0;e<n.length;e++){let r=n[e];for(;r.charAt(0)===` `;)r=r.substring(1,r.length);if(r.indexOf(t)===0)return r.substring(t.length,r.length)}return null},remove(e,t){this.create(e,``,-1,t)}},tt={name:`cookie`,lookup(e){let{lookupCookie:t}=e;if(t&&typeof document<`u`)return et.read(t)||void 0},cacheUserLanguage(e,t){let{lookupCookie:n,cookieMinutes:r,cookieDomain:i,cookieOptions:a}=t;n&&typeof document<`u`&&et.create(n,e,r,i,a)}},nt={name:`querystring`,lookup(e){let{lookupQuerystring:t}=e,n;if(typeof window<`u`){let{search:e}=window.location;!window.location.search&&window.location.hash?.indexOf(`?`)>-1&&(e=window.location.hash.substring(window.location.hash.indexOf(`?`)));let r=e.substring(1).split(`&`);for(let e=0;e<r.length;e++){let i=r[e].indexOf(`=`);i>0&&r[e].substring(0,i)===t&&(n=r[e].substring(i+1))}}return n}},rt={name:`hash`,lookup(e){let{lookupHash:t,lookupFromHashIndex:n}=e,r;if(typeof window<`u`){let{hash:e}=window.location;if(e&&e.length>2){let i=e.substring(1);if(t){let e=i.split(`&`);for(let n=0;n<e.length;n++){let i=e[n].indexOf(`=`);i>0&&e[n].substring(0,i)===t&&(r=e[n].substring(i+1))}}if(r)return r;if(!r&&n>-1){let t=e.match(/\/([a-zA-Z-]*)/g);return Array.isArray(t)?t[typeof n==`number`?n:0]?.replace(`/`,``):void 0}}}return r}},it=null,at=()=>{if(it!==null)return it;try{if(it=typeof window<`u`&&window.localStorage!==null,!it)return!1;let e=`i18next.translate.boo`;window.localStorage.setItem(e,`foo`),window.localStorage.removeItem(e)}catch{it=!1}return it},ot={name:`localStorage`,lookup(e){let{lookupLocalStorage:t}=e;if(t&&at())return window.localStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupLocalStorage:n}=t;n&&at()&&window.localStorage.setItem(n,e)}},st=null,ct=()=>{if(st!==null)return st;try{if(st=typeof window<`u`&&window.sessionStorage!==null,!st)return!1;let e=`i18next.translate.boo`;window.sessionStorage.setItem(e,`foo`),window.sessionStorage.removeItem(e)}catch{st=!1}return st},lt={name:`sessionStorage`,lookup(e){let{lookupSessionStorage:t}=e;if(t&&ct())return window.sessionStorage.getItem(t)||void 0},cacheUserLanguage(e,t){let{lookupSessionStorage:n}=t;n&&ct()&&window.sessionStorage.setItem(n,e)}},ut={name:`navigator`,lookup(e){let t=[];if(typeof navigator<`u`){let{languages:e,userLanguage:n,language:r}=navigator;if(e)for(let n=0;n<e.length;n++)t.push(e[n]);n&&t.push(n),r&&t.push(r)}return t.length>0?t:void 0}},dt={name:`htmlTag`,lookup(e){let{htmlTag:t}=e,n,r=t||(typeof document<`u`?document.documentElement:null);return r&&typeof r.getAttribute==`function`&&(n=r.getAttribute(`lang`)),n}},ft={name:`path`,lookup(e){let{lookupFromPathIndex:t}=e;if(typeof window>`u`)return;let n=window.location.pathname.match(/\/([a-zA-Z-]*)/g);if(Array.isArray(n))return n[typeof t==`number`?t:0]?.replace(`/`,``)}},pt={name:`subdomain`,lookup(e){let{lookupFromSubdomainIndex:t}=e,n=typeof t==`number`?t+1:1,r=typeof window<`u`&&window.location?.hostname?.match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);if(r)return r[n]}},mt=!1;try{document.cookie,mt=!0}catch{}var ht=[`querystring`,`cookie`,`localStorage`,`sessionStorage`,`navigator`,`htmlTag`];mt||ht.splice(1,1);var gt=()=>({order:ht,lookupQuerystring:`lng`,lookupCookie:`i18next`,lookupLocalStorage:`i18nextLng`,lookupSessionStorage:`i18nextLng`,caches:[`localStorage`],excludeCacheFor:[`cimode`],convertDetectedLanguage:e=>e}),_t=class{constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.type=`languageDetector`,this.detectors={},this.init(e,t)}init(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{languageUtils:{}},t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.services=e,this.options=Xe(t,this.options||{},gt()),typeof this.options.convertDetectedLanguage==`string`&&this.options.convertDetectedLanguage.indexOf(`15897`)>-1&&(this.options.convertDetectedLanguage=e=>e.replace(`-`,`_`)),this.options.lookupFromUrlIndex&&(this.options.lookupFromPathIndex=this.options.lookupFromUrlIndex),this.i18nOptions=n,this.addDetector(tt),this.addDetector(nt),this.addDetector(ot),this.addDetector(lt),this.addDetector(ut),this.addDetector(dt),this.addDetector(ft),this.addDetector(pt),this.addDetector(rt)}addDetector(e){return this.detectors[e.name]=e,this}detect(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:this.options.order,t=[];return e.forEach(e=>{if(this.detectors[e]){let n=this.detectors[e].lookup(this.options);n&&typeof n==`string`&&(n=[n]),n&&(t=t.concat(n))}}),t=t.filter(e=>e!=null&&!Ze(e)).map(e=>this.options.convertDetectedLanguage(e)),this.services&&this.services.languageUtils&&this.services.languageUtils.getBestMatchFromCodes?t:t.length>0?t[0]:null}cacheUserLanguage(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.options.caches;t&&(this.options.excludeCacheFor&&this.options.excludeCacheFor.indexOf(e)>-1||t.forEach(t=>{this.detectors[t]&&this.detectors[t].cacheUserLanguage(e,this.options)}))}};_t.type=`languageDetector`;var vt=Object.assign({}),yt={};Object.keys(vt).forEach(e=>{let t=e.match(/\.\/([^/]+)\/([^/]+)\.ts$/);if(t){let[,n]=t,r=vt[e];yt[n]||(yt[n]={translation:{}}),r.default&&(yt[n].translation={...yt[n].translation,...r.default})}}),ze.use(_t).use(Ge).init({lng:`en`,fallbackLng:`en`,debug:!1,resources:yt,interpolation:{escapeValue:!1}});var bt=ze,xt=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,ie());else{var t=n(l);t!==null&&se(ee,t.startTime-e)}}}var x=!1,te=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,x){var t=e.unstable_now();S=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(ee,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():x=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function se(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,se(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),St=o(((e,t)=>{t.exports=xt()})),Ct=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),wt=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Ct()})),Tt=o((e=>{var t=St(),n=u(),r=wt();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function h(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function g(e){var t=[null,null],n=m(e);return n===null||_(t,e,n.child,{foundSelf:!1}),t}function _(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&_(e,t,n.child,r))return!0;n=n.sibling}return!1}function v(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var y=null,b=null;function ee(e,t,n){return e===n||e===t&&(y=e,!0)}function x(e,t,n){return e===n?(b=e,!1):e===t&&(b!==null&&(y=e),!0)}function te(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,re=Symbol.for(`react.element`),C=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case se:return`Profiler`;case oe:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case pe:return t=e.displayName||null,t===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],De=-1;function Oe(e){return{current:e}}function ke(e){0>De||(e.current=Ee[De],Ee[De]=null,De--)}function E(e,t){De++,Ee[De]=e.current,e.current=t}var Ae=Oe(null),je=Oe(null),Me=Oe(null),Ne=Oe(null);function Pe(e,t){switch(E(Me,t),E(je,e),E(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ke(Ae),E(Ae,e)}function Fe(){ke(Ae),ke(je),ke(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,E(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(E(je,e),E(Ae,n))}function Le(e){je.current===e&&(ke(Ae),ke(je)),Ne.current===e&&(ke(Ne),sh._currentValue=Te)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,ot=null;function st(e){if(typeof rt==`function`&&it(e),ot&&typeof ot.setStrictMode==`function`)try{ot.setStrictMode(at,e)}catch{}}var ct=Math.clz32?Math.clz32:dt,lt=Math.log,ut=Math.LN2;function dt(e){return e>>>=0,e===0?32:31-(lt(e)/ut|0)|0}var ft=256,pt=262144,mt=4194304;function ht(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ht(n))):i=ht(o):i=ht(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ht(n))):i=ht(o)):i=ht(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ct(n),i=1<<r;t|=e[r],n&=~i}return t}function yt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(){var e=mt;return mt<<=1,!(mt&62914560)&&(mt=4194304),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ct(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Et(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Et(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ot(e,t){var n=t&-t;return n=n&42?1:kt(n),(n&(e.suspendedLanes|t))===0?n:0}function kt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function At(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function jt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Mt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Nt=Math.random().toString(36).slice(2),Pt=`__reactFiber$`+Nt,Ft=`__reactProps$`+Nt,It=`__reactContainer$`+Nt,D=`__reactEvents$`+Nt,Lt=`__reactListeners$`+Nt,Rt=`__reactHandles$`+Nt,zt=`__reactResources$`+Nt,Bt=`__reactMarker$`+Nt,Vt=`__reactLoad$`+Nt;function Ht(e){delete e[Pt],delete e[Ft],delete e[Lt],delete e[Rt]}function Ut(e){var t;if(t=e[Pt])return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Pt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Wt(e){if(e=e[Pt]||e[It]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Gt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Kt(e){var t=e[zt];return t||=e[zt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function qt(e){e[Bt]=!0}function Jt(e){e[Vt]=void 0}var Yt=new Set,Xt={};function Zt(e,t){Qt(e,t),Qt(e+`Capture`,t)}function Qt(e,t){for(Xt[e]=t,e=0;e<t.length;e++)Yt.add(t[e])}var $t=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),en={},tn={};function nn(e){return Ge.call(tn,e)?!0:Ge.call(en,e)?!1:$t.test(e)?tn[e]=!0:(en[e]=!0,!1)}var O=!1;function rn(){var e=O;return O=!1,e}function an(e,t,n){if(nn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function on(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function sn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function cn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function ln(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function un(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function dn(e){if(!e._valueTracker){var t=ln(e)?`checked`:`value`;e._valueTracker=un(e,t,``+e[t])}}function fn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ln(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var pn=/[\n"\\]/g;function mn(e){return e.replace(pn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function hn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+cn(t)):e.value!==``+cn(t)&&(e.value=``+cn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):_n(e,cn(n)):o===`number`&&e.value==t?_n(e,cn(e.value)):_n(e,cn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+cn(s):e.removeAttribute(`name`)}function gn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){dn(e);return}n=n==null?``:``+cn(n),t=t==null?n:``+cn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),dn(e)}function _n(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function vn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+cn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function yn(e,t,n){if(t!=null&&(t=``+cn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+cn(n)}function bn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(we(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=cn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),dn(e)}function xn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function wn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,O=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Cn(e,a,r),O=!0)}else for(var o in t)t.hasOwnProperty(o)&&Cn(e,o,t[o])}function Tn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var En=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function On(e){return Dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function kn(){}var An=null;function jn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mn=null,Nn=null;function Pn(e){var t=Wt(e);if(t&&(e=t.stateNode)){var n=e[Ft]||null;a:switch(e=t.stateNode,t.type){case`input`:if(hn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+mn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Ft]||null;if(!a)throw Error(i(90));hn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&fn(r)}break a;case`textarea`:yn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}}}var Fn=!1;function In(e,t,n){if(Fn)return e(t,n);Fn=!0;try{return e(t)}finally{if(Fn=!1,(Mn!==null||Nn!==null)&&(zd(),Mn&&(t=Mn,e=Nn,Nn=Mn=null,Pn(t),e)))for(t=0;t<e.length;t++)Pn(e[t])}}function Ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ft]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Rn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),zn=!1;if(Rn)try{var Bn={};Object.defineProperty(Bn,"passive",{get:function(){zn=!0}}),window.addEventListener(`test`,Bn,Bn),window.removeEventListener(`test`,Bn,Bn)}catch{zn=!1}var Vn=null,Hn=null,Un=null;function Wn(){if(Un)return Un;var e,t=Hn,n=t.length,r,i=`value`in Vn?Vn.value:Vn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Un=i.slice(e,1<r?1-r:void 0)}function Gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Kn(){return!0}function qn(){return!1}function Jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Kn:qn,this.isPropagationStopped=qn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Kn)},persist:function(){},isPersistent:Kn}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xn=Jn(Yn),Zn=S({},Yn,{view:0,detail:0}),Qn=Jn(Zn),$n,er,tr,nr=S({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==tr&&(tr&&e.type===`mousemove`?($n=e.screenX-tr.screenX,er=e.screenY-tr.screenY):er=$n=0,tr=e),$n)},movementY:function(e){return`movementY`in e?e.movementY:er}}),rr=Jn(nr),ir=Jn(S({},nr,{dataTransfer:0})),ar=Jn(S({},Zn,{relatedTarget:0})),or=Jn(S({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0})),sr=Jn(S({},Yn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),cr=Jn(S({},Yn,{data:0})),lr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ur={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},dr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function fr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=dr[e])?!!t[e]:!1}function pr(){return fr}var mr=Jn(S({},Zn,{key:function(e){if(e.key){var t=lr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ur[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pr,charCode:function(e){return e.type===`keypress`?Gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),hr=Jn(S({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),gr=Jn(S({},Yn,{submitter:0})),_r=Jn(S({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pr})),vr=Jn(S({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0})),yr=Jn(S({},nr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),br=Jn(S({},Yn,{newState:0,oldState:0,source:0})),xr=[9,13,27,32],Sr=Rn&&`CompositionEvent`in window,Cr=null;Rn&&`documentMode`in document&&(Cr=document.documentMode);var wr=Rn&&`TextEvent`in window&&!Cr,Tr=Rn&&(!Sr||Cr&&8<Cr&&11>=Cr),Er=` `,Dr=!1;function Or(e,t){switch(e){case`keyup`:return xr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function kr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Ar=!1;function jr(e,t){switch(e){case`compositionend`:return kr(t);case`keypress`:return t.which===32?(Dr=!0,Er):null;case`textInput`:return e=t.data,e===Er&&Dr?null:e;default:return null}}function Mr(e,t){if(Ar)return e===`compositionend`||!Sr&&Or(e,t)?(e=Wn(),Un=Hn=Vn=null,Ar=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Tr&&t.locale!==`ko`?null:t.data;default:return null}}var Nr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Nr[e.type]:t===`textarea`}function Fr(e,t,n,r){Mn?Nn?Nn.push(r):Nn=[r]:Mn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Xn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Ir=null,Lr=null;function Rr(e){Vf(e,0)}function zr(e){if(fn(Gt(e)))return e}function Br(e,t){if(e===`change`)return t}var Vr=!1;if(Rn){var Hr;if(Rn){var Ur=`oninput`in document;if(!Ur){var Wr=document.createElement(`div`);Wr.setAttribute(`oninput`,`return;`),Ur=typeof Wr.oninput==`function`}Hr=Ur}else Hr=!1;Vr=Hr&&(!document.documentMode||9<document.documentMode)}function Gr(){Ir&&(Ir.detachEvent(`onpropertychange`,Kr),Lr=Ir=null)}function Kr(e){if(e.propertyName===`value`&&zr(Lr)){var t=[];Fr(t,Lr,e,jn(e)),In(Rr,t)}}function qr(e,t,n){e===`focusin`?(Gr(),Ir=t,Lr=n,Ir.attachEvent(`onpropertychange`,Kr)):e===`focusout`&&Gr()}function Jr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return zr(Lr)}function Yr(e,t){if(e===`click`)return zr(t)}function Xr(e,t){if(e===`input`||e===`change`)return zr(t)}function Zr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Qr=typeof Object.is==`function`?Object.is:Zr;function $r(e,t){if(Qr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Qr(e[i],t[i]))return!1}return!0}function ei(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ti(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ni(e,t){var n=ti(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=ti(n)}}function ri(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ri(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ii(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ei(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ei(e.document)}return t}function ai(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var oi=Rn&&`documentMode`in document&&11>=document.documentMode,si=null,ci=null,li=null,ui=!1;function di(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ui||si==null||si!==ei(r)||(r=si,`selectionStart`in r&&ai(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),li&&$r(li,r)||(li=r,r=Jf(ci,`onSelect`),0<r.length&&(t=new Xn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=si)))}function fi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var pi={animationend:fi(`Animation`,`AnimationEnd`),animationiteration:fi(`Animation`,`AnimationIteration`),animationstart:fi(`Animation`,`AnimationStart`),transitionrun:fi(`Transition`,`TransitionRun`),transitionstart:fi(`Transition`,`TransitionStart`),transitioncancel:fi(`Transition`,`TransitionCancel`),transitionend:fi(`Transition`,`TransitionEnd`)},mi={},hi={};Rn&&(hi=document.createElement(`div`).style,`AnimationEvent`in window||(delete pi.animationend.animation,delete pi.animationiteration.animation,delete pi.animationstart.animation),`TransitionEvent`in window||delete pi.transitionend.transition);function gi(e){if(mi[e])return mi[e];if(!pi[e])return e;var t=pi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in hi)return mi[e]=t[n];return e}var _i=gi(`animationend`),vi=gi(`animationiteration`),yi=gi(`animationstart`),bi=gi(`transitionrun`),xi=gi(`transitionstart`),Si=gi(`transitioncancel`),Ci=gi(`transitionend`),wi=new Map,k=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);k.push(`scrollEnd`);function Ti(e,t){wi.set(e,t),Zt(t,[e])}var Ei=0;function Di(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Ei++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Oi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ki(e,t){return e=Oi(e),t=Oi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ji=[],Mi=0,Ni=0;function Pi(){for(var e=Mi,t=Ni=Mi=0;t<e;){var n=ji[t];ji[t++]=null;var r=ji[t];ji[t++]=null;var i=ji[t];ji[t++]=null;var a=ji[t];if(ji[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ri(n,i,a)}}function Fi(e,t,n,r){ji[Mi++]=e,ji[Mi++]=t,ji[Mi++]=n,ji[Mi++]=r,Ni|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ii(e,t,n,r){return Fi(e,t,n,r),zi(e)}function Li(e,t){return Fi(e,null,null,t),zi(e)}function Ri(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ct(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function zi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Bi={};function Vi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function A(e,t,n,r){return new Vi(e,t,n,r)}function Hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ui(e,t){var n=e.alternate;return n===null?(n=A(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Wi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Hi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case he:return e=A(31,n,t,a),e.elementType=he,e.lanes=o,e;case ae:return Ki(n.children,a,o,t);case oe:s=8,a|=24;break;case se:return e=A(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case de:return e=A(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=A(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=A(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:s=10;break a;case ce:s=9;break a;case ue:s=11;break a;case pe:s=14;break a;case me:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=A(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ki(e,t,n,r){return e=A(7,e,r,t),e.lanes=n,e}function qi(e,t,n){return e=A(6,e,null,t),e.lanes=n,e}function Ji(e){var t=A(18,null,null,0);return t.stateNode=e,t}function Yi(e,t,n){return t=A(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Xi=new WeakMap;function Zi(e,t){if(typeof e==`object`&&e){var n=Xi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Xi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Qi=[],$i=0,ea=null,ta=0,na=[],ra=0,ia=null,aa=1,oa=``;function sa(e,t){Qi[$i++]=ta,Qi[$i++]=ea,ea=e,ta=t}function ca(e,t,n){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,ia=e;var r=aa;e=oa;var i=32-ct(r)-1;r&=~(1<<i),n+=1;var a=32-ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,aa=1<<32-ct(t)+i|n<<i|r,oa=a+e}else aa=1<<a|n<<i|r,oa=e}function la(e){e.return!==null&&(sa(e,1),ca(e,1,0))}function ua(e){for(;e===ea;)ea=Qi[--$i],Qi[$i]=null,ta=Qi[--$i],Qi[$i]=null;for(;e===ia;)ia=na[--ra],na[ra]=null,oa=na[--ra],na[ra]=null,aa=na[--ra],na[ra]=null}function da(e,t){na[ra++]=aa,na[ra++]=oa,na[ra++]=ia,aa=t.id,oa=t.overflow,ia=e}var fa=null,j=null,M=!1,pa=null,ma=!1,ha=Error(i(519));function ga(e){throw Sa(Zi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ha}function _a(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Pt]=e,t[Ft]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),gn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),bn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=kn),t=!0):t=!1,t||ga(e,!0)}function va(e){for(fa=e.return;fa;)switch(fa.tag){case 5:case 31:case 13:ma=!1;return;case 27:case 3:ma=!0;return;default:fa=fa.return}}function ya(e){if(e!==fa)return!1;if(!M)return va(e),M=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&j&&ga(e),va(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));j=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));j=dm(e)}else t===27?(t=j,Sp(e.type)?(e=um,um=null,j=e):j=t):j=fa?lm(e.stateNode.nextSibling):null;return!0}function ba(){j=fa=null,M=!1}function xa(){var e=pa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),pa=null),e}function Sa(e){pa===null?pa=[e]:pa.push(e)}var Ca=Oe(null),wa=null,Ta=null;function Ea(e,t,n){E(Ca,t._currentValue),t._currentValue=n}function Da(e){e._currentValue=Ca.current,ke(Ca)}function Oa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ka(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Oa(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Oa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Oa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Aa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Qr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&ka(t,e,n,r),t.flags|=262144,e!==null}function ja(e){for(e=e.firstContext;e!==null;){if(!Qr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ma(e){wa=e,Ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Na(e){return Fa(wa,e)}function Pa(e,t){return wa===null&&Ma(e),Fa(e,t)}function Fa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ta===null){if(e===null)throw Error(i(308));Ta=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ta=Ta.next=t;return n}var Ia=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},La=t.unstable_scheduleCallback,Ra=t.unstable_NormalPriority,N={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function za(){return{controller:new Ia,data:new Map,refCount:0}}function Ba(e){e.refCount--,e.refCount===0&&La(Ra,function(){e.controller.abort()})}function Va(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ha=null;function Ua(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Wa=null,Ga=0,Ka=0,qa=null;function Ja(e,t){if(Wa===null){var n=Wa=[];Ga=0,Ka=Pf(),qa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ga++,t.then(Ya,Ya),t}function Ya(){if(--Ga===0&&(Ha=null,Wa!==null)){qa!==null&&(qa.status=`fulfilled`);var e=Wa;Wa=null,Ka=0,qa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function P(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=w.S;w.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ja(e,t),Ha!==null)for(var n=bf;n!==null;)Va(n,Ha),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Va(r,n),r=r.next;if(Ka!==0){r=Ha,r===null&&(r=Ha=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var F=Oe(null);function Za(){var e=F.current;return e===null?G.pooledCache:e}function Qa(e,t){t===null?E(F,F.current):E(F,t.pool)}function $a(){var e=Za();return e===null?null:{parent:N._currentValue,pool:e}}var eo=Error(i(460)),to=Error(i(474)),no=Error(i(542)),ro={then:function(){}};function io(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ao(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(kn,kn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,lo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(kn,kn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,lo(e),e}throw so=t,eo}}function oo(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(so=e,eo):e}}var so=null;function co(){if(so===null)throw Error(i(459));var e=so;return so=null,e}function lo(e){if(e===eo||e===no)throw Error(i(483))}var uo=null,fo=0;function po(e){var t=fo;return fo+=1,uo===null&&(uo=[]),ao(uo,e,t)}function mo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function ho(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function go(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ui(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=qi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ae?(e=d(e,t,n.props.children,r,n.key),mo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&oo(i)===t.type)?(t=a(t,n.props),mo(t,n),t.return=e,t):(t=Gi(n.type,n.key,n.props,null,e.mode,r),mo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Yi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ki(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=qi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case C:return n=Gi(t.type,t.key,t.props,null,e.mode,n),mo(n,t),n.return=e,n;case ie:return t=Yi(t,e.mode,n),t.return=e,t;case me:return t=oo(t),f(e,t,n)}if(we(t)||xe(t))return t=Ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,po(t),n);if(t.$$typeof===le)return f(e,Pa(e,t),n);ho(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case C:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case me:return n=oo(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,po(n),r);if(n.$$typeof===le)return p(e,t,Pa(e,n),r);ho(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case C:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=oo(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,po(r),i);if(r.$$typeof===le)return m(e,t,n,Pa(t,r),i);ho(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),M&&sa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return M&&sa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),M&&sa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),M&&sa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return M&&sa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),M&&sa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ae&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case C:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ae){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),mo(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&oo(l)===r.type){n(e,r.sibling),c=a(r,o.props),mo(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===ae?(c=Ki(o.props.children,e.mode,c,o.key),mo(c,o),c.return=e,e=c):(c=Gi(o.type,o.key,o.props,null,e.mode,c),mo(c,o),c.return=e,e=c)}return s(e);case ie:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Yi(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=oo(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(l=xe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,po(o),c);if(o.$$typeof===le)return _(e,r,Pa(e,o),c);ho(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=qi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{fo=0;var i=_(e,t,n,r);return uo=null,i}catch(t){if(t===eo||t===no)throw t;var a=A(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var _o=go(!0),vo=go(!1),yo=!1;function bo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function So(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=zi(e),Ri(e,null,n),t}return Fi(e,r,t,n),zi(e)}function wo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}function To(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Eo=!1;function Do(){if(Eo){var e=qa;if(e!==null)throw e}}function Oo(e,t,n,r){Eo=!1;var i=e.updateQueue;yo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ka&&(Eo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=S({},d,f);break a;case 2:yo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function ko(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Ao(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ko(n[e],t)}var jo=Oe(null),Mo=Oe(0);function No(e,t){e=od,E(Mo,e),E(jo,t),od=e|t.baseLanes}function Po(){E(Mo,od),E(jo,jo.current)}function Fo(){od=Mo.current,ke(jo),ke(Mo)}var Io=Oe(null),Lo=null;function Ro(e){var t=e.alternate;E(Uo,Uo.current&1),E(Io,e),Lo===null&&(t===null||jo.current!==null||t.memoizedState!==null)&&(Lo=e)}function zo(e){E(Uo,Uo.current),E(Io,e),Lo===null&&(Lo=e)}function Bo(e){e.tag===22?(E(Uo,Uo.current),E(Io,e),Lo===null&&(Lo=e)):Vo()}function Vo(){E(Uo,Uo.current),E(Io,Io.current)}function Ho(e){ke(Io),Lo===e&&(Lo=null),ke(Uo)}var Uo=Oe(0);function Wo(e,t){E(Io,Io.current),E(Uo,t)}function Go(e){ke(Uo),ke(Io),Lo===e&&(Lo=null)}function Ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var qo=0,I=null,L=null,Jo=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(i(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return qo=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?vc:yc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){w.H=_c;var t=L!==null&&L.next!==null;if(qo=0,Jo=L=I=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||Ic||(e=e.dependencies,e!==null&&ja(e)&&(Ic=!0))}function as(e,t,n,r){I=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,Jo=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=bc,o=t(n,r)}while(Xo);return o}function os(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}qo=0,Jo=L=I=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e,Jo}function z(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=Jo===null?I.memoizedState:Jo.next;if(t!==null)Jo=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},Jo===null?I.memoizedState=Jo=e:Jo=Jo.next=e}return Jo}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=ao(es,e,t),t=I,(Jo===null?t.memoizedState:Jo.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?vc:yc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return Na(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),L,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(qo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ka&&(d=!0);else if((qo&p)===p){u=u.next,p===Ka&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Qr(o,e.memoizedState)&&(Ic=!0,d&&(n=qa,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Qr(o,t.memoizedState)||(Ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=I,a=z(),o=M;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Qr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,Ic=!0),a=a.queue,Us(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Jo!==null&&!!(Jo.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||qo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=ds(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qr(e,n)}catch{return!0}}function ws(e){var t=Li(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){st(!0);try{n()}finally{st(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,L,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(mc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,B(t,o)):(o.next=n.next,t.pending=n.next=o)}}function B(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,B(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(M){var n=G.formState;if(n!==null){a:{var r=I;if(M){if(j){b:{for(var i=j,a=ma;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){j=lm(i.nextSibling),r=i.data===`F!`;break a}}ga(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,I,r),r.dispatch=n,r=Ts(!1),a=pc.bind(null,I,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(z(),L,e)}function Fs(e,t,n){if(t=_s(e,t,Ms)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===eo?no:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=z(),n=L;if(n!==null)return Fs(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=ds(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return z().memoizedState}function Bs(e,t,n,r){var i=us();I.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&ns(r,L.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(I.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=ds(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=z().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||qo&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),I.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Qr(n,t)?n:jo.current===null?!(qo&106)||qo&1073741824&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),I.lanes|=e,sd|=e,t):(e=$s(e,n,r),Qr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,pc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,P(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ic(e).queue;tc(e,a,t,Te,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Na(sh)}function sc(){return z().memoizedState}function cc(){return z().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=So(n);var r=Co(t,e,n);r!==null&&(Pd(r,t,n),wo(r,t,n)),t={cache:za()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Ii(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Qr(s,o))return Fi(e,t,i,0),G===null&&Pi(),!1}catch{}if(n=Ii(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(i(479))}else t=Ii(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===I||t!==null&&t===I}function hc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}var _c={readContext:Na,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},vc={readContext:Na,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Na,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){st(!0);try{n(t)}finally{st(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=dc.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=tc.bind(null,I,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=us();if(M){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Hs(Ss.bind(null,r,o,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(M){var n=oa,r=aa;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=lc.bind(null,I)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Na,use:ps,useCallback:Zs,useContext:Na,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:gs,useRef:zs,useState:function(){return gs(hs)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(z(),L.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Es(z(),L,e,t)},useMemoCache:ms,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Na,use:ps,useCallback:Zs,useContext:Na,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:vs,useRef:zs,useState:function(){return vs(hs)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=z();return L===null?$s(n,e,t):ec(n,L.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=z();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,L,e,t)},useMemoCache:ms,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=So(r);i.payload=t,n!=null&&(i.callback=n),t=Co(e,i,r),t!==null&&(Pd(t,e,r),wo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=So(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Co(e,i,r),t!==null&&(Pd(t,e,r),wo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=So(n);r.tag=2,t!=null&&(r.callback=t),t=Co(e,r,n),t!==null&&(Pd(t,e,n),wo(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!$r(n,r)||!$r(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){Ai(e)}function Dc(e){console.error(e)}function Oc(e){Ai(e)}function kc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=So(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=So(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Aa(t,n,a,!0),n=Io.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Lo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===ro?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===ro?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(M)return t=Io.current,t===null?(r!==ha&&(t=Error(i(423),{cause:r}),Sa(Zi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Zi(r,n),a=jc(e.stateNode,r,a),To(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ha&&(e=Error(i(422),{cause:r}),Sa(Zi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Zi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Zi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=jc(n.stateNode,r,e),To(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Mc(a),Nc(a,e,n,r),To(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(i(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?vo(t,null,n,r):_o(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ma(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!Ic?(cs(e,t,i),fl(e,t,i)):(M&&s&&la(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Gi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?$r:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ui(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if($r(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qa(t,a===null?null:a.cachePool),a===null?Po():No(t,a),Bo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Qa(t,null),Po(),Vo()):(Qa(t,a.cachePool),No(t,a),Vo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Za();return a=a===null?null:{parent:N._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Qa(t,null),Po(),Bo(t),e!==null&&Aa(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return _o(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Ho(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(M){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(zo(t),(e=j)?(e=am(e,ma),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,fa=t,j=null)):e=null,e===null)throw ga(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(zo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ic||Aa(e,t,n,!1),a=(n&e.childLanes)!==0,Ic||a){if(jo.current===null){if(r=G,r!==null&&(s=Ot(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Li(e,s),Pd(r,e,s),Fc;Kd()}t=Gc(e,t,n)}else e=o.treeContext,j=lm(s.nextSibling),fa=t,M=!0,pa=null,ma=!1,e!==null&&da(t,e),t=Wc(t,r),t.flags|=134221824;return t}return e=Ui(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return Ma(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!Ic?(cs(e,t,i),fl(e,t,i)):(M&&r&&la(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return Ma(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!Ic?(cs(e,t,a),fl(e,t,a)):(M&&r&&la(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(Ma(t),t.stateNode===null){var a=Bi,o=n.contextType;typeof o==`object`&&o&&(a=Na(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},bo(t),o=n.contextType,a.context=typeof o==`object`&&o?Na(o):Bi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Oo(t,r,a,i),Do(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Bi,typeof u==`object`&&u&&(o=Na(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),yo=!1;var f=t.memoizedState;a.state=f,Oo(t,r,a,i),Do(),l=t.memoizedState,s||f!==l||yo?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=yo||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,xo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Bi,typeof l==`object`&&l&&(c=Na(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),yo=!1,f=t.memoizedState,a.state=f,Oo(t,r,a,i),Do();var p=t.memoizedState;o!==d||f!==p||yo||e!==null&&e.dependencies!==null&&ja(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=yo||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ja(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=_o(t,e.child,null,i),t.child=_o(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ba(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:$a()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Uo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(M){if(i?Ro(t):Vo(),(e=j)?(e=am(e,ma),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ia===null?null:{id:aa,overflow:oa},retryLane:536870912,hydrationErrors:null},n=Ji(e),n.return=t,t.child=n,fa=t,j=null)):e=null,e===null)throw ga(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Vo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Ro(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Vo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ui(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Ki(i,a,n,null),i.flags|=2):i=Ui(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=$a():(s=N._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Ro(t),n=e.child,e=n.sibling,n=Ui(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=A(22,e,null,t),e.lanes=0,e}function il(e,t,n){return _o(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Ro(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Vo(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Ki(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,_o(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(Vo(),t.child=e.child,t.flags|=128,null);if(Ro(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,Sa({value:a,source:null,stack:null})),il(e,t,c)}if(Ic||Aa(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(jo.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=Ot(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Li(e,a),Pd(r,e,a),Fc;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,j=lm(o.nextSibling),fa=t,M=!0,pa=null,ma=!1,e!==null&&da(t,e),t=nl(t,a.children),t.flags|=134221824,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Oa(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ko(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Uo.current;if(t.flags&128)return Wo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Wo(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=M?ta:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ea(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Aa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ui(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ui(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ja(e)))}function ml(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ea(t,N,e.memoizedState.cache),ba();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,zo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ro(t),t.flags|=128,null;r=Aa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Ro(t),e=fl(e,t,n),e===null?null:e.sibling)}Ro(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Aa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Wo(t,Uo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ea(t,N,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,M&&t.flags&1048576&&ca(t,ta,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=oo(t.elementType),t.type=e,typeof e==`function`)Hi(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=Rc(null,t,e,r,n);break a}if(a===pe){t.tag=14,t=zc(null,t,e,r,n);break a}if(a===le){t.tag=10,t.type=e,t=dl(null,t,n);break a}}throw t=Ce(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Tc(r,t.pendingProps),Xc(e,t,r,a,n);case 3:a:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,xo(e,t),Oo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ea(t,N,r),r!==o.cache&&ka(t,[N],n,!0),Do(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break a}if(r!==a){a=Zi(Error(i(424)),t),Sa(a),t=Zc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(j=lm(e.firstChild),fa=t,M=!0,pa=null,ma=!0,n=vo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ba(),r===a){t=fl(e,t,n);break a}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:M||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&M&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),fa=t,ma=!0,a=j,Sp(t.type)?(um=a,j=lm(r.firstChild)):j=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&M&&((a=r=j)&&(r=rm(r,t.type,t.pendingProps,ma),r===null?a=!1:(t.stateNode=r,fa=t,j=lm(r.firstChild),ma=!1,a=!0)),a||ga(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=rs(e,t,os,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&M&&((e=n=j)&&(n=im(n,t.pendingProps,ma),n===null?e=!1:(t.stateNode=n,fa=t,j=null,e=!0)),e||ga(t)),null;case 13:return tl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=_o(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:return Lc(e,t,t.pendingProps.children,n),t.child;case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ma(t),a=Na(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return Ma(t),r=Na(N),e===null?(a=Za(),a===null&&(a=G,o=za(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},bo(t),Ea(t,N,a)):((e.lanes&n)!==0&&(xo(e,t),Oo(t,null,null,n),Do()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ea(t,N,r),r!==a.cache&&ka(t,[N],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ea(t,N,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:M&&la(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw so=ro,to}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw so=ro,to}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!M)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(ua(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return V(t),null;case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Da(N),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ya(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,xa())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ae.current,ya(t)?_a(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,ya(t))_a(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Pt]=t,o[Ft]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,ya(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=fa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Pt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ga(t,!0)}else e=lp(e).createTextNode(r),e[Pt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ya(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Pt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=xa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ho(t),t):(Ho(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ya(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Pt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=xa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ho(t),t):(Ho(t),null)}return Ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Da(t.type),V(t),null;case 19:if(Go(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ko(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Wi(n,e),n=n.sibling;return Wo(t,Uo.current&1|2),M&&sa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ko(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!M)return V(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=Uo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||M?Wo(t,o):(n=o,E(Io,t),E(Uo,n),Lo===null&&(Lo=t)),M&&sa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Ho(t),Fo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ke(F),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Da(N),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(ua(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Da(N),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Ho(t),t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Go(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Da(t.type),null;case 22:case 23:return Ho(t),Fo(),e!==null&&ke(F),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Da(N),null;case 25:return null;default:return null}}function Cl(e,t){switch(ua(t),t.tag){case 3:Da(N),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Ho(t);break;case 13:Ho(t);break;case 19:Go(t);break;case 10:Da(t.type);break;case 22:case 23:Ho(t),Fo(),e!==null&&ke(F);break;case 24:Da(N)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ao(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Di(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);p(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ft]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=kn)),Al(e,r),O=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),O=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Pt]=e,t[Ft]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Xl(e.child,t)),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=ki(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Di(r,n),a=ki(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ki(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=ki(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Di(t,e.stateNode);t=ki(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Di(n,r),a=ki(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ii(e),ai(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Tc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Di(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=ki(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ao(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,O=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break a;case 22:n.memoizedState===null&&xu(n,r);break a;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(ot&&typeof ot.onCommitFiberUnmount==`function`)try{ot.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break a}break;case 5:U=l.stateNode,Cu=!1;break a;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break a}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Bt]||r[Pt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Pt]=e,qt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Pt]=e,qt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{xn(t,``),O=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,O=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(O=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),O=!1;break;case 4:a=cu,cu=su,r=rn(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,O&&pu&&(mu=!0),O=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=rn(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&ki(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&O&&(e.flags|=4),pu=o,O=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(xn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Di(a,o),o=Di(n.memoizedProps,o);var s=ki(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ko(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ba(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ba(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ba(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:Hu(e,t,n,r);break;case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ba(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else a:for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break a}if(i!==null){i.return=a,du=i;break a}du=a}}}var ed={getCacheForType:function(e){var t=Na(N),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Na(N).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:w.T===null?jt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||M){var e=pt;pt<<=1,!(pt&3932160)&&(pt=262144),ud=e}else ud=536870912}return e=Io.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Di(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),Ct(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_t(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n)){a=qd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break a}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break a;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Xe(),10<a)){if(Rd(r,t,ud,!rd),gt(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break a}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:kn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)){Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l);return}nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Qr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=vt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Et(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,Ta=wa=null,ls(e),uo=null,fo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ui(e.current,null),q=t,J=0,nd=null,rd=!1,id=_t(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=vt(e,t),Pi(),n}function Hd(e,t){I=null,w.H=_c,t===eo||t===no?(t=co(),J=3):t===to?(t=co(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,Zi(t,e.current)))}function Ud(){var e=Io.current;return e===null?!0:(q&4194048)===q?Lo===null:(q&62914560)===q||q&536870912?e===Lo:!1}function Wd(){var e=w.H;return w.H=_c,e===null?_c:e}function Gd(){var e=w.A;return w.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Io.current!==null||(id=!0),!(sd&134217727)&&!(cd&134217727)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Io.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break a}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Ta=wa=null,W=r,w.H=i,w.A=a,K===null&&(G=null,q=0,Pi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Xe()+500,Vd(e,t)):id=_t(e,t);a:do try{if(J!==0&&K!==null){t=K;var o=nd;b:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(io(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:io(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break b}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Ta=wa=null,w.H=r,w.A=a,W=n,K===null?(G=null,q=0,Pi(),Y):0}function Xd(){for(;K!==null&&!Je();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===fa&&(M?(va(r),r.tag===5&&r.stateNode!=null&&(j=r.stateNode)):(va(r),M=!0));default:Cl(n,t),t=K=Wi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){Ta=wa=null,ls(t),uo=null,fo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,Zi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,Zi(n,e.current)),K=null;return}t.flags&32768?(M||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Io.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ni,Tt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ua(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,T.p=i,w.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(X!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ii(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ri(s.ownerDocument.documentElement,s)){if(c!==null&&ai(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ni(s,h),v=ni(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,T.p=i,w.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,T.p=r,w.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),At(r),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot==`function`)try{ot.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ba(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=At(Sd),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),ot&&typeof ot.onPostCommitFiberRoot==`function`)try{ot.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{T.p=a,w.T=r,uf(e,t)}}function pf(e,t,n){t=Zi(n,t),t=jc(e.stateNode,t,2),e=Co(e,t,2),e!==null&&(Ct(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Zi(n,e),n=Mc(2),r=Co(t,n,2),r!==null&&(Nc(n,r,t,e),Ct(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Xe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=bt()),e=Li(e,t),e!==null&&(Ct(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ct(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=gt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||_t(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=gt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_t(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),At(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=gt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ka;e===0&&(e=ft,ft<<=1,!(ft&261888)&&(ft=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:On(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ft]||null).action),o=r.submitter;o&&(t=(t=o[Ft]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Xn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<k.length;Lf++){var Rf=k[Lf];Ti(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ti(_i,`onAnimationEnd`),Ti(vi,`onAnimationIteration`),Ti(yi,`onAnimationStart`),Ti(`dblclick`,`onDoubleClick`),Ti(`focusin`,`onFocus`),Ti(`focusout`,`onBlur`),Ti(bi,`onTransitionRun`),Ti(xi,`onTransitionStart`),Ti(Si,`onTransitionCancel`),Ti(Ci,`onTransitionEnd`),Qt(`onMouseEnter`,[`mouseout`,`mouseover`]),Qt(`onMouseLeave`,[`mouseout`,`mouseover`]),Qt(`onPointerEnter`,[`pointerout`,`pointerover`]),Qt(`onPointerLeave`,[`pointerout`,`pointerover`]),Zt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Zt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Zt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Zt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Zt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Ai(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[D];n===void 0&&(n=t[D]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Yt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!zn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ut(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}In(function(){var r=a,i=jn(n),s=[];a:{var c=wi.get(e);if(c!==void 0){var l=Xn,u=e;switch(e){case`keypress`:if(Gn(n)===0)break a;case`keydown`:case`keyup`:l=mr;break;case`focusin`:u=`focus`,l=ar;break;case`focusout`:u=`blur`,l=ar;break;case`beforeblur`:case`afterblur`:l=ar;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=rr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ir;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=_r;break;case _i:case vi:case yi:l=or;break;case Ci:l=vr;break;case`scroll`:case`scrollend`:l=Qn;break;case`wheel`:l=yr;break;case`copy`:case`cut`:case`paste`:l=sr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=hr;break;case`submit`:l=gr;break;case`toggle`:case`beforetoggle`:l=br}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Ln(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==An&&(u=n.relatedTarget||n.fromElement)&&(Ut(u)||u[It]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ut(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=rr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=hr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Gt(c),h=l==null?u:Gt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ut(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ne(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Gt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Br;else if(Pr(c)){if(Vr)_=Xr;else{_=Jr;var v=qr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Tn(r.elementType)&&(_=Br):_=Yr;if(_&&=_(e,r)){Fr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Gt(r):window,e){case`focusin`:(Pr(v)||v.contentEditable===`true`)&&(si=v,ci=r,li=null);break;case`focusout`:li=ci=si=null;break;case`mousedown`:ui=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ui=!1,di(s,n,i);break;case`selectionchange`:if(oi)break;case`keydown`:case`keyup`:di(s,n,i)}var y;if(Sr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else Ar?Or(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Tr&&n.locale!==`ko`&&(Ar||b!==`onCompositionStart`?b===`onCompositionEnd`&&Ar&&(y=Wn()):(Vn=i,Hn=`value`in Vn?Vn.value:Vn.textContent,Ar=!0)),v=Jf(r,b),0<v.length&&(b=new cr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=kr(n),y!==null&&(b.data=y)))),(y=wr?jr(e,n):Mr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new cr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Ln(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Ln(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ln(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Ln(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&xn(e,``+r);else return;break;case`className`:on(e,`class`,r);break;case`tabIndex`:on(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:on(e,n,r);break;case`style`:wn(e,r,o);return;case`data`:if(t!==`object`){on(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=On(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=kn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=On(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),an(e,`popover`,r);break;case`xlinkActuate`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:sn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:sn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:an(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=En.get(n)||n,an(e,n,r);else return}O=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:wn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)xn(e,r);else if(typeof r==`number`||typeof r==`bigint`)xn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=kn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Xt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Ft]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}O=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):an(e,n,r)}return}O=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}gn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&vn(e,!!r,n,!0):vn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}bn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Tn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(O=!0),o=m;break;case`name`:m!==f&&(O=!0),a=m;break;case`checked`:m!==f&&(O=!0),u=m;break;case`defaultChecked`:m!==f&&(O=!0),d=m;break;case`value`:m!==f&&(O=!0),s=m;break;case`defaultValue`:m!==f&&(O=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}hn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(O=!0),p=o;break;case`defaultValue`:o!==l&&(O=!0),c=o;break;case`multiple`:o!==l&&(O=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?vn(e,!!n,n?[]:``,!1):vn(e,!!n,t,!0)):vn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(O=!0),p=a;break;case`defaultValue`:a!==o&&(O=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}yn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(O=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Tn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Pt]=r,n[Ft]=t,np(n,e,t),qt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Bt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return v(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return v(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=v(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=v(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=v(e),e=lp(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=v(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=v(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=v(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=v(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:v(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=v(t);if(n.length===0){if(n=r,h(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=g(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=v(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=v(n[0]),i=v(n[n.length-1]);var a=h(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ut(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ne(n,a,te),t===null?t=!1:(p(t,!0,ee,a,n),a=y,y=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ne(r,a,te),t===null?t=!1:(p(t,!0,x,a,r),a=y,b=y=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=g(this._fragmentFiber);if(r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=v(r),Zp(e,n);return}if(r=v(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=v(a),Zp(a,n)):v(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=v(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ht(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Bt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===kn&&(e.onclick=null),Ht(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ht(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Wt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=mn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),qt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+mn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+mn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+mn(n.imageSizes)+`"]`)):i+=`[href="`+mn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Vt]=!0,o.onload=o.onerror=function(){Jt(o)}),qt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+mn(r)+`"][href="`+mn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),qt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Kt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);qt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Kt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),qt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Kt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Kt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Kt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+mn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Vt]){r.loading=1;return}}else t=e.createElement(`link`),t[Vt]=!0,t.onload=t.onerror=Jt.bind(null,t),np(t,`link`,n),qt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+mn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+mn(n.href)+`"]`);if(r)return t.instance=r,qt(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),qt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,qt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),qt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,qt(a),a):(r=n,(a=vm.get(o))&&(r=S({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),qt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Bt]||a[Pt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,qt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),qt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:le,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.hiddenUpdates=xt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=A(3,null,null,t),e.current=a,a.stateNode=e,t=za(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},bo(a),e}function uh(e){return e?(e=Bi,e):Bi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=So(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Co(e,r,t),n!==null&&(Pd(n,e,t),wo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Li(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=kt(t);var n=Li(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ht(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ct(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Li(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=jn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ut(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ut(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);An=r,n.target.dispatchEvent(r),An=null}else return t=Wt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Wt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ft]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ft]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[It]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=jt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),ot=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Ec,s=Dc,c=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[It]=t.current,Wf(e),new Wh(t)}})),Et=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Tt()}))(),Dt=`modulepreload`,Ot=function(e){return`/`+e},kt={},At=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Ot(t,n),t=s(t),t in kt)return;kt[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Dt,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},jt=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Mt=/^[\\/]{2}/;function Nt(e,t){return t+e.replace(/\\/g,`/`)}var Pt=`popstate`;function Ft(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function It(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return Bt(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:Vt(t)}return Ut(t,n,null,e)}function D(e,t){if(e===!1||e==null)throw Error(t)}function Lt(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function Rt(){return Math.random().toString(36).substring(2,10)}function zt(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function Bt(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?Ht(t):t,state:n,key:t&&t.key||r||Rt(),mask:i}}function Vt({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function Ht(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function Ut(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=Ft(e)?e:Bt(h.location,e,t);n&&n(r,e),l=u()+1;let d=zt(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=Ft(e)?e:Bt(h.location,e,t);n&&n(r,e),l=u();let i=zt(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return Wt(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(Pt,d),c=e,()=>{i.removeEventListener(Pt,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function Wt(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),D(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:Vt(t);return i=i.replace(/ $/,`%20`),!n&&Mt.test(i)&&(i=r+i),new URL(i,r)}function Gt(e,t,n=`/`){return Kt(e,t,n,!1)}function Kt(e,t,n,r,i){let a=dn((typeof t==`string`?Ht(t):t).pathname||`/`,n);if(a==null)return null;let o=i??qt(e),s=null,c=un(a);for(let e=0;s==null&&e<o.length;++e)s=on(o[e],c,r);return s}function qt(e){let t=Jt(e);return Xt(t),t}function Jt(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;D(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=yn([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(D(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),Jt(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:rn(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=ln(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of Yt(e.path))a(e,t,!0,n)}),t}function Yt(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=Yt(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function Xt(e){e.sort((e,t)=>e.score===t.score?an(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var Zt=/^:[\w-]+$/,Qt=3,$t=2,en=1,tn=10,nn=-2,O=e=>e===`*`;function rn(e,t){let n=e.split(`/`),r=n.length;return n.some(O)&&(r+=nn),t&&(r+=$t),n.filter(e=>!O(e)).reduce((e,t)=>e+(Zt.test(t)?Qt:t===``?en:tn),r)}function an(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function on(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?cn(u,l,s.matcher,s.compiledParams):sn(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=sn({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:yn([a,d.pathname]),pathnameBase:xn(yn([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=yn([a,d.pathnameBase]))}return o}function sn(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ln(e.path,e.caseSensitive,e.end);return cn(e,t,n,r)}function cn(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=bn(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=bn(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function ln(e,t=!1,n=!0){Lt(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function un(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return Lt(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function dn(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function fn(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?Ht(e):e,a;return n?(n=vn(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?pn(n.substring(1),`/`):pn(n,t)):a=t,{pathname:a,search:Sn(r),hash:Cn(i)}}function pn(e,t){let n=bn(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function mn(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function hn(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function gn(e){let t=hn(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function _n(e,t,n,r=!1){let i;typeof e==`string`?i=Ht(e):(i={...e},D(!i.pathname||!i.pathname.includes(`?`),mn(`?`,`pathname`,`search`,i)),D(!i.pathname||!i.pathname.includes(`#`),mn(`#`,`pathname`,`hash`,i)),D(!i.search||!i.search.includes(`#`),mn(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=fn(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var vn=e=>e.replace(/[\\/]{2,}/g,`/`),yn=e=>vn(e.join(`/`));function bn(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var xn=e=>bn(e).replace(/^\/*/,`/`),Sn=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Cn=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,wn=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Tn(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function En(e){return yn(e.map(e=>e.route.path).filter(Boolean))||`/`}var Dn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function On(e,t){let n=e;if(typeof n!=`string`||!jt.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Dn)try{let e=new URL(window.location.href),r=Mt.test(n)?new URL(Nt(n,e.protocol)):new URL(n),a=dn(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{Lt(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var kn=new URL(`http://localhost`);function An(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),kn)}catch{return kn}}function jn(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function Mn(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function Nn(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!jn(i,n),s=!jn(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!Mn(e,i)||!jn(i,a)))throw Error(`External navigation is not allowed`)}var Pn=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Pn);var Fn=[`GET`,...Pn];new Set(Fn);var In=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Ln(e){try{return In.includes(new URL(e).protocol)}catch{return!1}}var Rn=d.createContext(null);Rn.displayName=`DataRouter`;var zn=d.createContext(null);zn.displayName=`DataRouterState`;var Bn=d.createContext(!1);function Vn(){return d.useContext(Bn)}var Hn=d.createContext({isTransitioning:!1});Hn.displayName=`ViewTransition`;var Un=d.createContext(new Map);Un.displayName=`Fetchers`;var Wn=d.createContext(null);Wn.displayName=`Await`;var Gn=d.createContext(null);Gn.displayName=`Navigation`;var Kn=d.createContext(null);Kn.displayName=`Location`;var qn=d.createContext({outlet:null,matches:[],isDataRoute:!1});qn.displayName=`Route`;var Jn=d.createContext(null);Jn.displayName=`RouteError`;var Yn=`REACT_ROUTER_ERROR`,Xn=`REDIRECT`,Zn=`ROUTE_ERROR_RESPONSE`;function Qn(e){if(e.startsWith(`${Yn}:${Xn}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function $n(e){if(e.startsWith(`${Yn}:${Zn}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new wn(t.status,t.statusText,t.data)}catch{}}function er(e,{relative:t}={}){D(tr(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=d.useContext(Gn),{hash:i,pathname:a,search:o}=cr(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:yn([n,a])),r.createHref({pathname:s,search:o,hash:i})}function tr(){return d.useContext(Kn)!=null}function nr(){return D(tr(),`useLocation() may be used only in the context of a <Router> component.`),d.useContext(Kn).location}var rr=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ir(e){d.useContext(Gn).static||d.useLayoutEffect(e)}function ar(){let{isDataRoute:e}=d.useContext(qn);return e?Tr():or()}function or(){D(tr(),`useNavigate() may be used only in the context of a <Router> component.`);let e=d.useContext(Rn),{basename:t,navigator:n}=d.useContext(Gn),{matches:r}=d.useContext(qn),{pathname:i}=nr(),a=JSON.stringify(gn(r)),o=d.useRef(!1);return ir(()=>{o.current=!0}),d.useCallback((r,s={})=>{if(Lt(o.current,rr),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=_n(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:yn([t,c.pathname])),Nn(typeof r==`string`?r:Vt(r),n.createHref(c),An(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}d.createContext(null);function sr(){let{matches:e}=d.useContext(qn);return e[e.length-1]?.params??{}}function cr(e,{relative:t}={}){let{matches:n}=d.useContext(qn),{pathname:r}=nr(),i=JSON.stringify(gn(n));return d.useMemo(()=>_n(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function lr(e,t){return ur(e,t)}function ur(e,t,n){D(tr(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=d.useContext(Gn),{matches:i}=d.useContext(qn),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Dr(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=nr(),f;if(t){let e=typeof t==`string`?Ht(t):t;D(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),f=e}else f=u;let p=f.pathname||`/`,m=p;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);m=`/`+p.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let h=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):Gt(e,{pathname:m});Lt(l||h!=null,`No routes matched location "${f.pathname}${f.search}${f.hash}" `),Lt(h==null||h[h.length-1].route.element!==void 0||h[h.length-1].route.Component!==void 0||h[h.length-1].route.lazy!==void 0,`Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let g=_r(h&&h.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:yn([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:yn([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&g?d.createElement(Kn.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...f},navigationType:`POP`}},g):g}function dr(){let e=wr(),t=Tn(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=d.createElement(d.Fragment,null,d.createElement(`p`,null,`💿 Hey developer 👋`),d.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,d.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,d.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),d.createElement(d.Fragment,null,d.createElement(`h2`,null,`Unexpected Application Error!`),d.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?d.createElement(`pre`,{style:i},n):null,o)}var fr=d.createElement(dr,null),pr=class extends d.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=$n(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:d.createElement(qn.Provider,{value:this.props.routeContext},d.createElement(Jn.Provider,{value:e,children:this.props.component}));return this.context?d.createElement(hr,{error:e},t):t}};pr.contextType=Bn;var mr=new WeakMap;function hr({children:e,error:t}){let{basename:n,navigator:r}=d.useContext(Gn);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=Qn(t.digest);if(e){let i=mr.get(t);if(i)throw i;let a=On(e.location,n),o=a.absoluteURL||a.to;if(Nn(e.location,o,An(r),`allow-explicit`),Ln(o))throw Error(`Invalid redirect location`);if(Dn&&!mr.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw mr.set(t,n),n}}return d.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function gr({routeContext:e,match:t,children:n}){let r=d.useContext(Rn);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),d.createElement(qn.Provider,{value:e},n)}function _r(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);D(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:En(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,f=!1,p=null,m=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,p=n.route.errorElement||fr,o&&(s<0&&c===0?(Dr(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),f=!0,m=null):s===c&&(f=!0,m=n.route.hydrateFallbackElement||null)));let h=t.concat(i.slice(0,c+1)),g=()=>{let t;return t=u?p:f?m:n.route.Component?d.createElement(n.route.Component,null):n.route.element?n.route.element:e,d.createElement(gr,{match:n,routeContext:{outlet:e,matches:h,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?d.createElement(pr,{location:r.location,revalidation:r.revalidation,component:p,error:u,children:g(),routeContext:{outlet:null,matches:h,isDataRoute:!0},onError:l}):g()},null)}function vr(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function yr(e){let t=d.useContext(Rn);return D(t,vr(e)),t}function br(e){let t=d.useContext(zn);return D(t,vr(e)),t}function xr(e){let t=d.useContext(qn);return D(t,vr(e)),t}function Sr(e){let t=xr(e),n=t.matches[t.matches.length-1];return D(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Cr(){return Sr(`useRouteId`)}function wr(){let e=d.useContext(Jn),t=br(`useRouteError`),n=Sr(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Tr(){let{router:e}=yr(`useNavigate`),t=Sr(`useNavigate`),n=d.useRef(!1);return ir(()=>{n.current=!0}),d.useCallback(async(r,i={})=>{Lt(n.current,rr),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Er={};function Dr(e,t,n){!t&&!Er[e]&&(Er[e]=!0,Lt(!1,n))}d.memo(Or);function Or({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return ur(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function kr({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){D(!tr(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=d.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=Ht(n));let{pathname:l=`/`,search:u=``,hash:f=``,state:p=null,key:m=`default`,mask:h}=n,g=d.useMemo(()=>{let e=dn(l,s);return e==null?null:{location:{pathname:e,search:u,hash:f,state:p,key:m,mask:h},navigationType:r}},[s,l,u,f,p,m,r,h]);return Lt(g!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${f}" because it does not start with the basename, so the <Router> won't render anything.`),g==null?null:d.createElement(Gn.Provider,{value:c},d.createElement(Kn.Provider,{children:t,value:g}))}d.Component;var Ar=`get`,jr=`application/x-www-form-urlencoded`;function Mr(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Nr(e){return Mr(e)&&e.tagName.toLowerCase()===`button`}function Pr(e){return Mr(e)&&e.tagName.toLowerCase()===`form`}function Fr(e){return Mr(e)&&e.tagName.toLowerCase()===`input`}function Ir(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Lr(e,t){return e.button===0&&(!t||t===`_self`)&&!Ir(e)}var Rr=null;function zr(){if(Rr===null)try{new FormData(document.createElement(`form`),0),Rr=!1}catch{Rr=!0}return Rr}var Br=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Vr(e){return e!=null&&!Br.has(e)?(Lt(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${jr}"`),null):e}function Hr(e,t){let n,r,i,a,o;if(Pr(e)){let o=e.getAttribute(`action`);r=o?dn(o,t):null,n=e.getAttribute(`method`)||Ar,i=Vr(e.getAttribute(`enctype`))||jr,a=new FormData(e)}else if(Nr(e)||Fr(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?dn(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Ar,i=Vr(e.getAttribute(`formenctype`))||Vr(o.getAttribute(`enctype`))||jr,a=new FormData(o,e),!zr()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Mr(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Ar,r=null,i=jr,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function Ur(e,t){if(e===!1||e==null)throw Error(t)}function Wr(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&dn(i.pathname,t)===`/`?`${bn(t)}/_root.${r}`:`${bn(i.pathname)}.${r}`,i}async function Gr(e,t){if(e.id in t)return t[e.id];try{let n=await At(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Kr(e){return e!=null&&typeof e.page==`string`}function qr(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function Jr(e,t,n){return $r((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Gr(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(qr).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function Yr(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function Xr(e,t,{includeHydrateFallback:n}={}){return Zr(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function Zr(e){return[...new Set(e)]}function Qr(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function $r(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!Kr(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Qr(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function ei(){let e=d.useContext(Rn);return Ur(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function ti(){let e=d.useContext(zn);return Ur(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var ni=d.createContext(void 0);ni.displayName=`FrameworkContext`;function ri(){let e=d.useContext(ni);return Ur(e,`You must render this element inside a <HydratedRouter> element`),e}function ii(e,t){let n=d.useContext(ni),[r,i]=d.useState(!1),[a,o]=d.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:f}=t,p=d.useRef(null);d.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return p.current&&e.observe(p.current),()=>{e.disconnect()}}},[e]),d.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let m=()=>{i(!0)},h=()=>{i(!1),o(!1)};return n?e===`intent`?[a,p,{onFocus:ai(s,m),onBlur:ai(c,h),onMouseEnter:ai(l,m),onMouseLeave:ai(u,h),onTouchStart:ai(f,m)}]:[a,p,{}]:[!1,p,{}]}function ai(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function oi({page:e,...t}){let n=Vn(),{nonce:r}=ri(),{router:i}=ei(),a=d.useMemo(()=>Gt(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?d.createElement(ci,{page:e,matches:a,...t}):d.createElement(li,{page:e,matches:a,...t})):null}function si(e){let{manifest:t,routeModules:n}=ri(),[r,i]=d.useState([]);return d.useEffect(()=>{let r=!1;return Jr(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function ci({page:e,matches:t,...n}){let r=nr(),{future:i}=ri(),{basename:a}=ei(),o=d.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=Wr(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return d.createElement(d.Fragment,null,o.map(e=>d.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function li({page:e,matches:t,...n}){let r=nr(),{future:i,manifest:a,routeModules:o}=ri(),{basename:s}=ei(),{loaderData:c,matches:l}=ti(),u=d.useMemo(()=>Yr(e,t,l,a,r,`data`),[e,t,l,a,r]),f=d.useMemo(()=>Yr(e,t,l,a,r,`assets`),[e,t,l,a,r]),p=d.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=Wr(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),m=d.useMemo(()=>Xr(f,a),[f,a]),h=si(f);return d.createElement(d.Fragment,null,p.map(e=>d.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),m.map(e=>d.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),h.map(({key:e,link:t})=>d.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function ui(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}d.Component;var di=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{di&&(window.__reactRouterVersion=`7.18.3`)}catch{}function fi({basename:e,children:t,useTransitions:n,window:r}){let i=d.useRef();i.current??=It({window:r,v5Compat:!0});let a=i.current,[o,s]=d.useState({action:a.action,location:a.location}),c=d.useCallback(e=>{n===!1?s(e):d.startTransition(()=>s(e))},[n]);return d.useLayoutEffect(()=>a.listen(c),[a,c]),d.createElement(kr,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var pi=d.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:f,defaultShouldRevalidate:p,...m},h){let{basename:g,navigator:_,useTransitions:v}=d.useContext(Gn),y=typeof l==`string`&&jt.test(l),b=On(l,g);l=b.to;let ee=er(l,{relative:r}),x=nr(),te=null;if(o){let e=_n(o,[],x.mask?x.mask.pathname:`/`,!0);g!==`/`&&(e.pathname=e.pathname===`/`?g:yn([g,e.pathname])),te=_.createHref(e)}let[ne,S,re]=ii(n,m),C=vi(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:f,defaultShouldRevalidate:p,useTransitions:v});function ie(t){e&&e(t),t.defaultPrevented||C(t)}let ae=!(b.isExternal||i),oe=d.createElement(`a`,{...m,...re,href:(ae?te:void 0)||b.absoluteURL||ee,onClick:ae?ie:e,ref:ui(h,S),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return ne&&!y?d.createElement(d.Fragment,null,oe,d.createElement(oi,{page:ee})):oe});pi.displayName=`Link`;var mi=d.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=cr(a,{relative:c.relative}),f=nr(),p=d.useContext(zn),{navigator:m,basename:h}=d.useContext(Gn),g=p!=null&&Ci(u)&&o===!0,_=m.encodeLocation?m.encodeLocation(u).pathname:u.pathname,v=f.pathname,y=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,_=_.toLowerCase()),y&&h&&(y=dn(y,h)||y);let b=_!==`/`&&_.endsWith(`/`)?_.length-1:_.length,ee=v===_||!r&&v.startsWith(_)&&v.charAt(b)===`/`,x=y!=null&&(y===_||!r&&y.startsWith(_)&&y.charAt(_.length)===`/`),te={isActive:ee,isPending:x,isTransitioning:g},ne=ee?e:void 0,S;S=typeof n==`function`?n(te):[n,ee?`active`:null,x?`pending`:null,g?`transitioning`:null].filter(Boolean).join(` `);let re=typeof i==`function`?i(te):i;return d.createElement(pi,{...c,"aria-current":ne,className:S,ref:l,style:re,to:a,viewTransition:o},typeof s==`function`?s(te):s)});mi.displayName=`NavLink`;var hi=d.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Ar,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:f,defaultShouldRevalidate:p,...m},h)=>{let{useTransitions:g}=d.useContext(Gn),_=xi(),v=Si(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&jt.test(s);return d.createElement(`form`,{ref:h,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,m=()=>_(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:f,defaultShouldRevalidate:p});g&&n!==!1?d.startTransition(()=>m()):m()},...m,"data-discover":!b&&e===`render`?`true`:void 0})});hi.displayName=`Form`;function gi(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function _i(e){let t=d.useContext(Rn);return D(t,gi(e)),t}function vi(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=ar(),f=nr(),p=cr(e,{relative:o});return d.useCallback(m=>{if(Lr(m,t)){m.preventDefault();let t=n===void 0?Vt(f)===Vt(p):n,h=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?d.startTransition(()=>h()):h()}},[f,u,p,n,r,i,t,e,a,o,s,c,l])}var yi=0,bi=()=>`__${String(++yi)}__`;function xi(){let{router:e}=_i(`useSubmit`),{basename:t}=d.useContext(Gn),n=Cr(),r=e.fetch,i=e.navigate;return d.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Hr(e,t);if(a.navigate===!1){let e=a.fetcherKey||bi();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Si(e,{relative:t}={}){let{basename:n}=d.useContext(Gn),r=d.useContext(qn);D(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...cr(e||`.`,{relative:t})},o=nr();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:yn([n,a.pathname])),Vt(a)}function Ci(e,{relative:t}={}){let n=d.useContext(Hn);D(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=_i(`useViewTransitionState`),i=cr(e,{relative:t});if(!n.isTransitioning)return!1;let a=dn(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=dn(n.nextLocation.pathname,r)||n.nextLocation.pathname;return sn(i.pathname,o)!=null||sn(i.pathname,a)!=null}var wi=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),k=o(((e,t)=>{t.exports=wi()}))();function Ti(){let e=nr();return(0,d.useEffect)(()=>{let e=document.createElement(`meta`);return e.name=`robots`,e.content=`noindex, nofollow`,e.id=`notfound-robots`,document.head.appendChild(e),()=>{let e=document.getElementById(`notfound-robots`);e&&document.head.removeChild(e)}},[]),(0,k.jsxs)(`div`,{className:`relative flex flex-col items-center justify-center h-screen text-center px-4`,children:[(0,k.jsx)(`h1`,{className:`absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0`,children:`404`}),(0,k.jsxs)(`div`,{className:`relative z-10`,children:[(0,k.jsx)(`h1`,{className:`text-xl md:text-2xl font-semibold mt-6`,children:`This page has not been generated`}),(0,k.jsx)(`p`,{className:`mt-2 text-base text-gray-500 font-mono`,children:e.pathname}),(0,k.jsx)(`p`,{className:`mt-4 text-lg md:text-xl text-gray-500`,children:`Tell me more about this page, so I can generate it`})]})]})}var Ei=`/assets/logo-BnmO-bC2.png`,Di=`https://www.instagram.com/kazusacon?igsh=MTNwZ3NqeXQ2bjVm&utm_source=qr`,Oi=`info@kazusacon.com`,ki=`イベントに申し込む`,Ai=`空席確認・ご相談`,ji=`ご相談`,Mi=`このイベントに申し込む`,Ni=`ri-edit-box-line`,Pi=`ri-instagram-line`,Fi=`bg-rose-600 hover:bg-rose-700`,Ii=`bg-gray-900 hover:bg-gray-700`,Li=[{label:`イベント一覧`,id:`events`},{label:`イベントの雰囲気`,id:`instagram`},{label:`実績`,id:`results`},{label:`安心ポイント`,id:`safety`},{label:`魅力`,id:`charm`},{label:`協賛企業`,id:`sponsors`}];function Ri({onApply:e,onLine:t,onScrollToEvents:n,solid:r=!1}){let[i,a]=(0,d.useState)(!1),[o,s]=(0,d.useState)(!1),c=nr(),l=ar(),u=c.pathname===`/`,f=r||i;(0,d.useEffect)(()=>{let e=()=>a(window.scrollY>60);return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]);let p=e=>{u?document.getElementById(e)?.scrollIntoView({behavior:`smooth`}):l(`/#${e}`),s(!1)},m=`whitespace-nowrap text-base font-medium transition-colors cursor-pointer ${f?`text-gray-700 hover:text-rose-600`:`text-white/90 hover:text-white`}`;return(0,k.jsxs)(`header`,{className:`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${f?`bg-white/95 backdrop-blur-sm border-b border-gray-100`:`bg-transparent`}`,children:[(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between`,children:[(0,k.jsx)(pi,{to:`/`,className:`flex items-center gap-2 cursor-pointer`,children:(0,k.jsx)(`img`,{src:Ei,alt:`木更津街コン`,className:`h-9 w-auto object-contain`})}),(0,k.jsxs)(`nav`,{className:`hidden md:flex items-center gap-6`,children:[Li.map(e=>(0,k.jsx)(`button`,{onClick:()=>p(e.id),className:m,children:e.label},e.id)),(0,k.jsx)(pi,{to:`/blog`,className:m,children:`ブログ`})]}),(0,k.jsx)(`div`,{className:`hidden md:flex items-center gap-3`,children:(0,k.jsx)(`button`,{onClick:e,className:`whitespace-nowrap bg-rose-600 text-white text-base font-bold px-5 py-2 rounded-full hover:bg-rose-700 transition-colors cursor-pointer`,children:ki})}),(0,k.jsx)(`button`,{onClick:()=>s(!o),className:`md:hidden w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm cursor-pointer ${f?`bg-gray-100`:`bg-white/20`}`,children:(0,k.jsx)(`i`,{className:`${o?`ri-close-line`:`ri-menu-line`} ${f?`text-gray-700`:`text-white`} text-xl`})})]}),o&&(0,k.jsxs)(`div`,{className:`md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3`,children:[Li.map(e=>(0,k.jsx)(`button`,{onClick:()=>p(e.id),className:`whitespace-nowrap w-full text-left text-base font-medium text-gray-700 py-2 cursor-pointer`,children:e.label},e.id)),(0,k.jsx)(pi,{to:`/blog`,onClick:()=>s(!1),className:`whitespace-nowrap block w-full text-left text-base font-medium text-gray-700 py-2 cursor-pointer`,children:`ブログ`}),(0,k.jsxs)(`div`,{className:`flex gap-3 pt-2`,children:[(0,k.jsx)(`button`,{onClick:()=>{e(),s(!1)},className:`whitespace-nowrap flex-1 bg-rose-600 text-white text-base font-bold py-3 rounded-xl cursor-pointer`,children:`イベントに申し込む`}),(0,k.jsx)(`button`,{onClick:()=>{t(),s(!1)},className:`whitespace-nowrap flex-1 bg-white border-2 border-gray-900 text-gray-900 text-base font-bold py-3 rounded-xl cursor-pointer`,children:`空席確認・ご相談`})]})]})]})}var zi=`/assets/hero-DQ8ZJ-OK.jpg`,Bi=[{id:3,date:`1月24日`,dayOfWeek:`日`,isoDate:`2027-01-24`,time:`13:00〜16:00`,title:`木更津40人街コン`,venue:`Y's Table`,address:`木更津市富士見1丁目12-32`,ageRange:`20〜49歳`,maleFee:`12,000円`,femaleFee:`2,000円`,maleSeats:4,femaleSeats:8,totalSeats:40,tag:`受付中`,tagColor:`bg-rose-600`,mapEmbedUrl:`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.0!2d139.9226!3d35.3748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022a3b0b0b0b0b1%3A0x0!2sY's+Table!5e0!3m2!1sja!2sjp!4v1700000000000!5m2!1sja!2sjp`},{id:5,date:`2月某日`,time:`13:00〜16:00`,title:`市原40人街コン`,venue:`会場調整中`,address:`五井駅 周辺`,ageRange:`20〜49歳`,maleFee:`12,000円`,femaleFee:`2,000円`,maleSeats:20,femaleSeats:20,totalSeats:40,tag:`日程調整中`,tagColor:`bg-sky-700`}],Vi=[{id:1,date:`2025年10月1日`,title:`木更津街コン vol.1`,venue:`Y's Table`,participants:38,couples:5,comment:`初開催にもかかわらず好評！参加者からは「自然に話せた」との声多数。`},{id:2,date:`2026年1月18日`,title:`木更津街コン vol.2`,venue:`Y's Table`,participants:40,couples:2,comment:`女性枠は開催2週間前に満席。リピーター参加者も増え、賑やかな雰囲気に。`},{id:3,date:`2026年3月29日`,title:`木更津街コン vol.3`,venue:`Y's Table`,participants:39,couples:3,comment:`春開催で雰囲気も抜群。「また参加したい」リピーター続出。`},{id:4,date:`2026年5月31日`,title:`木更津街コン vol.4`,venue:`Y's Table`,participants:37,couples:4,comment:`GW明けの開催で盛り上がり最高。4組のカップルが誕生しました！`},{id:5,date:`2026年8月2日`,title:`木更津街コン vol.5`,venue:`Y's Table`,participants:37,couples:4,comment:`夏祭り前で夏祭りのお約束をするカップルも！それ以外にもアフターパーティーでも更に追加カップリングも！`},{id:6,date:`2026年10月18日`,title:`木更津街コン vol.6`,venue:`Y's Table`,participants:40,couples:3,comment:`1周年記念の回。景品や占いもご用意し、アフターパーティーまで賑やかに開催しました。`}],A={count:Vi.length,participants:Vi.reduce((e,t)=>e+t.participants,0),couples:Vi.reduce((e,t)=>e+t.couples,0)};function Hi({onApply:e,onLine:t,onScrollToEvents:n}){let[r,i]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{let e=setTimeout(()=>i(!0),100);return()=>clearTimeout(e)},[]),(0,k.jsxs)(`section`,{className:`relative min-h-screen flex items-center overflow-hidden`,children:[(0,k.jsxs)(`div`,{className:`absolute inset-0`,children:[(0,k.jsx)(`img`,{src:zi,alt:`木更津街コン`,className:`w-full h-full object-cover object-top`}),(0,k.jsx)(`div`,{className:`absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/30`})]}),(0,k.jsx)(`div`,{className:`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-24`,children:(0,k.jsxs)(`div`,{className:`max-w-xl transition-all duration-1000 ${r?`opacity-100 translate-y-0`:`opacity-0 translate-y-8`}`,children:[(0,k.jsxs)(`div`,{className:`inline-flex items-center gap-2 bg-rose-600/90 text-white text-base font-medium px-4 py-1.5 rounded-full mb-6`,children:[(0,k.jsx)(`i`,{className:`ri-heart-fill text-sm`}),`累計カップル`,A.couples,`組誕生`]}),(0,k.jsxs)(`h1`,{className:`text-5xl md:text-6xl font-black text-white leading-tight mb-4`,style:{fontFamily:`'Noto Serif JP', serif`},children:[`ここにしかない`,(0,k.jsx)(`br`,{}),`出会い。`]}),(0,k.jsx)(`p`,{className:`text-xl text-white/90 mb-6 font-medium`,children:`木更津で、自然に恋が始まる街コン`}),(0,k.jsxs)(`div`,{className:`bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 mb-8`,children:[(0,k.jsx)(`p`,{className:`text-white/80 text-base mb-3 font-medium`,children:`こんな気持ち、ありませんか？`}),(0,k.jsx)(`ul`,{className:`space-y-2`,children:[`「職場と家の往復で、出会いがない」`,`「マッチングアプリに疲れた」`,`「地元で自然な出会いがしたい」`].map((e,t)=>(0,k.jsxs)(`li`,{className:`flex items-start gap-2 text-white text-base`,children:[(0,k.jsx)(`i`,{className:`ri-checkbox-circle-fill text-rose-500 mt-0.5 flex-shrink-0`}),e]},t))}),(0,k.jsx)(`p`,{className:`text-white font-semibold mt-3 text-base`,children:`そんな方のための街コンです。`})]}),(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:flex-wrap gap-3`,children:[(0,k.jsxs)(`button`,{onClick:n,className:`whitespace-nowrap flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-6 py-3.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-calendar-event-line`}),`募集中イベントを見る`]}),(0,k.jsxs)(`button`,{onClick:e,className:`whitespace-nowrap flex items-center justify-center gap-2 ${Fi} text-white font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:Ni}),ki]}),(0,k.jsxs)(`button`,{onClick:t,className:`whitespace-nowrap flex items-center justify-center gap-2 ${Ii} text-white font-bold px-6 py-3.5 rounded-full transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:Pi}),Ai]})]})]})}),(0,k.jsxs)(`div`,{className:`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 animate-bounce`,children:[(0,k.jsx)(`span`,{className:`text-sm`,children:`スクロール`}),(0,k.jsx)(`i`,{className:`ri-arrow-down-line`})]})]})}var Ui=[`運転免許証`,`マイナンバーカード`,`パスポート`];function Wi(){return(0,k.jsxs)(`div`,{className:`mt-8 rounded-2xl bg-gray-900 overflow-hidden`,children:[(0,k.jsxs)(`div`,{className:`bg-rose-600 px-5 py-2.5 flex items-center gap-2`,children:[(0,k.jsx)(`i`,{className:`ri-shield-user-line text-white text-lg`}),(0,k.jsx)(`span`,{className:`text-white font-black text-base tracking-wider`,children:`安心・安全のためのお願い`})]}),(0,k.jsxs)(`div`,{className:`p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6`,children:[(0,k.jsx)(`div`,{className:`w-20 h-20 md:w-24 md:h-24 flex-shrink-0 mx-auto md:mx-0 flex items-center justify-center rounded-2xl bg-white/10`,children:(0,k.jsx)(`i`,{className:`ri-id-card-line text-white text-4xl md:text-5xl`})}),(0,k.jsxs)(`div`,{className:`text-center md:text-left`,children:[(0,k.jsxs)(`p`,{className:`text-white font-black text-xl md:text-3xl leading-snug mb-3`,style:{fontFamily:`'Noto Serif JP', serif`},children:[`ご来場の際、`,(0,k.jsx)(`span`,{className:`text-rose-500`,children:`公的身分証明書`}),`を`,(0,k.jsx)(`br`,{className:`hidden md:block`}),`確認させていただきます`]}),(0,k.jsxs)(`div`,{className:`flex flex-wrap justify-center md:justify-start gap-2 mb-4`,children:[Ui.map(e=>(0,k.jsx)(`span`,{className:`bg-white/10 text-white text-base font-bold px-3.5 py-1.5 rounded-full border border-white/20`,children:e},e)),(0,k.jsx)(`span`,{className:`text-white/60 text-base font-medium px-1 py-1.5`,children:`など`})]}),(0,k.jsxs)(`p`,{className:`text-white/80 text-base leading-relaxed`,children:[`年齢・独身であることの確認のため、参加者全員にお願いしております。`,(0,k.jsx)(`br`,{}),`お手数ですが、当日は必ずお持ちください。`,(0,k.jsx)(`strong`,{className:`text-rose-500 font-bold`,children:`ご提示いただけない場合はご参加いただけません。`})]})]})]})]})}var Gi={2:[{name:`麻龍湯`,description:`木更津駅から徒歩3分、ついに現れた本格マーラータン。自分好みに選べる具材と、クセになる痺れと旨み。10/19プレオープン、10/24グランドオープン——木更津の新定番になること間違いなし！`,links:[{type:`web`,url:`https://malontang.jp`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/malontangkisarazu`,label:`Instagram`}]},{name:`アクティフス在宅ケア株式会社`,description:`掲げるのは「断らない介護」。身寄りのない方も、生活保護の方も、誰ひとり取り残さない。木更津・市原で、これ以上ないほど懐の深い介護を届け続けています。`,links:[{type:`web`,url:`https://actifs.jp`,label:`Webサイト`}]},{name:`LesAnges Kisarazu`,description:`木更津の婚活を知り尽くしたサポーター。一人ひとりに寄り添う伴走力は圧巻。「結婚したい」の本気に、とことん付き合ってくれます。`,links:[{type:`web`,url:`https://les-anges.net`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/lesanges_kisarazu`,label:`Instagram`}]},{name:`Nfarm工房 Nao なお`,description:`当日、会場で占っていただけます。驚くほど言い当てられると評判の鑑定を、この機会にぜひ。背中を押してほしい日に。`,links:[{type:`instagram`,url:`https://www.instagram.com/enjoymind24581`,label:`Instagram`}]},{name:`BODY MAKE SALON BOOTY`,description:`「変わりたい」なら迷わずここへ。結果の出るボディメイクサロンと、24時間通えるパーソナルジムの二刀流。理想の体への最短ルートがあります。`,links:[{type:`web`,url:`https://www.bootysalon0401.com`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/bodymakesalonbooty`,label:`サロン`},{type:`instagram`,url:`https://www.instagram.com/bootygym_3f`,label:`ジム`}]},{name:`株式会社サリサ`,description:`千葉の不動産を知り尽くしたプロ。買取・仲介・賃貸まで任せられる安心感は別格。「相談してよかった」が止まりません。`,links:[{type:`web`,url:`https://sarisa.jp`,label:`Webサイト`}]},{name:`株式会社TOUSEN`,description:`京葉工業地帯のプラントを支える確かな技術力。若き職人たちの熱量とスピード感は、県内屈指。難しい現場ほど真価を発揮します。`,links:[{type:`web`,url:`https://tousen-05.com`,label:`Webサイト`}]},{name:`LOUNGE GOLF FOREST`,description:`打って、語らって、また打つ。ゴルフを“大人の遊び場”に変えたラウンジ。スコアを競うだけじゃない、ゴルフ好きが自然と集まる場所です。`,links:[{type:`web`,url:`https://forest-lg.com`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/forestlg0417`,label:`FOREST`},{type:`instagram`,url:`https://www.instagram.com/shouwa_kikaku`,label:`昭和企画`}]},{name:`ワイクレスト株式会社`,description:`Instagram フォロワー3万人超。住宅メーカー兼設計事務所として、デザイン住宅から外構まで全国対応。「家を建てるならここ」と言わせる設計力です。`,links:[{type:`web`,url:`https://www.y-crest.jp`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/ycrest_architects`,label:`設計・住宅`},{type:`instagram`,url:`https://www.instagram.com/ycrest_exterior`,label:`外構`}]},{name:`YKマネジメント株式会社`,description:`木更津の物件探しならこの道のプロ集団。「木更津物件ナビ」のルームツアーを見れば、理想の部屋が必ず見つかります。`,links:[{type:`web`,url:`https://yk-management.jp`,label:`Webサイト`},{type:`instagram`,url:`https://www.instagram.com/yk_management_`,label:`Instagram`}]},{name:`海坊主`,description:`木更津が誇る、おでんと地魚の名店。出汁の染みた一皿と、その日に揚がった地魚。木更津の夜は、ここから始まります。`,links:[{type:`instagram`,url:`https://www.instagram.com/umibouzu.kisarazu`,label:`Instagram`}]},{name:`韓国料理ペゴパ`,description:`市原で1番の韓国料理屋さん。ひと口で「あ、これ現地の味だ」と分かるはず。作っているのは本場の方々です。韓国の味が恋しくなったら絶対ここ！`,links:[{type:`instagram`,url:`https://www.instagram.com/pegopa.ichihara`,label:`Instagram`}]},{name:`株式会社大栄`,description:`木更津の街を支える看板・足場・鍛冶のプロ集団。見上げた看板も、建物を包む足場も、この街のどこかに手仕事が残っています。`,links:[{type:`web`,url:`https://daiei-kisarazu.com/`,label:`Webサイト`}]},{name:`潮そばまる仁`,description:`塩味ひとすじの焼きそば専門店。地元・金田の海苔をまとった潮彩焼きそばと、貝の旨みが澄みわたる塩ラーメン。昼は食事処、夜は居酒屋——木更津の海の味が、ぜんぶここに集まります。`,links:[{type:`instagram`,url:`https://www.instagram.com/siosoba_marujin`,label:`Instagram`}]},{name:`Tonic Diner`,description:`飲むだけじゃもったいない。ビリヤードもダーツも揃った、唯一無二のレストランバーです。スクールバスが目印。初めましての人とも、すぐ打ち解けられます。`,links:[{type:`instagram`,url:`https://www.instagram.com/tonic_diner`,label:`Instagram`}]},{name:`山中拓也`,description:`海に出れば腕利きの漁師、陸に上がればホームページ制作まで。マルチな才能で地域を支える頼れる存在です。`,links:[]}]};function Ki(e){return e.replace(/^https?:\/\//,``).replace(/^www\./,``).replace(/\/.*$/,``)}function qi(e){let t=e.match(/instagram\.com\/([^/?#]+)/);return t?`@${t[1]}`:e}var Ji=12,Yi=.86,Xi=320;function Zi({items:e,initialIndex:t=0,label:n,dark:r=!1,onIndexChange:i}){let a=(0,d.useRef)(null),[o,s]=(0,d.useState)(0),[c,l]=(0,d.useState)(Math.min(Math.max(t,0),Math.max(e.length-1,0))),[u,f]=(0,d.useState)(0),[p,m]=(0,d.useState)(!1),h=(0,d.useRef)(null),g=e.length,_=Math.min(c,Math.max(g-1,0));(0,d.useLayoutEffect)(()=>{let e=a.current;if(!e)return;let t=()=>s(e.clientWidth);t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let v=(0,d.useCallback)(e=>{let t=Math.min(Math.max(e,0),g-1);l(t),f(0),i?.(t)},[g,i]);if((0,d.useEffect)(()=>{let e=a.current;if(!e)return;let t=e=>{e.key===`ArrowLeft`&&v(_-1),e.key===`ArrowRight`&&v(_+1)};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[_,v]),g===0)return null;if(g===1)return(0,k.jsx)(`div`,{children:e[0].node});let y=o>0?Math.round(o*Yi):0,b=o>0?(o-y)/2-_*(y+Ji)+u:0,ee=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,x=`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-2xl leading-none shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-0 cursor-pointer ${r?`bg-white/90 text-gray-800`:`border border-gray-200 bg-white/95 text-gray-700`}`;return(0,k.jsxs)(`div`,{className:`space-y-2`,role:`region`,"aria-roledescription":`カルーセル`,"aria-label":n,children:[(0,k.jsxs)(`div`,{ref:a,tabIndex:0,className:`relative touch-pan-y overflow-hidden overscroll-x-contain rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-400`,onTouchStart:e=>{let t=e.touches[0];t&&(h.current={x:t.clientX,y:t.clientY,horizontal:null})},onTouchMove:e=>{let t=h.current,n=e.touches[0];if(!t||!n)return;let r=n.clientX-t.x,i=n.clientY-t.y;if(t.horizontal==null&&(Math.abs(r)>8||Math.abs(i)>8)&&(t.horizontal=Math.abs(r)>Math.abs(i)),!t.horizontal)return;m(!0);let a=_===0&&r>0||_===g-1&&r<0;f(a?r/3:r)},onTouchEnd:()=>{let e=h.current;if(h.current=null,m(!1),!e?.horizontal)return f(0);u<-50?v(_+1):u>50?v(_-1):f(0)},children:[(0,k.jsx)(`div`,{className:`flex items-stretch`,style:{gap:Ji,transform:`translateX(${b}px)`,transition:p||ee?`none`:`transform ${Xi}ms cubic-bezier(.22,.8,.3,1)`,visibility:o>0?`visible`:`hidden`},children:e.map((e,t)=>{let n=t===_;return(0,k.jsx)(`div`,{"aria-hidden":!n,onClickCapture:e=>{n||(e.preventDefault(),e.stopPropagation(),v(t))},className:`shrink-0`,style:{width:y||`86%`,opacity:n?1:.45,transform:n?`none`:`scale(0.94)`,transition:p||ee?`none`:`opacity ${Xi}ms ease, transform ${Xi}ms ease`,cursor:n?void 0:`pointer`},children:(0,k.jsx)(`div`,{className:`h-full ${n?``:`pointer-events-none`}`,children:e.node})},e.key)})}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>v(_-1),disabled:_===0,"aria-label":`前へ`,className:`${x} left-1`,children:`‹`}),(0,k.jsx)(`button`,{type:`button`,onClick:()=>v(_+1),disabled:_===g-1,"aria-label":`次へ`,className:`${x} right-1`,children:`›`})]}),(0,k.jsx)(`div`,{className:`flex items-center justify-center gap-1.5 text-sm tabular-nums ${r?`text-white/80`:`text-gray-500`}`,"aria-live":`polite`,children:g<=8?e.map((e,t)=>(0,k.jsx)(`button`,{type:`button`,onClick:()=>v(t),"aria-label":`${t+1}件目`,"aria-current":t===_,className:`h-1.5 rounded-full transition-all cursor-pointer ${t===_?`w-5 ${r?`bg-white`:`bg-rose-600`}`:`w-1.5 ${r?`bg-white/40`:`bg-gray-300`}`}`},e.key)):(0,k.jsxs)(`span`,{children:[_+1,` / `,g]})})]})}function Qi(e){(0,d.useEffect)(()=>{if(!e)return;let t=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=t}},[e])}function $i({open:e,onClose:t,title:n,items:r,initialIndex:i=0,footer:a}){let o=(0,d.useRef)(null);return Qi(e),(0,d.useEffect)(()=>{let t=o.current;t&&(e&&!t.open&&t.showModal(),!e&&t.open&&t.close())},[e]),(0,d.useEffect)(()=>{let e=o.current;if(!e)return;let n=()=>t();return e.addEventListener(`close`,n),()=>e.removeEventListener(`close`,n)},[t]),(0,k.jsx)(`dialog`,{ref:o,onClick:e=>{e.target===e.currentTarget&&t()},className:`m-0 h-full max-h-none w-full max-w-none overflow-hidden overscroll-contain bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-[2px] open:flex open:items-center open:justify-center`,children:e&&(0,k.jsxs)(`div`,{className:`relative w-full max-w-lg px-3 pb-4 pt-12`,onClick:e=>e.target===e.currentTarget&&t(),children:[(0,k.jsx)(`p`,{className:`absolute left-4 top-3 max-w-[75%] truncate text-base font-bold text-white`,children:n}),(0,k.jsx)(`button`,{type:`button`,onClick:t,"aria-label":`閉じる`,className:`absolute right-3 top-1 flex h-10 w-10 items-center justify-center rounded-full text-3xl leading-none text-white hover:bg-white/10 cursor-pointer`,children:`×`}),(0,k.jsx)(Zi,{items:r,initialIndex:i,label:typeof n==`string`?n:void 0,dark:!0}),a&&(0,k.jsx)(`div`,{className:`mt-3`,children:a})]})})}function ea(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function ta(){return(0,k.jsx)(`span`,{className:`ml-2 font-bold`,children:`様`})}function na({sponsor:e,large:t=!1}){return e.links.length===0?null:(0,k.jsx)(`div`,{className:`flex flex-wrap justify-center gap-2 ${t?``:`mt-auto`}`,children:e.links.map(e=>(0,k.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`nofollow noopener noreferrer`,onClick:e=>e.stopPropagation(),className:`inline-flex items-center gap-1.5 bg-gray-900 hover:bg-rose-600 text-white font-bold rounded-full transition-colors cursor-pointer max-w-full ${t?`text-base px-5 py-3`:`text-sm px-4 py-2.5`}`,children:[(0,k.jsx)(`i`,{className:e.type===`instagram`?`ri-instagram-line text-base`:`ri-global-line text-base`}),(0,k.jsx)(`span`,{className:`truncate`,children:e.label?e.label:e.type===`instagram`?qi(e.url):Ki(e.url)})]},e.url))})}function ra({sponsor:e,large:t=!1}){return(0,k.jsxs)(`p`,{className:`text-gray-900 font-black leading-snug ${t?`text-2xl md:text-3xl mb-4`:`text-xl md:text-2xl mb-3`}`,style:{fontFamily:`'Noto Serif JP', serif`},children:[e.name,(0,k.jsx)(ta,{})]})}function ia({sponsor:e,onOpen:t}){return(0,k.jsxs)(`button`,{type:`button`,onClick:t,"aria-label":`${e.name} 様の詳細を開く`,className:`relative bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col text-left cursor-pointer w-full`,children:[(0,k.jsx)(`div`,{className:`h-1.5 w-full bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400`}),(0,k.jsxs)(`div`,{className:`p-6 flex flex-col items-center text-center flex-1 w-full`,children:[e.logo?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`div`,{className:`h-20 flex items-center justify-center mb-4`,children:(0,k.jsx)(`img`,{src:e.logo,alt:e.name,loading:`lazy`,className:`max-h-20 max-w-full object-contain`})}),(0,k.jsxs)(`p`,{className:`text-base font-bold text-gray-900 mb-2`,children:[e.name,(0,k.jsx)(ta,{})]})]}):(0,k.jsx)(ra,{sponsor:e}),e.description&&(0,k.jsx)(`p`,{className:`text-base text-gray-600 leading-relaxed mb-4`,children:e.description}),(0,k.jsx)(na,{sponsor:e})]})]})}function aa({sponsor:e}){return(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl overflow-hidden h-full flex flex-col`,children:[(0,k.jsx)(`div`,{className:`h-2 w-full flex-shrink-0 bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400`}),(0,k.jsxs)(`div`,{className:`p-8 flex-1 flex flex-col items-center justify-center text-center`,children:[e.logo&&(0,k.jsx)(`div`,{className:`h-28 flex items-center justify-center mb-5`,children:(0,k.jsx)(`img`,{src:e.logo,alt:e.name,className:`max-h-28 max-w-full object-contain`})}),(0,k.jsx)(ra,{sponsor:e,large:!0}),e.description&&(0,k.jsx)(`p`,{className:`text-base text-gray-600 leading-relaxed mb-6`,children:e.description}),(0,k.jsx)(na,{sponsor:e,large:!0})]})]})}function oa({eventId:e,eventDate:t}){let n=Gi[e],r=(0,d.useMemo)(()=>ea(n??[]),[n]),[i,a]=(0,d.useState)(null);return!n||n.length===0?null:(0,k.jsxs)(`section`,{id:`sponsors`,className:`relative py-20 md:py-24 overflow-hidden`,style:{backgroundColor:`#fdf6f3`},children:[(0,k.jsx)(`div`,{className:`pointer-events-none absolute -top-32 -right-24 w-96 h-96 rounded-full bg-rose-100/50`}),(0,k.jsx)(`div`,{className:`pointer-events-none absolute -bottom-40 -left-32 w-[28rem] h-[28rem] rounded-full bg-amber-100/40`}),(0,k.jsxs)(`div`,{className:`relative z-10 max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`text-center mb-12`,children:[(0,k.jsxs)(`div`,{className:`inline-flex items-center gap-2 bg-gray-900 text-white font-black text-sm tracking-[0.2em] px-5 py-2 rounded-full mb-5`,children:[(0,k.jsx)(`i`,{className:`ri-award-line text-base`}),`SPONSORS`]}),(0,k.jsxs)(`h2`,{className:`text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-snug`,style:{fontFamily:`'Noto Serif JP', serif`},children:[t,`開催`,(0,k.jsx)(`br`,{className:`md:hidden`}),(0,k.jsx)(`span`,{className:`md:ml-3 text-rose-600`,children:`協賛企業様`})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-center gap-3 mb-5`,children:[(0,k.jsx)(`div`,{className:`w-10 md:w-16 h-px bg-rose-300`}),(0,k.jsx)(`i`,{className:`ri-heart-fill text-rose-500 text-base`}),(0,k.jsx)(`div`,{className:`w-10 md:w-16 h-px bg-rose-300`})]}),(0,k.jsxs)(`p`,{className:`text-gray-600 text-base md:text-base leading-relaxed`,children:[(0,k.jsx)(`span`,{className:`inline-block`,children:`木更津街コンは、`}),(0,k.jsx)(`span`,{className:`inline-block`,children:`地域の皆様のご協賛によって開催しています。`}),(0,k.jsx)(`br`,{}),(0,k.jsx)(`span`,{className:`inline-block`,children:`あたたかいご支援をいただき、`}),(0,k.jsx)(`span`,{className:`inline-block`,children:`誠にありがとうございます。`})]}),(0,k.jsxs)(`p`,{className:`text-gray-500 text-sm md:text-base leading-relaxed mt-3`,children:[(0,k.jsx)(`i`,{className:`ri-shuffle-line mr-1`}),(0,k.jsx)(`span`,{className:`inline-block`,children:`掲載順は、ページを開くたびに`}),(0,k.jsx)(`span`,{className:`inline-block`,children:`ランダムで入れ替わります（敬称略）`})]})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6`,children:r.map((e,t)=>(0,k.jsx)(ia,{sponsor:e,onOpen:()=>a(t)},e.name))})]}),(0,k.jsx)($i,{open:i!==null,onClose:()=>a(null),title:`${t}開催 協賛企業様`,initialIndex:i??0,items:r.map(e=>({key:e.name,node:(0,k.jsx)(aa,{sponsor:e})}))})]})}function sa({onApply:e}){let[t,n]=(0,d.useState)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`section`,{id:`events`,className:`py-20 bg-white`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Events`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900`,style:{fontFamily:`'Noto Serif JP', serif`},children:`募集中のイベント`})]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-2 text-rose-700 bg-rose-50 px-4 py-2 rounded-full`,children:[(0,k.jsx)(`i`,{className:`ri-alarm-warning-line`}),(0,k.jsx)(`span`,{className:`text-base font-medium`,children:`人気日程はすぐ埋まります`})]})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-8`,children:Bi.map(r=>(0,k.jsxs)(`div`,{className:`border border-gray-200 rounded-2xl overflow-hidden hover:border-rose-200 transition-all duration-300`,children:[(0,k.jsxs)(`div`,{className:`bg-gray-900 px-4 py-3 flex items-center justify-between gap-2`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2.5 min-w-0`,children:[(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-white font-black text-xl leading-none whitespace-nowrap`,children:r.date}),r.dayOfWeek&&(0,k.jsxs)(`p`,{className:`text-white/60 text-sm mt-0.5`,children:[`(`,r.dayOfWeek,`)`]})]}),(0,k.jsx)(`div`,{className:`w-px h-8 bg-white/20 flex-shrink-0`}),(0,k.jsx)(`p`,{className:`text-white/80 text-sm whitespace-nowrap`,children:r.time})]}),(0,k.jsx)(`span`,{className:`${r.tagColor} text-white text-sm font-bold px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0`,children:r.tag})]}),(0,k.jsxs)(`div`,{className:`p-5`,children:[(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-1`,children:r.title}),(0,k.jsxs)(`div`,{className:`mb-4`,children:[(0,k.jsxs)(`div`,{className:`flex items-start gap-1.5 text-gray-500 text-base mb-1`,children:[(0,k.jsx)(`i`,{className:`ri-map-pin-line text-rose-500 mt-0.5 flex-shrink-0`}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`span`,{className:`font-medium text-gray-700`,children:r.venue}),(0,k.jsx)(`span`,{className:`ml-2 text-gray-500`,children:r.address})]})]}),r.mapEmbedUrl&&(0,k.jsxs)(`button`,{onClick:()=>n(t===r.id?null:r.id),className:`whitespace-nowrap flex items-center gap-1 text-sm text-rose-600 hover:text-rose-600 font-medium cursor-pointer ml-5 mt-1`,children:[(0,k.jsx)(`i`,{className:`ri-map-2-line`}),t===r.id?`マップを閉じる`:`Googleマップで見る`]})]}),t===r.id&&(0,k.jsx)(`div`,{className:`mb-4 rounded-xl overflow-hidden border border-gray-100`,style:{height:`220px`},children:(0,k.jsx)(`iframe`,{title:`map-${r.id}`,src:`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.8!2d139.9226!3d35.3748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6022a3b0b0b0b0b1%3A0x0!2sY%27s+Table%2C+%E6%9C%A8%E6%9B%B4%E6%B4%A5%E5%B8%82%E5%AF%8C%E5%A3%AB%E8%A6%8B1%E4%B8%81%E7%9B%AE12-32!5e0!3m2!1sja!2sjp!4v1700000000000!5m2!1sja!2sjp`,width:`100%`,height:`220`,style:{border:0},allowFullScreen:!0,loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`})}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4 mb-4 text-base`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-1.5 text-gray-600`,children:[(0,k.jsx)(`i`,{className:`ri-user-line text-gray-500`}),r.ageRange]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-1.5 text-gray-600`,children:[(0,k.jsx)(`i`,{className:`ri-coin-line text-gray-500`}),`男`,r.maleFee,` / 女`,r.femaleFee]})]}),r.highlights&&r.highlights.length>0&&(0,k.jsxs)(`div`,{className:`mb-4 rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-rose-50 p-4`,children:[(0,k.jsxs)(`p`,{className:`text-sm font-bold text-amber-700 mb-2 tracking-wide flex items-center gap-1`,children:[(0,k.jsx)(`i`,{className:`ri-gift-line`}),`今回のお楽しみ`]}),(0,k.jsx)(`ul`,{className:`space-y-1.5`,children:r.highlights.map((e,t)=>(0,k.jsxs)(`li`,{className:`flex items-start gap-2 text-base`,children:[(0,k.jsx)(`span`,{className:`w-6 h-6 flex items-center justify-center rounded-full bg-white text-rose-600 flex-shrink-0 mt-px`,children:(0,k.jsx)(`i`,{className:`${e.icon} text-base`})}),(0,k.jsxs)(`span`,{children:[(0,k.jsx)(`span`,{className:`font-bold text-gray-900`,children:e.text}),e.note&&(0,k.jsx)(`span`,{className:`block text-sm text-gray-500 mt-0.5`,children:e.note})]})]},t))})]}),r.finished?(0,k.jsxs)(`div`,{className:`rounded-xl border border-rose-100 bg-rose-50/60 p-5`,children:[(0,k.jsxs)(`p`,{className:`text-sm font-bold text-rose-600 mb-3 tracking-wide flex items-center gap-1`,children:[(0,k.jsx)(`i`,{className:`ri-heart-3-line`}),`開催のご報告とお礼`]}),r.comment?.split(`
`).map((e,t)=>(0,k.jsx)(`p`,{className:`text-base text-gray-700 leading-relaxed mb-2 last:mb-0`,children:e},t))]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`bg-gray-50 rounded-xl p-4 mb-5`,children:[(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mb-3 font-medium`,children:`開催状況`}),(0,k.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mb-1`,children:`男性`}),r.maleStatus?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-2xl font-black text-amber-700`,children:r.maleStatus}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mt-0.5`,children:r.statusNote??`※応募可能`})]}):r.maleSeats>0?(0,k.jsxs)(`p`,{className:`text-2xl font-black ${r.maleSeats<=5?`text-rose-600`:`text-emerald-700`}`,children:[`残り`,r.maleSeats,`名`]}):(0,k.jsx)(`span`,{className:`inline-block bg-gray-800 text-white text-sm font-bold px-3 py-1 rounded-full`,children:`満席`})]}),(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mb-1`,children:`女性`}),r.femaleStatus?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-2xl font-black text-amber-700`,children:r.femaleStatus}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mt-0.5`,children:r.statusNote??`※応募可能`})]}):r.femaleSeats>0?(0,k.jsxs)(`p`,{className:`text-2xl font-black ${r.femaleSeats<=5?`text-rose-600`:`text-emerald-700`}`,children:[`残り`,r.femaleSeats,`名`]}):(0,k.jsx)(`span`,{className:`inline-block bg-rose-600 text-white text-sm font-bold px-3 py-1 rounded-full`,children:`満席`})]})]})]}),(0,k.jsxs)(`button`,{onClick:()=>e(r.id),className:`whitespace-nowrap w-full flex items-center justify-center gap-2 ${Fi} text-white text-base font-bold py-3 rounded-xl transition-colors cursor-pointer`,children:[(0,k.jsx)(`i`,{className:Ni}),Mi]})]})]})]},r.id))}),(0,k.jsxs)(`div`,{className:`mt-10 bg-rose-50 border border-rose-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4`,children:[(0,k.jsx)(`div`,{className:`w-12 h-12 flex items-center justify-center bg-rose-100 rounded-full flex-shrink-0`,children:(0,k.jsx)(`i`,{className:`ri-notification-3-fill text-rose-600 text-xl`})}),(0,k.jsxs)(`div`,{className:`flex-1 text-center md:text-left`,children:[(0,k.jsx)(`p`,{className:`font-bold text-gray-900 mb-1`,children:`次回開催のご案内を希望の方は公式Instagramへ`}),(0,k.jsxs)(`p`,{className:`text-gray-600 text-base`,children:[`開催日程が決まり次第、`,(0,k.jsx)(`strong`,{className:`text-rose-600`,children:`公式Instagram`}),`でお知らせします。 フォローしてお待ちください。`]})]}),(0,k.jsxs)(`a`,{href:Di,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`whitespace-nowrap flex-shrink-0 inline-flex items-center gap-2 bg-gray-900 text-white font-bold px-6 py-3 rounded-full hover:bg-gray-700 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-instagram-line`}),`公式Instagramをフォロー`]})]}),(0,k.jsx)(Wi,{})]})}),(0,k.jsx)(oa,{eventId:2,eventDate:`10月18日`}),(0,k.jsx)(`section`,{id:`past-events`,className:`py-20`,style:{backgroundColor:`#fafaf9`},children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`mb-10`,children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Track Record`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900`,style:{fontFamily:`'Noto Serif JP', serif`},children:`過去の開催実績`}),(0,k.jsx)(`p`,{className:`text-gray-500 mt-3 text-base`,children:`これまでに開催したイベントの記録です。`})]}),(0,k.jsxs)(`div`,{className:`grid grid-cols-3 gap-4 mb-10`,children:[(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100`,children:[(0,k.jsx)(`p`,{className:`text-3xl md:text-4xl font-black text-rose-600 mb-1`,children:A.count}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 font-medium`,children:`開催回数`})]}),(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100`,children:[(0,k.jsx)(`p`,{className:`text-3xl md:text-4xl font-black text-rose-600 mb-1`,children:A.participants}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 font-medium`,children:`累計参加者数`})]}),(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl p-4 md:p-5 text-center border border-gray-100`,children:[(0,k.jsx)(`p`,{className:`text-3xl md:text-4xl font-black text-rose-600 mb-1`,children:A.couples}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 font-medium`,children:`累計カップル誕生`})]})]}),(0,k.jsx)(`div`,{className:`space-y-4`,children:Vi.map(e=>(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl border border-gray-100 p-5 flex flex-col md:flex-row md:items-center gap-4`,children:[(0,k.jsxs)(`div`,{className:`flex-shrink-0 md:w-48`,children:[(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mb-0.5`,children:e.date}),(0,k.jsx)(`p`,{className:`font-bold text-gray-900 text-base`,children:e.title}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500 mt-0.5`,children:e.venue})]}),(0,k.jsx)(`div`,{className:`hidden md:block w-px h-12 bg-gray-100 flex-shrink-0`}),(0,k.jsxs)(`div`,{className:`flex items-center gap-6 flex-shrink-0`,children:[(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsxs)(`p`,{className:`text-2xl font-black text-gray-800`,children:[e.participants,(0,k.jsx)(`span`,{className:`text-base font-normal text-gray-500 ml-0.5`,children:`名`})]}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500`,children:`参加者`})]}),(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsxs)(`p`,{className:`text-2xl font-black text-rose-600`,children:[e.couples,(0,k.jsx)(`span`,{className:`text-base font-normal text-rose-600 ml-0.5`,children:`組`})]}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500`,children:`カップル誕生`})]})]}),(0,k.jsx)(`div`,{className:`hidden md:block w-px h-12 bg-gray-100 flex-shrink-0`}),(0,k.jsxs)(`p`,{className:`text-base text-gray-600 flex-1 leading-relaxed`,children:[(0,k.jsx)(`i`,{className:`ri-double-quotes-l text-rose-200 mr-1`}),e.comment]})]},e.id))})]})})]})}var ca=[{id:1,shortcode:`DZFVAoZEsga`,caption:`木更津街コン（@kazusacon）の投稿を見る`,likes:87,comments:12,date:`2026.05.31`},{id:2,shortcode:`DbYTnhxEpPK`,caption:`木更津街コン（@kazusacon）の投稿を見る`,likes:64,comments:8,date:`2026.03.29`},{id:3,shortcode:`Dbxpi9SEl58`,caption:`木更津街コン（@kazusacon）の投稿を見る`,likes:103,comments:15,date:`2026.01.18`}];function la(){let e=(0,d.useRef)(null),[t,n]=(0,d.useState)(null),[r,i]=(0,d.useState)([]);return(0,d.useEffect)(()=>{let t=e.current;if(!t)return;let r=()=>{if(getComputedStyle(t).gridTemplateColumns.split(` `).length<2){n(null),i([]);return}let e=Array.from(t.querySelectorAll(`iframe.instagram-media`)).map(e=>e.getBoundingClientRect().height);if(e.length<ca.length||e.some(e=>e<200))return;let r=Math.round(Math.min(...e));n(r),i(e.map(e=>e>r+8))},a=new ResizeObserver(r),o=new MutationObserver(()=>{t.querySelectorAll(`iframe.instagram-media`).forEach(e=>a.observe(e)),r()});return o.observe(t,{childList:!0,subtree:!0}),window.addEventListener(`resize`,r),()=>{a.disconnect(),o.disconnect(),window.removeEventListener(`resize`,r)}},[]),(0,d.useEffect)(()=>{if(document.getElementById(`instagram-embed-script`))window.instgrm&&window.instgrm.Embeds.process();else{let e=document.createElement(`script`);e.id=`instagram-embed-script`,e.src=`https://www.instagram.com/embed.js`,e.async=!0,document.body.appendChild(e)}},[]),(0,k.jsx)(`section`,{id:`instagram`,className:`py-20 bg-white`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`text-center mb-10`,children:[(0,k.jsxs)(`div`,{className:`inline-flex items-center gap-2 text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:[(0,k.jsx)(`i`,{className:`ri-instagram-line text-lg`}),`Instagram`]}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-3`,style:{fontFamily:`'Noto Serif JP', serif`},children:`イベントの雰囲気`}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base`,children:`過去の開催の様子をお届けします。`})]}),(0,k.jsxs)(`div`,{className:`flex items-center justify-center gap-3 mb-8`,children:[(0,k.jsx)(`div`,{className:`w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-rose-500 to-purple-600 p-0.5`,children:(0,k.jsx)(`div`,{className:`w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden`,children:(0,k.jsx)(`i`,{className:`ri-instagram-line text-gray-900 text-xl`})})}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`font-bold text-gray-900 text-base`,children:`@kazusacon`}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500`,children:`木更津街コン 公式`})]})]}),(0,k.jsx)(`div`,{ref:e,className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,children:ca.map((e,n)=>(0,k.jsxs)(`div`,{className:`relative overflow-hidden`,style:t?{height:t}:void 0,children:[(0,k.jsx)(`div`,{className:`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-10 rounded-b-xl transition-opacity ${t&&r[n]?`opacity-100`:`opacity-0`}`}),(0,k.jsx)(`div`,{className:`flex justify-center`,children:(0,k.jsx)(`blockquote`,{className:`instagram-media`,"data-instgrm-permalink":`https://www.instagram.com/p/${e.shortcode}/`,"data-instgrm-version":`14`,style:{background:`#FFF`,border:0,borderRadius:`12px`,boxShadow:`0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)`,margin:`1px`,maxWidth:`540px`,minWidth:`326px`,padding:0,width:`100%`},children:(0,k.jsxs)(`div`,{style:{padding:`16px`},children:[(0,k.jsxs)(`a`,{href:`https://www.instagram.com/p/${e.shortcode}/`,target:`_blank`,rel:`nofollow noopener noreferrer`,style:{background:`#FFFFFF`,lineHeight:0,padding:`0 0`,textAlign:`center`,textDecoration:`none`,width:`100%`},children:[(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`row`,alignItems:`center`},children:[(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`50%`,flexGrow:0,height:`40px`,marginRight:`14px`,width:`40px`}}),(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,flexGrow:1,justifyContent:`center`},children:[(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`4px`,flexGrow:0,height:`14px`,marginBottom:`6px`,width:`100px`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`4px`,flexGrow:0,height:`14px`,width:`60px`}})]})]}),(0,k.jsx)(`div`,{style:{padding:`19% 0`}}),(0,k.jsx)(`div`,{style:{display:`block`,height:`50px`,margin:`0 auto 12px`,width:`50px`},children:(0,k.jsx)(`svg`,{width:`50px`,height:`50px`,viewBox:`0 0 60 60`,version:`1.1`,xmlns:`https://www.w3.org/2000/svg`,xmlnsXlink:`https://www.w3.org/1999/xlink`,children:(0,k.jsx)(`g`,{stroke:`none`,strokeWidth:`1`,fill:`none`,fillRule:`evenodd`,children:(0,k.jsx)(`g`,{transform:`translate(-511.000000, -20.000000)`,fill:`#000000`,children:(0,k.jsx)(`g`,{children:(0,k.jsx)(`path`,{d:`M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.756,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.756,34.978 517.244,33.394 517.654,32.338 C518.197,30.94 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.94 564.346,32.338 C564.756,33.394 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.386,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.386,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631`})})})})})}),(0,k.jsx)(`div`,{style:{paddingTop:`8px`},children:(0,k.jsx)(`div`,{style:{color:`#3897f0`,fontFamily:`Arial, sans-serif`,fontSize:`14px`,fontWeight:550,lineHeight:`18px`},children:`Instagramでこの投稿を見る`})}),(0,k.jsx)(`div`,{style:{padding:`12.5% 0`}}),(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`row`,marginBottom:`14px`,alignItems:`center`},children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`50%`,height:`12.5px`,width:`12.5px`,transform:`translateX(0px) translateY(7px)`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,height:`12.5px`,width:`12.5px`,transform:`translateX(9px) translateY(-7px)`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`50%`,height:`12.5px`,width:`12.5px`,transform:`translateX(18px) translateY(-7px)`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,height:`12.5px`,width:`12.5px`,transform:`translateX(27px) translateY(-7px)`}})]}),(0,k.jsxs)(`div`,{style:{marginLeft:`8px`},children:[(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`50%`,flexGrow:0,height:`20px`,width:`20px`}}),(0,k.jsx)(`div`,{style:{width:0,height:0,borderTop:`2px solid transparent`,borderLeft:`6px solid #f4f4f4`,borderBottom:`2px solid transparent`,transform:`translateX(16px) translateY(-4px) rotate(30deg)`}})]}),(0,k.jsxs)(`div`,{style:{marginLeft:`auto`},children:[(0,k.jsx)(`div`,{style:{width:`0px`,borderTop:`8px solid #F4F4F4`,borderRight:`8px solid transparent`,transform:`translateY(16px)`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,flexGrow:0,height:`12px`,width:`16px`,transform:`translateY(-4px)`}}),(0,k.jsx)(`div`,{style:{width:0,height:0,marginTop:`-7px`,borderLeft:`8px solid transparent`,borderRight:`8px solid transparent`,borderBottom:`8px solid #F4F4F4`}})]})]}),(0,k.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,flexGrow:1,justifyContent:`center`,marginBottom:`24px`},children:[(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`4px`,flexGrow:0,height:`14px`,marginBottom:`6px`,width:`224px`}}),(0,k.jsx)(`div`,{style:{backgroundColor:`#F4F4F4`,borderRadius:`4px`,flexGrow:0,height:`14px`,width:`144px`}})]})]}),(0,k.jsxs)(`p`,{style:{color:`#c9c8cd`,fontFamily:`Arial, sans-serif`,fontSize:`14px`,lineHeight:`17px`,marginBottom:0,marginTop:`8px`,overflow:`hidden`,padding:`8px 0 7px`,textAlign:`center`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:[(0,k.jsx)(`a`,{href:`https://www.instagram.com/p/${e.shortcode}/`,target:`_blank`,rel:`nofollow noopener noreferrer`,style:{color:`#c9c8cd`,fontFamily:`Arial, sans-serif`,fontSize:`14px`,fontWeight:`normal`,lineHeight:`17px`,textDecoration:`none`},children:e.caption}),`\xA0|\xA0`,(0,k.jsx)(`a`,{href:`https://www.instagram.com/kazusacon/`,target:`_blank`,rel:`nofollow noopener noreferrer`,style:{color:`#c9c8cd`,fontFamily:`Arial, sans-serif`,fontSize:`14px`,fontWeight:`normal`,lineHeight:`17px`,textDecoration:`none`},children:`@kazusacon`})]})]})})})]},e.id))}),(0,k.jsx)(`div`,{className:`text-center mt-10`,children:(0,k.jsxs)(`a`,{href:`https://www.instagram.com/kazusacon`,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`whitespace-nowrap inline-flex items-center gap-2 bg-gray-900 text-white font-bold px-8 py-3.5 rounded-full hover:bg-gray-700 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-instagram-line`}),`Instagramでフォローする`]})})]})})}var ua=`---\r
title: 木更津街コン vol.5 開催レポート｜37名参加・4組のカップルが誕生しました\r
date: 2026-08-05\r
category: 開催レポート\r
excerpt: 8月2日（日）に開催した vol.5 は37名にご参加いただき、4組のカップルが誕生。夏祭り前ということもあり、アフターパーティーでも新しい出会いが生まれました。\r
thumbnail: /images/blog/2026-08-05-vol5-report.jpg\r
---\r
\r
8月2日（日）、Y's Table にて **木更津街コン vol.5** を開催しました。ご参加いただいた37名のみなさま、ありがとうございました！\r
\r
## 当日のようす\r
\r
今回は夏祭り直前の開催。「一緒に夏祭りに行きませんか？」という約束をするカップルも見られ、夏らしい盛り上がりになりました。\r
\r
席替えは全4回。「最初は緊張したけど、席替えのたびに話しやすくなった」という声を多くいただきました。スタッフの進行ゲームで自然に会話が始まるので、1人参加の方も安心してご参加いただけたと思います。\r
\r
## 結果\r
\r
- 参加者：37名\r
- カップル成立：**4組**\r
- アフターパーティーでもさらに追加でカップリングが！\r
\r
## 次回開催\r
\r
次回は **10月18日（日）13:00〜16:00**、会場は同じく Y's Table です。女性枠は残りわずか、男性枠は抽選受付となっています。詳しくは[トップページのイベント一覧](/#events)をご覧ください。\r
\r
ご質問・空席確認は公式LINEからお気軽にどうぞ。\r
`,da=`---\r
title: 10月18日（日）木更津40人街コン 参加者募集中！男性枠は抽選受付\r
date: 2026-09-01\r
category: イベント情報\r
excerpt: 10月18日（日）13:00〜16:00、Y's Table にて40人規模の街コンを開催します。対象は20〜49歳。女性枠は残りわずか、男性枠は抽選での受付です。\r
thumbnail: /images/blog/2026-09-01-1018-event-info.jpg\r
---\r
\r
次回の木更津街コンの詳細が決まりました。\r
\r
## 開催概要\r
\r
| 項目 | 内容 |\r
| --- | --- |\r
| 日時 | 2026年10月18日（日）13:00〜16:00 |\r
| 会場 | Y's Table（木更津市富士見1丁目12-32） |\r
| 対象 | 20〜49歳の独身の方 |\r
| 参加費 | 男性 12,000円 ／ 女性 2,000円 |\r
| 定員 | 40名（男女20名ずつ） |\r
\r
## 募集状況\r
\r
- **女性枠：残りわずか**（お早めにお申し込みください）\r
- **男性枠：抽選受付**（応募多数のため。応募はまだ可能です）\r
\r
男性枠の抽選結果は、応募締切後に公式LINEでご連絡します。\r
\r
## お申し込み方法\r
\r
公式LINEを友だち追加のうえ、トークで「10/18参加希望」とお送りください。お名前・年齢・お住まいの市町村をあわせてお知らせいただけるとスムーズです。\r
\r
[公式LINEで申し込む](https://lin.ee/9pu5Slg)\r
\r
## よくある質問\r
\r
**1人で参加しても大丈夫？**\r
参加者の約7割が1人参加です。スタッフが席替えや進行でサポートするので、初めての方もご安心ください。\r
\r
**服装は？**\r
普段のお出かけの服装で大丈夫です。清潔感があれば十分です。\r
\r
**遅刻しそうな場合は？**\r
公式LINEでご連絡ください。受付は開始後もしばらく対応しています。\r
`,fa=`---\r
title: 初めての街コン、当日はこんな流れです｜受付からお開きまで\r
date: 2026-09-10\r
category: 初めての方へ\r
excerpt: 「街コンってどんな感じ？」という方向けに、木更津街コンの当日の流れを受付から順番に紹介します。何を話せばいいか分からなくても大丈夫な理由も。\r
thumbnail: /images/blog/2026-09-10-first-time-guide.jpg\r
---\r
\r
「興味はあるけど、当日どうなるのか分からなくて不安」という声をよくいただきます。木更津街コンの当日の流れを、順番にご紹介します。\r
\r
## 1. 受付・着席\r
\r
開始10分前くらいまでに会場へお越しください。受付でお名前を確認し、スタッフが席までご案内します。最初の席はこちらで決めているので、「どこに座ればいいか分からない」ということはありません。\r
\r
## 2. フリートーク\r
\r
まずは同じテーブルの方と自由にお話しいただきます。とはいえ、いきなり話すのは難しいもの。テーブルには話のきっかけになるプロフィールカードを用意しています。\r
\r
## 3. ゲーム\r
\r
スタッフが進行するゲームで、場の空気を一気にほぐします。「何を話せばいいか分からない」方も、ゲームを通じて自然と会話が始まります。\r
\r
## 4. 席替え（4回）\r
\r
時間ごとに席を移動し、多くの方とお話しいただけます。「気になる人と話す機会がなかった」ということがないように、席替えは4回行います。\r
\r
## 5. フリータイム\r
\r
最後は自由に移動して、もう一度話したい方のところへ。連絡先の交換は強制ではありません。気が合った方とだけ、自然に交換していただければ大丈夫です。\r
\r
## 6. お開き\r
\r
3時間はあっという間です。終了後はそのまま解散でも、気の合った方と二次会でも。\r
\r
---\r
\r
分からないことがあれば、公式LINEでお気軽にご質問ください。当日お会いできるのを楽しみにしています。\r
`,j=`---\r
title: マッチングアプリに疲れた女性へ｜千葉・木更津で出会い方を見直す\r
date: 2026-09-19\r
category: コラム\r
excerpt: マッチングアプリに疲れたら、続けるか諦めるかの二択にしなくて大丈夫。千葉・木更津で出会いを探す女性向けに、少し離れて考えたいことと、街コンを選ぶときの4つの確認ポイントをまとめました。\r
thumbnail: /images/blog/2026-09-19-tired-of-matching-apps.jpg\r
---\r
\r
「出会いはほしい。でも、また自己紹介からメッセージを始めるのは、少ししんどい」\r
\r
そんなときは、アプリを続けるか、出会いを諦めるかの二択にしなくて大丈夫です。少し休む、使う時間を減らす、対面で話せる場を検討する。今の自分に合う方法を選び直せます。\r
\r
千葉・木更津で出会いを探している女性へ、マッチングアプリから少し離れて考えたいことと、街コンを選ぶ際の確認ポイントをまとめました。\r
\r
## まずは「何に疲れたのか」を分けてみる\r
\r
同じアプリ疲れでも、負担に感じることは人によって違います。\r
\r
返信を考えることが負担なら、通知を切り、確認する時間を決める方法があります。会うまでのやり取りが長く感じるなら、最初から対面で会話する場が合うかもしれません。一方、初対面の人と話すこと自体に疲れているなら、次の予定を入れず休む選択もあります。\r
\r
会社員として忙しく働いていたり、看護師などシフト勤務で生活の時間帯が変わったりすると、相手の返信ペースに合わせにくいこともあるでしょう。「返信が遅い自分が悪い」と考える前に、無理なく使える方法かを見直してみてください。\r
\r
## 直接話す出会いで分かること、分からないこと\r
\r
街コンのような対面の場では、声の調子や会話のテンポ、こちらの話を聞く姿勢など、文章だけでは分かりにくい部分に触れられます。プロフィールの条件に加えて「一緒に話していて落ち着くか」を考えたい方にとって、選択肢の一つです。\r
\r
ただし、短い会話で相手の人柄や結婚への意思をすべて確認できるわけではありません。直接会ったから安心、街コンだから交際に進みやすい、と決めつけないことも大切です。\r
\r
当日は「恋人を見つけなければ」ではなく、「もう少し話してみたい人がいるか」を確かめる時間として考えると、自分の気持ちに目を向けやすくなります。\r
\r
## 千葉・木更津で街コンを選ぶときの4つの確認ポイント\r
\r
### 1．対象年齢と参加目的が合っているか\r
\r
20代・30代・40代という年代だけで、恋愛や婚活への考え方は決まりません。まずはその回の年齢条件を確認し、恋人探しが中心なのか、結婚を意識した出会いを求める場なのかを見てみましょう。案内だけで分からない点は運営へ相談できます。\r
\r
### 2．1人参加で、当日どのように過ごすのか\r
\r
「1人参加可能」という言葉だけでなく、受付後の案内や会話の進め方、困ったときの相談先を確認すると、参加を判断しやすくなります。「初めてで緊張しそうなのですが、当日の流れを教えてください」と聞いてみるのも一つの方法です。\r
\r
### 3．料金の総額とキャンセル条件が分かるか\r
\r
参加費に何が含まれるか、追加料金はあるか、いつ参加が確定するかを確認しましょう。予定が変わる可能性がある方は、キャンセルの連絡期限や費用も、申し込み前に把握しておくと慌てずに済みます。\r
\r
### 4．帰りの移動まで無理がないか\r
\r
木更津市内の方も、君津・袖ヶ浦・市原などから参加を考える方も、会場までの行き方だけでなく帰宅時間を確認しておきましょう。参加しやすい場所と、交際した場合に会いやすい距離は、どちらも生活に関わる大切なポイントです。参加者の居住地が希望に合うとは限らないため、相手とは会話の中で確かめていきましょう。\r
\r
## 会話では、条件だけでなく「自分がどう感じるか」も大切に\r
\r
初対面では、仕事や年齢の話から始まることもあります。でも、条件の確認だけで終わらせず、「休日はどう過ごしていますか」「最近楽しかったことはありますか」と、答えやすい話題を交えてみてください。\r
\r
話題の内容だけでなく、お互いに話す時間があるか、意見が違ったときに尊重してくれるかも、自分に合う相手を考える材料になります。\r
\r
勤務先の詳細や自宅の場所など、まだ話したくないことまで伝える必要はありません。次のデートに進む場合も、人目のある場所や無理のない時間帯を選び、自分のペースを守りましょう。\r
\r
## 出会いを急がず、まずは情報を見てから\r
\r
アプリが合わないと感じたからといって、すぐに別の方法で頑張らなければいけないわけではありません。今週は休む、来月の予定だけ見る、気になることを質問する。そのくらいの一歩でも十分です。\r
\r
木更津で直接話せる出会いを考えている方は、[木更津街コン公式サイト](https://kazusacon.com/)で開催情報をご確認ください。申込は公式LINE、事前の相談はInstagramのDMや公式サイト掲載のメール窓口からも受け付けています。\r
\r
「1人参加を考えています。対象年齢と当日の流れを知りたいです」といったお問い合わせでも大丈夫です。まずは内容を確かめて、自分に合いそうだと感じたときに参加をご検討ください。\r
\r
執筆：木更津街コン運営\r
`,M=`---\r
title: 初めての街コン、女性は何を着る？木更津で出会いを楽しむ服装と持ち物\r
date: 2026-09-20\r
category: 初めての方へ\r
excerpt: 「街コンに何を着ていけばいい？」と迷う女性向けに、服装の選び方（座ったときの確認・靴・メイクや香り）と、持ち物の準備をまとめました。着慣れた服を整えて出かける、そのくらいの気持ちで大丈夫です。\r
thumbnail: /images/blog/2026-09-20-what-to-wear-women.jpg\r
---\r
\r
「街コンに行ってみたいけれど、何を着ていけばいいんだろう」\r
\r
普段着ではラフすぎる気がするし、結婚式のような服装も違う気がする。初めての参加では、そんな準備の段階から迷うことがありますよね。\r
\r
服装に指定がない街コンなら、まずは「友人と少し雰囲気のよいお店で食事をする日」をイメージしてみてください。清潔感があり、座ったり歩いたりしやすく、自分が落ち着いて過ごせる服が選び方の軸になります。\r
\r
今回は、千葉・木更津で街コンへの参加を考えている女性に向けて、服装と持ち物の準備を紹介します。イベント独自のドレスコードや会場の条件は、申し込み先の案内で確認してください。\r
\r
## ワンピースでもパンツでも、自分が自然に過ごせる服を\r
\r
街コンだからといって、必ずワンピースやスカートを選ぶ必要はありません。普段パンツが多い方なら、きれいめのパンツにブラウスや薄手のニットを合わせる方法もあります。\r
\r
たとえば、こんな組み合わせが考えられます。\r
\r
- ブラウス＋動きやすいパンツ＋履き慣れたフラットシューズ\r
- シンプルなワンピース＋軽い羽織り＋歩きやすい靴\r
- ニット＋スカート＋小さめのバッグ\r
\r
どれも「これを着れば好かれる」という正解ではありません。手持ちの服で、顔まわりが明るく見える色や、着ていて気分がよい組み合わせを探してみましょう。\r
\r
当日のために服を買う場合も、一度着て座ったり歩いたりして、違和感がないか確かめておくと安心です。\r
\r
## 立った姿だけでなく、座ったときも確認する\r
\r
鏡の前では気にならなくても、座ると丈が上がる、ウエストが苦しい、胸元が気になるということがあります。会話の途中で服を直すことが気になるなら、事前に椅子に座って確認しておきましょう。\r
\r
袖が食器に触れやすくないか、羽織りを脱いでも落ち着いて過ごせるかも、食事のあるイベントを選ぶときの確認ポイントです。\r
\r
20代・30代・40代という年齢だけで、似合う服装を決める必要はありません。「年齢的にこれを着なければ」よりも、自分の雰囲気と会場に合うかを大切にしてください。\r
\r
## 靴は、会場までの移動も含めて選ぶ\r
\r
見た目が好きでも、痛くなる靴では移動が負担になってしまいます。ヒールに慣れていない方が、街コンのために無理をして履く必要はありません。\r
\r
木更津市内から参加する方も、君津・袖ヶ浦・市原などから向かう方も、駅や駐車場から会場まで歩くことを考えて選びましょう。汚れを軽く落とした、履き慣れた靴でも十分に準備できます。\r
\r
帰宅が遅くなる場合や天気が変わりそうな場合は、帰りの移動に合うかも確認してください。実際の天候は参加日が近づいてからチェックしましょう。\r
\r
## メイクや香りは、自分が心地よい加減で\r
\r
メイクは、普段の自分をベースに、気分よく過ごせる仕上がりを考えてみてください。慣れない濃さに変えるより、いつも使うものを丁寧に整えるだけでも準備になります。メイクをしない選択も含め、自分に合う方法で大丈夫です。\r
\r
香水やヘアスタイリング剤の香りは、近くで話す相手や食事の場への配慮から、控えめにすると過ごしやすいでしょう。\r
\r
服やメイクを整える目的は、自分らしく会話を楽しむため。外見の準備だけで、出会いや交際の結果が決まるわけではありません。\r
\r
## 持ち物は「必須の案内」と「あると便利」を分ける\r
\r
まずは運営から届いた案内を見て、当日に必要なものを確認してください。本人確認書類の要否、支払方法、受付で提示する画面などはイベントによって異なります。\r
\r
そのうえで、ハンカチ、ティッシュ、必要な化粧直し用品、充電したスマートフォンなどを用意するとよいでしょう。長い移動を予定している方は、モバイルバッテリーも選択肢です。\r
\r
バッグは椅子のまわりで扱いやすく、貴重品を管理しやすい大きさを意識してみてください。仕事帰りに参加する会社員の方など、荷物が多くなる場合は、預けられる場所があるかを運営へ確認しておきましょう。\r
\r
## 1人参加で迷ったら、服装の相談からでも\r
\r
「周りから浮かないかな」という不安には、服装だけでなく、初めての場所へ行く緊張が重なっていることもあります。\r
\r
1人参加を考えている方は、「初めてなのですが、服装の指定や当日の持ち物はありますか？」と聞いてみてください。会場や当日の流れが分かると、準備も具体的になります。\r
\r
恋活や婚活のために、自分を別人のように変える必要はありません。着慣れた服を整えて、少し新しい場所へ出かける。そのくらいの気持ちから、出会いを考えてみませんか。\r
\r
木更津街コンの開催情報は、[公式サイト](https://kazusacon.com/)でご確認いただけます。参加申込は公式LINEへ。服装や1人参加についての相談は、InstagramのDMや公式サイト掲載のメール窓口からも受け付けています。\r
\r
**[次回の開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
執筆：木更津街コン運営\r
`,pa=`---\r
title: 街コンで何を話せばいい？初めての女性に向けた会話例と質問のコツ\r
date: 2026-09-21\r
category: 初めての方へ\r
excerpt: 「初対面の人と会話が続くか心配」という女性向けに、街コンで使いやすい最初の一言・話題に迷ったときの質問3つ・沈黙があっても大丈夫な理由をまとめました。面白い話の準備より、答えやすい質問を一つ。\r
thumbnail: /images/blog/2026-09-21-conversation-tips-women.jpg\r
---\r
\r
「街コンに参加してみたい。でも、初対面の人と会話が続くか心配」\r
\r
そんなときは、面白い話を用意するよりも、答えやすい質問を一つ選び、自分のことも少し伝えるところから始めてみてください。相手の返事を聞いて、気になった部分をもう一つ聞く。それだけでも、会話の入口になります。\r
\r
今回は、千葉・木更津で出会いを探している女性に向けて、初めての街コンや1人参加で使いやすい会話例をご紹介します。以下の会話は説明用の例であり、実際の参加者の発言ではありません。\r
\r
## 最初は、あいさつと短い自己紹介で十分\r
\r
席についてすぐに、相手の興味を引く話をしようとしなくても大丈夫です。\r
\r
「こんにちは。少し緊張していますが、よろしくお願いします」\r
\r
こんな一言から始められます。緊張を隠そうと頑張るより、今の気持ちを短く添える方が、自分にとって話しやすい場合もあります。\r
\r
自己紹介は、呼んでほしい名前と、休日の過ごし方などを一つ。長く説明しすぎず、相手も話せる余地を残してみましょう。\r
\r
## 話題に迷ったときの質問3つ\r
\r
### 1．「お休みの日は、出かけることと家で過ごすこと、どちらが多いですか？」\r
\r
「趣味は何ですか？」と聞かれても、はっきりした趣味が思いつかない人もいます。普段の過ごし方なら、特別な趣味がなくても答えられます。\r
\r
相手が「家で動画を見ています」と答えたら、「最近、何か面白かったものはありますか？」と続ける方法があります。知らない作品なら、知っているふりをせず「どんなところが好きですか？」と聞いてみてください。\r
\r
### 2．「好きな食べ物はありますか？」\r
\r
食べ物は、日常の話へ広げやすいテーマの一つです。\r
\r
「私も甘いものが好きです。ケーキと和菓子なら、どちらを選びますか？」など、自分の好みも添えると、お互いの話になります。\r
\r
木更津でのお店の話になったら、「このあたりで気になっているお店はありますか？」と聞くこともできます。相手が地元に詳しいとは限らないので、「まだ知らない」と言われたら、別の話題へ移って大丈夫です。\r
\r
### 3．「最近、ちょっと楽しみな予定はありますか？」\r
\r
旅行のような大きな予定に限りません。見たい映画、週末の買い物、家でゆっくりする時間など、身近なことでも十分です。\r
\r
「特にないですね」と返ってきたら、無理に答えを探してもらわず、「私は次の休みに○○をしようと思っています」と自分の話を少し添えてみましょう。\r
\r
## 質問を続けるより「返事を受け取る」を意識する\r
\r
質問をたくさん用意していても、答えを聞くたびに次の質問へ進むと、面接のように感じられることがあります。\r
\r
例えば、相手が「休みの日は散歩をしています」と答えた場合。\r
\r
「そうなんですね。私は歩いたあとにコーヒーを飲むのが好きです。散歩は、行き先を決める方ですか？」\r
\r
このように、相手の返事に触れ、自分のことを短く伝えてから聞くと、一つの話題を共有できます。毎回この順番を守る必要はありません。会話をつなぐための選択肢として覚えておくくらいで大丈夫です。\r
\r
## 仕事や婚活の話は、相手の話しやすさも大切に\r
\r
仕事について聞くなら、最初から勤務先や収入を詳しく尋ねるより、「どんなお仕事をされていますか？」など、答える範囲を相手が選べる聞き方があります。\r
\r
会社員、看護師、保育士など、職業名だけで生活や性格を決めつけないようにしましょう。「忙しいお仕事ですよね」と先回りするより、相手が話してくれた内容を聞くことが大切です。\r
\r
婚活への考え方も同じです。20代・30代・40代という年代だけで、結婚を望む時期は分かりません。自分が大切にしたいことは、会話が落ち着いたところで少しずつ伝えてみてください。過去の恋愛や詳しい個人情報など、話したくないことには答えなくて構いません。\r
\r
## 沈黙があっても、1人で盛り上げなくて大丈夫\r
\r
飲み物を口にしたり、次の言葉を考えたりして、会話が途切れることはあります。少し静かになっただけで、失敗だったと判断しなくて大丈夫です。\r
\r
「少し緊張して、言葉が出てこなくなりました」と伝える方法もあります。相手も話題を出してくれるか、自分の話を聞いてくれるかに目を向けてみてください。\r
\r
会話は2人で作るものです。無理に合わせ続けず、自分が落ち着いて話せる相手かどうかを知る時間として考えてみましょう。\r
\r
## 木更津での出会いを考えたら、まずは当日の流れを確認\r
\r
1人参加で会話が不安な方は、申し込み前に「どのような形で話す時間がありますか？」と聞いてみてください。進行が分かると、当日を想像しやすくなります。\r
\r
木更津街コンの最新の開催情報は、[公式サイト](https://kazusacon.com/)でご確認いただけます。申込は公式LINEへ。事前の相談はInstagramのDMや、公式サイト掲載のメール窓口からも受け付けています。\r
\r
**「初めての1人参加を考えています。当日の会話の流れを知りたいです」**\r
\r
お問い合わせは、そんな一言からで大丈夫です。話し上手になる準備より、相手を少し知ってみようという気持ちで、参加を検討してみてください。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
執筆：木更津街コン運営\r
`,ma=`---\r
title: 20代女性で出会いがないと感じたら｜職場と家の往復から一歩広げる方法\r
date: 2026-09-22\r
category: コラム\r
excerpt: 「仕事を始めてから出会いがない」と感じる20代女性へ。理由を整理して負担を一つ減らす、職場以外の場を選ぶ、地元の会いやすさを活かす。毎週予定を詰めなくても、人と会う場所を一つ増やすところから。\r
thumbnail: /images/blog/2026-09-22-no-encounters-20s-women.jpg\r
---\r
\r
「仕事を始めてから、新しい出会いがほとんどない」\r
\r
学生時代の友人とは予定が合いにくくなり、平日は職場と家の往復。休日は疲れてゆっくりしているうちに終わってしまう。20代で恋人がほしいと思っていても、自然に知り合う機会が少ないと感じる女性はいるでしょう。\r
\r
出会いがないと感じたときに必要なのは、毎週予定を詰め込むことではありません。今の生活を無理に変えず、自分が続けられる範囲で、人と会う場所を一つ増やすことです。\r
\r
この記事では、千葉・木更津周辺で恋活や婚活を考えている20代女性に向けて、出会い方を見直すポイントを紹介します。\r
\r
## 「出会いがない」の中身を整理してみる\r
\r
まず、出会いが少ない理由を具体的に考えてみましょう。\r
\r
- 職場に同年代や独身の人が少ない\r
- 仕事関係の人とは恋愛を分けたい\r
- 友人からの紹介が減った\r
- マッチングアプリのやり取りが続かない\r
- 休日に遠くまで出かける余裕がない\r
\r
理由によって、合う方法は変わります。職場恋愛を避けたいなら、仕事以外の場所を選ぶ。メッセージのやり取りが負担なら、直接話せる場を検討する。遠出が難しいなら、木更津・君津・袖ヶ浦・市原など、生活圏から参加しやすい場所を探す方法があります。\r
\r
焦って多くのサービスへ登録するより、自分が負担に感じている部分を一つ減らす方が、出会いを続けやすくなります。\r
\r
## 20代の出会いは、職場だけに限定しなくていい\r
\r
会社員やOLとして働き始めると、平日に会う人が職場関係者に偏りやすくなります。しかし、出会いのために勤務先の人間関係を変える必要はありません。\r
\r
習い事、友人の集まり、地域のイベント、街コンなど、仕事と切り離された場所を選べます。それぞれに特徴があり、どれか一つが全員に合うわけではありません。\r
\r
共通の趣味からゆっくり関係を作りたい人は、継続型の活動が合うかもしれません。短時間で複数の人と直接話して、自分との相性を考えたい人にとっては、街コンも選択肢になります。\r
\r
大切なのは「参加すれば必ず恋人ができる」と期待しすぎないこと。まずは普段会わない人と話し、自分がどんな人と心地よく過ごせるのかを知る機会として考えてみましょう。\r
\r
## 恋活と婚活、今すぐ決めきれなくても大丈夫\r
\r
20代では、「恋人はほしいけれど、結婚時期までは決めていない」「将来は結婚したいが、まず相手を知りたい」という方もいます。\r
\r
恋活と婚活を完全に分けるのが難しいときは、今の希望を言葉にしてみてください。\r
\r
例えば、「まずは自然に会話できる相手と知り合いたい」「交際するなら将来について話せる人がいい」などです。相手にも相手の考えがあります。初対面ですぐに結論を求めず、少しずつ確かめていきましょう。\r
\r
年齢、職業、勤務先だけで、結婚への真剣さや人柄を判断することはできません。上場企業の会社員かどうかといった条件だけでなく、話を聞く姿勢、休日の過ごし方、生活への考え方にも目を向けてみてください。\r
\r
## 地元の出会いには「会いやすさ」というメリットがある\r
\r
木更津周辺で生活している方にとって、地元や近隣エリアの出会いは、交際後の予定を考えやすい場合があります。\r
\r
仕事終わりや休日に会う場合、移動時間は関係を続けるうえで無視できません。君津、袖ヶ浦、市原、南房総などから参加を考えるときは、イベント当日の移動だけでなく、今後会うとしたら無理のない距離かも考えてみましょう。\r
\r
ただし、イベント名だけで参加者の居住地を判断することはできません。居住地や行動範囲は、会話の中でお互いが無理のない範囲で確認してください。自宅の詳しい場所など、初対面で伝えたくない情報を話す必要はありません。\r
\r
## 1人参加が不安なら、申し込み前に流れを確認する\r
\r
友人と予定を合わせようとして、参加の機会を逃してしまうこともあります。1人で参加する場合は、受付後の案内、会話の進み方、困ったときの相談先を事前に確認すると、当日を想像しやすくなります。\r
\r
「初めて1人で参加を検討しています。当日の流れを教えてください」\r
\r
このように具体的に問い合わせてみましょう。参加者の年代や募集条件が気になる場合も、最新情報を運営へ確認してください。\r
\r
## 小さな一歩を、無理なく選ぶ\r
\r
出会いを増やすために、毎週知らない場所へ行く必要はありません。\r
\r
まずは開催情報を見る。気になることを問い合わせる。自分に合いそうな回があれば参加を検討する。一度参加して疲れたら、次は少し休む。そのくらいのペースでも十分です。\r
\r
木更津街コンの最新情報は、[公式サイト](https://kazusacon.com/)でご確認いただけます。申込は公式LINEへ。1人参加や当日の流れに関する相談は、InstagramのDMや公式サイト掲載のメール窓口からも受け付けています。\r
\r
職場と家の往復に、普段とは違う会話の時間を一つ加えてみる。新しい出会いは、そんな小さな行動から始まるかもしれません。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
執筆：木更津街コン運営\r
`,ha=`---\r
title: 30代女性の婚活は何から始める？木更津で出会いを探す前に整理したいこと\r
date: 2026-09-23\r
category: コラム\r
excerpt: 「結婚は考えているけれど、何から始めればいいか分からない」30代女性へ。自分の希望を三つの欄に分けて整理する、何を確かめたいかで出会い方を選ぶ、申込前に確認したいこと。一度に全部決めなくて大丈夫です。\r
thumbnail: /images/blog/2026-09-23-konkatsu-30s-women.jpg\r
---\r
\r
「結婚は考えているけれど、何から始めればいいのか分からない」。30代になって、そんな気持ちで婚活を調べている女性もいるのではないでしょうか。\r
\r
最初に取り組みたいのは、予定をたくさん埋めることよりも、①自分が望む暮らしを整理する、②出会い方を選ぶ、③気になる点を一つ確認する、という三つの準備です。\r
\r
千葉・木更津で出会いを探す方に向けて、街コンへの参加も選択肢に入れながら、無理なく始めるための考え方をご紹介します。\r
\r
## まずは「周りの予定」と「自分の希望」を分ける\r
\r
友人の結婚報告や家族の言葉をきっかけに、急に焦りを感じることもあるかもしれません。ただ、その気持ちだけで活動を増やすと、自分がどんな人と過ごしたいのかが後回しになりがちです。\r
\r
「今すぐ結婚に向けて動きたい」「まずは将来を話せる相手に出会いたい」。どちらも、自分の希望として整理してよいものです。30代という年齢だけで、全員が同じペースを選ぶ必要はありません。\r
\r
まだ結婚への気持ちが定まっていないなら、そのことも含めて考えるところから始めましょう。\r
\r
## 希望条件は、三つの欄に分けて書いてみる\r
\r
頭の中だけで考えるより、紙やスマートフォンに短く書くと、優先したいことを見比べられます。\r
\r
### 1．今の暮らしで大切にしたいこと\r
\r
例えば、「結婚後も仕事を続けたい」「木更津周辺で暮らしたい」「一人で休む時間も大切にしたい」。相手の条件を並べる前に、自分の生活で守りたいものを言葉にしてみます。\r
\r
### 2．相手と相談して決めたいこと\r
\r
休日の過ごし方、家事の分担、連絡の頻度、将来住む場所などです。最初から答えが一致していなくても、互いの希望を聞きながら話し合えるかを確かめたい項目として分けておきましょう。\r
\r
### 3．会ってから考えてもよいこと\r
\r
趣味が同じか、服装が好みかなど、自分にとって優先度が高くない項目です。大切な条件を無理に手放す必要はありませんが、すべてを同じ重さで判断しなくてもよいでしょう。\r
\r
職業や年収が気になる場合も、「生活を安定させたい」「休日を合わせたい」など、その背景にある希望まで考えると、相手に聞きたいことが具体的になります。\r
\r
## 出会い方は「何を確かめたいか」で選ぶ\r
\r
婚活の方法を選ぶときは、有名かどうかだけでなく、自分が相手を知りやすい進め方かを考えてみてください。\r
\r
- まず文章でやり取りしたいなら、プロフィールやメッセージから始まる方法を検討する。\r
- 信頼する人を通じて知り合いたいなら、紹介をお願いできるか考える。\r
- 表情や声の調子を含めて知りたいなら、街コンなど直接会話する機会を検討する。\r
\r
街コンは、短い時間の中で話してみて、もう少し知りたいと思えるかを考える入口になります。一方で、一度の会話だけで結婚観や人柄のすべてが分かるわけではありません。\r
\r
「参加すれば必ず相手が見つかる」と期待を背負いすぎず、自分に合う出会い方かを確かめる気持ちも大切です。\r
\r
## 30代女性が街コンの申込前に確認したいこと\r
\r
気になる開催情報を見つけたら、対象年齢、参加条件、料金、キャンセル規定、会場、開始・終了予定時刻を確認しましょう。独身者向けかどうかも含め、参加条件は各回の案内で確かめてください。\r
\r
募集対象の年齢と、実際に申し込んでいる人の年齢構成は別です。「同年代と必ず会える」とは決めつけず、知りたいことがあれば運営に質問しましょう。参加者の個人情報など、案内できない内容もあります。\r
\r
1人参加を考えている方は、当日の会話の進め方や困ったときの相談先も、申込前に聞いておくと準備しやすくなります。\r
\r
## 結婚への気持ちは、相手を試す質問にしなくていい\r
\r
将来を考えられる出会いを望むなら、その気持ちを隠す必要はありません。ただ、初対面で一度にすべてを確認しようとすると、自分も相手も落ち着いて話しにくくなります。\r
\r
例えば、「私は、将来のことも話せる方と知り合えたらと思っています」と、自分の考えから伝える方法があります。これは会話例であり、実際の参加者の発言ではありません。\r
\r
その後のデートなどで、仕事や暮らしの希望を少しずつ共有していきましょう。相手の答えだけでなく、こちらの考えも尊重してくれるかに目を向けてみてください。\r
\r
## 最初の一歩は、問い合わせ一通でも大丈夫\r
\r
今日は希望を三つ書く。次に開催情報を見る。分からない点を一つ聞く。準備を小さく分ければ、一度にすべて決めなくても進められます。\r
\r
木更津街コンが気になった方は、まず[公式サイトの開催情報](https://kazusacon.com/)をご確認ください。申込は公式LINE、事前の相談はInstagramのDMまたは公式サイト掲載のメール窓口へ。\r
\r
「30代で初めての参加を考えています。対象年齢と当日の流れを教えてください」といったお問い合わせからで大丈夫です。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
`,ga=`---\r
title: シフト勤務でも恋活はできる？木更津で出会いを探す女性の予定の合わせ方\r
date: 2026-09-24\r
category: コラム\r
excerpt: 「土日は仕事」「休みが合わない」シフト勤務の女性へ。人に会える日の分け方、申込前に確認したいキャンセル規定、休みの伝え方、短い時間からのデート。休みをすべて予定で埋めなくて大丈夫です。\r
thumbnail: /images/blog/2026-09-24-shift-work-dating.jpg\r
---\r
\r
「街コンが気になるけれど、土日は仕事」「いいなと思う人がいても、休みが合わない」。看護師や介護士、接客業など、シフト勤務で働く女性にとって、出会いの予定を組むこと自体が悩みになる場合があります。\r
\r
シフト勤務で恋活や婚活を始めるなら、休みをすべて予定で埋めるより、勤務が決まる時期を伝え、会える時間帯を具体的にし、休息も残しておくことが大切です。千葉・木更津で出会いを探す方に向けて、参加前の準備から、その後のデートまでの考え方をご紹介します。\r
\r
## 1．「休みの日」と「人に会える日」を分けて考える\r
\r
カレンダー上は休日でも、連勤の後は家で過ごしたかったり、生活の用事をまとめて済ませたかったりするものです。「空いているから参加しなければ」と考える必要はありません。\r
\r
まずは予定を、休む時間、家事や用事の時間、人と会えそうな時間に分けてみましょう。夜勤がある方も、夜勤明けを最初から恋活の予定で埋めず、自分が無理なく出かけられる日を選んでください。\r
\r
新しい出会いのために使う時間は、自分で決めてよいものです。今月は開催情報を見るだけ、次の勤務表が出たら一回検討する、と小さく区切る方法もあります。\r
\r
## 2．街コンの申込前に、勤務と移動の両方を確認する\r
\r
気になる街コンを見つけたら、開催日だけでなく、受付時刻、終了予定時刻、会場までの移動時間も確認しましょう。木更津周辺に住んでいても、勤務先から向かう場合と自宅から向かう場合では、必要な時間が変わります。\r
\r
特に勤務表がまだ出ていないときは、次の点を先に確認しておくと判断しやすくなります。\r
\r
- 申込締切はいつか\r
- 申込後のキャンセル・変更には、どのような規定があるか\r
- 遅刻や途中退席について、事前に相談が必要か\r
\r
「仕事の都合なら無料で取り消せる」「遅れても参加できる」とは限りません。各回の案内を確認し、不明点は申し込む前に運営へお問い合わせください。\r
\r
友人と休みが合わず1人参加を検討する場合も、参加条件や当日の流れを先に聞いておくと、自分に合う機会かを考えられます。\r
\r
## 3．休みの説明には「次に分かる時期」を添える\r
\r
出会った相手と予定を合わせるとき、「シフト制なので、まだ分かりません」だけでは、相手もいつ誘えばよいか迷うかもしれません。\r
\r
そこで、勤務が決まる時期や、予定を相談できるタイミングを一言添えてみましょう。例えば、次のような伝え方があります。\r
\r
> 「来月の休みは月末ごろに分かります。分かったら、会えそうな日をこちらから連絡してもいいですか？」\r
\r
これは伝え方の例です。実際の勤務表が出る時期に合わせて使ってください。確定した予定だけを共有すればよく、勤務表全体や詳しい勤務先を見せる必要はありません。\r
\r
相手が土日休みの会社員でも、曜日だけで合う・合わないを決めず、お互いに調整できる時間があるかを相談してみましょう。同じシフト勤務同士でも、必ず休みが重なるわけではありません。\r
\r
## 4．最初のデートは、短い時間から相談してもよい\r
\r
「一日空けられないから会えない」と考えず、無理のない範囲で短い予定を提案する方法もあります。\r
\r
例えば、「今度の休みは午後に用事があるので、午前中に一時間くらいお茶しませんか」と、会える時間と終わりの目安を一緒に伝えてみてください。\r
\r
木更津で会うなら、お互いが移動しやすい場所かどうかも大切です。最初は人目のある場所で待ち合わせ、帰宅後や翌日の予定まで考えて決めましょう。特定のお店を選ぶ際は、営業時間や定休日も改めて確認してください。\r
\r
## 5．返信の速さより、お互いの生活を尊重できるか\r
\r
勤務中にスマートフォンを確認できない、帰宅後はすぐに休みたい。そんな日もあるでしょう。毎回すぐに返信しようと頑張りすぎず、「仕事の日は返信が夜になります」など、自分の普段のペースを伝える方法があります。\r
\r
相手の返信が遅い日にも、仕事や生活の事情があるかもしれません。会える回数や返信の速さだけで気持ちを判断せず、約束について相談できるか、お互いの都合を大切にできるかを見ていきましょう。\r
\r
一方だけが毎回無理をして合わせる必要はありません。予定が合わないことが続くなら、続けられる頻度かどうかも率直に話してみてください。\r
\r
## シフトが決まる前でも、まずは開催情報の確認から\r
\r
仕事を大切にしながら出会いも探したい。その気持ちに合う進め方は、一人ひとり違います。\r
\r
木更津街コンが気になった方は、[公式サイトの開催情報](https://kazusacon.com/)をご確認ください。申込は公式LINEへ。参加前の相談は、InstagramのDMまたは公式サイト掲載のメール窓口でも受け付けています。\r
\r
「シフト勤務で参加を検討しています。申込締切とキャンセル規定を教えてください」といったお問い合わせからで大丈夫です。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
`,_a=`---\r
title: 街コン後のLINE、女性から何を送る？最初のメッセージ例とデートへのつなげ方\r
date: 2026-09-25\r
category: コラム\r
excerpt: 街コンで連絡先を交換したあと、女性から何を送る？最初のLINEの組み立て方（誰から・お礼・共通の話題）、送るタイミング、デートの誘い方、返信がないときの考え方を例文つきでまとめました。\r
thumbnail: /images/blog/2026-09-25-first-line-message.jpg\r
---\r
\r
街コンで気になる人と連絡先を交換したものの、「女性から送ってもいいの？」「最初のLINEは何と書けばいい？」と迷うことはありませんか。\r
\r
最初のメッセージは、会場で名乗った名前、お礼、実際に話した話題を短く添える形から始められます。性別で送る順番を決める必要はありません。大切なのは、相手の返信を急かさず、自分の言葉で伝えることです。\r
\r
千葉・木更津で街コンや婚活イベントへの参加を考えている女性にも役立つよう、出会った後のやり取りを具体例とともに紹介します。以下の例文は説明用に作成したもので、参加者の実際の発言や体験談ではありません。\r
\r
## 最初のLINEは「誰から・お礼・共通の話題」で考える\r
\r
表示名だけでは、会場で話した誰なのか分からない場合があります。まずは、当日名乗った名前と、会話の手がかりを添えてみてください。\r
\r
> 今日はありがとうございました。カフェの話をした〇〇です。おすすめのお店を教えてもらえてうれしかったです！\r
\r
本当に話した内容を一つ入れれば十分です。共通の趣味がなかった場合も、無理に合わせたり、知っているふりをしたりする必要はありません。\r
\r
「お話しできて楽しかったです」と感じたことを短く伝えるだけでも、お礼になります。最初から長い自己紹介や質問の一覧を送らず、相手が読みやすい量にまとめましょう。\r
\r
## いつ送る？当日中に送れなくても焦らなくていい\r
\r
お礼を伝えたいなら、帰宅して落ち着いたときや翌日など、自分が無理なく書けるタイミングを選ぶ方法があります。深夜になった場合は、翌日に回してもよいでしょう。\r
\r
「何時間以内なら好印象」「女性は待ったほうがよい」といった決まった正解があるわけではありません。わざと返信を遅らせるなどの駆け引きより、普段の生活に合うペースを大切にしてください。\r
\r
少し日が空いた場合は、「先日の街コンでお話しした〇〇です」と、いつ会った相手かを補えば伝わりやすくなります。ただし、連絡先交換は、その後の返信や交際を約束するものではありません。\r
\r
## 会話を続けたいときは、質問を一つだけ添える\r
\r
相手から返事があり、もう少し話したいと感じたら、会場で出た話題を広げてみましょう。\r
\r
> 教えてもらったカフェ、気になっています。よく注文するメニューはありますか？\r
\r
これは、実際にカフェの話をした場合の例です。映画や休日の過ごし方など、二人の間で出た話題に置き換えてください。\r
\r
質問を何個も重ねると、答える負担が大きくなることもあります。相手の返答を読んで、自分の感想も少し添える。質問する側と答える側が固定されないやり取りを意識してみましょう。\r
\r
## デートに誘うなら、内容と時間の目安を具体的に\r
\r
やり取りをしていて、もう一度会って話したいと思ったら、女性から誘っても構いません。ただし、返信が来たことだけで相手も同じ気持ちだと決めつけないようにしましょう。\r
\r
> もう少しお話ししてみたいです。よければ今度、木更津で一時間くらいお茶しませんか？難しければ気にしないでくださいね。\r
\r
相手が前向きなら、候補日を相談していきます。最初は人目のある場所を選び、集合場所や帰る時間も自分で確認しましょう。初回から自宅や車内など、二人きりになる場所を選ぶ必要はありません。\r
\r
誘いを断られたり、返答が曖昧なままだったりする場合は、何度も日程を迫らず、相手の意思を尊重してください。\r
\r
## 返信がないときは、理由を一つに決めつけない\r
\r
仕事で忙しい、返事を考えている、やり取りを続ける気持ちがないなど、返信がない理由は外からは分かりません。既読かどうかだけで相手の気持ちを断定したり、自分を責めたりしなくて大丈夫です。\r
\r
返事がない間に、質問やスタンプを続けて送るのは控えましょう。「どうして返してくれないの？」と理由を求めるより、一度やり取りから離れて、自分の時間を過ごす選択もあります。\r
\r
反対に、自分が続けたいと思えなかったときも、無理にデートを約束する必要はありません。断る場合は、「お誘いありがとうございます。今回は見送らせてください」など、期待を持たせない言葉で伝える方法があります。\r
\r
## 連絡先交換のルールは、参加前に確認を\r
\r
街コンごとに、連絡先交換の方法やタイミングは異なります。参加前には、当日の案内を確認してください。交換したくないときは断ってよく、交換後も詳しい住所や勤務先などを急いで伝える必要はありません。\r
\r
木更津街コンへの参加を検討している方は、[公式サイトで開催情報](https://kazusacon.com/)をご確認ください。申込は公式LINEへ。InstagramのDMや公式サイト掲載のメール窓口では、参加前の相談を受け付けています。\r
\r
「初めて参加を考えています。連絡先交換はどのような流れですか？」といった質問からで大丈夫です。出会いの場でも、その後のやり取りでも、自分と相手の両方が無理なく過ごせることを大切にしましょう。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
`,va=`---\r
title: 40代女性の出会いは遅くない｜木更津の街コンを選ぶ前に考えたいこと\r
date: 2026-09-27\r
category: コラム\r
excerpt: 「40代から出会いを探すのは遅い？」と迷う女性へ。年齢より先に整理したい希望、参加条件の確認の仕方、若く見せようとしなくていい理由、会話で「今とこれから」を話すこと。年齢だけで可能性を決めなくて大丈夫です。\r
thumbnail: /images/blog/2026-09-27-40s-women-encounters.jpg\r
---\r
\r
「40代から出会いを探しても遅いのでは」「街コンは若い人ばかりなのでは」。恋活や婚活を始めたい気持ちはあっても、年齢が気になり、一歩を止めてしまう女性もいるのではないでしょうか。\r
\r
結論から言えば、出会いを求めることに一律の期限はありません。ただし、どの街コンにも参加できるわけではないため、募集対象や参加条件を確認し、自分が求める関係を整理してから選ぶことが大切です。\r
\r
この記事では、千葉・木更津で新しい出会いを考える40代女性に向けて、参加前の考え方と当日の会話のヒントを紹介します。\r
\r
## 40代の恋活・婚活で、年齢以上に整理したいこと\r
\r
20代や30代の頃と比べ、仕事、家族、住まい、休日の過ごし方など、すでに大切にしている生活がある方も多いでしょう。だからこそ、相手の条件を並べる前に、今後どのような関係を築きたいかを考えてみてください。\r
\r
例えば、次のような希望です。\r
\r
- まずは一緒に食事やデートを楽しめる相手と出会いたい\r
- 結婚も視野に入れて、将来について話せる相手を探したい\r
- 仕事や一人の時間も大切にしながら関係を育てたい\r
\r
どれか一つに急いで決める必要はありません。「まだ分からない」という状態も、自分の現在地です。ただし、結婚を望む時期など譲れない希望がある場合は、相手に合わせて曖昧にしすぎないことも大切です。\r
\r
## 「40代だから」ではなく、参加条件を確認する\r
\r
街コンを探していると、写真や言葉の雰囲気だけで「自分は浮くかもしれない」と感じることがあります。しかし、参加できるかを判断する基準は、印象ではなく各回に記載された対象年齢や条件です。\r
\r
募集上は40代を含んでいても、実際に申し込んでいる人の年齢構成や人数を断定することはできません。年齢別の参加状況が気になる場合は、運営に問い合わせてください。ただし、個人が特定される内容など、案内できない情報もあります。\r
\r
また、「40代限定」「大人向け」と書かれていても、独身者向けか、恋活と婚活のどちらを想定した企画かなどは別に確認が必要です。申込方法、料金、キャンセル規定、会場、受付時間とあわせて、公式の開催案内を読みましょう。\r
\r
## 若く見せるより、清潔感と自分らしさを大切に\r
\r
初めての街コンでは、「若く見える服を選ばなければ」と考えるかもしれません。しかし、年齢を隠すような服装にする必要はありません。\r
\r
会場の雰囲気や開催時間に合い、自分が落ち着いて過ごせる服を基本にしましょう。汚れやしわが目立たないか、靴が歩きやすいか、座ったときに窮屈ではないかも確認します。\r
\r
メイクや髪型も、普段の自分から大きく変えるより、顔色が明るく見える色や、崩れにくさを意識する方法があります。大切なのは、見た目だけに注意を使い切らず、相手との会話に気持ちを向けられることです。\r
\r
## 会話では、過去の評価より「今とこれから」を話す\r
\r
40代になると、これまでの交際や結婚について聞かれることがあるかもしれません。答えたくない内容まで、初対面で詳しく話す必要はありません。\r
\r
「今は、休日を一緒に楽しめる方と知り合えたらと思っています」など、自分が現在望んでいることから伝える方法があります。これは会話例であり、実際の参加者の発言ではありません。\r
\r
相手にも、休日の過ごし方、好きな食事、最近楽しかったことなど、今の暮らしが見える質問をしてみましょう。年収、会社名、結婚歴などを一度に確認するより、会話の中で互いの価値観を少しずつ知ることができます。\r
\r
相手の職業が会社員、サラリーマン、看護師など何であっても、肩書だけで人柄や生活の相性は分かりません。働き方や休日について聞く場合も、答えを評価するのではなく、お互いの生活を知る気持ちを持ちたいところです。\r
\r
## その日に結論を出さなくてもいい\r
\r
街コンに参加したからといって、短い会話だけで将来の相手を決める必要はありません。「もう少し話してみたい」「一緒にいると落ち着けそう」と感じたら、次のデートを考えるきっかけになります。\r
\r
反対に、話してみて違和感があった場合は、無理に連絡先を交換したり、次の約束をしたりする必要はありません。選ばれることだけを意識せず、自分も相手を知る側であることを忘れないでください。\r
\r
1人参加を考えている方は、当日の進行や会話の形式も事前に確認しておくと、自分に合う場か判断しやすくなります。\r
\r
## 小さな一歩を、自分のタイミングで\r
\r
出会いを探したいと思ったとき、最初にすることは申込みでなくても構いません。希望を書き出す、開催情報を見る、分からないことを一つ問い合わせる。そこから始められます。\r
\r
木更津街コンが気になった方は、まず[公式サイト](https://kazusacon.com/)で最新の開催情報をご確認ください。参加方法の確認や事前相談は、InstagramのDMまたは公式サイト掲載のメール窓口へお問い合わせください。\r
\r
「40代で初めて参加を考えています。対象年齢と当日の流れを教えてください」といった質問からで大丈夫です。\r
\r
年齢だけで可能性を決めるのではなく、これからどんな時間を誰かと過ごしたいか。その気持ちを大切に、新しい出会いを考えてみてください。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
`,ya=`---\r
title: 街コンの申込前に確認したい5つのこと｜木更津で初めて参加する女性へ\r
date: 2026-09-28\r
category: 初めての方へ\r
excerpt: 初めて街コンに参加する女性へ。対象年齢、1人参加の可否、料金、キャンセル規定、当日の流れなど、申込前の確認事項を整理。千葉・木更津で出会いを探す方に、問い合わせ文例も紹介します。\r
thumbnail: /images/blog/2026-09-28-before-you-apply.jpg\r
---\r
\r
街コンが気になっていても、「申し込む前に、何を聞いておけばいいんだろう」と迷うことはありませんか。料金や対象年齢は見つかっても、当日の過ごし方までは想像できず、申込画面を閉じてしまう。初めてなら、そんな戸惑いがあっても自然です。\r
\r
申込前に確認したいのは、参加条件、総額、変更・キャンセルの扱い、当日の流れ、申込完了までの手順の5つです。案内で分かる内容を確認し、残った疑問を問い合わせると、自分に合うイベントか判断しやすくなります。\r
\r
千葉・木更津で恋活や婚活のきっかけを探している女性に向けて、確認のポイントと、そのまま使える相談文をまとめました。\r
\r
## 1．自分が参加条件に合っているか\r
\r
最初に、希望する開催回の対象年齢や参加条件を確認しましょう。同じ街コンでも、開催回によって条件が異なる場合があります。以前見た案内や別の日の投稿だけで判断せず、参加したい回の情報を見ることが大切です。\r
\r
1人参加を考えている方は、その回で一人でも申し込めるかも確認しておくとよいでしょう。友人と参加する場合は、それぞれの申込が必要か、同じテーブルを希望できるかなど、気になる点を整理します。\r
\r
なお、募集の対象年齢と、実際に参加する方の年齢構成は別の情報です。対象が広いからといって、自分と同年代の人が必ず参加するとは限りません。気になる場合は、案内できる範囲を運営に尋ねてください。\r
\r
## 2．参加費に何が含まれるか\r
\r
金額だけでなく、その参加費に含まれる内容も確認しましょう。飲食代の扱い、別途必要な費用、支払方法、支払期限が分かれば、当日の準備ができます。\r
\r
例えば、「参加費には飲食代が含まれますか。ほかに必要な費用はありますか」と聞くと、知りたい内容を伝えやすくなります。\r
\r
会場までの交通費も含めて、無理なく参加できるか考えてみてください。恋活や婚活を続けるうえでは、一度の出会いに使う予算を自分で決めておくことも役立ちます。\r
\r
## 3．予定が変わったときの連絡方法と規定\r
\r
仕事や体調などで、予定どおりに参加できなくなる可能性は誰にでもあります。申込を確定する前に、キャンセルの期限、料金が発生する条件、連絡先を確認しておきましょう。\r
\r
申込後の変更ができるか、開催中止の場合はどう案内されるかも、必要に応じて尋ねてください。「事情を伝えれば無料になるだろう」と想像せず、規定を読んでから決めることが大切です。\r
\r
案内が見つからない場合の聞き方は、「申込前に、キャンセル規定を確認したいです」で十分です。内容を理解したうえで参加を選ぶための質問なので、遠慮しすぎなくて大丈夫です。\r
\r
## 4．当日の流れと、困ったときの相談先\r
\r
初めての街コンでは、会話そのものより「いつ、どこへ行き、どう過ごすのか」が分からないことが不安につながる場合もあります。\r
\r
受付時間と開始時間、終了予定、会場の場所に加え、着席か立食か、席替えなどがあるかを確認すると、当日のイメージを持ちやすくなります。必要な持ち物や書類についても、主催者の案内に従いましょう。\r
\r
また、会場で困ったとき、誰に声をかければよいかを把握しておくと安心材料になります。食事への配慮などが必要な方は、対応できるかを事前に相談してください。希望を伝えることと、対応が確約されることは別なので、返答を確認してから申し込みましょう。\r
\r
## 5．問い合わせと申込完了の違い\r
\r
質問のメッセージを送っただけで、席が確保されるとは限りません。必要事項の送信や支払いなど、どの時点で申込が完了するかを確認しておくと、行き違いを防ぎやすくなります。\r
\r
名前や連絡先などの情報は、主催者が案内する正式な窓口で送ってください。SNSの公開コメント欄に電話番号などを書く必要はありません。入力項目の目的や扱いが気になる場合は、その点も確認できます。\r
\r
申込後は、受付完了の案内や会場情報を、当日すぐ見られるようにしておくと便利です。\r
\r
## 問い合わせは、気になることを二つか三つから\r
\r
長い文章を用意する必要はありません。例えば、次のように伝えられます。\r
\r
> 初めて参加を検討しています。○月○日の開催について、1人参加は可能でしょうか。あわせて、当日の流れとキャンセル規定を教えていただけますか。\r
\r
これは問い合わせ文の例です。日付は公式案内を確認して入れ、すでに分かっている内容は省いてください。参加希望日が未定なら、そのことを添えて相談してもよいでしょう。\r
\r
分からないことを整理する時間も、出会いへの準備の一つです。木更津街コンが気になっている方は、まず開催情報を確認し、自分が納得して参加できるか考えてみてください。\r
\r
**[開催情報・申込案内を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。「初めてなので、申込前に確認したいことがあります」とお送りください。最新の申込方法は公式サイトの案内をご確認ください。\r
`,ba=`---\r
title: 街コン後の初デートはどこで何時間？木更津で会う約束の決め方\r
date: 2026-09-29\r
category: コラム\r
excerpt: 街コンで出会った人との初デートに迷う女性へ。場所・時間・予算の決め方、木更津周辺での待ち合わせ、希望を伝えるメッセージ例を紹介。無理なく二人で話せる約束を考えます。\r
thumbnail: /images/blog/2026-09-29-first-date-plan.jpg\r
---\r
\r
街コンで話した人から「今度、二人で会いませんか」と連絡が来た。うれしい気持ちはあるけれど、どこへ行けばよいのか、どのくらい一緒に過ごせばよいのか迷うこともあるでしょう。\r
\r
初デートは、お互いが行きやすい場所で、無理のない時間と予算を相談するところから始めてみてください。例えば、人のいるカフェで1時間ほどお茶をする約束も一つの方法です。これは決まりではなく、まだ相手をよく知らない段階で予定を立てるための提案です。\r
\r
千葉・木更津で出会いを探す女性に向けて、街コンの後に二人で会うときの考え方と、具体的な伝え方を紹介します。\r
\r
## まず「何をするか」より、会う目的を考える\r
\r
初デートだからと、特別な場所や一日がかりのお出かけを用意する必要はありません。街コンでは時間が足りなかった話を、もう少し聞いてみたい。そのくらいの目的でもよいと思います。\r
\r
会話を楽しみたいなら、声が届きやすく、落ち着いて座れる場所が候補になります。相手の好みをまだ知らない場合は、「お茶とランチなら、どちらがよさそうですか」と聞くと、相談の入口を作れます。\r
\r
婚活を意識している方も、一度のデートですべてを判断しようとせず、まずは二人で話したときの居心地を確かめてみましょう。\r
\r
## 場所は、二人の移動手段から決める\r
\r
木更津周辺で会う場合も、電車で来るのか、車で来るのかによって便利な場所は変わります。君津や袖ヶ浦から向かう場合も含め、どちらか一人に移動の負担が偏らないか相談しましょう。\r
\r
電車なら駅からの行き方、車なら駐車場の有無や利用条件を確認します。店名が似ていることもあるため、場所が決まったら店舗の公式ページや地図を共有しておくと行き違いを防ぎやすくなります。営業時間や定休日は、会う日を決める段階で確認してください。\r
\r
最初は人のいるお店で現地集合・現地解散にすると、自分の都合で移動しやすくなります。送迎を提案されても、希望に合わなければ「ありがとう。今回は直接お店に行きますね」と伝えて構いません。\r
\r
## 時間は「何時から何時ごろまで」を共有する\r
\r
開始時間だけ決めていると、「この後も一緒に過ごすのかな」と迷うことがあります。最初に終了の目安を共有しておけば、その後の予定も立てやすくなります。\r
\r
例えば、「土曜日の14時から、1時間くらいお茶しませんか」と提案してみましょう。ゆっくり食事をしたいなら、二人の予定に合わせて調整してください。長く会うほど気持ちが伝わるわけではありません。\r
\r
当日、話が弾んでも、予定どおりに帰って大丈夫です。「今日はありがとう。また続きのお話を聞きたいです」と伝えれば、次に会う楽しみを残すこともできます。延長する場合は、お互いに無理がないか確認しましょう。\r
\r
## 予算と食事の好みは、店を決める前に\r
\r
行きたいお店を見つけたら、メニューや価格を確認し、自分が気兼ねなく楽しめるか考えてみてください。相手が提案してくれた場所でも、予算が合わなければ別の候補を出して構いません。\r
\r
「今回は気軽にお茶ができるところだとうれしいです」と、希望する過ごし方を伝える方法もあります。食べられないものや苦手なものがある場合は、注文の直前ではなく、お店を選ぶときに共有すると相談しやすくなります。\r
\r
支払いをどちらかが全額負担すると決めつけず、自分の分を払える準備をしておきましょう。予算や支払いへの考え方も、少しずつ知っていく相手の一面です。\r
\r
## 自分の希望を添えて、約束を具体的にする\r
\r
「どこでも大丈夫」と答えたくなるときも、自分の希望を一つ添えると、相手が候補を考えやすくなります。次の文章は、誘い方の一例です。\r
\r
> この前お話しした休日の過ごし方について、もう少し聞いてみたいです。○日は、木更津駅周辺で1時間ほどお茶しませんか？ 私は14時ごろからだと都合がよいです。\r
\r
場所や時間は自分の予定に合わせて変えてください。提案された内容が合わないときは、「その日は難しいのですが、○日なら空いています」と、会いたい気持ちと日程の都合を分けて伝えられます。\r
\r
予定を相談する中で、自分の希望にも耳を傾けてくれるかを見てみましょう。気が進まなくなったときは、無理に約束を続ける必要はありません。\r
\r
## 出会いの次の一歩も、自分のペースで\r
\r
初デートの目標は、完璧な一日を作ることではなく、もう少し相手を知ること。場所、時間、予算を二人で相談できれば、当日は会話に気持ちを向けやすくなります。\r
\r
これから千葉・木更津で出会いのきっかけを探したい方は、木更津街コンの開催情報をご覧ください。\r
\r
**[開催情報・申込案内を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
街コンへの参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。「初めて参加を検討しています」とお送りください。最新の申込方法は公式サイトの案内をご確認ください。\r
`,xa=`---\r
title: お酒が飲めない女性も街コンに参加できる？木更津で出会いを探す前の確認ポイント\r
date: 2026-09-30\r
category: 初めての方へ\r
excerpt: お酒が飲めない・飲まない女性へ。街コンのソフトドリンクや料金の確認方法、お酒を勧められたときの伝え方、飲酒に頼らない会話の始め方を紹介。千葉・木更津で自分に合う出会いの場を考えます。\r
thumbnail: /images/blog/2026-09-30-no-alcohol.jpg\r
---\r
\r
街コンの案内に飲み放題と書かれていると、「お酒が飲めない自分は参加しにくいのかな」と迷うことはありませんか。飲めないわけではなくても、その日は飲みたくない、ソフトドリンクで過ごしたいという方もいるでしょう。\r
\r
参加できるかどうかは、希望する開催回の条件や飲み物の提供内容を確認して判断しましょう。「飲み放題」という言葉だけでは、選べるソフトドリンクや料金の扱いまでは分かりません。参加するために、無理に飲む必要はありません。\r
\r
千葉・木更津で出会いを探す女性に向けて、お酒を飲まない場合の確認ポイントと、当日の伝え方を紹介します。\r
\r
## 「飲めるか」と「参加したいか」は分けて考える\r
\r
街コンで知りたいのは、相手がどんな人で、どんな時間を一緒に過ごせそうかということ。自分はお酒を飲まなくても、人と話してみたいという気持ちは大切にしてよいと思います。\r
\r
ただし、お酒や特定のドリンクを楽しむことが中心の企画など、イベントによって過ごし方は異なります。タイトルや写真の雰囲気だけで判断せず、内容を読んで自分に合うか考えてみてください。\r
\r
「お酒は飲まずに参加したいです」と事前に伝え、参加条件と提供内容を確認してから決めると、当日の過ごし方を想像しやすくなります。\r
\r
## 申込前に確認したい飲み物と料金のこと\r
\r
最初に確認したいのは、ソフトドリンクを選べるか、どのような種類があるかです。甘い飲み物が苦手な方なら、お茶や水など希望する飲み物があるかも尋ねておくとよいでしょう。\r
\r
次に、飲み物が参加費に含まれるか、追加注文には別料金がかかるかを確認します。お酒を飲まない場合でも同じ参加費なのか、別の料金設定があるのかは、主催者の案内に従ってください。飲まないから必ず割引になるとは限りません。\r
\r
問い合わせるときは、例えば次のように伝えられます。\r
\r
> ○月○日の街コンへの参加を検討しています。お酒を飲まずに参加することは可能でしょうか。ソフトドリンクの種類と、参加費に含まれる範囲を教えてください。\r
\r
これは問い合わせ文の例です。日付は開催案内を確認して入れてください。必要な情報が案内に載っていれば、重ねて質問せず、分からない部分だけを尋ねれば大丈夫です。\r
\r
## お酒を勧められたときは、短く希望を伝える\r
\r
「一杯どうですか」と声をかけられたとき、断ると雰囲気を悪くしてしまうのでは、と心配になるかもしれません。でも、飲み物は自分で選んで構いません。\r
\r
「ありがとうございます。私はお茶にします」\r
\r
「お酒は飲まないので、ソフトドリンクで楽しみますね」\r
\r
このように、自分がどう過ごしたいかを短く伝える方法があります。飲まない理由を詳しく説明したり、相手に納得してもらうために個人的な事情を話したりする必要はありません。\r
\r
断っても繰り返し勧められて困った場合は、その場で一人で対応し続けず、運営スタッフに相談してください。参加前に、当日の相談先を確認しておくこともできます。\r
\r
## 飲み物の話から、普段の暮らしの話へ\r
\r
お酒の知識がなくても、会話の入口はあります。コーヒーや紅茶、好きな食べ物、休日の過ごし方など、自分が話しやすいことから始めてみましょう。\r
\r
例えば「普段、カフェには行きますか」「休日は外に出かけることが多いですか」と尋ね、自分のことも一言添えます。「私は散歩の途中でコーヒーを買うのが好きです」と伝えれば、身近な暮らしの話につながります。\r
\r
相手がお酒好きだったとしても、同じものを飲めるかだけで相性を決める必要はありません。こちらの選び方を尊重してくれるか、飲み物以外の話も楽しめるか。そのやり取りも、相手を知る材料になります。\r
\r
## 二人で会うときも、飲まない予定を提案できる\r
\r
街コンの後にデートへ誘われたときも、飲みに行く約束だけが選択肢ではありません。「ランチか、お茶ができたらうれしいです」と、自分の希望を伝えてみてください。\r
\r
木更津周辺で会うなら、お互いが行きやすい場所や時間帯を相談するところから始められます。飲酒の好みが違う場合も、二人とも無理なく過ごせる予定を一緒に考えられるかが大切です。\r
\r
## 気になることを確認してから、参加を選びましょう\r
\r
お酒が飲めないことを理由に、出会いの選択肢を最初からすべて閉じる必要はありません。まずは希望する街コンの内容を確認し、自分が楽しめそうかを考えてみてください。\r
\r
木更津街コンについても、開催回ごとの案内をご確認ください。飲み物の内容など、分からないことがあれば申込前にお問い合わせいただけます。\r
\r
**[開催情報・申込案内を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。**「お酒を飲まずに参加したいので、飲み物の内容を教えてください」**とお送りください。申込手順は最新の公式案内をご確認ください。\r
`,Sa=`---\r
title: 街コンの自己紹介で仕事はどう話す？女性向けの職業の伝え方と会話例\r
date: 2026-10-01\r
category: 初めての方へ\r
excerpt: 街コンで仕事の話をすると会話が止まる、勤務先まで聞かれるのが気になる女性へ。会社員・看護師・保育士などの自己紹介例と、休日の話につなげる方法を紹介。木更津で初めて出会いの場に参加する準備に。\r
thumbnail: /images/blog/2026-10-01-work-self-introduction.jpg\r
---\r
\r
「お仕事は何をされているんですか？」。街コンでそう聞かれたとき、職業を答えたところで会話が止まったり、どこまで詳しく話すべきか迷ったりすることはありませんか。\r
\r
仕事の自己紹介は、「大まかな仕事内容」に「普段の暮らしが伝わる一言」を添えると、次の話題を見つけやすくなります。参加者同士の会話では、会社名や勤務先の詳しい場所まで初対面で伝える必要はありません。\r
\r
千葉・木更津で出会いを探す女性に向けて、無理なく話せる自己紹介の組み立て方を紹介します。例文はすべて説明用で、実際の参加者の発言や参加実績を示すものではありません。\r
\r
## 職業名の後に、相手が想像できる一言を添える\r
\r
「会社員です」だけでも、質問への答えにはなっています。ただ、それだけでは相手が次に何を聞けばよいか迷う場合もあります。\r
\r
例えば、「会社員で、事務の仕事をしています。仕事ではパソコンを使う時間が長いので、休みの日は外を歩くのが好きです」と話してみる。職業に加えて、休日の過ごし方にも会話の入口ができます。\r
\r
詳しい業務説明を用意するより、仕事を知らない人にも伝わる言葉を選んでみましょう。専門用語を使った場合は、「簡単にいうと、こんな仕事です」と補足するくらいで十分です。\r
\r
## 職業ごとの自己紹介例は、自分に合う部分だけ使う\r
\r
次の例文は、職業から日常の話へつなげるためのものです。その職業の人がみんな同じ働き方や趣味を持つという意味ではありません。実際の自分に合うように変えてください。\r
\r
**会社員の例**\r
\r
「会社員で、営業の仕事をしています。最近は家で映画を見る時間が楽しみです。映画は見ますか？」\r
\r
**看護師の例**\r
\r
「看護師をしています。休みの日は、ゆっくり朝ごはんを作るのが好きです。普段は自炊されますか？」\r
\r
**保育士の例**\r
\r
「保育士をしています。仕事以外では音楽を聴くのが好きで、最近はライブにも行ってみたいと思っています」\r
\r
大切なのは、職業に期待されそうなイメージに合わせて話を作らないことです。「看護師だから優しく見せなければ」「保育士だから家庭的でいなければ」と考えず、自分が普段楽しんでいることを伝えてみてください。\r
\r
## 勤務先を聞かれたときは、話せる範囲を選んでいい\r
\r
会社名や施設名を尋ねられても、まだ伝えたくないなら、その気持ちを大事にして構いません。曖昧な情報を作るより、話す範囲を短く伝える方法があります。\r
\r
「詳しい勤務先は、もう少し仲良くなってからお話しできたらうれしいです。仕事は事務系です」\r
\r
「職場の場所はまだ控えていますが、通勤は電車です」\r
\r
言えることだけ答えたら、「お休みの日は何をすることが多いですか」と別の話題へ進めてもよいでしょう。相手にも、話したくないことがあるかもしれません。こちらが質問するときも、答えを急がせないことが大切です。\r
\r
なお、参加者同士への自己紹介と、運営への申込情報の提出は別です。申込に必要な項目や確認方法は、主催者の正式な案内をご確認ください。\r
\r
## 仕事の話を、面接のようにしないために\r
\r
仕事内容、勤務時間、役職と質問が続くと、説明する側も聞く側も緊張してしまう場合があります。質問を重ねる前に、相手の答えに反応し、自分のことも少し話してみましょう。\r
\r
例えば、相手が「平日が休みです」と答えたら、「私は土日休みが多いです。平日のお休みは、どんなふうに過ごしていますか」とつなげられます。\r
\r
婚活を考えるうえで働き方が気になる場合も、初対面ですべてを確認しようとせず、その日の会話と関係の深まり方に合わせて尋ねてみてください。肩書だけでなく、相手がこちらの話にも関心を持ってくれるかを見る時間にもなります。\r
\r
## 仕事以外の自己紹介も、一つ用意しておく\r
\r
仕事の話を長く続けたくない日もあるでしょう。そのときのために、好きな食べ物や最近楽しんだことを一つ考えておくと、話題を変えやすくなります。\r
\r
「仕事の話はこのくらいにして、休日の話を聞いてもいいですか？」と伝える方法もあります。立派な趣味や特別な経験でなくても構いません。「休みの日にパンを買いに行くのが楽しみです」という日常も、相手があなたを知るきっかけになります。\r
\r
初めての街コンや1人参加なら、職業と話題を一つずつ思い浮かべる程度の準備から始めてみましょう。文章を丸暗記せず、相手の反応を見ながら話せれば十分です。\r
\r
## 木更津で、仕事以外の自分も知ってもらう出会いへ\r
\r
仕事はあなたを知る入口の一つです。職業名だけで自分を説明しきろうとせず、暮らしや好きなことも少しずつ伝えてみてください。\r
\r
**[開催情報・申込案内はこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加を検討している方は、開催回ごとの案内をご確認ください。参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。**「初めて参加を考えています。自己紹介や会話は、どのような流れで進みますか？」**とお問い合わせいただけます。\r
`,Ca=`---\r
title: 街コンで連絡先交換を断ってもいい？女性が無理なく意思を伝える方法\r
date: 2026-10-02\r
category: 初めての方へ\r
excerpt: 街コンで連絡先交換を求められたとき、断ってもよいか迷う女性へ。交換する前に考えたいこと、角が立ちにくい断り方、交換後の対応を紹介。千葉・木更津で安心して出会いを探すための考え方です。\r
thumbnail: /images/blog/2026-10-02-declining-contact-exchange.jpg\r
---\r
\r
街コンで会話が終わるころ、「連絡先を交換しませんか」と聞かれることがあります。うれしい相手なら自然に応じられても、まだ迷っている相手や、交換したくない相手には、どう答えればよいか困ることもあるでしょう。\r
\r
結論からいうと、参加者同士の連絡先交換に応じるかどうかは、自分の意思で決めて構いません。参加したから、会話をしたから、相手に聞かれたからという理由で、必ず交換しなければならないものではありません。\r
\r
千葉・木更津で出会いを探している女性に向けて、交換する前の考え方と、無理のない伝え方を紹介します。\r
\r
## 「感じのよい人」と「連絡を続けたい人」は同じでなくていい\r
\r
楽しく話せた相手でも、二人で会いたいかはまだ分からない。会話中に嫌なことはなかったけれど、もう少し考えたい。そんな感覚があっても不自然ではありません。\r
\r
相手に悪い印象を与えたくないと思うほど、自分の迷いを後回しにしてしまう場合があります。しかし、その場の雰囲気だけで交換し、後から返信に悩むより、自分の気持ちを一度確認することも大切です。\r
\r
「また話してみたい」「イベント後も連絡を取りたい」と思えるか。分からないなら、今すぐ決めずに断る選択もあります。\r
\r
## 断るときは、理由を詳しく説明しなくても大丈夫\r
\r
連絡先交換を断るために、納得してもらえる理由を用意する必要はありません。短く、交換しない意思を伝えて構いません。\r
\r
例えば、次のように伝える方法があります。\r
\r
> お声がけありがとうございます。今回は連絡先交換を控えます。\r
\r
> 今日はお話しできてよかったです。ただ、連絡先の交換はごめんなさい。\r
\r
これは説明用の例文です。自分が言いやすい表現に変えてください。「スマートフォンを忘れた」など、本当ではない理由を作るより、短く丁寧に伝えるほうが、その後のやり取りを増やさずに済むこともあります。\r
\r
曖昧に笑って終わらせると、相手が承諾だと受け取る可能性があります。交換したくないときは、できる範囲ではっきり伝えてみましょう。\r
\r
## その場で断りにくいときは、スタッフへの相談も考える\r
\r
周囲が連絡先を交換していると、自分だけ断りにくいと感じることがあります。また、一度断ったのに繰り返し求められる場合もあるかもしれません。\r
\r
困ったときは、一人で対応し続けず、運営スタッフに相談することも選択肢です。参加前に、当日の相談先や迷惑行為への対応について確認しておくと、会場で声をかけやすくなります。\r
\r
ただし、スタッフの配置や対応方法はイベントによって異なります。希望する開催回の案内を確認し、不明な点は主催者へ問い合わせてください。\r
\r
## 交換する場合も、伝える情報は自分で選ぶ\r
\r
連絡を続けたいと思った場合も、勤務先、詳しい住所、行動範囲などを一度に伝える必要はありません。プロフィールや投稿に個人情報が含まれていないか、交換前に確認しておくのも一つの方法です。\r
\r
連絡先を交換した後で、返信の頻度や次の約束を自分のペースで考えて構いません。すぐに返事ができないなら、「仕事中は返信が遅くなります」と伝えることもできます。\r
\r
メッセージの内容に不安を感じた場合は、無理に返信を続けないことも大切です。危険や執拗な連絡を感じたときは、記録を残し、利用しているサービスのブロック・通報機能や、必要に応じた相談窓口を利用してください。\r
\r
## 断られたときの受け止め方も知っておく\r
\r
自分が交換をお願いして、相手から断られることもあります。その場合も、理由を問い詰めたり、別の連絡手段を求めたりせず、「分かりました。お話しできてよかったです」と受け止めましょう。\r
\r
連絡先交換の結果だけで、その日の会話すべてが否定されたわけではありません。お互いの意思を尊重できることも、出会いの場で大切な振る舞いです。\r
\r
## 自分の意思を大切にできる出会いを\r
\r
街コンは、誰かに選ばれるためだけの場所ではありません。自分も相手を知り、これから連絡を続けたいかを考える時間です。\r
\r
その場で答えを急がず、交換したいときは交換する。迷うときや希望しないときは断る。自分の意思を大切にすることは、相手を雑に扱うこととは違います。\r
\r
木更津街コンへの参加を検討している方は、開催回ごとの案内をご確認ください。\r
\r
**[開催情報・申込案内はこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。**「連絡先交換や、困ったときの対応について確認したいです」**とお問い合わせいただけます。最新の申込方法は公式サイトの案内をご確認ください。\r
`,wa=`---\r
title: 街コンは友達と参加する？1人参加する？女性向けに違いと選び方を解説\r
date: 2026-10-05\r
category: 初めての方へ\r
excerpt: 街コンへ友達と行くか、1人参加するか迷う女性へ。それぞれの安心感、会話の始めやすさ、気をつけたい点を比較。千葉・木更津で自分に合う出会い方を選ぶヒントを紹介します。\r
thumbnail: /images/blog/2026-10-05-with-friends-or-alone.jpg\r
---\r
\r
街コンに興味を持ったとき、「友達を誘ったほうがいいのかな」「1人で行っても大丈夫かな」と迷う女性は少なくないと思います。\r
\r
友達と一緒なら会場まで心強い。一方で、友達の反応が気になって、話したい相手とゆっくり話せないかもしれない。1人参加なら自由に動けそうですが、会場へ入るまでの緊張は大きくなりがちです。\r
\r
どちらが良いかは、性格や街コンに参加する目的によって変わります。今回は、友達と参加する場合と1人参加する場合の違いを整理し、自分に合う選び方を紹介します。\r
\r
## 友達と参加する良さは「最初の一歩を踏み出しやすい」こと\r
\r
初めての会場へ向かうとき、知っている人が隣にいるだけで安心できることがあります。受付まで一緒に行ける、始まる前に言葉を交わせる、帰り道に感想を話せる。こうした安心感は、友達と参加する大きな良さです。\r
\r
人見知りの方や、初めて街コンへ参加する方にとっては、申し込む決心をしやすくなる場合もあるでしょう。\r
\r
ただし、イベントによって申込単位や当日の席・進行方法は異なります。「友達と申し込めば必ず隣に座れる」とは限らないため、気になる場合は事前に主催者へ確認してください。\r
\r
## 友達と一緒だからこそ、先に話しておきたいこと\r
\r
友達と参加するときは、当日の希望を軽く共有しておくと安心です。\r
\r
例えば、「気になる人が違っても、お互いに気を遣いすぎない」「連絡先交換はそれぞれの判断で決める」「帰る時間だけ確認しておく」などです。\r
\r
友達が盛り上がっているから、自分も同じ相手に好印象を持たなければならないわけではありません。反対に、自分が話したい相手を友達が気に入らないこともあります。\r
\r
出会いの感じ方は一人ひとり違います。参加中に相手の評価を相談しすぎず、自分の感覚を大切にすることも必要です。\r
\r
## 1人参加の良さは「自分の気持ちで動ける」こと\r
\r
1人で参加すると、友達の好みや予定に合わせず、自分のペースで相手と向き合えます。\r
\r
会話を続けたいと思った相手がいれば、自分の気持ちを基準に考えられる。少し疲れたと感じたときも、友達に申し訳なく思わず、自分の状態を確認できます。\r
\r
また、「一緒に行ける友達の予定が合わない」という理由で、出会いの機会を先延ばしにしなくてよい点もあります。会社員やOL、看護師、介護士、保育士など、休日が友達と合いにくい女性にとって、1人参加は選択肢を広げる方法になります。\r
\r
## 1人参加で緊張するときは、会場までを小さく分ける\r
\r
1人参加で最も不安になりやすいのは、会話そのものより、会場へ入るまでかもしれません。\r
\r
そんなときは、「時間と場所を確認する」「会場の近くまで行く」「受付で名前を伝える」と、行動を小さく分けてみてください。\r
\r
会場へ着いた瞬間から明るく振る舞う必要はありません。最初の挨拶は「今日は初めてで少し緊張しています」でも十分です。話し上手に見せるより、相手の話を聞きながら、自分が安心できる人かを確かめてみましょう。\r
\r
## 迷ったときの判断基準は三つ\r
\r
友達と参加するか1人参加するか迷ったら、次の三つを考えてみてください。\r
\r
1. 友達が一緒だと、緊張がやわらぐか\r
2. 友達の反応を気にして、自分の判断が変わりそうか\r
3. 誰かの予定を待つより、今の自分が参加してみたいか\r
\r
安心感が参加への後押しになるなら、友達と一緒でもよいでしょう。自分の気持ちで会話や連絡先交換を判断したいなら、1人参加が合うかもしれません。\r
\r
20代、30代、40代のどの年代でも、参加方法に正解はありません。婚活や恋活の進め方も、人と同じである必要はないのです。\r
\r
## 参加方法を決める前の相談も大丈夫です\r
\r
千葉・木更津で街コンを探していても、申込方法や当日の流れが分からなければ決めにくいと思います。\r
\r
**「友達と参加を考えています。申込方法と当日の流れを教えてください」**\r
\r
**「初めて1人参加を検討しています」**\r
\r
このような一言から、お問い合わせください。\r
\r
---\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口からお問い合わせいただけます。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
`,Ta=`---\r
title: 恋活と婚活の違いは？結婚を急がない女性が出会い方を選ぶヒント\r
date: 2026-10-06\r
category: コラム\r
excerpt: 恋人は欲しいけれど、すぐに結婚を決めたいわけではない女性へ。恋活と婚活の違い、街コンで相手に伝えたいこと、自分に合う出会い方の考え方を紹介。千葉・木更津で出会いを探す方にも。\r
thumbnail: /images/blog/2026-10-06-renkatsu-vs-konkatsu.jpg\r
---\r
\r
「恋人は欲しい。でも、すぐに結婚を決めたいわけではない」\r
\r
そう考えていると、恋活と婚活のどちらを選べばよいのか迷うことがあります。\r
\r
周囲に結婚する友人が増え、焦りを感じる。マッチングアプリでは、相手がどの程度将来を考えているのか分かりにくい。かといって、最初から結婚の条件だけで相手を見ることにも違和感がある。\r
\r
20代、30代、40代と年代が変わっても、出会いに求めるものは人それぞれです。今回は、恋活と婚活の考え方を整理し、街コンで無理なく相手を知るためのヒントを紹介します。\r
\r
## 恋活は「一緒に過ごしたい相手」を探す活動\r
\r
恋活は一般的に、恋人との出会いを探す活動を指します。\r
\r
まずは実際に話してみたい。休日に食事やデートを重ねながら、お互いを知りたい。そうした気持ちから始めやすいのが恋活です。\r
\r
ただし、恋活だから結婚を考えないという意味ではありません。交際を続けた先に結婚を考える方もいれば、現時点では将来を決めていない方もいます。\r
\r
大切なのは、「恋活」という言葉だけで相手の考えを決めつけず、関係が進む中で将来への気持ちを確認することです。\r
\r
## 婚活は「結婚を意識した相手」を探す活動\r
\r
婚活は、結婚を見据えた出会いを探す活動です。\r
\r
結婚したい時期、仕事と家庭の考え方、住む地域、子どもについてなど、交際前後から将来の希望を確かめる場面が多くなります。\r
\r
とはいえ、婚活を始めたからといって、会ったばかりの相手とすぐに結論を出す必要はありません。条件が合うことと、一緒にいて安心できることは別です。\r
\r
結婚を意識していても、会話やデートを重ねながら、人柄や価値観を知る時間は大切にしてよいと思います。\r
\r
## 「どちらか分からない」も、今の正直な答え\r
\r
恋活か婚活かを、最初からはっきり決められない女性もいるでしょう。\r
\r
例えば、「良い人に出会えたら結婚も考えたいけれど、期限までは決めていない」という気持ちです。\r
\r
その場合は、無理にどちらかの言葉へ自分を当てはめなくても構いません。まずは、次の三つを自分に聞いてみてください。\r
\r
1. 今は恋人との時間を楽しみたいのか\r
2. 何年以内など、結婚したい時期があるのか\r
3. 相手と早めに確認したい将来の希望があるのか\r
\r
答えが途中でも大丈夫です。今の自分が何を大切にしたいのかを少し言葉にできれば、出会い方を選びやすくなります。\r
\r
## 街コンでは、最初から将来を全部説明しなくていい\r
\r
街コンで初対面の相手に会ったとき、いきなり詳しい結婚観を話すのは緊張するものです。\r
\r
まずは休日の過ごし方、好きな食べ物、仕事のペースなど、日常に近い話からで構いません。その中で話しやすいと感じた相手には、少しずつ自分の考えを伝えてみましょう。\r
\r
例えば、\r
\r
「まずは何度か会って、お互いを知っていける方と出会えたらと思っています」\r
\r
「結婚も考えていますが、急いで決めるより、きちんと話せる関係を大切にしたいです」\r
\r
これは会話例で、実際の参加者の発言ではありません。自分の気持ちに合う言葉へ変えてください。\r
\r
## 相手の目的も、少しずつ確認する\r
\r
自分の希望を伝えるだけでなく、相手がどのような出会いを求めているかも確認していきましょう。\r
\r
「どんなきっかけで参加しようと思ったんですか？」\r
\r
「お休みの日は、どんなデートが好きですか？」\r
\r
最初は答えやすい質問から始め、関係が続きそうなら、交際や結婚への考え方を話していく方法があります。\r
\r
相手の答えを急かさず、自分も無理に話を合わせないこと。目的が違うと感じたときは、どちらが悪いのではなく、今求めている関係が違うと考えてよいのです。\r
\r
## 自分のペースで始められる出会いを\r
\r
会社員、OL、看護師、介護士、保育士など、仕事や生活の状況によって、恋愛や結婚を考えられる時期は違います。独身だからといって、周囲と同じ速度で婚活を進める必要はありません。\r
\r
千葉・木更津で直接話せる出会いを探している方は、街コンの参加条件や当日の流れを確認したうえで、自分に合う場かを考えてみてください。\r
\r
**「恋活目的でも参加できますか？」**\r
\r
**「結婚を意識した出会いを探しています」**\r
\r
参加前の相談は、このような一言からで大丈夫です。\r
\r
---\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口からお問い合わせいただけます。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
`,Ea=`---\r
title: 街コン後は女性からデートに誘ってもいい？自然な誘い方と例文\r
date: 2026-10-07\r
category: コラム\r
excerpt: 街コンで気になる人ができた女性へ。自分からデートに誘ってよいか、連絡するタイミング、自然な誘い方、初デートの決め方を例文付きで紹介。千葉・木更津で出会いを次につなげたい方にも。\r
thumbnail: /images/blog/2026-10-07-asking-for-a-date.jpg\r
---\r
\r
街コンで「もう少し話してみたい」と思える人に出会えた。\r
\r
連絡先も交換したけれど、相手から誘われるまで待ったほうがよいのか、自分からデートに誘ってもよいのか迷う女性はいると思います。\r
\r
積極的すぎると思われないかな。断られたら恥ずかしい。連絡を急ぐと、相手に重く感じられるかもしれない。\r
\r
そう考えているうちに、会話のきっかけを失ってしまうこともあります。今回は、街コン後に女性から自然にデートへ誘うための考え方と、使いやすい例文を紹介します。\r
\r
## 女性から誘っても問題ありません\r
\r
デートは男性から誘うもの、と決める必要はありません。\r
\r
「また会って話したい」という気持ちがあるなら、女性から伝えて構いません。相手も同じように、断られたらどうしようと迷っている可能性があります。\r
\r
ただし、連絡先を交換したことだけで、相手も必ずデートを希望しているとは限りません。相手の返事や温度感を見ながら、一度提案してみる。そのくらいの気持ちでよいでしょう。\r
\r
## 最初の連絡では、会話へのお礼を伝える\r
\r
街コン後の最初のメッセージでは、いきなり長い文章で気持ちを伝えるより、その日に話せたことへのお礼から始めると自然です。\r
\r
例えば、\r
\r
「今日はありがとうございました。休日の話ができて楽しかったです」\r
\r
「今日はお話しできてうれしかったです。教えてもらったお店が気になっています」\r
\r
これは会話例で、実際の参加者の発言ではありません。二人で話した内容を一つ加えると、定型文だけの印象になりにくくなります。\r
\r
勤務中や帰宅時間など、相手の生活リズムはまだ分かりません。返信がすぐに来なくても、続けて何通も送らず、相手のペースを見てください。\r
\r
## 誘うときは「理由・内容・候補」を短く\r
\r
デートへ誘うときは、なぜ会いたいのか、何をしたいのか、いつ頃なら都合がよいかを短く伝えると、相手が返事をしやすくなります。\r
\r
例えば、\r
\r
「昨日話していたカフェが気になっています。よかったら、今度一緒に行きませんか？」\r
\r
「もう少しお話ししてみたいと思っています。来週か再来週に、木更津周辺でお茶はいかがですか？」\r
\r
相手の予定を決めつけず、断ったり別の日を提案したりできる余白を残すことがポイントです。\r
\r
「いつでも大丈夫です」と相手へすべて任せるより、自分が会える時期を大まかに伝えたほうが、日程を相談しやすくなります。\r
\r
## 初デートは短時間・人目のある場所から\r
\r
街コンで一度話していても、二人きりで会うのは初めてです。最初から一日中の予定を立てず、昼間のお茶や食事など、互いに負担の少ない時間から考えてみてください。\r
\r
木更津、君津、袖ヶ浦、市原など、どちらか一人だけの移動負担が大きくならない場所を相談することも大切です。\r
\r
初めて二人で会う際は、人目のある場所を選び、自宅や勤務先など詳しい個人情報を急いで伝えないようにしましょう。帰宅手段も自分で確認しておくと安心です。\r
\r
## 返事が曖昧なときは、一度立ち止まる\r
\r
誘ったあとに、「また予定が分かったら」「今は忙しい」と返ってくることもあります。\r
\r
具体的な別の日の提案がない場合は、無理に日程を決めようとせず、「分かりました。また都合が合いそうなときに」と一度会話を閉じても構いません。\r
\r
断られたことは、自分の魅力が否定されたという意味ではありません。予定が合わない、求めている関係が違う、まだ会う気持ちになっていないなど、理由はさまざまです。\r
\r
相手の意思を尊重すると同時に、自分の気持ちも守ってください。\r
\r
## 誘うことは、結論を迫ることではありません\r
\r
デートへ誘う目的は、すぐに交際を決めることではなく、街コンで話せなかった部分をもう少し知ることです。\r
\r
相手の話を聞いてくれるか。予定を相談できるか。店員さんや周囲の人へどのように接するか。一緒にいるとき、自分が無理をせずにいられるか。\r
\r
次の出会いへ進んだからこそ分かることもあります。\r
\r
千葉・木更津での街コンが、気になる人へ一歩近づくきっかけになればうれしいです。女性から誘うことに正解の言葉はありません。自分が伝えやすい、短く誠実な一言から始めてみてください。\r
\r
---\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
初めての参加や1人参加についての相談は、InstagramのDM、または公式サイト掲載のメール窓口からお問い合わせいただけます。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
`,Da=`---\r
title: 街コンで趣味が合わない相手とは？女性が相性を考える3つのヒント｜木更津\r
date: 2026-10-08\r
category: コラム\r
excerpt: 街コンで話しやすかったのに、趣味が違うと迷ってしまう女性へ。休日の過ごし方、違いへの接し方、無理のないデートから相性を考えるヒントを紹介。千葉・木更津で出会いを探す方に。\r
thumbnail: /images/blog/2026-10-08-different-hobbies.jpg\r
---\r
\r
街コンで話していて、感じのよい人だと思った。でも、自分は家で映画を見るのが好きで、相手は休日になるとアウトドアへ。「趣味が違うから、付き合ってもうまくいかないのかな」と迷うことはありませんか。\r
\r
趣味が違うことだけで、恋愛の相性を決める必要はありません。相手の好きなものにどう接するか、二人の時間をどう相談できるかも、関係を考える材料になります。\r
\r
今回は、千葉・木更津で出会いを探している女性に向けて、共通の趣味が見つからないときの考え方を紹介します。\r
\r
## 1．同じことが好きかより、違う好みを話せるか\r
\r
好きな映画や音楽が一緒だと、初対面でも話が弾みます。ただ、知らない趣味の話でも、相手が分かりやすく説明してくれたり、こちらの話にも耳を傾けてくれたりすれば、心地よく過ごせるかもしれません。\r
\r
例えば、相手の趣味が登山だった場合。「詳しくないのですが、どんなところが楽しいですか？」と聞いてみると、景色が好きなのか、体を動かすのが好きなのかが見えてきます。\r
\r
自分は登山をしなくても、「きれいな景色を眺めるのは好きです」と伝えられるかもしれません。無理に共通点を作ろうとせず、興味を持てた部分を言葉にしてみましょう。\r
\r
反対に、自分の好きなことを話したとき、「そんなのつまらなくない？」と決めつけられるなら、そのときの気持ちも大切にしてください。趣味の違いと、好みを尊重してもらえないことは、分けて考えたいところです。\r
\r
## 2．休日を毎回一緒に過ごす必要があるか\r
\r
休日の過ごし方が違う場合は、「一人の時間をどのくらい持ちたいか」が話題になります。\r
\r
毎週一緒に出かけたい人もいれば、趣味や友人との時間を大切にしたい人もいます。インドア派、アウトドア派という言葉だけでは、その人がどんな付き合い方を望んでいるかまでは分かりません。\r
\r
街コンでは、最初から細かい約束を取りつける必要はありません。「お休みは、予定を入れる日とゆっくりする日、どちらが多いですか？」など、普段の過ごし方から聞いてみてください。\r
\r
もし次に会うことになったら、「午前中はそれぞれの予定を済ませて、午後にお茶をする」といった過ごし方も考えられます。毎回どちらかが我慢する形にならず、二人で相談できるかを見ていきましょう。\r
\r
## 3．最初のデートは、二人とも気軽に選べる予定に\r
\r
相手の趣味を体験しないと仲良くなれない、と考えなくても大丈夫です。\r
\r
興味があれば試してみるのも素敵ですが、慣れない運動や高価な道具が必要な活動などに、急いで合わせる必要はありません。まずは、お互いに行きやすい場所でお茶をするなど、話せる時間を作る方法もあります。\r
\r
伝え方の例は、「そのお話はもっと聞いてみたいです。最初はカフェでゆっくりお話ししませんか？」。相手への関心と、自分が希望する過ごし方を一緒に伝えられます。\r
\r
木更津周辺でデートを考えるなら、二人の移動のしやすさ、使える時間、無理のない予算を相談しましょう。どこに行くかを決めるやり取りにも、お互いの希望を聞けるかどうかが表れます。\r
\r
## 「特別な趣味がない」女性も、普段の楽しみから\r
\r
趣味を聞かれると、「人に話せるほどのものがない」と困ってしまう方もいるでしょう。詳しい知識や長く続けている活動だけが、会話の題材になるわけではありません。\r
\r
帰宅して好きな番組を見ること、休日にパンを買うこと、散歩しながら季節の変化を感じること。そんな日常の楽しみも、自分の過ごし方を伝える話になります。\r
\r
「趣味と言えるか分かりませんが、休みの日は喫茶店でぼんやりするのが好きです」と、そのまま話してみてもよいと思います。相手に合わせて趣味を増やすより、今の自分が心地よく感じる時間を伝えてみてください。\r
\r
## よくある疑問\r
\r
### 趣味が同じなら、相性がよいのでしょうか？\r
\r
共通の話題にはなりますが、それだけで相性は決まりません。同じ趣味でも、かけたい時間やお金、楽しみ方は人によって違います。実際に話したときの居心地や、希望が違ったときに相談できるかも判断材料にしましょう。\r
\r
### 相手の趣味に誘われたら、参加したほうがよいですか？\r
\r
自分もやってみたいと思えるかを大切にしてください。気が進まない場合は、「今回は遠慮します。別の日にお茶ならうれしいです」と、会いたい気持ちがあれば別の案を伝える方法もあります。\r
\r
## 木更津で、直接話しながら相手を知るきっかけを\r
\r
プロフィールの共通点だけでは分からないことも、実際に話す中で少しずつ見えてきます。自分が話していて無理をしていないか、違う意見も伝えられるか。そんな感覚も大切にしながら、出会いを考えてみませんか。\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談は、InstagramのDM、または公式サイト掲載のメール窓口へ。「初めて参加を検討しています。当日の会話の進み方を教えてください」といったお問い合わせもお待ちしています。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
`,Oa=`---\r
title: 街コン後の連絡は女性から送ってもいい？好印象を伝えるメッセージ例\r
date: 2026-10-14\r
category: コラム\r
excerpt: 街コンで気になる人と連絡先を交換したものの、女性から連絡してよいか迷っている方へ。最初のメッセージを送るタイミング、自然な文例、返信がないときの考え方を紹介します。\r
thumbnail: /images/blog/2026-10-14-first-message-from-women.jpg\r
---\r
\r
街コンで話しやすい人に出会い、連絡先も交換できた。\r
\r
うれしい気持ちで帰宅したのに、スマートフォンを開くと手が止まってしまう。\r
\r
「女性から先に連絡したら、積極的すぎると思われるかな」\r
\r
「相手から来なければ、脈なしなのかもしれない」\r
\r
そんなふうに考えて、せっかくの出会いを次につなげられずにいる女性もいるのではないでしょうか。\r
\r
結論からお伝えすると、**街コン後に女性から連絡しても問題ありません。** 大切なのは、性別よりも、自分が「もう一度話してみたい」と感じた気持ちを、無理のない言葉で伝えることです。\r
\r
この記事では、千葉・木更津で恋活や婚活を考える女性へ、最初のメッセージを送るタイミングと文例、返信がないときの考え方を紹介します。\r
\r
## 女性から送ることは、結論を急ぐことではありません\r
\r
最初に連絡することは、交際を申し込むことではありません。\r
\r
「今日はありがとうございました」「お話しできて楽しかったです」と伝えるのは、出会った時間へのお礼です。その一言があることで、相手も次の会話を始めやすくなることがあります。\r
\r
相手も緊張していて、どちらから送ればよいか迷っているかもしれません。女性から送ることを「追いかけること」と考えず、会話の続きを始める小さなきっかけとして考えてみてください。\r
\r
20代、30代、40代のどの年代でも、連絡を待つことだけが正解ではありません。自分の気持ちを大切にしながら、相手の反応を見ることも、相性を知る方法の一つです。\r
\r
## 最初のメッセージは、短く具体的に\r
\r
何を書けばよいか迷ったときは、次の三つを入れると自然です。\r
\r
1. 当日のお礼\r
2. 会話の中で印象に残ったこと\r
3. また話したい気持ち\r
\r
例えば、次のような文章です。\r
\r
> 今日はありがとうございました。○○のお話が楽しくて、もう少し聞いてみたいと思いました。またお話しできたらうれしいです。\r
\r
これは実際の参加者のメッセージではなく、文例です。自分の話し方に合うように変えて使ってください。\r
\r
長い自己紹介を送り直したり、すぐに将来の話をしたりする必要はありません。相手が返信しやすい長さを意識しながら、その人と話した内容を一つ添えると、誰にでも送れる定型文より気持ちが伝わりやすくなります。\r
\r
## 送るタイミングに、厳密な正解はありません\r
\r
イベント当日の帰宅後に送っても、翌日に落ち着いて送っても構いません。\r
\r
夜遅い時間が気になるなら、翌日の昼間や仕事が終わった後など、自分が返信を急がずにいられる時間を選びましょう。\r
\r
大切なのは、最適な時間を考え続けて何日も動けなくなることより、自分が自然に送れるタイミングを選ぶことです。\r
\r
ただし、返事を待つ間に何通も続けて送ると、相手に負担を感じさせる場合があります。一度送ったら、相手の生活や仕事の時間も考えて待ってみてください。\r
\r
## デートに誘うなら、答えやすい提案を\r
\r
メッセージが続き、もう一度会いたいと感じたら、女性からデートへ誘っても大丈夫です。\r
\r
> 先ほど話していたお店が気になっています。都合が合えば、今度一緒にお茶しませんか？\r
\r
最初から長時間の予定を組むより、昼間のお茶や食事など、互いに安心して会いやすい提案から始める方法もあります。\r
\r
木更津、君津、袖ヶ浦、市原など、住んでいる場所が違う場合は、どちらか一方だけに移動の負担が偏らないよう、会いやすい場所を相談してみましょう。\r
\r
日程を一方的に決めず、「都合のよい曜日はありますか」と聞くことも、相手の暮らしを尊重する会話になります。\r
\r
## 返信がないとき、自分を否定しなくていい\r
\r
勇気を出して送ったのに、返信が来ない。短い返事で会話が終わってしまった。\r
\r
そんなときは落ち込むと思います。しかし、返信の有無だけで、自分の魅力まで決まるわけではありません。\r
\r
仕事が忙しい、連絡の頻度が違う、ほかの出会いを選んだなど、理由は相手にしか分かりません。追いかけ続けず、相手の反応を一つの答えとして受け止めることも、自分を守るために大切です。\r
\r
「丁寧に気持ちを伝えられた」ところまでを、自分の一歩として考えてみてください。\r
\r
## 街コンは、連絡先交換の後からも相性が見えてきます\r
\r
街コンの短い会話だけでは、分からないこともあります。\r
\r
返信を急かさないか。こちらの都合も聞いてくれるか。断ったときに気持ちを尊重してくれるか。\r
\r
連絡先を交換した後のやり取りも、安心して関係を築ける相手かを知る時間です。選ばれることだけを考えず、自分も相手の言葉や行動を見ていることを忘れないでください。\r
\r
千葉・木更津で出会いを探している方へ。\r
\r
気になる人がいたら、「また話してみたい」という気持ちを、短い一言にしてみませんか。女性から送る最初のメッセージが、新しいデートや関係につながるきっかけになるかもしれません。\r
\r
---\r
\r
## 開催情報・お問い合わせ\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談は、InstagramのDMまたは公式サイト掲載のメール窓口へ。\r
\r
「街コンへ1人参加を考えています」「当日の流れを知りたい」など、不安なことがあれば申込前にお問い合わせください。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／出会い／デート／婚活／独身／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代／1人参加\r
`,ka=`---\r
title: 街コン前日の準備チェックリスト｜木更津で初めて参加する女性へ\r
date: 2026-10-15\r
category: 初めての方へ\r
excerpt: 街コン前日に何を準備すればよいか迷う女性へ。受付案内、持ち物、会場までの移動、服装、連絡先の確認を整理。木更津で初めて参加する方や1人参加を考える方に向けたチェックリストです。\r
thumbnail: /images/blog/2026-10-15-day-before-checklist.jpg\r
---\r
\r
街コンに申し込んだときは楽しみだったのに、前日になると「何か忘れていないかな」と落ち着かなくなる。持ち物を調べながら、服装や会話まで気になってしまうこともあると思います。\r
\r
前日にしておきたいのは、完璧な自分をつくることではありません。受付案内、必要な持ち物、行き帰りの移動、服装、当日の連絡先を確認し、翌朝の迷いを少し減らすことです。\r
\r
千葉・木更津で初めて街コンに参加する女性へ、確認する順番をまとめました。この記事は一般的な準備の案内です。イベント固有のルールや必須の持ち物は、申込先から届いた最新の案内を優先してください。\r
\r
## 1．開始時刻ではなく、受付時間まで確認する\r
\r
最初に確認したいのは、申込が完了しているかどうかです。問い合わせを送っただけなのか、参加確定の連絡を受け取っているのか、メッセージを見返しておきましょう。\r
\r
次に、開催日、会場名、住所、受付時間、開始・終了予定時刻を確認します。同じ名前のお店や別の入口がある場合も考え、会場名だけでなく住所も地図と照らし合わせておくと安心です。\r
\r
早く着けば必ず入場できるとは限りません。指定された受付時間に合わせて到着できるよう、家を出る時間を決めてください。必要な案内は、当日すぐに開ける場所に保存しておきましょう。\r
\r
## 2．持ち物は「必須」と「あると便利」を分ける\r
\r
バッグに詰め込む前に、主催者の案内に書かれた必須の持ち物を確認します。\r
\r
- 身分証明書が必要か。必要な場合、どの種類が使えるか\r
- 参加費の支払時期と支払方法\r
- 予約画面や参加確定メッセージの提示が必要か\r
- 筆記用具など、別途指定されているものがあるか\r
\r
これらは確認項目であり、木更津街コンの当日の受付条件を断定するものではありません。不明点は出発前に問い合わせてください。\r
\r
そのうえで、ハンカチ、必要な化粧直し用品、充電したスマートフォンなど、自分が普段使うものを用意します。長時間の移動があるなら、充電器やモバイルバッテリーも選択肢です。大きな荷物を増やすより、取り出しやすさを意識してみましょう。\r
\r
## 3．行き方と一緒に、帰り方も決めておく\r
\r
木更津周辺からの参加でも、普段使わない駅や道路では移動に時間がかかることがあります。君津・袖ヶ浦・市原などから向かう場合も、距離の印象だけで判断せず、利用する交通手段で確認しましょう。\r
\r
電車やバスなら乗り換え、駅から会場までの道順、帰りの便を確認します。車の場合は駐車場の場所、利用可能時間、料金を調べておくと、当日の判断を減らせます。会場に駐車場があるとは限らないため、案内で確認してください。\r
\r
終了後に予定がある方は、余裕を持って移動できるかも見ておきましょう。特に1人参加なら、自分で帰れる手段を決めておくと、会場で新たな誘いを受けたときにも落ち着いて判断できます。\r
\r
## 4．服は一度着て、座ったときまで確認する\r
\r
服装は、指定があればその案内を優先します。特に指定がない場合は、自分が落ち着いて過ごせる組み合わせを選んでみてください。\r
\r
鏡で立ち姿を見るだけでなく、椅子に座ったときの丈や、腕を動かしたときの着心地も確認しておくと安心です。靴も、会場まで歩けるものか確かめましょう。\r
\r
前日の夜に新しい服や化粧品を全部そろえ直す必要はありません。天気に合わせた上着や雨具を用意し、「これで出かけよう」と決められたら準備は一段落です。\r
\r
## 5．会話の準備は、一つの話題で十分\r
\r
恋活や婚活の場だからといって、自己紹介を長く暗記する必要はありません。「最近おいしかったもの」「休日にしていること」など、自分が話しやすい話題を一つ考えておくだけでもよいと思います。\r
\r
質問も「お休みの日は、どんなふうに過ごしていますか？」くらいの身近なものから。詳しい住所や勤務先など、初対面で話したくない情報まで用意する必要はありません。\r
\r
前日は、相手に好かれる答えを探すより、翌日元気に出かけられる余裕を残しておきましょう。\r
\r
## 出発前に見返すチェックリスト\r
\r
- [ ] 参加確定の連絡と最新の案内を確認した\r
- [ ] 会場住所、受付時間、終了予定を確認した\r
- [ ] 指定の持ち物と支払方法を確認した\r
- [ ] 行き帰りの交通手段を決めた\r
- [ ] 服、靴、天気に合わせた持ち物を用意した\r
- [ ] 当日の連絡先をすぐに開けるようにした\r
\r
体調不良や遅刻の可能性が出たときは、自己判断で放置せず、案内された窓口へ連絡してください。参加が難しくなった場合の手続きやキャンセル規定も、あらかじめ確認しておきましょう。\r
\r
## 分からないことは、参加前に相談を\r
\r
準備をしても不安が残るときは、「何が分からないか」を一つだけ言葉にしてみてください。「受付は何時からですか」「必要な持ち物を確認したいです」など、具体的に聞くと確認しやすくなります。\r
\r
初めての出会いを楽しむために、分からない点を確認するところから始めてみませんか。\r
\r
---\r
\r
## 開催情報・お問い合わせ\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談は、InstagramのDMまたは公式サイト掲載のメール窓口へ。\r
\r
「街コンへ1人参加を考えています」「当日の流れを知りたい」など、不安なことがあれば申込前にお問い合わせください。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／前日準備／持ち物／服装／出会い／婚活／恋活／1人参加／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代\r
`,Aa=`---
title: 街コン後の初デート、お店はどう決める？希望を伝える女性のための相談例
date: 2026-10-19
category: コラム
excerpt: 街コンで出会った人との初デート。「どこでもいい」と返して迷う女性へ。場所・時間・予算の希望を伝える例文と、お互いに無理のないお店の決め方を紹介します。
thumbnail: /images/blog/2026-10-19-first-date-restaurant.jpg
---

街コンで話した相手と、もう一度会うことになった。「どこか行きたいお店はありますか？」と聞かれたものの、希望を言うとわがままに思われそうで「どこでも大丈夫です」と返してしまう。そんな迷いはありませんか。

初めて二人で会う場所は、どちらかが一人で正解を探す必要はありません。会いやすい地域、過ごせる時間、食べたいものなどを少しずつ伝えて、一緒に決める方法があります。木更津周辺で出会いを探す女性へ、無理なく初デートの約束をするための相談例を紹介します。

## お店の名前より、過ごしたい時間を伝える

行きたい店がすぐに思いつかなくても、希望がないとは限りません。「静かな場所で話したい」「まずはお茶をしたい」「昼間の方が出かけやすい」など、過ごし方から伝えてみましょう。

例えば、「初めてなので、昼間にカフェでお話しできたらうれしいです」。この一言があれば、相手も候補を考えやすくなります。以下の会話例も含め、実際の参加者の発言ではなく、伝え方の例として紹介しています。

相手が食事を提案してくれた場合も、「食事もいいですね。今回は一時間くらいお茶からでも大丈夫ですか？」と相談できます。会いたい気持ちと、今の自分に合う過ごし方を一緒に伝えることがポイントです。

## 移動のしやすさは、お互いの条件を聞いて考える

木更津で会うと決まっても、車で来る人と電車で来る人では便利な場所が違います。住まいの詳しい場所を伝えなくても、「電車で行くので駅から歩ける場所だと助かります」と希望は伝えられます。

君津や袖ヶ浦など周辺から移動する場合も、距離だけで判断せず、自分が使う交通手段と帰り方を確認しましょう。所要時間や駐車場の有無は、利用日の案内や店舗の公式情報で確かめてください。

「私は駅の近くが行きやすいのですが、そちらはどうですか？」と聞けば、相手の事情も含めて相談できます。片方だけが毎回遠くまで移動する前提にせず、二人が納得できる場所を探しましょう。

## 予算や苦手な食べ物は、予約する前に

店が決まったあとでは言いにくいことも、候補を探す段階なら相談しやすくなります。予算が気になるなら、「今回は気軽に入れるお店で、ランチなら二千円くらいまでを考えています」と、自分の希望として具体的に伝える方法があります。金額はあくまで例で、相場や推奨額を示すものではありません。

苦手な食べ物も、細かな理由まで説明せず、「辛いものは得意ではないので、それ以外だとうれしいです」と伝えられます。食物アレルギーがある場合は、相手への共有だけで済ませず、店舗にも対応可能か確認してください。

支払いについても、相手が全額払うと決めつけず、自分の分を支払える準備をしておくとよいでしょう。予算に合わない候補が出たら、無理に了承する前に別のお店を相談できます。

## 候補は二つ程度に絞って、選びやすくする

自分から提案するなら、たくさんの店を送るより、条件に合う候補を二つほど挙げてみましょう。「駅に近いこちらと、落ち着いて話せそうなこちらが気になっています。どちらがよさそうですか？」という形です。

候補を出す前には、営業時間、定休日、メニューなどを店舗の公式情報で確認します。写真の雰囲気だけで、必ず静かだと断定することはできません。混み具合が心配なら、予約の可否や利用できる時間も確認するとよいでしょう。

予約する場合は、日時と人数について二人で合意してから。どちらが予約するかも一言決めておくと、重複や予約漏れを避けやすくなります。

## 決めるやり取りも、相手を知る時間になる

初デートのお店選びでは、提案の華やかさだけでなく、希望を伝えたあとに相談できるかにも目を向けてみてください。都合が合わないときに別案を出し合えるか、苦手なものを伝えたときに受け止めてもらえるか。小さなやり取りにも、お互いの考え方が表れます。

ただ、一度の短い返信だけで相手の性格を決めつける必要はありません。分かりにくいことは確認し、それでも自分の希望が尊重されず気が進まないなら、約束を見直して構いません。

当日までに、待ち合わせ場所と時刻、利用する店、帰る目安を確認しましょう。まだ知り合ったばかりなら、人目のある場所を選び、自分で帰れる交通手段も確保しておくと予定を立てやすくなります。

## 「もう一度話したい」につながる出会いを

希望を伝えることは、相手を試すことではありません。二人で心地よく過ごすための情報を渡すことです。「どこでもいい」と返す前に、自分が楽しめそうな条件を一つ考えてみませんか。

木更津街コンの開催情報・申込方法は、[公式サイト](https://kazusacon.com/)の最新案内をご確認ください。参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。直接話せる出会いを考えている方は、当日の流れなど、気になることからお問い合わせください。

木更津街コン運営

---

### 関連キーワード

街コン／初デート／デートのお店／お店選び／予算／希望の伝え方／待ち合わせ／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,ja=`---\r
title: 街コンで仕事の話はどこまで？勤務先を詳しく言いたくない女性へ｜木更津\r
date: 2026-10-21\r
category: コラム\r
excerpt: 街コンで職業や勤務先を聞かれたとき、どこまで話せばよいか迷う女性へ。会社名を伏せた答え方、会話の広げ方、答えにくい質問への伝え方を紹介します。木更津で初めて参加する方にも。\r
thumbnail: /images/blog/2026-10-21-how-much-to-share-about-work.jpg\r
---\r
\r
街コンの自己紹介で聞かれやすいのが、仕事の話です。\r
\r
「どんなお仕事をしていますか？」という質問は自然でも、会社名や勤務先の場所まで答えるべきか迷う女性もいるでしょう。木更津、君津、袖ヶ浦、市原など生活圏が近い相手とは、少ない情報から勤務先が分かってしまう可能性もあります。\r
\r
結論として、初対面で勤務先を詳しく伝える必要はありません。自分が安心して話せる範囲から始め、信頼関係に合わせて少しずつ伝える内容を増やして構いません。\r
\r
この記事では、千葉・木更津の街コンで仕事について聞かれたときの答え方や、会話を不自然に止めずに境界線を伝える方法を紹介します。\r
\r
## 職業は「業界」や「仕事内容」から話してもよい\r
\r
仕事について聞かれたからといって、会社名や店舗名、所属部署まで一度に話す必要はありません。\r
\r
> 「医療関係の仕事をしています」\r
\r
> 「事務の仕事で、社内のサポートをしています」\r
\r
> 「保育に関わる仕事をしています」\r
\r
このように、業界や仕事の内容を大まかに伝えるだけでも会話は始められます。看護師、介護士、保育士、栄養士、会社員、OLなど、肩書きをどこまで具体的に言うかも自分で決めて構いません。\r
\r
大切なのは、正確さを保ちながら情報の細かさを調整することです。事実と違う職業を伝えるより、「詳しい勤務先は、もう少し仲良くなってからお話しできたら」と添えるほうが、その後の関係にも無理がありません。\r
\r
## 会社名を答えなくても、会話は広げられる\r
\r
勤務先を伏せると会話が続かないのでは、と心配する方もいるかもしれません。そんなときは、会社名の代わりに仕事の好きなところや日々の過ごし方を話してみましょう。\r
\r
> 「人と接する仕事なので、ありがとうと言ってもらえるとうれしいです」\r
\r
> 「平日は忙しいですが、終わった後に家でゆっくりする時間が好きです」\r
\r
このような話から、休日の過ごし方や好きなことへ自然に話題を移せます。職場の情報を詳しく話すことだけが、自分を知ってもらう方法ではありません。\r
\r
反対に、相手の職業を聞くときも、会社名や役職、年収を続けて質問すると、相手が答えにくく感じる場合があります。「どんなところが大変ですか」「休日は取りやすいですか」など、相手が話しやすそうな内容から聞いてみる方法があります。\r
\r
## 住んでいる場所と仕事を組み合わせる質問に注意する\r
\r
会社名を伝えていなくても、最寄り駅、通勤時間、職種、職場の規模などを組み合わせると、勤務先を絞り込めることがあります。\r
\r
「木更津周辺です」「通勤できる範囲です」など、自分が安心できる範囲で答えて構いません。勤務地と自宅の場所を同時に詳しく話す必要もありません。\r
\r
相手に悪意がなくても、会話の流れで質問が重なることはあります。答えてから不安になる前に、どこまでなら話せるかを自分の中で決めておくと安心です。\r
\r
例えば、次のように分けて考えられます。\r
\r
- 話してもよいこと：業界、仕事内容、休日の傾向\r
- まだ伏せたいこと：会社名、店舗名、部署、具体的な勤務場所\r
- 仲良くなってから考えること：勤務時間、通勤経路、職場の連絡先\r
\r
これはあくまで整理例です。職業や暮らし方に合わせて、自分の基準を決めてください。\r
\r
## 答えにくいときは、話題を変えてもいい\r
\r
詳しい勤務先を聞かれたときは、短く境界線を伝えたうえで、別の話題へ移す方法があります。\r
\r
> 「会社名は、もう少し仲良くなってからお話ししたいです。○○さんは、お休みの日は何をしていますか？」\r
\r
これは会話例です。笑ってごまかし続けるより、今は話したくないことを言葉にすると、相手にも意図が伝わりやすくなります。\r
\r
断った後も何度も尋ねられたり、名札やスマートフォンをのぞかれたりして困った場合は、その場を離れ、スタッフへ状況を伝えてください。当日にできる対応は状況や運営体制によりますが、一人で受け答えを続ける必要はありません。\r
\r
## 仕事の話から見えるのは、肩書きだけではない\r
\r
恋活や婚活では、相手の仕事が気になるのは自然なことです。ただ、会社名や企業規模だけで、その人の生活や考え方のすべてが分かるわけではありません。\r
\r
忙しい時期をどう過ごしているか。休みの日をどう大切にしているか。仕事の違いを互いに尊重できるか。会話の中では、肩書き以外にも相手を知る手がかりがあります。\r
\r
また、自分が質問への答えを控えたとき、相手がその意思を尊重してくれるかも大切なポイントです。出会いの場では「どう見られるか」だけでなく、「自分は安心して話せるか」という感覚も大切にしてください。\r
\r
## 参加前の不安は、事前に相談できます\r
\r
初めての1人参加では、自己紹介で何を聞かれるのか不安になることもあるでしょう。\r
\r
> 「仕事や居住地は、どの程度まで伝えればよいですか？」\r
\r
> 「初めて参加を考えています。当日の流れを教えてください」\r
\r
そんな一言から、お気軽にご相談ください。\r
\r
---\r
\r
## 開催情報・お問い合わせ\r
\r
**木更津街コンの開催情報と最新の申込方法は、公式サイトでご確認ください。**\r
\r
参加前の相談は、InstagramのDMまたは公式サイト掲載のメール窓口へ。\r
\r
「街コンへ1人参加を考えています」「当日の流れを知りたい」など、不安なことがあれば申込前にお問い合わせください。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／仕事の話／職業／勤務先／自己紹介／プライバシー／安全／1人参加／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代\r
`,Ma=`---\r
title: 街コンに友達と参加するときのコツ｜別々の会話も楽しむための準備\r
date: 2026-10-23\r
category: コラム\r
excerpt: 街コンに友達と参加したい女性へ。別々に話すときの声かけ、内輪話を避ける工夫、気になる相手が重なったときの考え方を紹介。木更津で出会いを探す前に、友達と確認したいことをまとめました。\r
thumbnail: /images/blog/2026-10-23-attending-with-friends.jpg\r
---\r
\r
「1人参加は緊張するけれど、友達と一緒なら行ってみたい」。街コンに興味を持ったとき、親しい友達を誘おうと考える女性もいるでしょう。一方で、「ずっと一緒に行動したほうがいい？」「自分だけ会話が盛り上がったら気まずい？」と迷うこともあるかもしれません。\r
\r
友達と参加するときは、会場の進行に従いながら、それぞれが話したい相手との時間も大切にする考え方があります。参加前に別行動や帰り方について少し相談しておくと、当日の判断がしやすくなります。\r
\r
この記事では、千葉・木更津で出会いを探す女性に向けて、友達との参加で気をつけたいことを紹介します。友達同士で申し込めるか、同じ席になれるか、自由に移動できるかはイベントごとに異なるため、参加する回の案内を確認してください。\r
\r
## 参加前に「それぞれ話す時間があってもいい」と相談する\r
\r
一緒に参加する目的が、友達と楽しく過ごすことなのか、恋活や婚活のために新しい人と話すことなのか。大きくずれていないか、軽く話しておくとよいでしょう。\r
\r
例えば「会場ではそれぞれ気になる人と話す時間があってもいいよね。帰りは一緒に帰ろう」と相談する方法があります。これは約束の一例です。ずっと一緒にいたい気持ちがあるなら、それも伝えて構いません。\r
\r
ただし、二人で決めた行動が当日の進行に合うとは限りません。席が指定されている場合や、会話の時間が区切られている場合は、その案内に従ってください。\r
\r
## 友達の紹介は、本人が話してよいことだけにする\r
\r
友達のよいところを知っていると、つい代わりに紹介したくなるかもしれません。「休日によく料理をしているんですよ」といった一言が、話題のきっかけになることもあります。\r
\r
けれど、過去の恋愛、詳しい勤務先、本人が話していない年齢や家庭事情などは、こちらから伝えないようにしましょう。親しい間柄でも、初対面の相手にどこまで話すかは本人が決めることです。\r
\r
「何か紹介してもいい話はある？」と参加前に聞いておく方法もあります。友達を応援するつもりでも、本人の発言を先回りしすぎず、自分の言葉で話せる余地を残してください。\r
\r
## 内輪話になったら、背景を一言添える\r
\r
緊張すると、安心して話せる友達にばかり顔を向けてしまうことがあります。二人だけが知っている人や出来事の話が続くと、初対面の相手は会話に入りにくくなるかもしれません。\r
\r
例えば「あのお店、また行きたいね」で終わらせず、「この前、二人でパスタを食べに行ったんです。普段は何料理が好きですか？」と背景を添える方法があります。\r
\r
友達との関係を隠す必要はありません。同じ席の人にも分かる言葉を選び、相手にも話す番があるか意識してみてください。会話例を覚えるより、目の前の人も話題を共有できているかを見ることが大切です。\r
\r
## 別の人と話すときは、短く声をかける\r
\r
自由に会話できる時間がある場合、友達と別々に話してみたい場面もあるでしょう。黙って離れるのが気になるなら、「少しあちらで話してくるね」と声をかける方法があります。\r
\r
一方で、友達が別の人と話しているときは、すぐに呼び戻さず、その時間を尊重できたらよいと思います。自分は飲み物を飲んで一息ついたり、周囲の会話に参加できそうか見たりしても構いません。\r
\r
不安が強いときは、無理に平気なふりをせず友達へ伝えてください。友達同士で対応しづらいことや進行についての疑問は、会場で運営への相談方法を確認しましょう。\r
\r
## 気になる相手が重なっても、本人の気持ちを優先する\r
\r
同じ相手を「感じがいいな」と思うこともあるかもしれません。そこで、どちらかが必ず譲るという決まりを作る必要はありません。\r
\r
誰と話したいか、連絡を続けたいかは、それぞれが考えることです。相手にも選ぶ意思があります。友達同士だけで結論を決めたり、相手の前で競い合ったりせず、一人ひとりの気持ちを尊重しましょう。\r
\r
また、参加後に誰と連絡先を交換したか、何を話したかをすべて報告する義務もありません。感想を共有する場合も、話したい範囲でよいと思います。\r
\r
## 木更津街コンへ、友達との参加を相談したい方へ\r
\r
参加前には、友達同士の申込方法、席の決まり方、終了予定時刻を確認しておきましょう。君津や袖ヶ浦、市原などから向かう場合も、それぞれの交通手段と帰り方を相談しておくと予定を立てやすくなります。\r
\r
木更津街コンの開催情報と最新の申込方法は、公式サイトをご確認ください。相談はInstagramのDM、または公式サイト掲載のメール窓口へ。\r
\r
「女性の友達と二人で参加を検討しています。申込方法と、席の決まり方を教えてください」\r
\r
そんな一言から、お問い合わせください。友達と一緒の心強さを感じながら、自分のペースで出会いを楽しむ準備をしてみませんか。\r
\r
**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／友達と参加／女性／2人参加／1人参加／会話／マナー／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代\r
`,Na=`---\r
title: 街コンに女性1人で参加しても大丈夫？木更津で申し込む前の確認ポイント\r
date: 2026-10-26\r
category: 初めての方へ\r
excerpt: 街コンに1人参加したいけれど不安な女性へ。申込前に確認したい参加条件、受付から会話までの流れ、当日の準備を紹介。千葉・木更津で自分のタイミングで出会いを探すためのガイドです。\r
thumbnail: /images/blog/2026-10-26-solo-participation-women.jpg\r
---\r
\r
「街コンに行ってみたいけれど、一緒に行ける友達がいない」。そんな理由で、気になる案内を閉じていませんか。友達と予定を合わせようとすると、休みや参加したい年代が合わず、先延ばしになることもあります。\r
\r
女性が1人で街コンに参加できるかは、その回の募集条件によります。まずは1人参加の可否を確認し、受付後の過ごし方や会話の進め方を聞いてみましょう。不安を具体的な質問にすると、自分に合う場か判断しやすくなります。\r
\r
千葉・木更津で出会いを探している方へ、申し込む前に整理したいポイントをお伝えします。\r
\r
## 「1人が不安」の中身を分けてみる\r
\r
1人参加と聞いて気になることは、人によって違います。「会場に入る瞬間が緊張する」「誰に声をかければいいか分からない」「待ち時間に居場所がないかもしれない」。まずは一番気になる場面を一つ選んでみてください。\r
\r
受付が不安なら、入店後にどこへ向かうかを確認する。会話が不安なら、話す相手が決まる形式なのか、自分から声をかける形式なのかを尋ねる。知りたいことがはっきりすると、漠然とした緊張を準備に変えられます。\r
\r
「緊張しない性格になってから参加する」と考える必要はありません。一方で、不安が強いまま無理に申し込む必要もありません。説明を聞いてから決めることも、一つの進め方です。\r
\r
## 申込前に聞きたい三つのこと\r
\r
最初は、次の三点を確認してみましょう。\r
\r
- 希望する回は、女性の1人参加を受け付けているか。\r
- 受付から開始まで、どのように過ごすのか。\r
- 当日はどのような形で参加者同士が話すのか。\r
\r
同じ「街コン」という名前でも、進行方法はイベントごとに異なります。席替えやスタッフの声かけがあると決めつけず、希望する回について確認してください。\r
\r
あわせて、対象年齢や独身などの参加条件、料金、申込締切、キャンセル規定も確認しましょう。「1人でも参加できる」と分かったあとに、自分が対象条件に合うかを確かめることが大切です。\r
\r
## 当日の目標は、小さく決めておく\r
\r
初めての参加で「必ず恋人候補を見つけなければ」と考えると、緊張が増してしまうこともあります。最初の目標は、「あいさつする」「一つ質問する」「自分の話を少し伝える」くらいでもよいでしょう。\r
\r
例えば「今日は少し緊張していますが、よろしくお願いします」と伝えるところから始められます。質問は、休日の過ごし方や好きな食べ物など、自分も答えやすい話題を一つ用意しておくと使いやすくなります。\r
\r
すべての会話を盛り上げる役目を引き受けなくても大丈夫です。相手も質問してくれるか、自分の話に耳を傾けてくれるかを感じながら、お互いを知る時間にしてください。\r
\r
## 会場に着くまでを準備しておく\r
\r
木更津の街コンに1人で向かうなら、会場名と住所、受付時間、入口を確認しておきましょう。建物の場所だけでなく、何階にあるか、どの入口を使うかまで分かると当日迷いにくくなります。\r
\r
早く着きすぎても入場できるとは限りません。案内された受付時間を目安に、移動に余裕を持たせてください。電車なら帰りの便、車なら駐車場の有無と利用条件も確認します。\r
\r
荷物や服装は、座ったり移動したりしやすいものを選ぶと過ごしやすくなります。新しい服をそろえることより、当日に気になることを少なくしておく準備を優先してみてください。\r
\r
## 1人参加についてよくある迷い\r
\r
### 友達が見つかるまで待った方がいい？\r
\r
友達と参加すると心強いと感じる方もいれば、自分だけで予定を決めたい方もいます。どちらが正解ということはありません。1人参加が可能な回で、条件や流れに納得できたなら、自分のタイミングを大切にしてよいと思います。\r
\r
### 相談したら、そのまま申し込まないといけない？\r
\r
まずは知りたいことを質問し、申込の手続きとは分けて確認しましょう。問い合わせの最初に「まだ検討中です」と添えると、自分の状況が伝わります。申込成立のタイミングも、手続き前に確認しておくと安心です。\r
\r
## 木更津街コンへの相談は、一つの質問から\r
\r
「女性1人での参加を検討しています。希望する回の参加条件と、受付後の流れを教えてください」\r
\r
最初のメッセージは、このような短い内容で構いません。聞きたいことを全部まとめてからでなくても、気になる点からお問い合わせください。\r
\r
**[開催情報と最新の申込方法を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。希望する開催回を添えていただくと、確認したい内容が伝わりやすくなります。\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／1人参加／女性／申込前／参加条件／当日の流れ／初めて／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代\r
`,Pa=`---\r
title: 君津・袖ヶ浦・市原から木更津の街コンへ｜移動と出会いの距離を考える\r
date: 2026-10-27\r
category: コラム\r
excerpt: 木更津周辺で街コンを探す女性へ。君津・袖ヶ浦・市原などから参加を検討するときの会場、帰り道、交通費の確認ポイントと、出会った後も無理なく会える距離の考え方を紹介します。\r
thumbnail: /images/blog/2026-10-27-from-nearby-cities.jpg\r
---\r
\r
出会いを探すとき、参加するイベントの内容と同じくらい気になるのが「無理なく行ける場所かどうか」です。木更津の街コンが気になっていても、君津・袖ヶ浦・市原などからの移動を考えると、申込前に確かめたいことがあるかもしれません。\r
\r
参加を検討するときは、市名だけで近い・遠いを決めず、実際の会場までの往復時間と帰り方を確認しましょう。さらに、出会った後に会う場面も想像すると、自分に合う活動範囲を考えやすくなります。\r
\r
この記事では特定の会場や所要時間を断定せず、千葉で恋活・婚活を始めたい女性に向けて、移動の負担を見落とさない選び方をご紹介します。\r
\r
## 「木更津開催」でも、会場の場所まで確かめる\r
\r
同じ木更津市内でも、駅から歩く場所なのか、車で向かう場所なのかによって準備は変わります。イベント名だけで判断せず、希望する回の会場名、住所、受付時間、終了予定時刻を確認してください。\r
\r
電車で参加するなら、駅から会場までの道順と、帰りに利用できる便を確認します。車なら、駐車場の有無、予約の必要性、料金、利用できる時間を調べておきましょう。「店舗があるから駐車できるはず」とは考えず、案内に記載がなければ問い合わせてください。\r
\r
南房総方面などから移動する場合も、地図上の距離だけでなく、乗り換えや道路状況を含めた予定を立てることが大切です。交通情報は利用する日に合わせて確認しましょう。\r
\r
## 参加費と一緒に、往復の負担を見ておく\r
\r
イベントにかかる負担は、参加費だけではありません。交通費や駐車場代、出発前の準備、移動に使う時間も含めて考えてみてください。\r
\r
例えば「休日の午後に出かけるなら無理がない」「仕事が終わってからだと受付に間に合わないかもしれない」と、普段の生活に当てはめると判断しやすくなります。参加費が希望に合っていても、帰宅が遅くなり翌日に響くなら、別の回を検討する方法もあります。\r
\r
往復の経路を決めたら、予定どおりに移動できなかった場合の連絡方法も確認しておきましょう。遅刻や途中退席が可能かはイベントごとに異なるため、自己判断せず事前に尋ねてください。\r
\r
## 会場の近さと、相手の居住地は別のこと\r
\r
木更津で開催される街コンだからといって、参加者全員が木更津に住んでいるとは限りません。近隣地域の方と出会えるかどうかも、確認できる情報がない段階では決めつけられません。\r
\r
会話では「普段はどのあたりに出かけることが多いですか」と聞くと、細かな住所に踏み込まずに生活圏を知るきっかけになります。自分も「休日は木更津で買い物することがあります」など、話してよい範囲を伝えれば十分です。\r
\r
通勤先や自宅の最寄りなど、まだ伝えたくないことまで詳しく話す必要はありません。最初は、二人が会いやすそうな範囲を少しずつ知っていくくらいでよいでしょう。\r
\r
## 出会った後は、距離より相談のしやすさも見る\r
\r
相手とまた会いたいと思ったら、「どこなら二人とも出やすいか」を相談してみましょう。距離が近くても休みが合わないことはありますし、少し離れていても予定を調整しやすい場合があります。\r
\r
最初のデートは、長い一日を組む前に、移動しやすい場所でお茶をする案もあります。「私はこの駅だと行きやすいのですが、そちらはいかがですか」と、自分の希望と相手への質問を一緒に伝えてみてください。\r
\r
毎回どちらか一人が遠くまで出かける形になっていないか、交通費や移動時間に無理がないかも大切です。会う場所を交互にするなど、二人で相談できるかを見ていきましょう。\r
\r
## 近隣地域から参加を考えるときの確認メモ\r
\r
申込前には、次の内容をそろえると予定を立てやすくなります。\r
\r
- 希望する回の参加条件と、居住地に関する条件の有無。\r
- 会場の正確な場所、受付時間、終了予定時刻。\r
- 駐車場や駅からの経路、帰りの交通手段。\r
- 参加費以外に自分で負担する費用。\r
\r
君津・袖ヶ浦・市原などからの参加可否についても、募集要項を確認してください。地域名だけで参加できると判断せず、年齢などを含む対象条件をあわせて確認しましょう。\r
\r
## 木更津で、無理のない出会いの一歩を\r
\r
「市外から参加を検討しています。希望する回の会場と終了予定時刻、参加条件を教えてください」\r
\r
参加前の相談は、具体的な一言からで大丈夫です。生活の中で通える範囲を考えることは、出会いの機会を自分らしく選ぶ準備になります。\r
\r
**[開催情報と最新の申込方法を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
ご相談はInstagramのDM、または公式サイト掲載のメール窓口へ。希望する開催回と、確認したい移動のことを添えてお問い合わせください。\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／君津／袖ヶ浦／市原／木更津／アクセス／駐車場／交通費／帰り道／デート／出会い／恋活／婚活／千葉／20代／30代／40代\r
`,Fa=`---\r
title: 40代女性の街コン選び｜木更津で出会いを探す前に確認したいこと\r
date: 2026-10-28\r
category: コラム\r
excerpt: 40代で街コンを検討する女性へ。対象年齢の確認、恋活と婚活の目的、暮らしに合う相手との向き合い方を紹介。木更津で参加できる回を探すための問い合わせ例もまとめました。\r
thumbnail: /images/blog/2026-10-28-40s-women-choosing.jpg\r
---\r
\r
「街コンに興味はあるけれど、40代で参加できるのかな」「若い人ばかりだったら落ち着かないかもしれない」。出会いを探したい気持ちがあっても、募集ページを見ながら迷ってしまうことはありませんか。\r
\r
40代の女性が街コンを選ぶときは、まず希望する回の対象年齢と参加条件を確認しましょう。そのうえで、自分が求める関係や会話の進み方に合うかを考えることが大切です。年齢だけで参加を諦めたり、条件を見ずに申し込んだりせず、確認できる情報から判断していきましょう。\r
\r
木更津で恋活・婚活を考える方へ、申込前に整理したいことをまとめました。\r
\r
## 対象年齢は、イベントごとに確認する\r
\r
「街コン」という名前だけでは、対象となる年代は分かりません。男女で年齢条件が異なる場合や、回ごとに募集条件が変わる場合もあるため、希望する開催回の案内を確認してください。\r
\r
年齢の上限・下限に近いときは、申込時点と開催日時点のどちらで判断するのかも確認したい点です。「40代向け」という表現を見かけても、自分の年齢が対象に含まれるかを確かめてから申し込みましょう。\r
\r
募集対象の年代と、実際に参加する方の年齢構成も同じではありません。同年代がどれくらいいるか気になる場合は、運営が案内できる範囲で聞いてみてください。具体的な内訳が分からないこともあります。\r
\r
## 恋活・婚活の目的を、自分の言葉で整理する\r
\r
「結婚につながる出会いを探したい」「まずは休日に一緒に出かけられる人と知り合いたい」。40代という同じ年代でも、希望する関係は一人ひとり異なります。\r
\r
最初から細かな将来設計を決める必要はありません。ただ、今の気持ちを一文にしておくと、イベントを選ぶときや相手と話すときの手がかりになります。例えば「将来を考えられる方と、まずはゆっくり知り合いたい」という伝え方もできます。\r
\r
独身などの参加条件や、企画がどのような出会いを目的としているかも確認しましょう。恋活の場に来た方が全員すぐに結婚したいとは限りませんし、婚活を考えている方にも希望するペースがあります。\r
\r
## 相手の条件に加えて、今の暮らしとの相性を見る\r
\r
仕事、住む場所、休日の過ごし方。これまで大切にしてきた暮らしがあるからこそ、新しい関係でも守りたいものがあるはずです。\r
\r
例えば、休日はゆっくり休みたいのか、外へ出かけたいのか。連絡は毎日取りたいのか、忙しい日は短いやり取りでもよいのか。相手の職業や年齢だけでは分からないことも、会話の中で少しずつ見えてきます。\r
\r
木更津周辺で出会いを探す場合も、住んでいる場所の近さだけでなく、会える時間や移動の負担を相談できるかが大切です。「近いから必ず会いやすい」と決めず、普段の生活について聞いてみてください。\r
\r
## 年齢を気にして、無理に自分を変えなくていい\r
\r
出会いの場に向けて身だしなみを整えることと、若く見せるために無理をすることは別です。着慣れた服の中から、清潔感があり、座っていても落ち着くものを選ぶ方法もあります。\r
\r
会話でも、知らない話題に無理に合わせる必要はありません。「それはあまり詳しくないので、教えてもらえますか」と伝えることもできます。好きなことや普段の過ごし方を、自分の言葉で話してみましょう。\r
\r
年齢を理由に、気が進まない連絡先交換やデートを受け入れなくても大丈夫です。相手への配慮と同じように、自分がどう感じているかも大切にしてください。\r
\r
## 初めてなら、会話の形式も選ぶ材料にする\r
\r
1人参加を考えているなら、参加できるかに加えて、受付後の流れや話す相手が決まる仕組みを確認しましょう。自由に話しかける形式と、順番に話す形式では、準備したいことが違います。\r
\r
「どちらが出会いやすいか」と一律に決めるより、自分が落ち着いて話せそうかを考えてみてください。進行方法が分からない場合は、募集案内だけで想像せず、運営に聞くことをおすすめします。\r
\r
料金、キャンセル規定、申込成立のタイミングも確認してから手続きを進めましょう。疑問が解消されていない段階で、急いで参加を決める必要はありません。\r
\r
## 木更津街コンで対象となる回を確認したい方へ\r
\r
「40代女性です。現在、私の年齢で参加できる回はありますか。対象条件と当日の流れを知りたいです」\r
\r
このような内容からお問い合わせいただけます。年齢条件を正確に確認したいときは、相談窓口でご自身の年齢をお伝えください。この記事は、40代向けの回の開催や募集を保証するものではありません。最新の案内でご確認ください。\r
\r
**[開催情報と最新の申込方法を確認する｜木更津街コン公式サイト](https://kazusacon.com/)**\r
\r
参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。これからの暮らしを考えながら、自分に合う出会いの場を選んでいきましょう。\r
\r
木更津街コン運営\r
\r
---\r
\r
### 関連キーワード\r
\r
街コン／40代／女性／年齢条件／対象年齢／婚活／恋活／1人参加／出会い／木更津／君津／袖ヶ浦／市原／千葉／30代／50代\r
`,Ia=`---
title: 街コンの対象年齢はいつが基準？誕生日前後の確認方法｜木更津
date: 2026-11-26
category: 初めての方へ
excerpt: 街コンの対象年齢に入るか迷っている女性へ。誕生日前後の年齢の確認、募集条件と参加者の年齢層の違い、問い合わせ例を紹介。千葉・木更津で自分に合う出会いを探すための参加前ガイドです。
thumbnail: /images/blog/2026-11-26-age-requirement.jpg
---

「今は対象年齢だけれど、開催日までに誕生日を迎える」
「募集に書かれた年代の境目にいるので、参加できるか分からない」

街コンの案内を見て、そんな疑問を持つことはありませんか。

参加できる年齢か迷ったときは、募集条件の表記と、年齢を判断する基準日を確認しましょう。申込時の年齢か、開催当日の年齢かは、自己判断せず運営に聞くことが大切です。

千葉・木更津で出会いを探す女性に向けて、年齢条件の読み方と、参加前に使える問い合わせ例をまとめました。

## 「対象年齢」と「参加者の年齢層」は別の情報

まず区別したいのが、申し込める年齢の範囲と、実際に参加する人の年齢層です。

対象年齢は、参加条件として案内されるものです。一方で、参加予定者がどの年代に多いかは、その開催回の申し込み状況によって変わります。

例えば、募集対象が幅広い年代に設定されていても、その範囲の各年代が同じ人数ずつ参加するとは限りません。また、過去の開催写真だけで、今回の参加者の年齢を判断することもできません。

「自分は参加条件を満たすか」と「どんな年代の人と話せそうか」は、分けて確認すると整理しやすくなります。

## 誕生日が近いときは、年齢の基準日を確認する

申し込む日と開催日が離れていると、その間に年齢が変わることがあります。

例えば、現在は29歳で、開催日には30歳になる場合です。この例だけで参加できるかどうかは決まりません。募集に書かれた条件と、その条件をいつの時点で判断するかの確認が必要です。

問い合わせるときは、次のように伝えられます。

> ○月○日の開催回を検討しています。現在29歳ですが、開催日までに30歳になります。対象年齢は、申込時と開催当日のどちらが基準でしょうか？

これは確認のための文例です。木更津街コンの対象年齢や基準日を示すものではありません。

案内に基準が明記されている場合は、その内容に従いましょう。説明が見つからない場合は、申し込みを進める前に確認してください。

## 「20代・30代」などの表記は、詳細まで読む

見出しに年代が書かれていても、詳細欄には具体的な年齢や、別の参加条件が記載されている場合があります。

タイトルだけで判断せず、募集ページや申込案内の条件を最後まで確認しましょう。男女で条件が異なるかどうかも、実際の記載に沿って確認します。

「同年代中心」「大人の出会い」といった雰囲気を表す言葉だけでは、参加条件は分かりません。気になる表現があれば、「女性の参加対象年齢を教えてください」と具体的に聞くと、必要な情報を確認できます。

過去の開催回で参加できた場合も、今回の条件が同じとは限りません。毎回、参加したい開催回の案内を見直してください。

## 条件の境目にいるときは、例外を前提にしない

対象年齢から少し外れていると、「一歳だけなら大丈夫かもしれない」と考えることもあるでしょう。

ただし、近い年齢であっても、参加可能とは限りません。自分の年齢を変えて申告したり、当日相談すればよいと考えて会場へ向かったりせず、事前に確認しましょう。

もし希望する回の条件に合わなければ、別の開催回を検討する方法があります。

> 今回の参加条件には当てはまらないのですが、私の年齢で参加できる開催回があれば教えてください。

開催予定が決まっていなければ、すぐに案内が出ないこともあります。参加できる回が必ずあるとは考えず、確認できる情報をもとに予定を立ててください。

## 同年代がいるか気になるときの聞き方

30代、40代など、自分と近い年代の人がいるか気になるのは自然なことです。

ただ、対象年齢の範囲だけから、参加者の人数や構成までは分かりません。知りたい場合は、運営が案内できる範囲で聞いてみましょう。

> 同年代の方とお話しできる機会を探しています。今回の参加予定者の年代について、案内できる情報はありますか？

募集途中では状況が変わることもあるため、回答があっても当日の構成を保証するものとは限りません。また、他の参加者の個人情報に関わる内容まで求める必要はありません。

年齢層とあわせて、会話の形式や開催時間も確認すると、自分が過ごしやすそうな場かを考えやすくなります。

## 年齢の確認は、自分を評価してもらうためのものではない

参加条件に合うかを聞くとき、「この年齢で問い合わせてよいのかな」と遠慮してしまう方もいるかもしれません。

けれど、確認しているのは、その開催回の募集条件です。条件に合わない回があったとしても、それが自分の魅力や、これからの出会いの可能性を決めるわけではありません。

対象年齢が合うことを確かめたうえで、日程、場所、参加目的なども含めて、自分に合う場を選んでいきましょう。

## 木更津街コンの参加条件を確認したい方へ

最新の開催情報は、木更津街コン公式サイトからご確認ください。年齢条件が分からない場合は、希望する開催回と現在の年齢を添えてお問い合わせいただくと、確認したい内容が伝わります。

**「○月○日の開催回を検討しています。現在○歳ですが、女性の参加条件に当てはまりますか？」**

事前の相談はInstagramのDM、または公式サイト掲載のメール窓口へご連絡ください。

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／対象年齢／年齢制限／誕生日／参加条件／申込前／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,La=`---
title: 街コンに遅れそうなときは？当日の連絡例と参加前の準備｜木更津
date: 2026-11-27
category: 初めての方へ
excerpt: 街コン当日に遅れそうなとき、何を伝えればよいか迷う女性へ。到着見込みの伝え方、途中参加の確認、受付時間と開始時間の違いを解説。木更津で初めて参加する方の準備に。
thumbnail: /images/blog/2026-11-27-running-late.jpg
---

「電車が遅れている」「会場の入口が見つからない」。初めて街コンに参加する日に予定どおりに着けないと、焦ってしまいますよね。1人参加なら、誰かに相談できず不安になることもあるでしょう。

遅れそうだと分かったら、当日用に案内された連絡先へ、申し込み名と参加する開催回、到着見込みを伝えましょう。途中から参加できるかは、開催回のルールや進行によるため、運営の案内を確認する必要があります。

千葉・木更津で出会いを探す女性に向けて、当日の連絡方法と、参加前にできる準備を紹介します。

## 受付時間と開始時間を分けて確認する

参加案内に「受付」と「開始」の両方が書かれていたら、それぞれの時刻を確認してください。開始時刻に会場へ着けばよいとは限りません。

受付には、運営から案内された手続きをする時間が必要です。何分前に到着すべきかは、イベントの指定に従いましょう。早く着けば必ず入場できるとも限らないため、受付開始前の入場を前提にしないことも大切です。

移動を考える際は、最寄り駅や駐車場への到着と、会場入口への到着を分けて見積もります。建物の階数や入口を確認しておくと、着いてから探す手間を減らせます。

## 遅れる連絡には、確認に必要な情報をまとめる

運営が状況を把握できるよう、次の内容を短くまとめましょう。

- 参加する開催日・開催回
- 申し込み時の名前
- 遅れる見込みと、分かる範囲の到着時刻
- 到着後の受付方法など、確認したいこと

例えば、次のような連絡です。

> 本日参加予定の○○です。電車の遅延により、会場到着が○時○分ごろになる見込みです。途中からの参加が可能か、到着後はどちらへ伺えばよいか教えてください。

これは連絡の文例であり、木更津街コンで途中参加が可能であることを示すものではありません。

詳しい事情を長く書くより、いつ着けそうか、何を確認したいかが分かる文章を心がけてみてください。名前などは、公開コメントではなく、運営から指定された連絡窓口へ送ります。

## 到着時刻が分からない場合も、その状態を伝える

交通機関の停止などで、到着見込みが立たない場合もあります。そのときは無理に時刻を決めず、分からないことをそのまま伝えましょう。

> 移動中ですが、現在到着時刻の見込みが立っていません。分かり次第、改めて連絡します。今後の対応についてご案内をお願いします。

その後、大きく状況が変わったら、同じやり取りの中で更新すると経緯が伝わります。別の窓口へ連絡する必要がある場合は、先にどこへ連絡したかも添えてください。

返信がまだないことを、途中参加の了承とは受け取らないようにしましょう。案内に緊急時の連絡方法が書かれていれば、その方法に従います。

## 遅れても参加できるか、料金が変わるかは確認する

「少し遅れるだけだから大丈夫」「参加時間が短くなるから安くなるはず」といった判断は避けましょう。

途中参加の可否、受付できる時間、欠席に切り替わる場合の扱い、料金や返金の条件は、それぞれの運営規定によります。交通事情が理由の場合も、一律の対応があるとは限りません。

この記事では、木更津街コンの遅刻・キャンセル・返金に関する未確認の条件は記載していません。申し込む前に規定を読み、当日の対応で分からないことは運営へ確認してください。

仕事の終了時間などから遅れる可能性があらかじめ分かっている場合は、当日まで待たず、参加を決める前に相談しましょう。

## 木更津の会場へ向かう前に、案内を保存する

木更津周辺からの参加でも、普段行かない建物や出口では迷うことがあります。前日までに次の情報をまとめておくと、当日見返しやすくなります。

- 今回の開催回の会場名・住所・階数
- 受付時間と開始時間
- 当日の連絡先
- 遅刻・欠席時の案内
- 予約名と必要な持ち物

同じイベントに以前参加したことがあっても、今回の会場や受付方法が同じとは限りません。最新の参加案内を使って確認してください。

車で向かう場合は、駐車場が利用できるかも事前に確認しましょう。運転中にメッセージを操作せず、安全に停車してから連絡してください。

## 到着後は、まず受付で案内を受ける

途中参加が認められた場合も、会場に着いたらまず指定された受付へ向かいます。慌てて会話中の席へ入らず、運営に到着を伝えましょう。

必要な説明を聞き逃していたら、「途中からなので、今の進み方を教えてください」と確認して構いません。参加できたことに安心して、分からないまま合わせようとする必要はありません。

遅れたことが気になっても、何度も長く謝り続けるより、挨拶と必要な確認を済ませて、その後の時間を落ち着いて過ごせるとよいですね。

## 不安は、参加を決める前に相談できます

初めての街コンでは、会話や服装に加えて、当日の動き方も気になると思います。連絡先と受付時間を確認しておくことも、出会いの時間を落ち着いて迎える準備の一つです。

**「初めて参加を検討しています。当日の受付時間と、遅れそうな場合の連絡方法を教えてください」**

木更津街コンの開催情報は公式サイトへ。参加前の相談はInstagramのDMまたは公式サイト掲載のメール窓口へご連絡ください。当日の連絡は、参加案内で指定された窓口をご利用ください。

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／遅刻／当日の連絡／受付時間／途中参加／1人参加／初めて／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Ra=`---
title: 街コンのあと、もう一度会うか迷ったら｜気持ちを整理する問いかけ
date: 2026-11-28
category: コラム
excerpt: 街コンで感じよく話せたのに、もう一度会うか決めきれない女性へ。迷いを整理する三つの問い、違いを話したときの相手の反応、短い予定からの誘い方を紹介します。千葉・木更津で恋活や婚活を考える方に。
thumbnail: /images/blog/2026-11-28-see-them-again.jpg
---

街コンで話した相手から連絡が来た。感じのよい人だったけれど、もう一度会うかどうかを決めきれない。好きなものや休日の過ごし方が違ったことが、どこかで引っかかっている。そんな迷いを抱えていませんか。

**もう一度会うか決めるときは、共通点の数を数えるより、違いを話したときの相手の反応と、そのとき自分がどう感じたかを手がかりにしてみてください。** 好きなものが同じでも気を使う関係もあれば、趣味が違っても落ち着いて話せる関係もあります。

千葉・木更津で恋活や婚活を考えている女性に向けて、出会いのあとに迷ったときの整理の仕方をご紹介します。

## 迷ったら、三つの問いで整理する

### もう少し知りたいことはある？

「仕事の話をもう少し聞きたかった」「あのお店の話が気になった」など、小さな関心が残っているか考えてみましょう。最初から強い恋愛感情がなくても、もう少し話したいと思うなら、その気持ちを手がかりにできます。

### 自分の意見も話せた？

相手に合わせるため、ずっとうなずいていなかったでしょうか。「私は家で過ごすのも好きです」と伝えられたなら、そのときの反応も思い出してみてください。自分の好みを話せるかは、次の約束を考えるうえでも役立ちます。

### 会いたい気持ちと、断りにくさを混同していない？

親切にしてもらったことへの感謝と、もう一度会いたい気持ちは、分けて考えてよいものです。「せっかく誘ってくれたから」だけで予定を入れる必要はありません。違和感や負担があるなら、無理に会わない選択もできます。

## 共通点の数だけでは、答えは出ない

好きな映画や音楽が同じだと、初対面でも話のきっかけになります。一方で、共通点が見つからなかったからといって、その場だけで相性を決めきる必要はありません。

例えば、休日の過ごし方が違っていても、「一緒に出かける日と、それぞれ好きなことをする日があってもいい」と考える二人なら、予定を相談できるかもしれません。

逆に、同じ趣味でも、毎週楽しみたい人と月に一度で十分な人では、使いたい時間やお金が違うこともあります。趣味の名前だけでなく、暮らしの中でどのくらい大切にしているかも、少しずつ知っていくとよいでしょう。

## 「詳しくないです」と伝えたあとの反応を振り返る

相手の好きなことを知らないと、話についていこうと頑張ってしまうかもしれません。そんなとき、詳しいふりをしなくても大丈夫です。

「そのスポーツはあまり知らないのですが、どんなところが好きなんですか？」

これは会話の一例です。知識があるかを試される感じがしたのか、分かる言葉で話してくれたのか。こちらの好きなことにも関心を向けてくれたのか。振り返ると、趣味以外の印象も見えてきます。

もちろん、相手も緊張していた可能性はあります。一つの返事だけで人柄を断定するのではなく、会話全体を通して自分がどう感じたかを大切にしてください。

## 会ってみたいなら、二人で選べる短い予定から

もう少し話したいと思ったら、初デートでどちらかの趣味に一日付き合うより、短いお茶など相談しやすい予定から考える方法があります。

「先日はありがとうございました。もう少しお話ししてみたいので、都合が合えば一時間くらいお茶しませんか？」

この文面も誘い方の一例です。木更津周辺で会うなら、お互いが移動しやすい場所や帰る時間も相談しましょう。相手からの提案にそのまま合わせるだけでなく、「その時間なら会えます」「こちらのお店はどうですか」と自分の希望を伝えてみてください。

約束を決めるやり取りも、お互いの都合を相談できるか知る機会になります。次に会うことは、交際を約束することではありません。

## 共通点が少ない自分を、変えなくていい

出会いのために、無理に新しい趣味を作る必要はありません。相手の好きなことを知る楽しさと、自分の好きなことを大事にする気持ちは、両方あってよいと思います。

街コンのあとに振り返るなら、「趣味が合ったか」に加えて、「話を聞いてもらえたか」「また話したいと思ったか」も言葉にしてみてください。誰かに勧められた答えではなく、自分で納得できる選択につながれば十分です。

## 木更津で、実際に話して考える出会いを

木更津街コンへの参加を検討している方は、公式サイトで開催情報をご確認ください。参加前に気になることがあれば、相談からでも構いません。

**「初めて参加を検討しています。当日の会話の進み方を教えてください」**

そんな一言からお問い合わせいただけます。事前の相談はInstagramのDM、または公式サイト掲載のメール窓口へお寄せください。

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／二回目／もう一度会う／趣味が合わない／相性／初デート／誘い方／女性／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,N=`---
title: 街コンのあと女性から連絡してもいい？最初のメッセージ例｜木更津
date: 2026-11-29
category: コラム
excerpt: 街コンで連絡先を交換したあと、女性から連絡してよいか迷っている方へ。最初のメッセージ例、送るタイミングの考え方、返信を待つときの心構え、次のデートへの誘い方を紹介します。
thumbnail: /images/blog/2026-11-29-message-after-event.jpg
---

街コンで楽しく話せた相手と連絡先を交換したものの、「女性から送ると積極的すぎるかな」「相手から来るまで待ったほうがいい？」と迷うことはありませんか。

**もう少し話したいと思ったら、女性から連絡しても構いません。まずは、自分の名前とお礼、その日に話したことを一つ添えるくらいの短いメッセージから考えてみましょう。**

大切なのは、気の利いた文章で相手を振り向かせようと頑張りすぎないことです。千葉・木更津で恋活や婚活をしている女性に向けて、出会いのあとの連絡を整理します。

## 最初は「誰からの連絡か」と「話せてうれしかった」を伝える

連絡先の表示名だけでは、誰からのメッセージかすぐに分からないこともあります。最初の連絡では、会場で名乗った名前を添えると相手が思い出しやすくなります。

例えば、次のような文章です。以下の文面はすべて例であり、実際の参加者のやり取りではありません。

> 今日の街コンでお話しした〇〇です。ありがとうございました。おすすめの映画のお話、楽しかったです！

長い自己紹介をもう一度書いたり、質問をいくつも並べたりする必要はありません。相手と話した内容を一つ入れるだけでも、その人に送っていることが伝わります。

ただし、実際には話していないことや、興味のないことまで合わせなくて大丈夫です。「落ち着いてお話しできてうれしかったです」と、自分が感じたことを添える方法もあります。

## 送る時刻の正解を探しすぎなくていい

当日のうちに送るか、翌日にするか。迷うかもしれませんが、「何時間後なら好印象」と一律に決まるものではありません。

帰宅して一息ついたときや、翌日の落ち着いた時間など、自分が無理なく文章を考えられるタイミングを選びましょう。遅い時間になったなら、翌日に送る選択もできます。

帰り道に急いで送る必要はありません。車で移動しているときは、運転を終えてから。相手とのやり取りを始めるために、自分の帰宅や休む時間を犠牲にしなくてよいのです。

## 質問を添えるなら、答えやすいものを一つ

やり取りを続けたいときは、その日に出た話題から一つ質問してみる方法があります。

> お話に出ていたカフェが気になりました。お店の名前をもう一度教えていただけますか？

「休日は何をしていますか」「好きな食べ物は何ですか」と質問を重ねるより、一つの話題をゆっくりやり取りするほうが、自分も返事を考えやすいでしょう。

質問を必ず入れなければいけないわけでもありません。お礼だけ送って、相手の反応を待つ形でも構いません。毎回自分だけが話題を用意して疲れてしまうなら、無理に会話をつなぎ続けなくても大丈夫です。

## 返信の早さだけで、気持ちを決めつけない

すぐに返事が届かないと、送った文章を何度も見返してしまうこともあるでしょう。でも、仕事中なのか、用事があるのか、どう返そうか考えているのかは、返信がないことだけでは分かりません。

「遅いから興味がない」「早いから好意がある」と、速さだけで判断しないようにしたいところです。返ってきた内容や、その後も互いにやり取りを続けようとしているかを見ていきましょう。

返事がないまま、不安を埋めるために何通も送る必要はありません。相手からの反応を待ちつつ、自分の日常を過ごしてください。返信を催促したり、理由の説明を求めたりせず、いったん連絡を止める選択もできます。

## また会いたいなら、短い予定を提案する

やり取りの中で会いたい気持ちが続いているなら、女性からデートに誘ってもよいでしょう。「いつか行きましょう」だけでは予定が決まりにくい場合は、短いお茶などを提案する方法があります。

> もう少しお話ししてみたいので、都合が合えば今度お茶しませんか？私は来週の土曜か日曜の午後なら空いています。

候補日は、自分の予定に合わせて変えてください。木更津周辺で会うなら、お互いに行きやすい場所も相談しましょう。相手が難しいと言ったときに、別の日の提案があるかなど、実際のやり取りから考えていけば十分です。

誘ったからといって、自分がすべてを決めたり、相手の都合に毎回合わせたりする必要はありません。二人で相談できることも、出会いの先で大切にしたい部分です。

## 木更津で、会って話すところから始めたい方へ

最初の連絡は、関係の答えを出すための試験ではありません。「話せてうれしかった」「また話してみたい」という気持ちを、自分に合う言葉で伝える小さな一歩です。

木更津街コンへの参加を検討している方は、公式サイトで開催情報をご確認ください。当日の流れなど、参加前に気になることがあれば相談からでも構いません。

**事前の相談はInstagramのDM、または公式サイト掲載のメール窓口へお寄せください。**

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／連絡／最初のメッセージ／女性から／デートの誘い方／返信／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,za=`---
title: 街コンの自己紹介で仕事以外に何を話す？女性向けの準備例｜木更津
date: 2026-11-30
category: 初めての方へ
excerpt: 街コンの自己紹介が名前と職業だけで終わってしまう女性へ。最近楽しんだこと、休日の小さな習慣、相手が質問しやすい一言を使った自己紹介例を紹介。千葉・木更津で初めて参加する方の準備に。
thumbnail: /images/blog/2026-11-30-self-introduction-beyond-work.jpg
---

「名前と仕事を伝えたら、その先に何を話せばいいか分からない」。初めての街コンを前に、自己紹介で悩んでいませんか。立派な趣味や面白いエピソードがないと、会話が続かない気がすることもあるでしょう。

**自己紹介では、名前と簡単な仕事の説明に、最近楽しんだことを一つ添えてみてください。相手が質問できる小さな話題があれば、長く話し続けなくても会話を始められます。** 千葉・木更津で出会いを探す女性に向けて、無理なく準備できる方法をご紹介します。

## 自己紹介で、自分のすべてを説明しなくていい

最初のあいさつで、性格や趣味、結婚への考え方まで全部伝えようとすると、話すことが多くなります。自己紹介は、相手と話し始めるための入口と考えてみましょう。

例えば「〇〇です。普段は事務の仕事をしています。最近、家でコーヒーをいれるのを楽しんでいます。よろしくお願いします」。これは架空の自己紹介例です。特別な経験がなくても、普段の生活から会話のきっかけを選べます。

会場ごとに進行や持ち時間は異なるため、実際には当日の案内に合わせてください。長い文章を暗記するより、伝えたいことを二つか三つ思い浮かべておくと、状況に合わせて話せます。

## 「趣味」と呼べるほどでなくても、話題になる

趣味を聞かれると、継続している習い事や得意なことを答えなければと思うかもしれません。でも、最近見た映画、買ってよかったもの、休日によく作る料理も、自分の暮らしが伝わる話題です。

「散歩が好きです」に「途中でパン屋さんに寄るのが楽しみです」と添えると、相手はパンやお店の話へ広げられます。「家で過ごすのが好きです」なら、「最近は短いドラマを少しずつ見ています」と具体的にする方法もあります。

大切なのは、実際に自分が楽しんでいることを選ぶことです。詳しくない趣味を無理に挙げる必要はありません。「まだ始めたばかりです」と伝えることも、自然な自己紹介になります。

## 仕事は、詳しさを自分で選んで伝える

仕事の説明は、会社名や勤務先の詳しい場所まで話さなくてもできます。「接客の仕事です」「医療関係で働いています」など、自分が話しやすい範囲で構いません。

仕事内容を少し添えたいときは、専門用語を避けて「人と話す機会が多いです」「パソコンを使う仕事が中心です」と伝える方法があります。相手が同じ業界に詳しいとは限らないので、短く説明して反応を見るくらいでよいでしょう。

休日や勤務時間の話になっても、勤務表や日々の行動を細かく伝える必要はありません。仕事の話から離れたいときは、「休みの日は、こんなことをしています」と生活の話題へ移れます。

## 自分の一言から、相手への質問につなげる

自己紹介が終わったら、すぐ次の話題を探さなくても大丈夫です。自分が話したことから相手へ質問すると、会話がつながります。

例えば「私は休日に家で映画を見ることが多いです。お休みの日は、出かけることが多いですか？」。これは会話例です。相手が外出派でも、共通点を無理に作らず、「どんなところへ行くんですか？」と聞けます。

一度に質問をいくつも重ねず、返事を聞いてから自分の感想を少し添えてみてください。自己紹介を上手に終えることだけでなく、相手の話を聞く時間も大切にしたいところです。

## 緊張したときのために、短い形も用意する

準備していても、当日は言葉が出てこないことがあります。そのときのために、「名前・仕事・最近の楽しみ」だけの短い形を考えておくと、話し始める手がかりになります。

「〇〇です。販売の仕事をしています。休みの日においしいものを食べに行くのが楽しみです」。ここまで話せれば、その先は相手とのやり取りで広げていけます。

緊張しているなら「少し緊張していますが、よろしくお願いします」と伝えても構いません。明るく話し続ける役を一人で担う必要はありませんし、用意した言葉を一字一句そのまま言う必要もありません。

## 木更津街コンへの参加前に、気になることを相談する

自己紹介の準備をしていて、当日の進め方が気になったら、申込前に確認してみましょう。「初めて参加を検討しています。自己紹介はどのような形で行いますか？」という聞き方でも大丈夫です。

木更津街コンの開催情報は公式サイトでご確認ください。参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へお寄せください。

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／自己紹介／会話のきっかけ／趣味／仕事の話／初めて／1人参加／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Ba=`---
title: 冬の街コン、コートや荷物はどうする？女性の服装と持ち物｜木更津
date: 2026-12-01
category: 初めての方へ
excerpt: 冬の街コンに参加する女性へ。コートを脱いだあとの服装、温度調整、バッグと持ち物、荷物預かりの確認ポイントを紹介。千葉・木更津で初めて参加する方が、当日を落ち着いて過ごすための準備をまとめました。
thumbnail: /images/blog/2026-12-01-winter-outfit.jpg
---

冬の街コンに参加しようと思ったとき、服装と一緒に気になるのがコートや荷物のこと。「厚手のニットで暑くならないかな」「大きなバッグを持っていっても大丈夫？」と迷う方もいるでしょう。

**冬の街コンでは、コートを脱いだ状態で座りやすく、温度を調整できる服装を考えてみてください。荷物預かりの有無は会場によって異なるため、必要なら参加前に運営へ確認しましょう。**

千葉・木更津で初めて街コンに参加する女性に向けて、見た目だけでなく、会話に集中しやすい服装と持ち物の準備を紹介します。

## コートを脱いだあとの服装まで確認する

外出前はコートを着た姿で鏡を見ることが多いかもしれません。ただ、屋内ではコートを脱いで過ごす可能性があります。準備の際は、上着を脱いだ状態でも一度確認しておくとよいでしょう。

例えば、ブラウスにカーディガン、薄手のニットにスカートやパンツなど、自分が落ち着いて過ごせる組み合わせを考えます。会場の服装指定がある場合は、その案内を優先してください。

新しい服を買うことが必須ではありません。手持ちの服のしわや毛玉、袖口の状態を確認するだけでも、当日の準備になります。好印象を目指して普段と違う服を選ぶ場合も、無理なく着られるかを大切にしましょう。

## 暖かさは、一枚の厚さだけで決めない

外の寒さに合わせて厚着をすると、室内で暑く感じても調整しにくい場合があります。逆に、薄着で出かけて移動中に寒さを我慢するのも避けたいところです。

脱ぎ着できる羽織りを使うなど、何を一枚外せばよいか考えておきましょう。ただし、会場の室温や空調は事前に分からないこともあります。「必ず暖かい」「薄着で大丈夫」と決めつけず、自分の寒さの感じ方に合わせて準備してください。

マフラーや手袋も、外したあとにバッグへ入れられるか確認しておくと、手元が散らかりにくくなります。小物をいくつも持つなら、ひとまとめにできる袋を使う方法もあります。

## 立った姿だけでなく、座ったときの着心地も

服を選んだら、自宅で椅子に座ってみてください。ウエストが苦しくないか、裾や胸元が気にならないか、腕を動かしやすいかを確かめます。

会話の途中で服の位置を何度も直したり、苦しさが気になったりすると、相手の話に集中しにくくなるかもしれません。自分が安心して座れることも、服装選びの大切な基準です。

靴も同じです。見た目に加えて、駅や駐車場から会場まで歩けるかを考えましょう。履き慣れない靴を使うなら、事前に短い距離を歩いて確かめておく方法があります。ヒールの高さだけで、街コンにふさわしいかが決まるわけではありません。

## バッグは、必要なものが取り出しやすい大きさに

小さいバッグならよいとは限りません。必要なものを無理に詰め込んで取り出しにくくなるより、中身に合った大きさを選びましょう。

まずは、参加案内で指定された持ち物を確認します。そのうえで、スマートフォン、支払いに必要なもの、ハンカチ、必要な身だしなみ用品などを整理してください。書類や身分証などの要否は、実際の参加案内に従いましょう。

コートを片手に持った状態でも、スマートフォンや財布を取り出せるか試しておくと受付時の準備になります。仕事帰りなどで大きな荷物がある場合は、持ち込みや預かりについて先に確認するとよいでしょう。

## コートや大きな荷物の預かりは、事前に聞く

クローク、ハンガー、ロッカーがあるかは、会場や開催回によって異なります。木更津街コンについても、この記事では荷物預かりの有無を断定していません。

確認する際は、例えば次のように伝えられます。

> 参加を検討しています。コートや大きなバッグを預ける場所はありますか？預かりがない場合、席の近くに置けるかも教えてください。

これは問い合わせ文の例です。預けられる場合も、貴重品の扱いや荷物の大きさに条件があるかを確認してください。自分に必要な情報を先に知っておくことで、当日の持ち物を決めやすくなります。

## 準備の目標は、落ち着いて話せること

冬の街コンの準備では、「何を着れば選ばれるか」だけを考えると、迷いが増えてしまうことがあります。暖かく移動できる、座っていて楽、荷物に困らない。そんな自分の過ごしやすさにも目を向けてみてください。

木更津街コンの開催情報は公式サイトからご確認いただけます。服装や持ち物、当日の流れで分からないことがあれば、参加前の相談からでも構いません。

**相談はInstagramのDM、または公式サイト掲載のメール窓口へお寄せください。**

**[開催情報・お問い合わせはこちら｜木更津街コン公式サイト](https://kazusacon.com/)**

木更津街コン運営

---

### 関連キーワード

街コン／冬／服装／コート／持ち物／バッグ／荷物預かり／初めて／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Va=`---
title: 街コンで話したくないことを聞かれたら？女性のための返し方と距離感
date: 2026-12-02
category: コラム
excerpt: 街コンで勤務先や住まい、過去の恋愛を聞かれて困った女性へ。詳しく答えたくないときの伝え方、話題の変え方、会話を切り上げる判断を紹介。木更津で初めての出会いを考える方へ。
thumbnail: /images/blog/2026-12-02-questions-you-dont-want.jpg
---

街コンで初対面の人と話すとき、「どんな仕事をしているんですか？」「どのあたりに住んでいますか？」と聞かれることがあります。相手を知るきっかけになる一方、会社名や自宅の詳しい場所までは伝えたくないと感じることもあるでしょう。

そんなときは、話せる範囲だけ答えたり、「まだ詳しくは話していないんです」と伝えたりして構いません。質問されたことをすべて答えなければ、会話が成り立たないわけではありません。千葉・木更津で出会いを探す女性へ、自分のペースを守りながら話すための考え方を紹介します。

## 参加条件の確認と、参加者同士の会話を分けて考える

まず区別したいのは、運営が参加条件を確認するために求める情報と、参加者同士の雑談です。申込や受付で必要な情報・持ち物は、各開催回の正式な案内を確認してください。不明点は運営へ問い合わせましょう。

一方、会話相手から聞かれた勤務先名や住所、過去の交際について、その場ですべて説明する必要はありません。「この内容なら話せる」「これはもう少し知り合ってから」と、自分の中で範囲を決めてよいのです。この記事の返答例は、参加条件について事実と違う申告を勧めるものではありません。

## 仕事や住まいは、詳しさを自分で選ぶ

仕事の話なら、会社名ではなく仕事内容を伝える方法があります。以下は実際の参加者の発言ではなく、返し方の例です。

「会社名はまだ控えていますが、事務の仕事をしています」

住まいも、詳しい住所や最寄り駅まで答える必要はありません。

「千葉県内です。詳しい場所は、もう少し知り合ってからお話しできたらと思います」

市名まで伝えるかどうかも自分で判断できます。答えない理由を長く説明したり、別の場所を作り話で答えたりしなくても大丈夫です。伝えられる範囲を短く示すだけでも、自分の意思は表せます。

## 過去の恋愛は、今話せることだけでよい

「前の恋人とはなぜ別れたんですか？」と聞かれ、言葉に詰まることもあるかもしれません。振り返るのがつらいことや、初対面では話しにくい事情まで説明しなくて構いません。

「過去の詳しい話は、今は控えたいです」

もし会話を続けたいなら、「これからは、一緒に落ち着いて過ごせる関係がいいなと思っています」と、今の希望へ話を移す方法もあります。ただし、話題を変えて場を盛り上げるところまで、自分だけが引き受ける必要はありません。

相手に悪意があるかどうかを、その場で決める必要もありません。まずは、自分が話したいかどうかを基準にしてください。

## 話題を変えるなら、身近な話へ

答えづらい質問のあとも会話を続けたい場合は、食べ物や休日など、話しやすい話題に移してみましょう。

「その話はまた今度にしてもいいですか？先ほど、お料理が好きだとおっしゃっていましたよね」

相手が話していた内容に戻ると、新しい質問を急いで探さずに済みます。木更津で気になっているお店の話なども入口になりますが、よく行く日時や生活経路まで詳しく伝える必要はありません。

返し方を何種類も暗記するより、「詳しくは、もう少し知り合ってから」と一つ用意しておくくらいで十分です。言い方が少しぎこちなくても、それだけで失礼になるわけではありません。

## 繰り返し聞かれるときは、会話を終える選択も

一度控えたいと伝えたのに同じ質問が続くなら、よりはっきり「そのことはお答えしません」と伝えて構いません。笑顔でやわらげたり、何度も謝ったりしなくても大丈夫です。

困ったときは会話を切り上げ、運営スタッフに相談することも考えてください。当日の相談方法やスタッフの所在が心配なら、参加前に確認しておくとよいでしょう。具体的な進行や対応体制は、開催回の案内に沿って確かめてください。

相手がこちらの希望を受け止めてくれるかどうかも、関係を考える手がかりになります。会話が盛り上がったかだけでなく、無理をせずに話せたかも大切にしてみてください。

## 木更津街コンへの参加を考えている方へ

出会いの場に参加することと、最初から自分のすべてを話すことは別です。少しずつ知り合う中で、話したいことが増えていく関係を考えてみませんか。

開催情報・申込方法は、[木更津街コン公式サイト](https://kazusacon.com/)の最新案内をご確認ください。参加前の相談はInstagramのDM、または公式サイト掲載のメール窓口へ。

「初めての参加を検討しています。当日、会話で困ったときの相談方法を教えてください」など、気になることからお問い合わせください。

木更津街コン運営

---

### 関連キーワード

街コン／会話／話したくない質問／勤務先／住まい／過去の恋愛／個人情報／安全／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Ha=`---
title: 街コン後に反省ばかりしてしまう女性へ｜次の出会いにつなげる振り返り方
date: 2026-12-03
category: コラム
excerpt: 街コンの帰り道に「あの返事でよかった？」と考え込む女性へ。事実と思い込みを分ける方法、相性を振り返る視点、次回の小さな目標を紹介。木更津で自分のペースの恋活を考える方に。
thumbnail: /images/blog/2026-12-03-after-event-reflection.jpg
---

街コンが終わった帰り道、「もっと質問すればよかった」「あの返事は変だったかな」と、会話の一場面を何度も思い返してしまう。出会いを楽しみにしていた分だけ、うまくできなかったところが気になることもあるでしょう。

振り返るなら、相手の気持ちを想像して自分を採点するより、実際にあったこと、自分が感じたこと、次に試したいことを分けてみてください。一度の参加ですべての答えを出す必要はありません。千葉・木更津で恋活を考える女性へ、出会いのあとに自分を責めすぎないための整理の仕方を紹介します。

## 「起きたこと」と「想像したこと」を分ける

例えば、会話の途中で少し沈黙があったとします。「少し話が止まった」は起きたことですが、「退屈だと思われた」は、相手に確認していなければ想像です。

相手が言葉を選んでいた可能性も、緊張していた可能性もあります。どれが正しいか分からない段階では、悪い理由だけに決めなくて大丈夫です。無理に「きっと好かれた」と考え直す必要もありません。「理由はまだ分からない」で止めておくこともできます。

メモをするなら、「会話が一度止まった。そのあと食べ物の話をした」と、見聞きしたことだけを短く書いてみましょう。想像を事実として扱わないだけでも、振り返る内容は変わります。

## 好かれたかどうかより、自分の感覚も確認する

出会いの場では、相手からどう見られたかに意識が向きがちです。でも、次につながる相手を考えるには、自分がどう過ごせたかも大切です。

話している間に無理に笑っていなかったか。自分の話も聞いてもらえたか。意見が違ったときも、落ち着いて話せたか。たくさん盛り上がった相手だけでなく、自然に言葉が出てきた相手を思い出してみてください。

「優しい人だったけれど、また会いたいかはまだ分からない」という感覚でも構いません。良い人だと思うことと、交際したいと思うことを、その日のうちに同じ答えにまとめる必要はありません。

## 振り返りは、三つの短いメモで十分

長い反省会になりそうなら、次の三つだけ書く方法があります。

- 話しやすかった場面
- 自分が疲れた場面
- 次に一つだけ試したいこと

例えば、「好きな食べ物の話は自然に続いた」「質問を探し続けて疲れた」「次は自分の話も一言添えてみる」。これは記入例であり、実際の参加者の体験談ではありません。

うまくできたことを無理に見つける必要はありませんが、「あいさつできた」「聞きたいことを一つ聞けた」など、実際にできたことも同じように記録しましょう。反省点だけを集めたメモにしないことがポイントです。

## 相手からの連絡だけで、その日の価値を決めない

連絡先を交換したあと、返信が来るかどうかが気になることもあるでしょう。ただし、返信の速さや有無だけでは、相手の事情までは分かりません。返事が遅い理由を延々と考えても、確認できないことは残ります。

また、連絡先交換やマッチングの結果は、その場での出会いの一つの結果です。自分の魅力全体を評価する点数ではありません。今回、話しやすい話題や自分に合う距離感が少し分かったなら、その気づきは次の場面にも持っていけます。

誰かに連絡したいと思ったときは、自分がまた話したいかを確かめてから判断しましょう。結果を取り戻すために、気が進まない相手へ連絡する必要はありません。

## 次の目標は、自分で実行できる小さなことにする

「次こそ必ず交際につなげる」など、相手の意思にも左右される目標だけだと、達成できなかったときに自分を責めやすくなります。

「最初にあいさつする」「気になった話題を一つ聞く」「疲れたら無理を重ねない」など、自分で選べる行動を一つ決めてみてください。話し方や服装を一度にすべて変えようとしなくても構いません。

その日に次の参加を決めなくても大丈夫です。休んでから、もう一度出かけたいかを考える。出会いを探す時間と、普段の生活を楽しむ時間の両方を残しておきましょう。

## 当日の進行で困ったことは、運営への相談に分ける

会話の相性と、イベントの進め方についての疑問は別に整理できます。「会話の切り替わり方が分からなかった」など、具体的な困りごとがあれば、運営へ伝えることも選択肢です。相手の気持ちは分からなくても、当日の進行や次回の案内について確認できることはあります。

[木更津街コン公式サイト](https://kazusacon.com/)で開催情報・申込方法の最新案内をご確認ください。参加前の相談や、当日の進行について確認したいことは、InstagramのDMまたは公式サイト掲載のメール窓口へお問い合わせください。

一度の出会いを、自分への厳しい採点で終わらせずに。どんな時間なら自分らしく過ごせるのかを知る機会として、次の一歩を考えてみませんか。

木更津街コン運営

---

### 関連キーワード

街コン／振り返り／うまく話せなかった／反省／自己肯定感／恋活／婚活／1人参加／出会い／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Ua=`---
title: 街コンに友達と参加するときは？女性同士で決めておきたい距離感と準備
date: 2026-12-04
category: コラム
excerpt: 街コンへ友達と参加したい女性へ。申込前の確認、内輪話にならない会話、別々に話す時間、帰りの相談まで紹介。友達との安心感と自分らしい出会いを両立するための準備をまとめました。
thumbnail: /images/blog/2026-12-04-with-friends-distance.jpg
---

「一人で行くのは緊張するけれど、友達となら参加してみたい」。街コンを探すとき、そんな気持ちになる女性もいるでしょう。一緒に会場へ向かう相手がいると心強い一方、友達に気を使って自分から話しかけにくくなることも考えられます。

友達と参加するなら、申し込みや席の扱いを確認したうえで、「別々に話す時間があっても大丈夫」「帰り方は先に相談する」と決めておく方法があります。千葉・木更津で出会いを探す方へ、友達との関係を大切にしながら、自分のペースで過ごすための準備を紹介します。

## 友達と行けることと、同じ席になれることは別

最初に確認したいのは、希望する開催回で友達同士の参加が可能か、申し込みはそれぞれ必要かという点です。代表者がまとめて申し込めるとは限りません。参加条件も、一人ずつ確認しましょう。

また、一緒に申し込めても、同じテーブルやグループになるとは限りません。席替えや会話の進め方によっては、別々に過ごす時間も考えられます。木更津街コンの具体的な申込方法や席の扱いは、公式サイトの最新案内を確認し、不明点を運営へ問い合わせてください。

「友人と二人で参加を検討しています。申し込みは個別に必要ですか？当日の席やグループ分けについても教えてください」と聞くと、確認したいことが伝わります。

## 参加前に、別々に話す時間を認め合う

友達と一緒にいることが、ずっと同じ行動を取る約束になると、気になる人がいても動きにくくなります。そこで、「会場では、それぞれ話したい人と話してみよう」と先に共有しておくのがおすすめです。

ただし、自由に移動できるかどうかは当日の進行によります。会場の案内に従うことを前提に、友達が自分と違う相手と話すことを気まずく感じなくてよい、と確認しておきましょう。

反対に、「絶対に別行動しよう」と無理に決める必要もありません。どちらかが不安を感じたとき、どう声をかけるかまで話しておくと、自分たちなりの過ごし方を考えやすくなります。

## 内輪話は、初対面の人も分かる形にする

友達が隣にいると、普段の呼び名や二人だけが知っている出来事が出やすくなります。親しさが伝わる話でも、初めて聞く人には内容が分からないことがあります。

例えば、「この前のあのお店、面白かったよね」で終わらず、「先日、友達と初めてのお店でランチをしたんです」と短く説明を添えてみましょう。そのうえで「休日は外で食事をすることがありますか？」と聞けば、相手も会話に入りやすくなります。

友達の失敗談や恋愛歴を、その場の盛り上げ役として使うのは控えたいところです。本人が話していない情報を代わりに紹介せず、それぞれが話したい内容を選べるようにしましょう。

## 友達の印象と、自分の気持ちを分ける

同じ人と話しても、友達と自分では感じ方が違うことがあります。友達が「すごく話しやすかった」と感じた相手に、自分はまだよく分からないと思っても自然です。

友達の意見は一つの視点として聞きつつ、自分が無理なく話せたか、もう少し知りたいと思ったかを確かめてみてください。「友達がすすめるから」という理由だけで、次の約束を決める必要はありません。

もし同じ相手が気になっても、相手を取り合うような約束や、どちらかが必ず諦める決まりを作る必要はありません。相手にも意思があることを忘れず、自分や友達の気持ちを一方的に決めない距離感を大切にしましょう。

## 帰り方は、会話が始まる前に相談しておく

「一緒に帰るつもりだったのに、友達には別の予定ができた」。そんな行き違いを防ぐために、帰る時間や交通手段は先に相談しておくとよいでしょう。

一緒に帰る予定を変える場合は、黙って離れず、相手に伝える。別々に帰る可能性があるなら、それぞれの帰路を自分でも確認する。連絡を取り合うタイミングも決めておくと、当日その都度迷わずに済みます。

この話し合いは、イベント後の予定を増やすためではありません。どちらかが無理に残ったり、気が進まない誘いに付き合ったりしないための準備です。

## 友達との参加も、自分の一歩として選ぶ

一人参加と友達との参加に、どちらが必ず出会えるという正解はありません。自分が参加しやすい形を考え、その開催回のルールと合うかを確認することが大切です。

友達が参加できなくなった場合も、自分だけで参加するかどうかは改めて考えて構いません。申込後の変更・キャンセルについては、申し込む前に規定を確認しておきましょう。

開催情報・申込方法は、[木更津街コン公式サイト](https://kazusacon.com/)の最新案内をご覧ください。友達同士の参加や当日の進行についての相談は、InstagramのDM、または公式サイト掲載のメール窓口へ。気になる点を確認してから、自分に合う参加の仕方を選んでみてください。

木更津街コン運営

---

### 関連キーワード

街コン／友達と参加／2人参加／申込方法／席／内輪話／帰り方／女性／出会い／恋活／婚活／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`,Wa=`---
title: 街コンの問い合わせは何を書く？初めての女性向けDM例文
date: 2026-12-07
category: 初めての方へ
excerpt: 街コンへの参加が気になるけれど、問い合わせの文章で迷う女性へ。1人参加や当日の進み方など、確認したいことを短く伝えるDM例文を紹介。申込みと事前相談を分け、納得して参加を考えるための準備をまとめました。
thumbnail: /images/blog/2026-12-07-inquiry-message.jpg
---

街コンの案内を見て、少し気になっている。でも、問い合わせ画面を開くと「何から書けばいいんだろう」と手が止まってしまう。

参加するか決めていないのに質問してよいのか、初歩的なことを聞いてもよいのか。文章を考えているうちに、そのまま画面を閉じてしまうこともあるかもしれません。

問い合わせは、参加を判断するために分からないことを確かめる機会です。長い自己紹介や、きちんと整えた文章がなくても、気になっている回と質問が伝われば相談を始められます。

今回は、初めて街コンを検討する女性に向けて、DMやメールで使える伝え方を紹介します。文中の例文は、実際の参加者の発言ではなく、問い合わせ文の見本です。

## 最初のメッセージは「検討中です」から

参加するか迷っているなら、その状態をそのまま伝えて構いません。

「初めまして。木更津街コンへの参加を検討しています。申し込む前に、当日の流れについて質問してもよいでしょうか？」

このように、何を検討していて、何を確認したいかを書くと、相談の内容が伝わります。

気になる開催回がある場合は、その日付を添えましょう。日付が分からなければ、見ている告知の画像や投稿を共有する方法もあります。複数の案内を見比べているときも、どの回についての質問かをそろえると、行き違いを減らせます。

## 「1人参加が不安」は、場面に分けて聞いてみる

1人参加が気になっていても、何が不安なのかを言葉にしにくいことがあります。そんなときは、会場に着いてからの場面を想像してみてください。

受付後にどこへ行けばよいか。席は決まっているのか。自分から相手を探して話しかける形なのか。

例えば、次のように聞けます。

「初めてで、1人での参加を考えています。受付後の案内と、会話が始まるまでの流れを教えてください」

「1人でも大丈夫ですか？」という聞き方でも構いませんが、知りたい場面を添えると、参加後の様子を具体的に考えやすくなります。なお、席の決め方や進行は、参加を検討している回について確認してください。

## 服装や持ち物は、案内を読んで残った疑問を聞く

服装や持ち物が心配な場合は、まず告知や申込案内を確認しましょう。そのうえで、分からない点を質問すると整理しやすくなります。

「服装について確認したいです。普段着で参加できますか？避けたほうがよい服装があれば教えてください」

「当日の持ち物を確認したいです。事前に準備が必要なものはありますか？」

周りに合わせるために、先に新しい服を買う必要はありません。会場の雰囲気や服装の指定を確認してから、手持ちの服で考えることもできます。

持ち物についても、別のイベントで必要だったものが、そのまま当てはまるとは限りません。その回の案内を基準に準備しましょう。

## 参加条件は、自己判断で決めずに確認する

対象年齢や参加条件の読み方に迷ったときも、問い合わせを活用できます。

「掲載されている参加条件について質問があります。年齢は申込時と開催当日のどちらを基準に確認すればよいでしょうか？」

条件に当てはまるかを確認するため、必要に応じて運営から追加の質問がある場合もあります。最初のメッセージでは、何について確認したいかを伝えるところから始めてください。

自宅の詳しい住所や勤務先、身分証の画像などを、質問と関係なく先に送る必要はありません。相談に必要な情報と、申込みで求められる情報は分けて考えるとよいでしょう。

## 質問は、まず一番気になることから

不安をすべて解消しようとして、長い文章になってしまうこともあります。その場合は、参加を考えるうえで特に大切な質問を、一つか二つ選んでみましょう。

例えば、仕事の都合があるなら受付・終了時間。費用が気になるなら参加費に含まれる内容。初めての場が不安なら当日の進み方です。

返答を読んでも分からないところがあれば、「この部分は、こういう意味でしょうか」と追加で確認できます。一度の文章で完璧に説明しようとしなくても大丈夫です。

## 問い合わせと申込みは、手順を分けて確認する

質問に答えてもらったことで、参加が確定したと思い込まないようにしましょう。

参加したいと思ったら、公式サイトの最新案内に沿って申込方法を確認してください。申込みの受付と参加確定の扱いが分からない場合も、運営への確認が必要です。

すぐに返答がないときは、案内に返信目安があるかを確認し、少し時間を置いてみてください。問い合わせ先を何度も変えるより、同じやり取りの中で確認すると、それまでの相談内容も伝わりやすくなります。

## 木更津街コンへの相談は、短い一言から

[木更津街コン公式サイト](https://kazusacon.com/)で開催情報・申込方法の最新案内をご確認ください。参加前の相談は、InstagramのDMまたは公式サイト掲載のメール窓口へお寄せください。

「初めて参加を考えています。当日の流れを教えてください」

そんな一言からで構いません。知りたいことを確かめて、自分に合うかを考えてから、参加を選んでいただけたらうれしいです。

木更津街コン運営

---

### 関連キーワード

街コン／問い合わせ／DM／例文／初めて／1人参加／服装／持ち物／参加条件／恋活／婚活／出会い／木更津／君津／袖ヶ浦／市原／千葉／20代／30代／40代
`;function Ga(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Ka=Ga();function qa(e){Ka=e}var Ja={exec:()=>null};function Ya(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function P(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(F.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var Xa=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),F={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:Ya(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:Ya(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:Ya(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:Ya(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:Ya(e=>RegExp(`^ {0,${e}}(?:</?(?:${fo})(?: +|$|/?>)|<(?:script|pre|style|textarea|!--))`,`i`)),blockquoteBeginRegex:Ya(e=>RegExp(`^ {0,${e}}>`))},Za=/^(?:[ \t]*(?:\n|$))+/,Qa=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,$a=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,eo=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,to=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,no=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ro=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,io=P(ro).replace(/bull/g,no).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),ao=P(ro).replace(/bull/g,no).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),oo=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,so=/^[^\n]+/,co=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,lo=P(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,co).replace(`title`,/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),uo=P(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,no).getRegex(),fo=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,po=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,mo=P(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,po).replace(`tag`,fo).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ho=e=>P(oo).replace(`hr`,eo).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,fo).getRegex(),go=ho(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),_o=ho(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),vo={blockquote:P(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace(`paragraph`,_o).getRegex(),code:Qa,def:lo,fences:$a,heading:to,hr:eo,html:mo,lheading:io,list:uo,newline:Za,paragraph:go,table:Ja,text:so},yo=P(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,eo).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,fo).getRegex(),bo={...vo,lheading:ao,table:yo,paragraph:P(oo).replace(`hr`,eo).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,yo).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,fo).getRegex()},xo={...vo,html:P(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace(`comment`,po).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Ja,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:P(oo).replace(`hr`,eo).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,io).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},So=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Co=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,wo=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,To=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Eo=/[\p{P}\p{S}]/u,Do=/[\s\p{P}\p{S}]/u,Oo=/[^\s\p{P}\p{S}]/u,ko=P(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Do).getRegex(),Ao=/[\p{Pi}\p{Ps}"']/u,jo=/(?!~)[\p{P}\p{S}]/u,Mo=/(?!~)[\s\p{P}\p{S}]/u,No=/(?:[^\s\p{P}\p{S}]|~)/u,Po=P(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,Xa?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Fo=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Io=P(Fo,`u`).replace(/punct/g,Eo).getRegex(),Lo=P(Fo,`u`).replace(/punct/g,jo).getRegex(),Ro=P(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Ao).replace(/punct/g,Eo).getRegex(),zo=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,Bo=P(zo,`gu`).replace(/notPunctSpace/g,Oo).replace(/punctSpace/g,Do).replace(/punct/g,Eo).getRegex(),Vo=P(zo,`gu`).replace(/notPunctSpace/g,No).replace(/punctSpace/g,Mo).replace(/punct/g,jo).getRegex(),Ho=P(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Oo).replace(/punctSpace/g,Do).replace(/punct/g,Eo).getRegex(),Uo=P(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Oo).replace(/punctSpace/g,Do).replace(/punct/g,Eo).getRegex(),Wo=P(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Oo).replace(/punctSpace/g,Do).replace(/punct/g,Eo).getRegex(),Go=P(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Eo).getRegex(),Ko=P(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Oo).replace(/punctSpace/g,Do).replace(/punct/g,Eo).getRegex(),qo=P(/\\(punct)/,`gu`).replace(/punct/g,Eo).getRegex(),I=P(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),L=P(po).replace(`(?:-->|$)`,`-->`).getRegex(),Jo=P(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,L).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Yo=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Xo=P(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,Yo).getRegex(),Zo=P(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace(`label`,Xo).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace(`title`,/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Qo=P(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Xo).replace(`ref`,co).getRegex(),$o=P(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,co).getRegex(),es=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,ts=P(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,Yo).getRegex(),R=P(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,P(/^!?\[(label)\]\[(ref)\]/).replace(`label`,ts).replace(`ref`,es).getRegex()).replace(`nolink`,P(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,es).getRegex()).getRegex(),ns=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,rs={_backpedal:Ja,anyPunctuation:qo,autolink:I,blockSkip:Po,br:wo,code:Co,del:Ja,delLDelim:Ja,delRDelim:Ja,emStrongLDelim:Io,emStrongRDelimAst:Bo,emStrongRDelimUnd:Uo,escape:So,link:Zo,nolink:$o,punctuation:ko,reflink:Qo,reflinkSearch:R,tag:Jo,text:To,url:Ja},is={...rs,emStrongLDelim:Ro,emStrongRDelimAst:Ho,emStrongRDelimUnd:Wo,link:P(/^!?\[(label)\]\((.*?)\)/).replace(`label`,Xo).getRegex(),reflink:P(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,Xo).getRegex()},as={...rs,emStrongRDelimAst:Vo,emStrongLDelim:Lo,delLDelim:Go,delRDelim:Ko,url:P(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`protocol`,ns).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:P(/^(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace(`protocol`,ns).getRegex()},os={...as,br:P(wo).replace(`{2,}`,`*`).getRegex(),text:P(as.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},ss={normal:vo,gfm:bo,pedantic:xo},cs={normal:rs,gfm:as,breaks:os,pedantic:is},ls={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},us=e=>ls[e];function z(e,t){if(t){if(F.escapeTest.test(e))return e.replace(F.escapeReplace,us)}else if(F.escapeTestNoEncode.test(e))return e.replace(F.escapeReplaceNoEncode,us);return e}function ds(e){try{e=encodeURI(e).replace(F.percentDecode,`%`)}catch{return null}return e}function fs(e,t){let n=e.replace(F.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(F.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(F.slashPipe,`|`);return n}function ps(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function ms(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&F.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function hs(e){return e.toLowerCase().toUpperCase().toLowerCase()}function gs(e,t){if(e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}function _s(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function vs(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`),c=e[0].charAt(0)===`!`;r.state.inLink=!0;let l=r.state.linkEmitted,u=r.state.inRawBlock;r.state.linkEmitted=!1;let d=r.inlineTokens(s),f=r.state.linkEmitted;if(r.state.linkEmitted=l,r.state.inLink=!1,!c){if(f){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:d}}function ys(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function bs(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var xs=class{options;rules;lexer;constructor(e){this.options=e||Ka}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:ms(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=ys(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=ps(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:ps(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:ps(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=ps(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`)break;if(u?.type===`blockquote`){let t=u,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``),s=this.blockquote(o);i[i.length-1]=s,n=`${n}
${a}`,r=r.substring(0,r.length-t.text.length)+s.text;break}if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o,n=n.substring(0,n.length-u.raw.length)+o.raw,r=r.substring(0,r.length-t.raw.length)+o.raw,e=a.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:`list`,raw:``,ordered:r,start:r?+n.slice(0,-1):``,loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:`[*+-]`);let a=this.rules.other.listItemRegex(n),o=!1;for(;e;){let n=!1,r=``,s=``;if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;r=t[0],e=e.substring(r.length);let c=_s(t[2].split(`
`,1)[0],t[1].length),l=e.split(`
`,1)[0],u=!c.trim(),d=0;if(this.options.pedantic?(d=2,s=c.trimStart()):u?d=t[1].length+1:(d=c.search(this.rules.other.nonSpaceChar),d=d>4?1:d,s=c.slice(d),d+=t[1].length),u&&this.rules.other.blankLine.test(l)&&(r+=l+`
`,e=e.substring(l.length+1),n=!0),!n){let t=this.rules.other.nextBulletRegex(d),n=this.rules.other.hrRegex(d),i=this.rules.other.fencesBeginRegex(d),a=this.rules.other.headingBeginRegex(d),o=this.rules.other.htmlBeginRegex(d),f=this.rules.other.blockquoteBeginRegex(d);for(;e;){let p=e.split(`
`,1)[0],m;if(l=p,this.options.pedantic?(l=l.replace(this.rules.other.listReplaceNesting,`  `),m=l):m=l.replace(this.rules.other.tabCharGlobal,`    `),i.test(l)||a.test(l)||o.test(l)||f.test(l)||t.test(l)||n.test(l))break;if(m.search(this.rules.other.nonSpaceChar)>=d||!l.trim())s+=`
`+m.slice(d);else{if(u||c.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||i.test(c)||a.test(c)||n.test(c))break;s+=`
`+l}u=!l.trim(),r+=p+`
`,e=e.substring(p.length+1),c=m.slice(d)}}i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test(r)&&(o=!0)),i.items.push({type:`list_item`,raw:r,task:!!this.options.gfm&&this.rules.other.listIsTask.test(s),loose:!1,text:s,tokens:[]}),i.raw+=r}let s=i.items.at(-1);if(s)s.raw=s.raw.trimEnd(),s.text=s.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let e of i.items)if(this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]),!i.loose){let t=e.tokens.filter(e=>e.type===`space`);i.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e of i.items){let t=e.tokens[0];if(e.task&&(t?.type===`text`||t?.type===`paragraph`)){e.text=e.text.replace(this.rules.other.listReplaceTask,``),t.raw=t.raw.replace(this.rules.other.listReplaceTask,``),t.text=t.text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}let n=this.rules.other.listTaskCheckbox.exec(e.raw);if(n){let t={type:`checkbox`,raw:n[0]+` `,checked:n[0]!==`[ ]`};e.checked=t.checked,i.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=t.raw+e.tokens[0].raw,e.tokens[0].text=t.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(t)):e.tokens.unshift({type:`paragraph`,raw:t.raw,text:t.raw,tokens:[t]}):e.tokens.unshift(t)}}else e.task&&=!1}if(i.loose)for(let e of i.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return i}}html(e){let t=this.rules.block.html.exec(e);if(t){let e=ms(t[0]);return{type:`html`,block:!0,raw:e,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:e}}}def(e){let t=this.rules.block.def.exec(e);if(t){let e=hs(t[1]).replace(this.rules.other.multipleSpaceGlobal,` `),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:ps(t[0],`
`),href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=fs(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:ps(t[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(fs(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:ps(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let n=t[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&bs(e,t[1],n,this.rules))return;let r=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=ps(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=gs(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let i=t[2],a=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(i);e&&(i=e[1],a=e[3])}else a=t[3]?t[3].slice(1,-1):``;return i=i.trim(),this.rules.other.startAngleBracket.test(i)&&(i=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?i.slice(1):i.slice(1,-1)),vs(t,{href:i&&i.replace(this.rules.inline.anyPunctuation,`$1`),title:a&&a.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&bs(e,n[1],r,this.rules))return;let i=t[hs((n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal,` `))];if(!i){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return vs(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(r[1]||r[3])||!n||this.rules.inline.punctuation.exec(n))){let i=[...r[0]].length-1,a,o,s=i,c=0,l=r[0][0],u=n===l,d=l===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,t=t.slice(-1*e.length+i);(r=d.exec(t))!==null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){s+=o;continue}if(r[5]||r[6]){if(i%3&&!((i+o)%3)){c+=o;continue}if(u)break}if(s-=o,s>0)continue;o=Math.min(o,o+s+c);let t=[...r[0]][0].length,n=e.slice(0,i+r.index+t+o);if(Math.min(i,o)%2){let e=n.slice(1,-1);return{type:`em`,raw:n,text:e,tokens:this.lexer.inlineTokens(e)}}let l=n.slice(2,-2);return{type:`strong`,raw:n,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim;for(s.lastIndex=0,t=t.slice(-1*e.length+n);(r=s.exec(t))!==null;){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:t[0],escaped:e}}}},Ss=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||Ka,this.options.tokenizer=this.options.tokenizer||new xs,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,top:!0};let t={other:F,block:ss.normal,inline:cs.normal};this.options.pedantic?(t.block=ss.pedantic,t.inline=cs.pedantic):this.options.gfm&&(t.block=ss.gfm,t.inline=this.options.breaks?cs.breaks:cs.gfm),this.tokenizer.rules=t}static get rules(){return{block:ss,inline:cs}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(F.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(F.tabCharGlobal,`    `).replace(F.spaceLine,``));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let i;if(this.options.extensions?.block?.some(n=>(i=n.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.space(e)){e=e.substring(i.raw.length);let n=t.at(-1);i.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(i);continue}if(i=this.tokenizer.code(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if(i=this.tokenizer.fences(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.heading(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.hr(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.blockquote(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.list(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.html(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.def(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.raw,this.inlineQueue.at(-1).src=n.text):this.tokens.links[i.tag]||(this.tokens.links[i.tag]={href:i.href,title:i.title},t.push(i));continue}if(i=this.tokenizer.table(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.lheading(e)){e=e.substring(i.raw.length),t.push(i);continue}let a=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(a=e.substring(0,t+1))}if(this.state.top&&(i=this.tokenizer.paragraph(a))){let r=t.at(-1);n&&r?.type===`paragraph`?(r.raw+=(r.raw.endsWith(`
`)?``:`
`)+i.raw,r.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=r.text):t.push(i),n=a.length!==e.length,e=e.substring(i.raw.length);continue}if(i=this.tokenizer.text(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,hs(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,t=n=>{let r=n.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,hs(n.slice(r+1,-1))))return n;if(r>1&&n.charAt(0)!==`!`){let i=n.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,t)+`][`+`a`.repeat(n.length-r-2)+`]`}return`[`+`a`.repeat(n.length-2)+`]`};n=n.replace(e,t)}n=n.replace(this.tokenizer.rules.inline.anyPunctuation,e=>`+`.repeat(e.length)),n=n.replace(this.tokenizer.rules.inline.blockSkip,(e,t,n)=>{let r=n?n.length:0;return e.slice(0,r)+`[`+`a`.repeat(e.length-r-2)+`]`}),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(n=>(o=n.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let n=t.at(-1);o.type===`text`&&n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(e,n,i)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(e,n,i)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let s=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(s)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let n=t.at(-1);n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},Cs=class{options;parser;constructor(e){this.options=e||Ka}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(F.notSpaceStart)?.[0],i=e?e.replace(F.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+z(r)+`">`+(n?i:z(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:z(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${z(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?z(n,!0):this.parser.parseInline(r),o=ds(e);if(o===null)return a;e=z(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+z(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=ds(e);if(i===null)return z(n);e=i;let a=`<img src="${z(e)}" alt="${z(n)}"`;return t&&(a+=` title="${z(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:z(e.text)}},ws=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return``+e}image({text:e}){return``+e}br(){return``}checkbox({raw:e}){return e}},Ts=class e{options;renderer;textRenderer;constructor(e){this.options=e||Ka,this.options.renderer=this.options.renderer||new Cs,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new ws}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n||``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e||``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},Es=class{options;block;constructor(e){this.options=e||Ka}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?Ss.lex:Ss.lexInline}provideParser(e=this.block){return e?Ts.parse:Ts.parseInline}},Ds=new class{defaults=Ga();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Ts;Renderer=Cs;TextRenderer=ws;Lexer=Ss;Tokenizer=xs;Hooks=Es;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)n=n.concat(this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)n=n.concat(this.walkTokens(e.tokens,t));break}case`list`:{let e=r;n=n.concat(this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);n=n.concat(this.walkTokens(i,t))}):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Cs(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n||``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new xs(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new Es;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=Es.passThroughHooks.has(n)?e=>{if(this.defaults.async&&Es.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(this.defaults.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(r.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return Ss.lex(e,t??this.defaults)}parser(e,t){return Ts.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?Ss.lex:Ss.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?Ts.parse:Ts.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?Ss.lex:Ss.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?Ts.parse:Ts.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+z(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function B(e,t){return Ds.parse(e,t)}B.options=B.setOptions=function(e){return Ds.setOptions(e),B.defaults=Ds.defaults,qa(B.defaults),B},B.getDefaults=Ga,B.defaults=Ka;function Os(...e){return Ds.use(...e),B.defaults=Ds.defaults,qa(B.defaults),B}B.use=Os,B.walkTokens=function(e,t){return Ds.walkTokens(e,t)},B.parseInline=Ds.parseInline,B.Parser=Ts,B.parser=Ts.parse,B.Renderer=Cs,B.TextRenderer=ws,B.Lexer=Ss,B.lexer=Ss.lex,B.Tokenizer=xs,B.Hooks=Es,B.parse=B,B.options,B.setOptions,B.walkTokens,B.parseInline,Ts.parse,Ss.lex;var ks=Object.assign({"/src/content/blog/2026-08-05-vol5-report.md":ua,"/src/content/blog/2026-09-01-1018-event-info.md":da,"/src/content/blog/2026-09-10-first-time-guide.md":fa,"/src/content/blog/2026-09-19-tired-of-matching-apps.md":j,"/src/content/blog/2026-09-20-what-to-wear-women.md":M,"/src/content/blog/2026-09-21-conversation-tips-women.md":pa,"/src/content/blog/2026-09-22-no-encounters-20s-women.md":ma,"/src/content/blog/2026-09-23-konkatsu-30s-women.md":ha,"/src/content/blog/2026-09-24-shift-work-dating.md":ga,"/src/content/blog/2026-09-25-first-line-message.md":_a,"/src/content/blog/2026-09-27-40s-women-encounters.md":va,"/src/content/blog/2026-09-28-before-you-apply.md":ya,"/src/content/blog/2026-09-29-first-date-plan.md":ba,"/src/content/blog/2026-09-30-no-alcohol.md":xa,"/src/content/blog/2026-10-01-work-self-introduction.md":Sa,"/src/content/blog/2026-10-02-declining-contact-exchange.md":Ca,"/src/content/blog/2026-10-05-with-friends-or-alone.md":wa,"/src/content/blog/2026-10-06-renkatsu-vs-konkatsu.md":Ta,"/src/content/blog/2026-10-07-asking-for-a-date.md":Ea,"/src/content/blog/2026-10-08-different-hobbies.md":Da,"/src/content/blog/2026-10-14-first-message-from-women.md":Oa,"/src/content/blog/2026-10-15-day-before-checklist.md":ka,"/src/content/blog/2026-10-19-first-date-restaurant.md":Aa,"/src/content/blog/2026-10-21-how-much-to-share-about-work.md":ja,"/src/content/blog/2026-10-23-attending-with-friends.md":Ma,"/src/content/blog/2026-10-26-solo-participation-women.md":Na,"/src/content/blog/2026-10-27-from-nearby-cities.md":Pa,"/src/content/blog/2026-10-28-40s-women-choosing.md":Fa,"/src/content/blog/2026-11-26-age-requirement.md":Ia,"/src/content/blog/2026-11-27-running-late.md":La,"/src/content/blog/2026-11-28-see-them-again.md":Ra,"/src/content/blog/2026-11-29-message-after-event.md":N,"/src/content/blog/2026-11-30-self-introduction-beyond-work.md":za,"/src/content/blog/2026-12-01-winter-outfit.md":Ba,"/src/content/blog/2026-12-02-questions-you-dont-want.md":Va,"/src/content/blog/2026-12-03-after-event-reflection.md":Ha,"/src/content/blog/2026-12-04-with-friends-distance.md":Ua,"/src/content/blog/2026-12-07-inquiry-message.md":Wa});function As(e){let t=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!t)return{meta:{},body:e};let n={};for(let e of t[1].split(/\r?\n/)){let t=e.indexOf(`:`);if(t===-1)continue;let r=e.slice(0,t).trim(),i=e.slice(t+1).trim();(i.startsWith(`"`)&&i.endsWith(`"`)||i.startsWith(`'`)&&i.endsWith(`'`))&&(i=i.slice(1,-1)),n[r]=i}return{meta:n,body:t[2]}}var js=Object.entries(ks).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.md$/,``),{meta:r,body:i}=As(t);return{slug:n,title:r.title??n,date:r.date??``,category:r.category??`お知らせ`,excerpt:r.excerpt??``,thumbnail:r.thumbnail||void 0,body:i}}).sort((e,t)=>e.date<t.date?1:e.date>t.date?-1:0);function Ms(e){return e?js.slice(0,e):js}function Ns(e){return js.find(t=>t.slug===e)}function Ps(e){return B.parse(e,{async:!1,gfm:!0,breaks:!0})}function Fs(e){return e.replace(/-/g,`.`)}var Is={開催レポート:`from-rose-100 via-rose-50 to-amber-50`,イベント情報:`from-amber-100 via-amber-50 to-rose-50`,初めての方へ:`from-sky-100 via-sky-50 to-rose-50`,コラム:`from-purple-100 via-purple-50 to-rose-50`};function Ls(e){return/^\/images\/blog\/[^/]+\.jpg$/.test(e)?e.replace(/\.jpg$/,`.card.jpg`):e}function Rs({post:e}){let t=Is[e.category]??`from-gray-100 via-gray-50 to-rose-50`;return(0,k.jsxs)(pi,{to:`/blog/${e.slug}`,className:`group block bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-rose-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer`,children:[(0,k.jsx)(`div`,{className:`aspect-[16/9] overflow-hidden`,children:e.thumbnail?(0,k.jsx)(`img`,{src:Ls(e.thumbnail),alt:e.title,loading:`lazy`,decoding:`async`,width:640,height:360,className:`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500`}):(0,k.jsx)(`div`,{className:`w-full h-full bg-gradient-to-br ${t} flex items-center justify-center p-6`,children:(0,k.jsx)(`p`,{className:`text-gray-900 font-black text-lg leading-snug text-center line-clamp-3`,style:{fontFamily:`'Noto Serif JP', serif`},children:e.title})})}),(0,k.jsxs)(`div`,{className:`p-5`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2 mb-3`,children:[(0,k.jsx)(`span`,{className:`bg-rose-50 text-rose-700 text-sm font-bold px-2.5 py-1 rounded-full`,children:e.category}),(0,k.jsx)(`span`,{className:`text-sm text-gray-500`,children:Fs(e.date)})]}),(0,k.jsx)(`h3`,{className:`text-base font-black text-gray-900 leading-snug mb-2 group-hover:text-rose-600 transition-colors line-clamp-2`,children:e.title}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base leading-relaxed line-clamp-3`,children:e.excerpt}),(0,k.jsxs)(`div`,{className:`mt-4 inline-flex items-center gap-1 text-rose-600 text-sm font-bold`,children:[`続きを読む`,(0,k.jsx)(`i`,{className:`ri-arrow-right-line`})]})]})]})}function zs(){let e=Ms(3);return e.length===0?null:(0,k.jsx)(`section`,{id:`blog`,className:`py-20`,style:{backgroundColor:`#fafaf9`},children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Blog`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900`,style:{fontFamily:`'Noto Serif JP', serif`},children:`お知らせ・ブログ`}),(0,k.jsx)(`p`,{className:`text-gray-500 mt-3 text-base`,children:`開催レポートや次回のご案内、初めての方向けの情報をお届けします。`})]}),(0,k.jsxs)(pi,{to:`/blog`,className:`whitespace-nowrap hidden md:inline-flex items-center gap-1.5 text-base font-bold text-gray-700 hover:text-rose-600 transition-colors`,children:[`ブログ一覧を見る`,(0,k.jsx)(`i`,{className:`ri-arrow-right-line`})]})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,children:e.map(e=>(0,k.jsx)(Rs,{post:e},e.slug))}),(0,k.jsx)(`div`,{className:`text-center mt-10`,children:(0,k.jsxs)(pi,{to:`/blog`,className:`whitespace-nowrap inline-flex items-center gap-2 bg-gray-900 text-white font-bold px-8 py-3.5 rounded-full hover:bg-gray-700 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-article-line`}),`ブログ一覧を見る`]})})]})})}var Bs=[{icon:`ri-user-unfollow-line`,title:`出会いがない`,desc:`職場と家の往復で、新しい人と出会う機会がない`,color:`text-rose-500`,bg:`bg-rose-50`},{icon:`ri-smartphone-line`,title:`アプリが続かない`,desc:`マッチングアプリに疲れた。メッセージのやり取りが苦手`,color:`text-amber-400`,bg:`bg-amber-50`},{icon:`ri-heart-2-line`,title:`自然な出会いがしたい`,desc:`顔を見て、話して、自然に仲良くなりたい`,color:`text-pink-400`,bg:`bg-pink-50`},{icon:`ri-emotion-unhappy-line`,title:`1人参加が不安`,desc:`友達と来る人ばかりで、1人だと浮いてしまいそう`,color:`text-purple-400`,bg:`bg-purple-50`}];function Vs(){return(0,k.jsx)(`section`,{className:`py-20 bg-gray-50`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`text-center mb-14`,children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Empathy`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-4`,style:{fontFamily:`'Noto Serif JP', serif`},children:`こんな悩みありませんか？`})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12`,children:Bs.map((e,t)=>(0,k.jsxs)(`div`,{className:`${e.bg} rounded-2xl p-6 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1`,children:[(0,k.jsx)(`div`,{className:`w-14 h-14 flex items-center justify-center rounded-full bg-white mb-4`,children:(0,k.jsx)(`i`,{className:`${e.icon} ${e.color} text-2xl`})}),(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-2`,children:e.title}),(0,k.jsx)(`p`,{className:`text-gray-600 text-base leading-relaxed`,children:e.desc})]},t))}),(0,k.jsx)(`div`,{className:`text-center`,children:(0,k.jsxs)(`div`,{className:`inline-flex items-center gap-4`,children:[(0,k.jsx)(`div`,{className:`w-16 h-px bg-rose-300`}),(0,k.jsxs)(`p`,{className:`text-xl font-black text-gray-900`,style:{fontFamily:`'Noto Serif JP', serif`},children:[`そんな方に`,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`選ばれています`})]}),(0,k.jsx)(`div`,{className:`w-16 h-px bg-rose-300`})]})})]})})}var Hs=`/assets/safety-D3sc_wPT.jpg`,Us=[{icon:`ri-user-heart-line`,title:`1人参加多数`,desc:`参加者の約7割が1人参加。初めての方でも安心してご参加いただけます。`},{icon:`ri-shield-check-line`,title:`スタッフサポート`,desc:`経験豊富なスタッフが当日全力でサポート。困ったことがあればすぐに相談できます。`},{icon:`ri-group-line`,title:`男女比調整`,desc:`男女比が偏らないよう事前に調整。当日は均等な比率でご参加いただけます。`},{icon:`ri-calendar-check-line`,title:`年齢制限あり`,desc:`各イベントに年齢制限を設けています。同世代の方と自然に出会えます。`},{icon:`ri-lock-line`,title:`無理な連絡先交換なし`,desc:`連絡先の交換は強制ではありません。気が合った方とだけ、自然に交換できます。`}];function Ws({onLine:e}){return(0,k.jsx)(`section`,{className:`py-20 bg-white`,children:(0,k.jsx)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:(0,k.jsxs)(`div`,{className:`flex flex-col lg:flex-row gap-12 items-center`,children:[(0,k.jsxs)(`div`,{className:`lg:w-2/5`,children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Safety`}),(0,k.jsxs)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight`,style:{fontFamily:`'Noto Serif JP', serif`},children:[`初めてでも`,(0,k.jsx)(`br`,{}),`安心して`,(0,k.jsx)(`br`,{}),`参加できます`]}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base mb-8 leading-relaxed`,children:`「街コンって怪しくない？」そんな不安を持つ方も多いと思います。 私たちは安心・安全な出会いの場を提供するために、様々な取り組みをしています。`}),(0,k.jsxs)(`button`,{onClick:e,className:`whitespace-nowrap inline-flex items-center gap-2 ${Ii} text-white font-bold px-7 py-3.5 rounded-full transition-colors cursor-pointer`,children:[(0,k.jsx)(`i`,{className:Pi}),Ai]}),(0,k.jsx)(`div`,{className:`mt-8 rounded-2xl overflow-hidden`,children:(0,k.jsx)(`img`,{src:Hs,alt:`スタッフサポート`,className:`w-full h-48 object-cover object-top`})})]}),(0,k.jsx)(`div`,{className:`lg:w-3/5 grid grid-cols-1 gap-4`,children:Us.map((e,t)=>(0,k.jsxs)(`div`,{className:`flex items-start gap-4 bg-rose-50/60 rounded-2xl p-5 hover:bg-rose-50 transition-colors`,children:[(0,k.jsx)(`div`,{className:`w-11 h-11 flex items-center justify-center bg-rose-600 rounded-xl flex-shrink-0`,children:(0,k.jsx)(`i`,{className:`${e.icon} text-white text-lg`})}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h3`,{className:`font-black text-gray-900 mb-1`,children:e.title}),(0,k.jsx)(`p`,{className:`text-gray-600 text-base leading-relaxed`,children:e.desc})]})]},t))})]})})})}var Gs=[{icon:`ri-refresh-line`,title:`席替えあり`,desc:`時間ごとに席を移動するので、多くの方と自然に話せます。気になる人と話す機会が必ず生まれます。`,accent:`bg-rose-600`,lightBg:`bg-rose-50`,textColor:`text-rose-600`},{icon:`ri-team-line`,title:`少人数で話せる`,desc:`大人数の合コンと違い、少人数グループで会話。じっくり相手のことを知れます。`,accent:`bg-amber-700`,lightBg:`bg-amber-50`,textColor:`text-amber-700`},{icon:`ri-restaurant-line`,title:`飲食あり`,desc:`美味しい食事とドリンクで場の雰囲気が自然と和みます。食事を通じて会話が弾みます。`,accent:`bg-emerald-500`,lightBg:`bg-emerald-50`,textColor:`text-emerald-700`},{icon:`ri-mic-line`,title:`進行あり`,desc:`スタッフが会話のきっかけを作るゲームや進行を担当。「何を話せばいいか分からない」を解消します。`,accent:`bg-sky-700`,lightBg:`bg-sky-50`,textColor:`text-sky-500`}];function Ks(){return(0,k.jsx)(`section`,{className:`py-20 bg-amber-50/40`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`text-center mb-14`,children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Features`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-4`,style:{fontFamily:`'Noto Serif JP', serif`},children:`自然に会話が生まれる仕組み`}),(0,k.jsx)(`p`,{className:`text-gray-500 max-w-xl mx-auto text-base leading-relaxed`,children:`「何を話せばいいか分からない」「緊張してしまう」そんな方でも大丈夫。 自然に会話が生まれる工夫が随所に詰まっています。`})]}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`,children:Gs.map((e,t)=>(0,k.jsxs)(`div`,{className:`bg-white rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300`,children:[(0,k.jsx)(`div`,{className:`${e.accent} h-1.5 w-full`}),(0,k.jsxs)(`div`,{className:`p-6`,children:[(0,k.jsx)(`div`,{className:`w-14 h-14 flex items-center justify-center ${e.lightBg} rounded-2xl mb-4`,children:(0,k.jsx)(`i`,{className:`${e.icon} ${e.textColor} text-2xl`})}),(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-2`,children:e.title}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base leading-relaxed`,children:e.desc})]})]},t))}),(0,k.jsxs)(`div`,{className:`mt-16`,children:[(0,k.jsx)(`h3`,{className:`text-center text-xl font-black text-gray-900 mb-8`,style:{fontFamily:`'Noto Serif JP', serif`},children:`当日の流れ`}),(0,k.jsx)(`div`,{className:`flex flex-col md:flex-row items-center justify-center gap-0`,children:[{step:`01`,label:`受付・着席`,icon:`ri-door-open-line`},{step:`02`,label:`フリートーク`,icon:`ri-chat-3-line`},{step:`03`,label:`ゲーム実施`,icon:`ri-gamepad-line`},{step:`04`,label:`席替え×4回`,icon:`ri-refresh-line`},{step:`05`,label:`フリータイム`,icon:`ri-time-line`},{step:`06`,label:`お開き`,icon:`ri-heart-line`}].map((e,t,n)=>(0,k.jsxs)(`div`,{className:`flex items-center`,children:[(0,k.jsxs)(`div`,{className:`flex flex-col items-center text-center w-24`,children:[(0,k.jsx)(`div`,{className:`w-12 h-12 flex items-center justify-center bg-gray-900 rounded-full mb-2`,children:(0,k.jsx)(`i`,{className:`${e.icon} text-white`})}),(0,k.jsx)(`p`,{className:`text-sm text-rose-600 font-bold mb-0.5`,children:e.step}),(0,k.jsx)(`p`,{className:`text-sm font-bold text-gray-700`,children:e.label})]}),t<n.length-1&&(0,k.jsx)(`i`,{className:`ri-arrow-right-line text-gray-300 text-xl mx-1 hidden md:block`})]},t))})]})]})})}function qs({onApply:e}){return(0,k.jsxs)(`section`,{className:`py-20 bg-gray-900 text-white relative overflow-hidden`,children:[(0,k.jsx)(`div`,{className:`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/5 pointer-events-none`}),(0,k.jsxs)(`div`,{className:`relative z-10 max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsxs)(`div`,{className:`text-center mb-16`,children:[(0,k.jsx)(`p`,{className:`text-rose-500 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Results`}),(0,k.jsx)(`h2`,{className:`text-3xl md:text-4xl font-black mb-10`,style:{fontFamily:`'Noto Serif JP', serif`},children:`実際に出会いは生まれています`}),(0,k.jsxs)(`div`,{className:`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16`,children:[(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-white/60 text-base mb-1`,children:`開催回数`}),(0,k.jsx)(`p`,{className:`text-8xl md:text-9xl font-black text-white leading-none`,children:A.count}),(0,k.jsx)(`p`,{className:`text-rose-500 text-2xl font-black mt-1`,children:`回開催`})]}),(0,k.jsx)(`div`,{className:`w-px h-24 bg-white/20 hidden md:block`}),(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-white/60 text-base mb-1`,children:`累計参加者`}),(0,k.jsx)(`p`,{className:`text-8xl md:text-9xl font-black text-white leading-none`,children:A.participants}),(0,k.jsx)(`p`,{className:`text-rose-500 text-2xl font-black mt-1`,children:`名参加`})]}),(0,k.jsx)(`div`,{className:`w-px h-24 bg-white/20 hidden md:block`}),(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-white/60 text-base mb-1`,children:`累計カップル`}),(0,k.jsx)(`p`,{className:`text-8xl md:text-9xl font-black text-white leading-none`,children:A.couples}),(0,k.jsx)(`p`,{className:`text-rose-500 text-2xl font-black mt-1`,children:`組誕生`})]}),(0,k.jsx)(`div`,{className:`w-px h-24 bg-white/20 hidden md:block`}),(0,k.jsxs)(`div`,{className:`text-center`,children:[(0,k.jsx)(`p`,{className:`text-white/60 text-base mb-1`,children:`1人参加率`}),(0,k.jsx)(`p`,{className:`text-8xl md:text-9xl font-black text-white leading-none`,children:`70`}),(0,k.jsx)(`p`,{className:`text-rose-500 text-2xl font-black mt-1`,children:`%以上`})]})]})]}),(0,k.jsx)(`div`,{className:`text-center`,children:(0,k.jsxs)(`button`,{onClick:e,className:`whitespace-nowrap inline-flex items-center gap-2 ${Fi} text-white font-bold px-10 py-4 rounded-full transition-colors cursor-pointer text-lg`,children:[(0,k.jsx)(`i`,{className:Ni}),ki]})})]})]})}var Js={apply:`mbgjerjy`,line:`mbgjerjy`};async function Ys(e,t,n){let r={_subject:n,...t};return(await fetch(`https://formspree.io/f/${Js[e]}`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify(r)})).ok}function Xs(){return null}var Zs={event:``,name:``,gender:``,email:``,phone:``,city:``,age:``,occupation:``,comment:``};function Qs({open:e,defaultEventId:t,onClose:n}){let[r,i]=(0,d.useState)(`form`),[a,o]=(0,d.useState)(Zs),[s,c]=(0,d.useState)(!1),[l,u]=(0,d.useState)(``);if((0,d.useEffect)(()=>{e&&t!==void 0&&o(e=>({...e,event:String(t)}))},[e,t]),!e)return null;let f=e=>t=>o(n=>({...n,[e]:t.target.value})),p=()=>{r===`done`&&(i(`form`),o(Zs)),u(``),n()},m=e=>{e.preventDefault(),u(``),i(`confirm`)},h=Bi.find(e=>String(e.id)===a.event),g=h?`${h.date}${h.dayOfWeek?`(${h.dayOfWeek})`:``} ${h.title}`:a.event,_=async()=>{c(!0),u(``);try{await Ys(`apply`,{...a,event:g},`【木更津街コン】イベント申し込み`)?i(`done`):u(`送信に失敗しました。もう一度お試しください。`)}catch{u(`送信に失敗しました。もう一度お試しください。`)}finally{c(!1)}},v=[{label:`参加イベント`,value:g},{label:`お名前`,value:a.name},{label:`性別`,value:a.gender},{label:`メールアドレス`,value:a.email},{label:`電話番号`,value:a.phone},{label:`居住地（市）`,value:a.city},{label:`年齢`,value:a.age?`${a.age}歳`:``},{label:`ご職業`,value:a.occupation||`（未記入）`},{label:`コメント`,value:a.comment||`（未記入）`}],y={form:{title:`イベント申し込み`,note:`必要事項をご入力ください`},confirm:{title:`入力内容の確認`,note:`この内容で送信します`},done:{title:`お申し込み完了`,note:`ご応募ありがとうございます`}};return(0,k.jsxs)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center p-4`,children:[(0,k.jsx)(`div`,{className:`absolute inset-0 bg-black/60 backdrop-blur-sm`,onClick:p}),(0,k.jsxs)(`div`,{className:`relative bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto`,children:[(0,k.jsxs)(`div`,{className:`sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h2`,{className:`text-xl font-black text-gray-900`,children:y[r].title}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base mt-0.5`,children:y[r].note})]}),(0,k.jsx)(`button`,{onClick:p,className:`w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer`,children:(0,k.jsx)(`i`,{className:`ri-close-line text-gray-600`})})]}),(0,k.jsxs)(`div`,{className:`p-6`,children:[(0,k.jsx)(Xs,{}),r===`done`?(0,k.jsxs)(`div`,{className:`text-center py-8`,children:[(0,k.jsx)(`div`,{className:`w-16 h-16 flex items-center justify-center bg-rose-100 rounded-full mx-auto mb-4`,children:(0,k.jsx)(`i`,{className:`ri-check-line text-rose-600 text-3xl`})}),(0,k.jsx)(`h3`,{className:`text-xl font-black text-gray-900 mb-2`,children:`ご応募ありがとうございます`}),(0,k.jsxs)(`p`,{className:`text-gray-600 text-base mb-6 leading-relaxed`,children:[`こちらで`,(0,k.jsx)(`strong`,{className:`text-gray-900`,children:`抽選へのお申し込みが完了`}),`しました。 開催`,(0,k.jsx)(`strong`,{className:`text-gray-900`,children:`2週間前`}),`に、抽選結果と当日の詳細を`,`ご入力のメールアドレスへ`,`ご連絡いたします。 それまでに確認事項がある場合は、運営よりご連絡させていただきます。`,(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`br`,{}),(0,k.jsx)(`span`,{className:`text-sm`,children:`迷惑メールフォルダに入ることがあるため、届かない場合は 公式InstagramのDMからお気軽にご確認ください。`})]}),!1]}),!1]}):r===`confirm`?(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-1`,children:`この内容で送信しますか？`}),(0,k.jsx)(`p`,{className:`text-gray-500 text-sm mb-4 leading-relaxed`,children:`抽選結果はこのメールアドレスへお送りします。 メールアドレスと電話番号にお間違いがないか、ご確認ください。`}),(0,k.jsx)(`dl`,{className:`border border-gray-200 rounded-xl divide-y divide-gray-100 mb-5`,children:v.map(e=>(0,k.jsxs)(`div`,{className:`px-4 py-3`,children:[(0,k.jsx)(`dt`,{className:`text-sm font-bold text-gray-500 mb-0.5`,children:e.label}),(0,k.jsx)(`dd`,{className:`text-base text-gray-900 whitespace-pre-wrap break-words`,children:e.value})]},e.label))}),l&&(0,k.jsx)(`p`,{className:`text-rose-600 text-base mb-3`,children:l}),(0,k.jsxs)(`div`,{className:`flex gap-2.5`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>i(`form`),disabled:s,className:`whitespace-nowrap flex-1 bg-white border-2 border-gray-300 text-gray-700 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60`,children:`修正する`}),(0,k.jsx)(`button`,{type:`button`,onClick:_,disabled:s,className:`whitespace-nowrap flex-[1.4] bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors cursor-pointer disabled:opacity-60`,children:s?`送信中...`:`はい、申し込む`})]}),(0,k.jsxs)(`p`,{className:`text-center text-sm text-gray-500 mt-3`,children:[`抽選へのお申し込みです。開催2週間前に、`,`ご入力のメールアドレスへ`,`抽選結果をご連絡します`]})]}):(0,k.jsxs)(`form`,{onSubmit:m,className:`space-y-4`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`参加イベント `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsxs)(`select`,{name:`event`,required:!0,value:a.event,onChange:f(`event`),className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400 bg-white cursor-pointer`,children:[(0,k.jsx)(`option`,{value:``,children:`選択してください`}),Bi.map(e=>(0,k.jsxs)(`option`,{value:e.id.toString(),children:[e.date,e.dayOfWeek?`(${e.dayOfWeek})`:``,` `,e.title,e.maleSeats===0&&e.femaleSeats===0?` ※満席`:``]},e.id))]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`お名前（ニックネーム可） `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`text`,name:`name`,required:!0,value:a.name,onChange:f(`name`),placeholder:`例：たろう`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`性別 `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`div`,{className:`flex gap-3`,children:[`男性`,`女性`].map(e=>(0,k.jsxs)(`label`,{className:`flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 cursor-pointer hover:border-rose-400 transition-colors has-[:checked]:border-rose-500 has-[:checked]:bg-rose-50`,children:[(0,k.jsx)(`input`,{type:`radio`,name:`gender`,value:e,required:!0,checked:a.gender===e,onChange:f(`gender`),className:`accent-rose-600`}),(0,k.jsx)(`span`,{className:`text-base font-medium`,children:e})]},e))})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`メールアドレス `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`email`,name:`email`,required:!0,value:a.email,onChange:f(`email`),placeholder:`例：example@email.com`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`電話番号 `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`tel`,name:`phone`,required:!0,value:a.phone,onChange:f(`phone`),placeholder:`例：090-1234-5678`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`居住地（市） `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`text`,name:`city`,required:!0,value:a.city,onChange:f(`city`),placeholder:`例：木更津市`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`年齢 `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`number`,name:`age`,required:!0,min:18,max:60,value:a.age,onChange:f(`age`),placeholder:`例：28`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:`ご職業（任意）`}),(0,k.jsx)(`input`,{type:`text`,name:`occupation`,value:a.occupation,onChange:f(`occupation`),placeholder:`例：会社員、看護師、自営業 など`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:`コメント（任意）`}),(0,k.jsx)(`textarea`,{name:`comment`,rows:3,maxLength:500,value:a.comment,onChange:f(`comment`),placeholder:`何かご不明な点やご要望があればお気軽にどうぞ`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-rose-400 resize-none`})]}),l&&(0,k.jsx)(`p`,{className:`text-rose-600 text-base`,children:l}),(0,k.jsx)(`button`,{type:`submit`,className:`whitespace-nowrap w-full bg-rose-600 text-white font-bold py-4 rounded-xl hover:bg-rose-700 transition-colors cursor-pointer`,children:`入力内容を確認する`}),(0,k.jsx)(`p`,{className:`text-center text-sm text-gray-500`,children:`この画面ではまだ送信されません。次の画面で内容をご確認いただけます`})]})]})]})]})}var $s={name:``,email:``,message:``};function ec({open:e,onClose:t}){let[n,r]=(0,d.useState)(`form`),[i,a]=(0,d.useState)($s),[o,s]=(0,d.useState)(!1),[c,l]=(0,d.useState)(``);if(!e)return null;let u=e=>t=>a(n=>({...n,[e]:t.target.value})),f=()=>{n===`done`&&(r(`form`),a($s)),l(``),t()},p=e=>{e.preventDefault(),l(``),r(`confirm`)},m=async()=>{s(!0),l(``);try{await Ys(`line`,i,`【木更津街コン】LINE空席確認・お問い合わせ`)?r(`done`):l(`送信に失敗しました。もう一度お試しください。`)}catch{l(`送信に失敗しました。もう一度お試しください。`)}finally{s(!1)}},h=[{label:`お名前`,value:i.name},{label:`メールアドレス`,value:i.email},{label:`ご相談内容`,value:i.message}];return(0,k.jsxs)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center p-4`,children:[(0,k.jsx)(`div`,{className:`absolute inset-0 bg-black/60 backdrop-blur-sm`,onClick:f}),(0,k.jsxs)(`div`,{className:`relative bg-white rounded-3xl w-full max-w-md overflow-hidden`,children:[(0,k.jsxs)(`div`,{className:`bg-gray-900 px-6 py-5 flex items-center justify-between`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,k.jsx)(`div`,{className:`w-10 h-10 flex items-center justify-center bg-white/20 rounded-full`,children:(0,k.jsx)(`i`,{className:`${Pi} text-white text-xl`})}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h2`,{className:`text-white font-black text-lg`,children:`お問合せ・空席確認`}),(0,k.jsx)(`p`,{className:`text-white/80 text-sm`,children:`お気軽にご連絡ください`})]})]}),(0,k.jsx)(`button`,{onClick:f,className:`w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors cursor-pointer`,children:(0,k.jsx)(`i`,{className:`ri-close-line text-white`})})]}),(0,k.jsxs)(`div`,{className:`p-6`,children:[(0,k.jsx)(Xs,{}),n===`done`?(0,k.jsxs)(`div`,{className:`text-center py-6`,children:[(0,k.jsx)(`div`,{className:`w-14 h-14 flex items-center justify-center bg-emerald-100 rounded-full mx-auto mb-4`,children:(0,k.jsx)(`i`,{className:`ri-check-line text-emerald-700 text-2xl`})}),(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-2`,children:`お問い合わせありがとうございます`}),(0,k.jsxs)(`p`,{className:`text-gray-600 text-base mb-4 leading-relaxed`,children:[`内容を確認のうえ、`,(0,k.jsx)(`strong`,{className:`text-gray-900`,children:`2営業日以内`}),`に`,`運営よりご返信いたします。`]}),(0,k.jsx)(`div`,{className:`text-left bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5`,children:(0,k.jsxs)(`p`,{className:`text-sm text-gray-700 leading-relaxed`,children:[`※ ご参加の`,(0,k.jsx)(`strong`,{className:`text-gray-900`,children:`お申し込みはまだ完了していません`}),`。 参加をご希望の場合は、「イベントに申し込む」からお手続きください。`]})}),(0,k.jsx)(`p`,{className:`text-sm text-gray-500`,children:`お急ぎの場合は、公式InstagramのDMからもご連絡いただけます。`})]}):n===`confirm`?(0,k.jsxs)(`div`,{className:`py-1`,children:[(0,k.jsx)(`h3`,{className:`text-lg font-black text-gray-900 mb-1`,children:`この内容で送信しますか？`}),(0,k.jsx)(`p`,{className:`text-gray-500 text-sm mb-4 leading-relaxed`,children:`ご返信はこのメールアドレスへお送りします。お間違いがないかご確認ください。`}),(0,k.jsx)(`dl`,{className:`border border-gray-200 rounded-xl divide-y divide-gray-100 mb-5`,children:h.map(e=>(0,k.jsxs)(`div`,{className:`px-4 py-3`,children:[(0,k.jsx)(`dt`,{className:`text-sm font-bold text-gray-500 mb-0.5`,children:e.label}),(0,k.jsx)(`dd`,{className:`text-base text-gray-900 whitespace-pre-wrap break-words`,children:e.value})]},e.label))}),c&&(0,k.jsx)(`p`,{className:`text-rose-600 text-base mb-3`,children:c}),(0,k.jsxs)(`div`,{className:`flex gap-2.5`,children:[(0,k.jsx)(`button`,{type:`button`,onClick:()=>r(`form`),disabled:o,className:`whitespace-nowrap flex-1 bg-white border-2 border-gray-300 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60`,children:`修正する`}),(0,k.jsx)(`button`,{type:`button`,onClick:m,disabled:o,className:`whitespace-nowrap flex-[1.4] bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer disabled:opacity-60`,children:o?`送信中...`:`はい、送信する`})]})]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`div`,{className:`flex flex-col gap-2.5 mb-4`,children:[(0,k.jsxs)(`a`,{href:Di,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`whitespace-nowrap w-full flex items-center justify-center gap-2 bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer`,children:[(0,k.jsx)(`i`,{className:`ri-instagram-line text-lg`}),`公式InstagramにDM`]}),(0,k.jsxs)(`a`,{href:`mailto:${Oi}`,className:`whitespace-nowrap w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-900 text-gray-900 font-bold py-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer`,children:[(0,k.jsx)(`i`,{className:`ri-mail-line text-lg`}),Oi]})]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-3 mb-4`,children:[(0,k.jsx)(`div`,{className:`flex-1 h-px bg-gray-200`}),(0,k.jsx)(`span`,{className:`text-sm text-gray-500`,children:`またはフォームで送信`}),(0,k.jsx)(`div`,{className:`flex-1 h-px bg-gray-200`})]}),(0,k.jsxs)(`form`,{onSubmit:p,className:`space-y-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`お名前 `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`text`,name:`name`,required:!0,value:i.name,onChange:u(`name`),placeholder:`例：たろう`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755]`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`メールアドレス `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`input`,{type:`email`,name:`email`,required:!0,value:i.email,onChange:u(`email`),placeholder:`例：example@email.com`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755]`})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`label`,{className:`block text-base font-bold text-gray-700 mb-1.5`,children:[`ご相談内容 `,(0,k.jsx)(`span`,{className:`text-rose-600`,children:`*`})]}),(0,k.jsx)(`textarea`,{name:`message`,required:!0,rows:3,maxLength:500,value:i.message,onChange:u(`message`),placeholder:`空席確認、参加方法など、お気軽にどうぞ`,className:`w-full border border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#06C755] resize-none`})]}),c&&(0,k.jsx)(`p`,{className:`text-rose-600 text-base`,children:c}),(0,k.jsx)(`button`,{type:`submit`,className:`whitespace-nowrap w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-gray-700 transition-colors cursor-pointer`,children:`入力内容を確認する`})]})]})]})]})]})}function tc({onApply:e,onLine:t}){return(0,k.jsx)(`div`,{className:`fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-gray-100 px-4 py-3`,children:(0,k.jsxs)(`div`,{className:`max-w-lg mx-auto flex gap-2.5`,children:[(0,k.jsxs)(`button`,{onClick:e,className:`whitespace-nowrap flex-[2] flex items-center justify-center gap-2 ${Fi} text-white font-bold py-3.5 rounded-full transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:Ni}),ki]}),(0,k.jsxs)(`button`,{onClick:t,className:`whitespace-nowrap flex-1 flex items-center justify-center gap-1.5 bg-white border-2 border-gray-900 text-gray-900 font-bold py-3 rounded-full hover:bg-gray-50 transition-colors cursor-pointer text-sm`,children:[(0,k.jsx)(`i`,{className:Pi}),ji]})]})})}function nc({onApply:e,onLine:t}){let n=e=>{let t=document.getElementById(e);t?t.scrollIntoView({behavior:`smooth`}):window.location.href=`/#${e}`};return(0,k.jsx)(`footer`,{className:`bg-rose-950 text-white`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12 py-14`,children:[(0,k.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-4 gap-10 mb-10`,children:[(0,k.jsxs)(`div`,{className:`md:col-span-1`,children:[(0,k.jsx)(`img`,{src:Ei,alt:`木更津街コン`,className:`h-10 w-auto object-contain mb-4 brightness-0 invert`}),(0,k.jsxs)(`p`,{className:`text-white/70 text-base leading-relaxed`,children:[`木更津で、自然に恋が始まる街コン。`,(0,k.jsx)(`br`,{}),`安心して参加できる出会いの場を提供しています。`]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h4`,{className:`font-bold text-base mb-4 text-white/90`,children:`メニュー`}),(0,k.jsxs)(`ul`,{className:`space-y-2.5`,children:[[{label:`イベント一覧`,id:`events`},{label:`初めての方へ`,id:`safety`},{label:`魅力・特徴`,id:`charm`},{label:`実績・口コミ`,id:`results`}].map(e=>(0,k.jsx)(`li`,{children:(0,k.jsx)(`button`,{onClick:()=>n(e.id),className:`whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer`,children:e.label})},e.id)),(0,k.jsx)(`li`,{children:(0,k.jsx)(pi,{to:`/blog`,className:`whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer`,children:`ブログ・お知らせ`})}),(0,k.jsx)(`li`,{children:(0,k.jsx)(pi,{to:`/privacy`,className:`whitespace-nowrap text-white/60 hover:text-white text-base transition-colors cursor-pointer`,children:`プライバシーポリシー`})})]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h4`,{className:`font-bold text-base mb-4 text-white/90`,children:`お問い合わせ`}),(0,k.jsxs)(`div`,{className:`space-y-3`,children:[(0,k.jsxs)(`a`,{href:`mailto:info@kazusacon.com`,className:`flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer`,children:[(0,k.jsx)(`div`,{className:`w-8 h-8 flex items-center justify-center bg-white/10 rounded-full`,children:(0,k.jsx)(`i`,{className:`ri-mail-line`})}),(0,k.jsx)(`span`,{className:`text-base whitespace-nowrap`,children:`info@kazusacon.com`})]}),(0,k.jsxs)(`a`,{href:`https://www.instagram.com/kazusacon?igsh=MTNwZ3NqeXQ2bjVm&utm_source=qr`,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-pointer`,children:[(0,k.jsx)(`div`,{className:`w-8 h-8 flex items-center justify-center bg-white/10 rounded-full`,children:(0,k.jsx)(`i`,{className:`ri-instagram-line`})}),(0,k.jsx)(`span`,{className:`text-base`,children:`Instagram`})]}),!1]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`h4`,{className:`font-bold text-base mb-4 text-white/90`,children:`ご参加のお申し込み`}),(0,k.jsx)(`p`,{className:`text-white/60 text-base mb-4 leading-relaxed`,children:`フォームから1分でお申し込みいただけます。開催日程や空席情報は公式Instagramでもお知らせしています。`}),(0,k.jsxs)(`button`,{onClick:e,className:`whitespace-nowrap w-full flex items-center justify-center gap-2 ${Fi} text-white font-bold py-3 rounded-full transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:Ni}),ki]})]})]}),(0,k.jsx)(`div`,{className:`border-t border-white/10 pt-6 text-center`,children:(0,k.jsxs)(`p`,{className:`text-white/40 text-sm`,children:[`© `,new Date().getFullYear(),` 木更津街コン All Rights Reserved.`]})})]})})}function rc(){return null}var ic=`https://kazusacon.com`;function ac(){let[e,t]=(0,d.useState)(!1),[n,r]=(0,d.useState)(!1),[i,a]=(0,d.useState)(void 0),o=(0,d.useRef)(null),s=e=>{a(e),t(!0)},c=()=>{document.getElementById(`events`)?.scrollIntoView({behavior:`smooth`})};return(0,d.useEffect)(()=>{let e=ic,t=`${e}/`,n={"@context":`https://schema.org`,"@graph":[{"@type":`WebPage`,name:`木更津街コン｜木更津で自然な出会い・恋活イベント定期開催`,description:`木更津で定期開催の街コン。累計カップル${A.couples}組誕生。1人参加多数・スタッフサポートで初めての方も安心。マッチングアプリに疲れた方、地元で自然な出会いを求める社会人に選ばれています。`,url:t,inLanguage:`ja`,isPartOf:{"@type":`WebSite`,name:`木更津街コン`,url:t}},{"@type":`LocalBusiness`,name:`木更津街コン`,description:`木更津で定期開催の恋活・婚活イベント。1人参加多数・スタッフサポートで安心して参加できる街コンイベント。`,url:t,image:`${e}/images/ogp.jpeg`,address:{"@type":`PostalAddress`,addressLocality:`木更津市`,addressRegion:`千葉県`,addressCountry:`JP`},geo:{"@type":`GeoCoordinates`,latitude:35.38,longitude:139.92},openingHoursSpecification:{"@type":`OpeningHoursSpecification`,dayOfWeek:[`Sunday`],opens:`13:00`,closes:`16:00`,description:`イベント開催日`}},...Bi.filter(e=>e.isoDate).map(e=>{let[n,r]=e.time.split(`〜`),i=e.address.match(/^(.+?市)(.*)$/),a=e=>Number(e.replace(/[^0-9]/g,``));return{"@type":`Event`,name:`${e.title}（${e.date}）`,startDate:`${e.isoDate}T${n}:00+09:00`,endDate:`${e.isoDate}T${r}:00+09:00`,eventAttendanceMode:`https://schema.org/OfflineEventAttendanceMode`,eventStatus:`https://schema.org/EventScheduled`,location:{"@type":`Place`,name:e.venue,address:{"@type":`PostalAddress`,streetAddress:i?i[2]:e.address,addressLocality:i?i[1]:`木更津市`,addressRegion:`千葉県`,addressCountry:`JP`}},offers:[{"@type":`Offer`,name:`男性参加費`,price:a(e.maleFee),priceCurrency:`JPY`,url:t},{"@type":`Offer`,name:`女性参加費`,price:a(e.femaleFee),priceCurrency:`JPY`,url:t}],organizer:{"@type":`Organization`,name:`木更津街コン`,url:t},description:`${e.ageRange}対象の街コンイベント。${e.venue}にて開催。ご応募後、抽選で参加者を決定します。`}}),{"@type":`FAQPage`,mainEntity:[{"@type":`Question`,name:`1人での参加でも大丈夫ですか？`,acceptedAnswer:{"@type":`Answer`,text:`はい、参加者の約7割が1人参加です。初めての方でも安心してご参加いただけます。スタッフが当日全力でサポートしますので、お気軽にお越しください。`}},{"@type":`Question`,name:`年齢制限はありますか？`,acceptedAnswer:{"@type":`Answer`,text:`各イベントに年齢制限を設けています。通常20〜49歳を対象としており、同世代の方と自然に出会えるよう配慮しています。`}},{"@type":`Question`,name:`参加費はいくらですか？`,acceptedAnswer:{"@type":`Answer`,text:`男性12,000円、女性2,000円です。飲食費込みの料金となっており、美味しい食事とドリンクをお楽しみいただけます。`}},{"@type":`Question`,name:`連絡先交換は強制ですか？`,acceptedAnswer:{"@type":`Answer`,text:`いいえ、連絡先の交換は強制ではありません。気が合った方とだけ、自然に交換できます。無理な連絡先交換は一切ありませんのでご安心ください。`}},{"@type":`Question`,name:`どんな流れでイベントが進行しますか？`,acceptedAnswer:{"@type":`Answer`,text:`受付・着席後、フリートーク、ゲーム実施、席替えを4回行い、最後にフリータイムを設けています。時間ごとに席を移動するので、多くの方と自然に話すことができます。`}}]}]},r=document.createElement(`script`);return r.type=`application/ld+json`,r.text=JSON.stringify(n),r.id=`schema-org-jsonld`,document.head.appendChild(r),()=>{let e=document.getElementById(`schema-org-jsonld`);e&&document.head.removeChild(e)}},[]),(0,k.jsxs)(`div`,{className:`min-h-screen`,style:{fontFamily:`'Noto Sans JP', sans-serif`},children:[(0,k.jsx)(Ri,{onApply:()=>s(),onLine:()=>r(!0),onScrollToEvents:c}),(0,k.jsx)(Hi,{onApply:()=>s(),onLine:()=>r(!0),onScrollToEvents:c}),(0,k.jsx)(rc,{}),(0,k.jsx)(`div`,{ref:o,children:(0,k.jsx)(sa,{onApply:e=>s(e)})}),(0,k.jsx)(la,{}),(0,k.jsx)(zs,{}),(0,k.jsx)(`div`,{id:`results`,children:(0,k.jsx)(qs,{onApply:()=>s()})}),(0,k.jsx)(Vs,{}),(0,k.jsx)(`div`,{id:`safety`,children:(0,k.jsx)(Ws,{onLine:()=>r(!0)})}),(0,k.jsx)(`div`,{id:`charm`,children:(0,k.jsx)(Ks,{})}),(0,k.jsx)(nc,{onApply:()=>s(),onLine:()=>r(!0)}),(0,k.jsx)(tc,{onApply:()=>s(),onLine:()=>r(!0)}),(0,k.jsx)(Qs,{open:e,defaultEventId:i,onClose:()=>t(!1)}),(0,k.jsx)(ec,{open:n,onClose:()=>r(!1)})]})}function oc({children:e}){let[t,n]=(0,d.useState)(!1),[r,i]=(0,d.useState)(!1),a=()=>n(!0),o=()=>i(!0);return(0,k.jsxs)(`div`,{className:`min-h-screen bg-white`,style:{fontFamily:`'Noto Sans JP', sans-serif`},children:[(0,k.jsx)(Ri,{solid:!0,onApply:a,onLine:o,onScrollToEvents:()=>{}}),(0,k.jsx)(`main`,{className:`pt-16 pb-24`,children:e}),(0,k.jsx)(nc,{onApply:a,onLine:o}),(0,k.jsx)(tc,{onApply:a,onLine:o}),(0,k.jsx)(Qs,{open:t,onClose:()=>n(!1)}),(0,k.jsx)(ec,{open:r,onClose:()=>i(!1)})]})}var sc=`https://kazusacon.com`,cc=`木更津街コン｜木更津で自然な出会い・恋活イベント定期開催`,lc=`木更津で定期開催の街コン。累計カップル${A.couples}組誕生。1人参加多数・スタッフサポートで初めての方も安心。マッチングアプリに疲れた方、地元で自然な出会いを求める社会人に選ばれています。`;function uc(e,t,n){let r=document.head.querySelector(e);r&&r.setAttribute(t,n)}function dc({title:e,description:t,path:n}){let r=`${sc}${n}`;return document.title=e,uc(`meta[name="description"]`,`content`,t),uc(`meta[property="og:title"]`,`content`,e),uc(`meta[property="og:description"]`,`content`,t),uc(`meta[property="og:url"]`,`content`,r),uc(`meta[name="twitter:title"]`,`content`,e),uc(`meta[name="twitter:description"]`,`content`,t),document.head.querySelector(`link[rel="canonical"]`)?.setAttribute(`href`,r),()=>{document.title=cc,uc(`meta[name="description"]`,`content`,lc),uc(`meta[property="og:title"]`,`content`,cc),uc(`meta[property="og:description"]`,`content`,lc),uc(`meta[property="og:url"]`,`content`,`${sc}/`),uc(`meta[name="twitter:title"]`,`content`,cc),uc(`meta[name="twitter:description"]`,`content`,lc),document.head.querySelector(`link[rel="canonical"]`)?.setAttribute(`href`,`${sc}/`)}}function fc(){let e=Ms();return(0,d.useEffect)(()=>dc({title:`ブログ・お知らせ｜木更津街コン`,description:`木更津街コンの開催レポート、次回イベントのご案内、初めて参加する方向けの情報をお届けします。`,path:`/blog`}),[]),(0,k.jsxs)(oc,{children:[(0,k.jsx)(`section`,{className:`bg-gray-50 border-b border-gray-100`,children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20`,children:[(0,k.jsxs)(`nav`,{className:`text-sm text-gray-500 mb-6 flex items-center gap-2`,children:[(0,k.jsx)(pi,{to:`/`,className:`hover:text-rose-600 transition-colors`,children:`ホーム`}),(0,k.jsx)(`i`,{className:`ri-arrow-right-s-line`}),(0,k.jsx)(`span`,{className:`text-gray-600`,children:`ブログ`})]}),(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Blog`}),(0,k.jsx)(`h1`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-4`,style:{fontFamily:`'Noto Serif JP', serif`},children:`お知らせ・ブログ`}),(0,k.jsx)(`p`,{className:`text-gray-500 text-base md:text-base leading-relaxed max-w-2xl`,children:`開催レポートや次回イベントのご案内、初めて参加する方に向けた情報を発信しています。`})]})}),(0,k.jsx)(`section`,{className:`py-14 md:py-20`,children:(0,k.jsx)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:e.length===0?(0,k.jsx)(`p`,{className:`text-gray-500 text-base text-center py-20`,children:`記事はまだありません。`}):(0,k.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,children:e.map(e=>(0,k.jsx)(Rs,{post:e},e.slug))})})})]})}function pc(){let{slug:e=``}=sr(),t=Ns(e),n=(0,d.useMemo)(()=>t?Ps(t.body):``,[t]),r=Ms().filter(t=>t.slug!==e).slice(0,3);return(0,d.useEffect)(()=>{if(t)return dc({title:`${t.title}｜木更津街コン`,description:t.excerpt,path:`/blog/${t.slug}`})},[t]),t?(0,k.jsxs)(oc,{children:[(0,k.jsxs)(`article`,{children:[(0,k.jsx)(`header`,{className:`bg-gray-50 border-b border-gray-100`,children:(0,k.jsxs)(`div`,{className:`max-w-3xl mx-auto px-6 py-14 md:py-20`,children:[(0,k.jsxs)(`nav`,{className:`text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap`,children:[(0,k.jsx)(pi,{to:`/`,className:`hover:text-rose-600 transition-colors`,children:`ホーム`}),(0,k.jsx)(`i`,{className:`ri-arrow-right-s-line`}),(0,k.jsx)(pi,{to:`/blog`,className:`hover:text-rose-600 transition-colors`,children:`ブログ`}),(0,k.jsx)(`i`,{className:`ri-arrow-right-s-line`}),(0,k.jsx)(`span`,{className:`text-gray-600 truncate max-w-[16rem]`,children:t.title})]}),(0,k.jsxs)(`div`,{className:`flex items-center gap-3 mb-4`,children:[(0,k.jsx)(`span`,{className:`bg-rose-50 text-rose-700 text-sm font-bold px-2.5 py-1 rounded-full`,children:t.category}),(0,k.jsx)(`time`,{dateTime:t.date,className:`text-sm text-gray-500`,children:Fs(t.date)})]}),(0,k.jsx)(`h1`,{className:`text-2xl md:text-4xl font-black text-gray-900 leading-tight`,style:{fontFamily:`'Noto Serif JP', serif`},children:t.title})]})}),t.thumbnail&&(0,k.jsx)(`div`,{className:`max-w-3xl mx-auto px-6 -mt-8 md:-mt-10`,children:(0,k.jsx)(`img`,{src:t.thumbnail,alt:t.title,width:1200,height:675,className:`w-full rounded-2xl object-cover aspect-[16/9]`})}),(0,k.jsxs)(`div`,{className:`max-w-3xl mx-auto px-6 py-12 md:py-16`,children:[(0,k.jsx)(`div`,{className:`prose-blog`,dangerouslySetInnerHTML:{__html:n}}),(0,k.jsxs)(`div`,{className:`mt-14 bg-rose-50 border border-rose-100 rounded-2xl p-6 md:p-8 text-center`,children:[(0,k.jsx)(`p`,{className:`font-black text-gray-900 text-lg mb-2`,style:{fontFamily:`'Noto Serif JP', serif`},children:`参加のご相談・空席確認はこちら`}),(0,k.jsx)(`p`,{className:`text-gray-600 text-base mb-5`,children:`1人参加の方も多数。初めての方もお気軽にどうぞ。`}),(0,k.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-3 justify-center`,children:[(0,k.jsxs)(`a`,{href:Di,target:`_blank`,rel:`nofollow noopener noreferrer`,className:`whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gray-900 text-white font-bold px-8 py-3.5 rounded-full hover:bg-gray-700 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-instagram-line`}),`公式InstagramにDM`]}),(0,k.jsxs)(`a`,{href:`mailto:${Oi}`,className:`whitespace-nowrap inline-flex items-center justify-center gap-2 bg-white border-2 border-gray-900 text-gray-900 font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors cursor-pointer text-base`,children:[(0,k.jsx)(`i`,{className:`ri-mail-line`}),`メールでお問合せ`]})]})]}),(0,k.jsx)(`div`,{className:`mt-10 text-center`,children:(0,k.jsxs)(pi,{to:`/blog`,className:`inline-flex items-center gap-1.5 text-base font-bold text-gray-700 hover:text-rose-600 transition-colors`,children:[(0,k.jsx)(`i`,{className:`ri-arrow-left-line`}),`ブログ一覧へ戻る`]})})]})]}),r.length>0&&(0,k.jsx)(`section`,{className:`py-14 md:py-20 border-t border-gray-100`,style:{backgroundColor:`#fafaf9`},children:(0,k.jsxs)(`div`,{className:`max-w-7xl mx-auto px-6 md:px-12`,children:[(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`More`}),(0,k.jsx)(`h2`,{className:`text-2xl md:text-3xl font-black text-gray-900 mb-8`,style:{fontFamily:`'Noto Serif JP', serif`},children:`ほかの記事`}),(0,k.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`,children:r.map(e=>(0,k.jsx)(Rs,{post:e},e.slug))})]})})]}):(0,k.jsx)(Ti,{})}var mc={name:`株式会社SIXMATE`,representative:`代表取締役社長　須藤龍馬`,site:`https://kazusacon.com`,address:`千葉県袖ヶ浦市福王台2-20-2`},hc=`2026年10月8日`;function gc(){return(0,d.useEffect)(()=>dc({title:`プライバシーポリシー｜木更津街コン`,description:`木更津街コン（株式会社SIXMATE）における個人情報の取り扱いについて。取得する情報、利用目的、第三者提供、お問い合わせ窓口を記載しています。`,path:`/privacy`}),[]),(0,k.jsxs)(oc,{children:[(0,k.jsx)(`section`,{className:`bg-gray-50 border-b border-gray-100`,children:(0,k.jsxs)(`div`,{className:`max-w-3xl mx-auto px-6 py-14 md:py-20`,children:[(0,k.jsxs)(`nav`,{className:`text-sm text-gray-500 mb-6 flex items-center gap-2`,children:[(0,k.jsx)(pi,{to:`/`,className:`hover:text-rose-600 transition-colors`,children:`ホーム`}),(0,k.jsx)(`i`,{className:`ri-arrow-right-s-line`}),(0,k.jsx)(`span`,{className:`text-gray-600`,children:`プライバシーポリシー`})]}),(0,k.jsx)(`p`,{className:`text-rose-600 font-semibold text-base mb-2 tracking-widest uppercase`,children:`Privacy Policy`}),(0,k.jsx)(`h1`,{className:`text-3xl md:text-4xl font-black text-gray-900 mb-4`,style:{fontFamily:`'Noto Serif JP', serif`},children:`プライバシーポリシー`}),(0,k.jsxs)(`p`,{className:`text-gray-500 text-base leading-relaxed`,children:[mc.name,`（以下「当社」といいます）は、木更津街コン（`,mc.site,`。以下「本サイト」といいます） における個人情報の取り扱いについて、以下のとおり定めます。`]})]})}),(0,k.jsx)(`section`,{className:`py-12 md:py-16`,children:(0,k.jsxs)(`div`,{className:`max-w-3xl mx-auto px-6 prose-blog`,children:[(0,k.jsx)(`h2`,{children:`1. 取得する情報`}),(0,k.jsx)(`p`,{children:`当社は、本サイトのご利用にあたり、次の情報を取得する場合があります。`}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`お問い合わせ・参加申し込みの際にご入力いただく、お名前、メールアドレス、電話番号、年齢、お住まいの市町村、ご職業、お問い合わせ内容`}),(0,k.jsx)(`li`,{children:`InstagramのDM、メール、お電話によりご連絡いただいた際の内容および連絡先`}),(0,k.jsx)(`li`,{children:`イベント当日の受付における、公的身分証明書の記載内容の目視確認（原則として記録・複写は行いません）`}),(0,k.jsx)(`li`,{children:`本サイトの閲覧に関する情報（アクセス日時、閲覧ページ、ブラウザの種類など）`})]}),(0,k.jsx)(`h2`,{children:`2. 利用目的`}),(0,k.jsx)(`p`,{children:`取得した情報は、次の目的で利用します。`}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`イベントへのお申し込みの受付、抽選、当選・落選およびキャンセル待ちのご連絡`}),(0,k.jsx)(`li`,{children:`イベント当日のご案内、参加者の本人確認および年齢・独身であることの確認`}),(0,k.jsx)(`li`,{children:`お問い合わせへの回答およびご連絡`}),(0,k.jsx)(`li`,{children:`今後のイベントに関するご案内（ご希望の方のみ）`}),(0,k.jsx)(`li`,{children:`本サイトおよびイベント運営の改善`})]}),(0,k.jsx)(`h2`,{children:`3. 第三者への提供`}),(0,k.jsx)(`p`,{children:`当社は、次の場合を除き、ご本人の同意なく個人情報を第三者に提供しません。`}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`法令に基づく場合`}),(0,k.jsx)(`li`,{children:`人の生命、身体または財産の保護のために必要があり、ご本人の同意を得ることが困難な場合`}),(0,k.jsx)(`li`,{children:`イベント運営に必要な範囲で、会場（飲食店等）へ参加人数等をお伝えする場合（お名前等の個人を特定する情報は含みません）`})]}),(0,k.jsx)(`p`,{children:`参加者同士の連絡先交換は、ご本人の意思によるものです。当社が参加者の連絡先を他の参加者へお伝えすることはありません。`}),(0,k.jsx)(`h2`,{children:`4. 業務委託・外部サービスの利用`}),(0,k.jsx)(`p`,{children:`本サイトでは、次の外部サービスを利用しています。各サービスにおける情報の取り扱いは、各社の定めによります。`}),(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:`お問い合わせフォームの送信・受信（Formspree）`}),(0,k.jsx)(`li`,{children:`本サイトの公開（GitHub Pages）`}),(0,k.jsx)(`li`,{children:`Instagramの投稿の埋め込み表示（Meta Platforms, Inc.）`}),(0,k.jsx)(`li`,{children:`地図の表示およびWebフォントの配信（Google LLC）`})]}),(0,k.jsx)(`p`,{children:`これらのサービスの利用にあたり、お客様のアクセス情報（IPアドレス、ブラウザの情報等）が各社へ送信される場合があります。`}),(0,k.jsx)(`h2`,{children:`5. Cookie（クッキー）について`}),(0,k.jsx)(`p`,{children:`本サイトは、独自のCookieによる個人の識別や広告配信を行っていません。 ただし、前項の外部サービスがCookie等を利用する場合があります。Cookieの利用はブラウザの設定により無効にできますが、 一部の表示が正しく行われない場合があります。`}),(0,k.jsx)(`h2`,{children:`6. 保有期間`}),(0,k.jsx)(`p`,{children:`取得した個人情報は、利用目的の達成に必要な期間（イベント終了後の問い合わせ対応等を含みます）保有し、 不要となった後は速やかに削除します。`}),(0,k.jsx)(`h2`,{children:`7. 安全管理`}),(0,k.jsx)(`p`,{children:`当社は、個人情報の漏えい、滅失またはき損の防止その他の安全管理のために必要かつ適切な措置を講じます。 取り扱う担当者を限定し、取得した情報へのアクセスを管理します。`}),(0,k.jsx)(`h2`,{children:`8. 開示・訂正・削除のご請求`}),(0,k.jsx)(`p`,{children:`ご本人から、個人情報の開示、訂正、追加、削除、利用停止のお申し出があった場合は、 ご本人であることを確認のうえ、法令に従い速やかに対応します。下記の窓口までご連絡ください。`}),(0,k.jsx)(`h2`,{children:`9. 本ポリシーの変更`}),(0,k.jsx)(`p`,{children:`法令の改正や運営内容の変更に応じて、本ポリシーを変更することがあります。 変更後の内容は、本ページに掲載した時点から適用されます。`}),(0,k.jsx)(`h2`,{children:`10. 事業者情報・お問い合わせ窓口`}),(0,k.jsx)(`table`,{children:(0,k.jsxs)(`tbody`,{children:[(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:`事業者名`}),(0,k.jsx)(`td`,{children:mc.name})]}),(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:`代表者`}),(0,k.jsx)(`td`,{children:mc.representative})]}),(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:`所在地`}),(0,k.jsx)(`td`,{children:mc.address})]}),(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:`サイト`}),(0,k.jsx)(`td`,{children:(0,k.jsx)(`a`,{href:mc.site,children:mc.site})})]}),(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:`お問い合わせ`}),(0,k.jsxs)(`td`,{children:[(0,k.jsx)(`a`,{href:`mailto:${Oi}`,children:Oi}),(0,k.jsx)(`br`,{}),(0,k.jsx)(`a`,{href:Di,target:`_blank`,rel:`nofollow noopener noreferrer`,children:`公式Instagram（@kazusacon）`})]})]})]})}),(0,k.jsx)(`hr`,{}),(0,k.jsxs)(`p`,{className:`text-base text-gray-500`,children:[`制定日：`,hc]})]})})]})}var _c=[{path:`/`,element:(0,k.jsx)(ac,{})},{path:`/blog`,element:(0,k.jsx)(fc,{})},{path:`/blog/:slug`,element:(0,k.jsx)(pc,{})},{path:`/privacy`,element:(0,k.jsx)(gc,{})},{path:`*`,element:(0,k.jsx)(Ti,{})}],vc;new Promise(e=>{vc=e});function yc(){let e=lr(_c),t=ar(),n=nr();return(0,d.useEffect)(()=>{window.REACT_APP_NAVIGATE=t,vc(window.REACT_APP_NAVIGATE)}),(0,d.useEffect)(()=>{if(n.hash){let e=n.hash.slice(1),t=setTimeout(()=>document.getElementById(e)?.scrollIntoView({behavior:`smooth`}),50);return()=>clearTimeout(t)}window.scrollTo(0,0)},[n.pathname,n.hash]),e}function bc(){return(0,k.jsx)(qe,{i18n:bt,children:(0,k.jsx)(fi,{basename:`/`,children:(0,k.jsx)(yc,{})})})}(0,Et.createRoot)(document.getElementById(`root`)).render((0,k.jsx)(d.StrictMode,{children:(0,k.jsx)(bc,{})}));