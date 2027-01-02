(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=globalThis,g=h.ShadowRoot&&(h.ShadyCSS===void 0||h.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,v=Symbol(),ie=new WeakMap,i=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==v)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(g&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ie.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ie.set(t,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,v),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce(((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1]),e[0]),e,v),s=(e,t)=>{if(g)e.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(let n of t){let t=document.createElement(`style`),r=h.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},c=g?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,e=globalThis,t=e.trustedTypes,ee=t?t.emptyScript:``,n=e.reactiveElementPolyfillSupport,y=(e,t)=>e,te={toAttribute(e,t){switch(t){case Boolean:e=e?ee:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ne=(e,t)=>!l(e,t),re={attribute:!0,type:String,converter:te,reflect:!1,useDefault:!1,hasChanged:ne};Symbol.metadata??=Symbol(`metadata`),e.litPropertyMetadata??=new WeakMap;var b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=re){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??re}static _$Ei(){if(this.hasOwnProperty(y(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e=>e(this)))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e=>e.hostConnected?.()))}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e=>e.hostDisconnected?.()))}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?te:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?te:e.converter;this._$Em=r,this[r]=i.fromAttribute(t,e.type)??this._$Ej?.get(r)??null,this._$Em=null}}requestUpdate(e,t,n){if(e!==void 0){let r=this.constructor,i=this[e];if(n??=r.getPropertyOptions(e),!((n.hasChanged??ne)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach((e=>e.hostUpdate?.())),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach((e=>this._$ET(e,this[e]))),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:`open`},b[y(`elementProperties`)]=new Map,b[y(`finalized`)]=new Map,n?.({ReactiveElement:b}),(e.reactiveElementVersions??=[]).push(`2.1.0`);var r=globalThis,x=r.trustedTypes,S=x?x.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,C=`$lit$`,w=`lit$${Math.random().toFixed(9).slice(2)}$`,ae=`?`+w,oe=`<${ae}>`,se=document,ce=()=>se.createComment(``),le=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ue=Array.isArray,de=e=>ue(e)||typeof e?.[Symbol.iterator]==`function`,et=`[ 	
\f\r]`,tt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,nt=/-->/g,rt=/>/g,it=RegExp(`>|${et}(?:([^\\s"'>=/]+)(${et}*=${et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),at=/'/g,ot=/"/g,st=/^(?:script|style|textarea|title)$/i,ct=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),T=ct(1),lt=ct(2),E=Symbol.for(`lit-noChange`),D=Symbol.for(`lit-nothing`),ut=new WeakMap,dt=se.createTreeWalker(se,129);function en(e,t){if(!ue(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return S===void 0?t:S.createHTML(t)}var tn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=tt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===tt?c[1]===`!--`?o=nt:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=it):(st.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=it):o=rt:o===it?c[0]===`>`?(o=i??tt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?it:c[3]===`"`?ot:at):o===ot||o===at?o=it:o===nt||o===rt?o=tt:(o=it,i=void 0);let d=o===it&&e[t+1].startsWith(`/>`)?` `:``;a+=o===tt?n+oe:l>=0?(r.push(s),n.slice(0,l)+C+n.slice(l)+w+d):n+w+(l===-2?t:d)}return[en(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},nn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=tn(t,n);if(this.el=e.createElement(l,r),dt.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=dt.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(C)){let t=u[o++],n=i.getAttribute(e).split(w),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?cn:r[1]===`?`?ln:r[1]===`@`?un:sn}),i.removeAttribute(e)}else e.startsWith(w)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(st.test(i.tagName)){let e=i.textContent.split(w),t=e.length-1;if(t>0){i.textContent=x?x.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],ce()),dt.nextNode(),c.push({type:2,index:++a});i.append(e[t],ce())}}}else if(i.nodeType===8){if(i.data===ae)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(w,e+1))!==-1;)c.push({type:7,index:a}),e+=w.length-1}}a++}}static createElement(e,t){let n=se.createElement(`template`);return n.innerHTML=e,n}};function rn(e,t,n=e,r){if(t===E)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=le(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=rn(e,i._$AS(e,t.values),i,r)),t}var an=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??se).importNode(t,!0);dt.currentNode=r;let i=dt.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new on(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new dn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=dt.nextNode(),a++)}return dt.currentNode=se,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},on=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=D,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=rn(this,e,t),le(e)?e===D||e==null||e===``?(this._$AH!==D&&this._$AR(),this._$AH=D):e!==this._$AH&&e!==E&&this._(e):e._$litType$===void 0?e.nodeType===void 0?de(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==D&&le(this._$AH)?this._$AA.nextSibling.data=e:this.T(se.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=nn.createElement(en(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new an(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ut.get(e.strings);return t===void 0&&ut.set(e.strings,t=new nn(e)),t}k(t){ue(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(ce()),this.O(ce()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e&&e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},sn=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=D,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=D}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=rn(this,e,t,0),(a=!le(e)||e!==this._$AH&&e!==E)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=rn(this,r[n+o],t,o))===E&&(s=this._$AH[o]),a||=!le(s)||s!==this._$AH[o],s===D?e=D:e!==D&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===D?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},cn=class extends sn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===D?void 0:e}},ln=class extends sn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==D)}},un=class extends sn{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=rn(this,e,t,0)??D)===E)return;let n=this._$AH,r=e===D&&n!==D||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==D&&(n===D||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},dn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){rn(this,e)}},er={M:C,P:w,A:ae,C:1,L:tn,R:an,D:de,V:rn,I:on,H:sn,N:ln,U:un,B:cn,F:dn};(0,r.litHtmlPolyfillSupport)?.(nn,on),(r.litHtmlVersions??=[]).push(`3.3.0`);var tr=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new on(t.insertBefore(ce(),e),e,void 0,n??{})}return i._$AI(e),i},nr=globalThis,rr=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=tr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};rr._$litElement$=!0,rr.finalized=!0,nr.litElementHydrateSupport?.({LitElement:rr}),(0,nr.litElementPolyfillSupport)?.({LitElement:rr}),(nr.litElementVersions??=[]).push(`4.2.0`);try{self[`workbox:window:7.4.0`]&&_()}catch{}function ir(e,t){return new Promise((function(n){var r=new MessageChannel;r.port1.onmessage=function(e){n(e.data)},e.postMessage(t,[r.port2])}))}function ar(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function or(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n)return(n=n.call(e)).next.bind(n);if(Array.isArray(e)||(n=function(e,t){if(e){if(typeof e==`string`)return ar(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?ar(e,t):void 0}}(e))||t){n&&(e=n);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sr(e,t){return sr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},sr(e,t)}function cr(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:t+``}try{self[`workbox:core:7.4.0`]&&_()}catch{}var lr=function(){var e=this;this.promise=new Promise((function(t,n){e.resolve=t,e.reject=n}))};function ur(e,t){var n=location.href;return new URL(e,n).href===new URL(t,n).href}var dr=function(e,t){this.type=e,Object.assign(this,t)};function ei(e,t,n){return e&&e.then||(e=Promise.resolve(e)),t?e.then(t):e}function ti(){}var ni={type:`SKIP_WAITING`};function ri(e,t){return e&&e.then?e.then(ti):Promise.resolve()}var ii=function(e){function t(t,n){var r,i;return n===void 0&&(n={}),(r=e.call(this)||this).nn={},r.tn=0,r.rn=new lr,r.en=new lr,r.on=new lr,r.un=0,r.an=new Set,r.cn=function(){var e=r.fn,t=e.installing;r.tn>0||!ur(t.scriptURL,r.sn.toString())||performance.now()>r.un+6e4?(r.vn=t,e.removeEventListener(`updatefound`,r.cn)):(r.hn=t,r.an.add(t),r.rn.resolve(t)),++r.tn,t.addEventListener(`statechange`,r.ln)},r.ln=function(e){var t=r.fn,n=e.target,i=n.state,a=n===r.vn,o={sw:n,isExternal:a,originalEvent:e};!a&&r.mn&&(o.isUpdate=!0),r.dispatchEvent(new dr(i,o)),i===`installed`?r.wn=self.setTimeout((function(){i===`installed`&&t.waiting===n&&r.dispatchEvent(new dr(`waiting`,o))}),200):i===`activating`&&(clearTimeout(r.wn),a||r.en.resolve(n))},r.yn=function(e){var t=r.hn,n=t!==navigator.serviceWorker.controller;r.dispatchEvent(new dr(`controlling`,{isExternal:n,originalEvent:e,sw:t,isUpdate:r.mn})),n||r.on.resolve(t)},r.gn=(i=function(e){var t=e.data,n=e.ports,i=e.source;return ei(r.getSW(),(function(){r.an.has(i)&&r.dispatchEvent(new dr(`message`,{data:t,originalEvent:e,ports:n,sw:i}))}))},function(){var e=[...arguments];try{return Promise.resolve(i.apply(this,e))}catch(e){return Promise.reject(e)}}),r.sn=t,r.nn=n,navigator.serviceWorker.addEventListener(`message`,r.gn),r}var n;(n=t).prototype=Object.create(e.prototype),n.prototype.constructor=n,sr(n,e);var r=t.prototype;return r.register=function(e){var t=(e===void 0?{}:e).immediate,n=t!==void 0&&t;try{var r=this;return ei(function(e,t){var n=e();return n&&n.then?n.then(t):t(n)}((function(){if(!n&&document.readyState!==`complete`)return ri(new Promise((function(e){return window.addEventListener(`load`,e)})))}),(function(){return r.mn=!!navigator.serviceWorker.controller,r.dn=r.pn(),ei(r.bn(),(function(e){r.fn=e,r.dn&&(r.hn=r.dn,r.en.resolve(r.dn),r.on.resolve(r.dn),r.dn.addEventListener(`statechange`,r.ln,{once:!0}));var t=r.fn.waiting;return t&&ur(t.scriptURL,r.sn.toString())&&(r.hn=t,Promise.resolve().then((function(){r.dispatchEvent(new dr(`waiting`,{sw:t,wasWaitingBeforeRegister:!0}))})).then((function(){}))),r.hn&&(r.rn.resolve(r.hn),r.an.add(r.hn)),r.fn.addEventListener(`updatefound`,r.cn),navigator.serviceWorker.addEventListener(`controllerchange`,r.yn),r.fn}))})))}catch(e){return Promise.reject(e)}},r.update=function(){try{return this.fn?ei(ri(this.fn.update())):ei()}catch(e){return Promise.reject(e)}},r.getSW=function(){return this.hn===void 0?this.rn.promise:Promise.resolve(this.hn)},r.messageSW=function(e){try{return ei(this.getSW(),(function(t){return ir(t,e)}))}catch(e){return Promise.reject(e)}},r.messageSkipWaiting=function(){this.fn&&this.fn.waiting&&ir(this.fn.waiting,ni)},r.pn=function(){var e=navigator.serviceWorker.controller;return e&&ur(e.scriptURL,this.sn.toString())?e:void 0},r.bn=function(){try{var e=this;return ei(function(e,t){try{var n=e()}catch(e){return t(e)}return n&&n.then?n.then(void 0,t):n}((function(){return ei(navigator.serviceWorker.register(e.sn,e.nn),(function(t){return e.un=performance.now(),t}))}),(function(e){throw e})))}catch(e){return Promise.reject(e)}},function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,cr(r.key),r)}}(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}(t,[{key:`active`,get:function(){return this.en.promise}},{key:`controlling`,get:function(){return this.on.promise}}])}(function(){function e(){this.Pn=new Map}var t=e.prototype;return t.addEventListener=function(e,t){this.jn(e).add(t)},t.removeEventListener=function(e,t){this.jn(e).delete(t)},t.dispatchEvent=function(e){e.target=this;for(var t,n=or(this.jn(e.type));!(t=n()).done;)(0,t.value)(e)},t.jn=function(e){return this.Pn.has(e)||this.Pn.set(e,new Set),this.Pn.get(e)},e}()),ai=o`
  :host {
    --border-color: var(--sl-color-neutral-200);
    --border-radius: var(--sl-border-radius-medium);
    --border-width: 1px;
    --padding: var(--sl-spacing-large);

    display: inline-block;
  }

  .card {
    display: flex;
    flex-direction: column;
    background-color: var(--sl-panel-background-color);
    box-shadow: var(--sl-shadow-x-small);
    border: solid var(--border-width) var(--border-color);
    border-radius: var(--border-radius);
  }

  .card__image {
    display: flex;
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
    margin: calc(-1 * var(--border-width));
    overflow: hidden;
  }

  .card__image::slotted(img) {
    display: block;
    width: 100%;
  }

  .card:not(.card--has-image) .card__image {
    display: none;
  }

  .card__header {
    display: block;
    border-bottom: solid var(--border-width) var(--border-color);
    padding: calc(var(--padding) / 2) var(--padding);
  }

  .card:not(.card--has-header) .card__header {
    display: none;
  }

  .card:not(.card--has-image) .card__header {
    border-top-left-radius: var(--border-radius);
    border-top-right-radius: var(--border-radius);
  }

  .card__body {
    display: block;
    padding: var(--padding);
  }

  .card--has-footer .card__footer {
    display: block;
    border-top: solid var(--border-width) var(--border-color);
    padding: var(--padding);
  }

  .card:not(.card--has-footer) .card__footer {
    display: none;
  }
`,oi=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){if(e.tagName.toLowerCase()===`sl-visually-hidden`)return!1;if(!e.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}},O=o`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`,si=Object.defineProperty,ci=Object.defineProperties,li=Object.getOwnPropertyDescriptor,ui=Object.getOwnPropertyDescriptors,di=Object.getOwnPropertySymbols,ea=Object.prototype.hasOwnProperty,ta=Object.prototype.propertyIsEnumerable,na=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),ra=e=>{throw TypeError(e)},ia=(e,t,n)=>t in e?si(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,aa=(e,t)=>{for(var n in t||={})ea.call(t,n)&&ia(e,n,t[n]);if(di)for(var n of di(t))ta.call(t,n)&&ia(e,n,t[n]);return e},oa=(e,t)=>ci(e,ui(t)),k=(e,t,n,r)=>{for(var i=r>1?void 0:r?li(t,n):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=(r?o(t,n,i):o(i))||i);return r&&i&&si(t,n,i),i},sa=(e,t,n)=>t.has(e)||ra(`Cannot `+n),ca=function(e,t){this[0]=e,this[1]=t},la=e=>{var t=e[na(`asyncIterator`)],n=!1,r,i={};return t==null?(t=e[na(`iterator`)](),r=e=>i[e]=n=>t[e](n)):(t=t.call(e),r=e=>i[e]=r=>{if(n){if(n=!1,e===`throw`)throw r;return r}return n=!0,{done:!1,value:new ca(new Promise(n=>{var i=t[e](r);i instanceof Object||ra(`Object expected`),n(i)}),1)}}),i[na(`iterator`)]=()=>i,r(`next`),`throw`in t?r(`throw`):i.throw=e=>{throw e},`return`in t&&r(`return`),i},ua={attribute:!0,type:String,converter:te,reflect:!1,hasChanged:ne},da=(e=ua,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e)}}throw Error(`Unsupported decorator location: `+r)};function A(e){return(t,n)=>typeof n==`object`?da(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function j(e){return A({...e,state:!0,attribute:!1})}var eo=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function M(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return eo(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return eo(n,r,{get(){return a(this)}})}}var to,N=class extends rr{constructor(){super(),((e,t,n)=>t.has(e)?ra(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n))(this,to,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,aa({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v`+t.version),`version`in r&&r.version&&(a=` v`+r.version),i&&a&&i===a||console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}attributeChangedCallback(e,t,n){((e,t,n)=>(sa(e,t,`read from private field`),t.get(e)))(this,to)||(this.constructor.elementProperties.forEach((e,t)=>{e.reflect&&this[t]!=null&&this.initialReflectedProperties.set(t,this[t])}),((e,t,n,r)=>(sa(e,t,`write to private field`),t.set(e,n),n))(this,to,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}};to=new WeakMap,N.version=`2.20.1`,N.dependencies={},k([A()],N.prototype,`dir`,2),k([A()],N.prototype,`lang`,2);var no={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ro=e=>(...t)=>({_$litDirective$:e,values:t}),io=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},P=ro(class extends io{constructor(e){if(super(e),e.type!==no.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter((t=>e[t])).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter((e=>e!==``))));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return E}}),ao=class extends N{constructor(){super(...arguments),this.hasSlotController=new oi(this,`footer`,`header`,`image`)}render(){return T`
      <div
        part="base"
        class=${P({card:!0,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`)})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};ao.styles=[O,ai],ao.define(`sl-card`);var oo=``;function so(e){oo=e}function co(e=``){if(!oo){let e=[...document.getElementsByTagName(`script`)],t=e.find(e=>e.hasAttribute(`data-shoelace`));if(t)so(t.getAttribute(`data-shoelace`));else{let t=e.find(e=>/shoelace(\.min)?\.js($|\?)/.test(e.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(e.src)),n=``;t&&(n=t.getAttribute(`src`)),so(n.split(`/`).slice(0,-1).join(`/`))}}return oo.replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var lo={name:`default`,resolver:e=>co(`assets/icons/${e}.svg`)},uo={caret:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
    </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
    </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
    </svg>
  `,"eye-slash":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
      <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
    </svg>
  `,eyedropper:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eyedropper" viewBox="0 0 16 16">
      <path d="M13.354.646a1.207 1.207 0 0 0-1.708 0L8.5 3.793l-.646-.647a.5.5 0 1 0-.708.708L8.293 5l-7.147 7.146A.5.5 0 0 0 1 12.5v1.793l-.854.853a.5.5 0 1 0 .708.707L1.707 15H3.5a.5.5 0 0 0 .354-.146L11 7.707l1.146 1.147a.5.5 0 0 0 .708-.708l-.647-.646 3.147-3.146a1.207 1.207 0 0 0 0-1.708l-2-2zM2 12.707l7-7L10.293 7l-7 7H2v-1.293z"></path>
    </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"></path>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"person-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
    </svg>
  `,"play-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-fill" viewBox="0 0 16 16">
      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
    </svg>
  `,"pause-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-fill" viewBox="0 0 16 16">
      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"></path>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `,"star-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
    </svg>
  `,"x-lg":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
    </svg>
  `,"x-circle-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"></path>
    </svg>
  `},es=[lo,{name:`system`,resolver:e=>e in uo?`data:image/svg+xml,${encodeURIComponent(uo[e])}`:``}],ts=[];function ns(e){return es.find(t=>t.name===e)}var rs=o`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`;function F(e,t){let n=aa({waitUntilFirstUpdate:!1},t);return(t,r)=>{let{update:i}=t,a=Array.isArray(e)?e:[e];t.update=function(e){a.forEach(t=>{if(e.has(t)){let i=e.get(t),a=this[t];i!==a&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[r](i,a)}}),i.call(this,e)}}}var{I:is}=er,as={},os=(e,t=as)=>e._$AH=t,ss=Symbol(),cs=Symbol(),ls,us=new Map,I=class extends N{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label=``,this.library=`default`}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=T`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?ss:cs}catch{return cs}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if((t?.tagName)?.toLowerCase()!==`svg`)return ss;ls||=new DOMParser;let r=ls.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):ss}catch{return ss}}connectedCallback(){super.connectedCallback(),function(e){ts.push(e)}(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),function(e){ts=ts.filter(t=>t!==e)}(this)}getIconSource(){let e=ns(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){var e;let{url:t,fromLibrary:n}=this.getIconSource(),r=n?ns(this.library):void 0;if(!t){this.svg=null;return}let i=us.get(t);if(i||(i=this.resolveIcon(t,r),us.set(t,i)),!this.initialRender)return;let a=await i;if(a===cs&&us.delete(t),t===this.getIconSource().url){if(((e,t)=>e?._$litType$!==void 0)(a)){if(this.svg=a,r){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof r.mutator==`function`&&e&&r.mutator(e)}}else switch(a){case cs:case ss:this.svg=null,this.emit(`sl-error`);break;default:this.svg=a.cloneNode(!0),(e=r?.mutator)==null||e.call(r,this.svg),this.emit(`sl-load`)}}}render(){return this.svg}};I.styles=[O,rs],k([j()],I.prototype,`svg`,2),k([A({reflect:!0})],I.prototype,`name`,2),k([A()],I.prototype,`src`,2),k([A()],I.prototype,`label`,2),k([A({reflect:!0})],I.prototype,`library`,2),k([F(`label`)],I.prototype,`handleLabelChange`,1),k([F([`name`,`src`,`library`])],I.prototype,`setIcon`,1),I.define(`sl-icon`);var ds=e=>{var t;let{activeElement:n}=document;n&&e.contains(n)&&((t=document.activeElement)==null||t.blur())},ec=o`
  :host {
    display: inline-block;
    color: var(--sl-color-neutral-600);
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--sl-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--sl-spacing-x-small);
    cursor: pointer;
    transition: var(--sl-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--sl-color-primary-600);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--sl-color-primary-700);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,tc=Symbol.for(``),nc=e=>{if(e?.r===tc)return e?._$litStatic$},rc=(e,...t)=>({_$litStatic$:t.reduce(((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1]),e[0]),r:tc}),ic=new Map,ac=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=nc(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=ic.get(e))===void 0&&(o.raw=o,ic.set(e,t=o)),n=s}return e(t,...n)})(T),L=e=>e??D,R=class extends N{constructor(){super(...arguments),this.hasFocus=!1,this.label=``,this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleClick(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?rc`a`:rc`button`;return ac`
      <${t}
        part="base"
        class=${P({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${L(e?void 0:this.disabled)}
        type=${L(e?void 0:`button`)}
        href=${L(e?this.href:void 0)}
        target=${L(e?this.target:void 0)}
        download=${L(e?this.download:void 0)}
        rel=${L(e&&this.target?`noreferrer noopener`:void 0)}
        role=${L(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${L(this.name)}
          library=${L(this.library)}
          src=${L(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${t}>
    `}};R.styles=[O,ec],R.dependencies={"sl-icon":I},k([M(`.icon-button`)],R.prototype,`button`,2),k([j()],R.prototype,`hasFocus`,2),k([A()],R.prototype,`name`,2),k([A()],R.prototype,`library`,2),k([A()],R.prototype,`src`,2),k([A()],R.prototype,`href`,2),k([A()],R.prototype,`target`,2),k([A()],R.prototype,`download`,2),k([A()],R.prototype,`label`,2),k([A({type:Boolean,reflect:!0})],R.prototype,`disabled`,2);var oc=new Map,sc=new WeakMap;function cc(e,t){return t.toLowerCase()===`rtl`?{keyframes:e.rtlKeyframes||e.keyframes,options:e.options}:e}function lc(e,t){oc.set(e,t??{keyframes:[],options:{duration:0}})}function uc(e,t,n){let r=sc.get(e);if(r?.[t])return cc(r[t],n.dir);let i=oc.get(t);return i?cc(i,n.dir):{keyframes:[],options:{duration:0}}}function dc(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}function el(e,t,n){return new Promise(r=>{if(n?.duration===1/0)throw Error(`Promise-based animations must be finite.`);let i=e.animate(t,oa(aa({},n),{duration:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:n.duration}));i.addEventListener(`cancel`,r,{once:!0}),i.addEventListener(`finish`,r,{once:!0})})}function tl(e){return Promise.all(e.getAnimations().map(e=>new Promise(t=>{e.cancel(),requestAnimationFrame(t)})))}var nl=new Set,rl=new Map,il,al=`ltr`,ol=`en`,sl=typeof MutationObserver<`u`&&typeof document<`u`&&document.documentElement!==void 0;if(sl){let e=new MutationObserver(ll);al=document.documentElement.dir||`ltr`,ol=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]})}function cl(...e){e.map(e=>{let t=e.$code.toLowerCase();rl.has(t)?rl.set(t,Object.assign(Object.assign({},rl.get(t)),e)):rl.set(t,e),il||=e}),ll()}function ll(){sl&&(al=document.documentElement.dir||`ltr`,ol=document.documentElement.lang||navigator.language),[...nl.keys()].map(e=>{typeof e.requestUpdate==`function`&&e.requestUpdate()})}var ul=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){nl.add(this.host)}hostDisconnected(){nl.delete(this.host)}dir(){return`${this.host.dir||al}`.toLowerCase()}lang(){return`${this.host.lang||ol}`.toLowerCase()}getTranslationData(e){let t=new Intl.Locale(e.replace(/_/g,`-`)),n=t?.language.toLowerCase(),r=(t?.region)?.toLowerCase()??``;return{locale:t,language:n,region:r,primary:rl.get(`${n}-${r}`),secondary:rl.get(n)}}exists(e,t){let{primary:n,secondary:r}=this.getTranslationData(t.lang??this.lang());return t=Object.assign({includeFallback:!1},t),!!(n&&n[e]||r&&r[e]||t.includeFallback&&il&&il[e])}term(e,...t){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(il&&il[e])i=il[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i==`function`?i(...t):i}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?``:new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,t)}},dl={$code:`en`,$name:`English`,$dir:`ltr`,carousel:`Carousel`,clearEntry:`Clear entry`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,error:`Error`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,loading:`Loading`,nextSlide:`Next slide`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,toggleColorFormat:`Toggle color format`};cl(dl);var eu=class extends ul{};cl(dl);var tu=o`
  :host {
    display: contents;

    /* For better DX, we'll reset the margin here so the base part can inherit it */
    margin: 0;
  }

  .alert {
    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-top-width: calc(var(--sl-panel-border-width) * 3);
    border-radius: var(--sl-border-radius-medium);
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-small);
    font-weight: var(--sl-font-weight-normal);
    line-height: 1.6;
    color: var(--sl-color-neutral-700);
    margin: inherit;
    overflow: hidden;
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-large);
    padding-inline-start: var(--sl-spacing-large);
  }

  .alert--has-countdown {
    border-bottom: none;
  }

  .alert--primary {
    border-top-color: var(--sl-color-primary-600);
  }

  .alert--primary .alert__icon {
    color: var(--sl-color-primary-600);
  }

  .alert--success {
    border-top-color: var(--sl-color-success-600);
  }

  .alert--success .alert__icon {
    color: var(--sl-color-success-600);
  }

  .alert--neutral {
    border-top-color: var(--sl-color-neutral-600);
  }

  .alert--neutral .alert__icon {
    color: var(--sl-color-neutral-600);
  }

  .alert--warning {
    border-top-color: var(--sl-color-warning-600);
  }

  .alert--warning .alert__icon {
    color: var(--sl-color-warning-600);
  }

  .alert--danger {
    border-top-color: var(--sl-color-danger-600);
  }

  .alert--danger .alert__icon {
    color: var(--sl-color-danger-600);
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--sl-spacing-large);
    overflow: hidden;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
    margin-inline-end: var(--sl-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: calc(var(--sl-panel-border-width) * 3);
    background-color: var(--sl-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
  }

  .alert--primary .alert__countdown-elapsed {
    background-color: var(--sl-color-primary-600);
  }

  .alert--success .alert__countdown-elapsed {
    background-color: var(--sl-color-success-600);
  }

  .alert--neutral .alert__countdown-elapsed {
    background-color: var(--sl-color-neutral-600);
  }

  .alert--warning .alert__countdown-elapsed {
    background-color: var(--sl-color-warning-600);
  }

  .alert--danger .alert__countdown-elapsed {
    background-color: var(--sl-color-danger-600);
  }

  .alert__timer {
    display: none;
  }
`,z=class e extends N{constructor(){super(...arguments),this.hasSlotController=new oi(this,`icon`,`suffix`),this.localize=new eu(this),this.open=!1,this.closable=!1,this.variant=`primary`,this.duration=1/0,this.remainingTime=this.duration}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`sl-toast-stack`}),this.currentToastStack}firstUpdated(){this.base.hidden=!this.open}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){var e;(e=this.countdownAnimation)==null||e.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){var e;this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),(e=this.countdownAnimation)==null||e.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.open){this.emit(`sl-show`),this.duration<1/0&&this.restartAutoHide(),await tl(this.base),this.base.hidden=!1;let{keyframes:e,options:t}=uc(this,`alert.show`,{dir:this.localize.dir()});await el(this.base,e,t),this.emit(`sl-after-show`)}else{ds(this),this.emit(`sl-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await tl(this.base);let{keyframes:e,options:t}=uc(this,`alert.hide`,{dir:this.localize.dir()});await el(this.base,e,t),this.base.hidden=!0,this.emit(`sl-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,dc(this,`sl-after-show`)}async hide(){if(this.open)return this.open=!1,dc(this,`sl-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`sl-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`sl-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return T`
      <div
        part="base"
        class=${P({alert:!0,"alert--open":this.open,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),"alert--primary":this.variant===`primary`,"alert--success":this.variant===`success`,"alert--neutral":this.variant===`neutral`,"alert--warning":this.variant===`warning`,"alert--danger":this.variant===`danger`})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          <slot></slot>
        </div>

        ${this.closable?T`
              <sl-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x-lg"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></sl-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?T`
              <div
                class=${P({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};z.styles=[O,tu],z.dependencies={"sl-icon-button":R},k([M(`[part~="base"]`)],z.prototype,`base`,2),k([M(`.alert__countdown-elapsed`)],z.prototype,`countdownElement`,2),k([A({type:Boolean,reflect:!0})],z.prototype,`open`,2),k([A({type:Boolean,reflect:!0})],z.prototype,`closable`,2),k([A({reflect:!0})],z.prototype,`variant`,2),k([A({type:Number})],z.prototype,`duration`,2),k([A({type:String,reflect:!0})],z.prototype,`countdown`,2),k([j()],z.prototype,`remainingTime`,2),k([F(`open`,{waitUntilFirstUpdate:!0})],z.prototype,`handleOpenChange`,1),k([F(`duration`)],z.prototype,`handleDurationChange`,1),lc(`alert.show`,{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:`ease`}}),lc(`alert.hide`,{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:`ease`}}),z.define(`sl-alert`);var nu=o`
  :host {
    --track-width: 2px;
    --track-color: rgb(128 128 128 / 25%);
    --indicator-color: var(--sl-color-primary-600);
    --speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--track-width);
    r: calc(0.5em - var(--track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,ru=class extends N{constructor(){super(...arguments),this.localize=new eu(this)}render(){return T`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};ru.styles=[O,nu];var iu=new WeakMap,au=new WeakMap,ou=new WeakMap,su=new WeakSet,cu=new WeakMap,lu=class{constructor(e,t){this.handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`sl-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&r!==void 0&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))},this.handleFormSubmit=e=>{var t;let n=this.options.disabled(this.host),r=this.options.reportValidity;this.form&&!this.form.noValidate&&((t=iu.get(this.form))==null||t.forEach(e=>{this.setUserInteracted(e,!0)})),this.form&&!this.form.noValidate&&!n&&!r(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),cu.set(this.host,[])},this.handleInteraction=e=>{let t=cu.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=aa({form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`sl-input`]},t)}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),cu.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),cu.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,iu.has(this.form)?iu.get(this.form).add(this.host):iu.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),au.has(this.form)||(au.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),ou.has(this.form)||(ou.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=iu.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),au.has(this.form)&&(this.form.reportValidity=au.get(this.form),au.delete(this.form)),ou.has(this.form)&&(this.form.checkValidity=ou.get(this.form),ou.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?su.add(e):su.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){let n=document.createElement(`button`);n.type=e,n.style.position=`absolute`,n.style.width=`0`,n.style.height=`0`,n.style.clipPath=`inset(50%)`,n.style.overflow=`hidden`,n.style.whiteSpace=`nowrap`,t&&(n.name=t.name,n.value=t.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{t.hasAttribute(e)&&n.setAttribute(e,t.getAttribute(e))})),this.form.append(n),n.click(),n.remove()}}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!su.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){let t=new CustomEvent(`sl-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},uu=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),du=Object.freeze(oa(aa({},uu),{valid:!1,valueMissing:!0})),ed=Object.freeze(oa(aa({},uu),{valid:!1,customError:!0})),td=o`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--sl-input-border-width);
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--sl-transition-x-fast) background-color,
      var(--sl-transition-x-fast) color,
      var(--sl-transition-x-fast) border,
      var(--sl-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* When disabled, prevent mouse events from bubbling up from children */
  .button--disabled * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(sl-icon) {
    vertical-align: -2px;
  }

  /*
   * Standard buttons
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--standard.button--default:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-50);
    border-color: var(--sl-color-primary-300);
    color: var(--sl-color-primary-700);
  }

  .button--standard.button--default:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-100);
    border-color: var(--sl-color-primary-400);
    color: var(--sl-color-primary-700);
  }

  /* Primary */
  .button--standard.button--primary {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:hover:not(.button--disabled) {
    background-color: var(--sl-color-primary-500);
    border-color: var(--sl-color-primary-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--primary:active:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--standard.button--success {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:hover:not(.button--disabled) {
    background-color: var(--sl-color-success-500);
    border-color: var(--sl-color-success-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--success:active:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--standard.button--neutral {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:hover:not(.button--disabled) {
    background-color: var(--sl-color-neutral-500);
    border-color: var(--sl-color-neutral-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--neutral:active:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--standard.button--warning {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }
  .button--standard.button--warning:hover:not(.button--disabled) {
    background-color: var(--sl-color-warning-500);
    border-color: var(--sl-color-warning-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--warning:active:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--standard.button--danger {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:hover:not(.button--disabled) {
    background-color: var(--sl-color-danger-500);
    border-color: var(--sl-color-danger-500);
    color: var(--sl-color-neutral-0);
  }

  .button--standard.button--danger:active:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  /*
   * Outline buttons
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--sl-input-border-color);
    color: var(--sl-color-neutral-700);
  }

  .button--outline.button--default:hover:not(.button--disabled),
  .button--outline.button--default.button--checked:not(.button--disabled) {
    border-color: var(--sl-color-primary-600);
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--default:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Primary */
  .button--outline.button--primary {
    border-color: var(--sl-color-primary-600);
    color: var(--sl-color-primary-600);
  }

  .button--outline.button--primary:hover:not(.button--disabled),
  .button--outline.button--primary.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-primary-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--primary:active:not(.button--disabled) {
    border-color: var(--sl-color-primary-700);
    background-color: var(--sl-color-primary-700);
    color: var(--sl-color-neutral-0);
  }

  /* Success */
  .button--outline.button--success {
    border-color: var(--sl-color-success-600);
    color: var(--sl-color-success-600);
  }

  .button--outline.button--success:hover:not(.button--disabled),
  .button--outline.button--success.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-success-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--success:active:not(.button--disabled) {
    border-color: var(--sl-color-success-700);
    background-color: var(--sl-color-success-700);
    color: var(--sl-color-neutral-0);
  }

  /* Neutral */
  .button--outline.button--neutral {
    border-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-600);
  }

  .button--outline.button--neutral:hover:not(.button--disabled),
  .button--outline.button--neutral.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-neutral-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--neutral:active:not(.button--disabled) {
    border-color: var(--sl-color-neutral-700);
    background-color: var(--sl-color-neutral-700);
    color: var(--sl-color-neutral-0);
  }

  /* Warning */
  .button--outline.button--warning {
    border-color: var(--sl-color-warning-600);
    color: var(--sl-color-warning-600);
  }

  .button--outline.button--warning:hover:not(.button--disabled),
  .button--outline.button--warning.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-warning-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--warning:active:not(.button--disabled) {
    border-color: var(--sl-color-warning-700);
    background-color: var(--sl-color-warning-700);
    color: var(--sl-color-neutral-0);
  }

  /* Danger */
  .button--outline.button--danger {
    border-color: var(--sl-color-danger-600);
    color: var(--sl-color-danger-600);
  }

  .button--outline.button--danger:hover:not(.button--disabled),
  .button--outline.button--danger.button--checked:not(.button--disabled) {
    background-color: var(--sl-color-danger-600);
    color: var(--sl-color-neutral-0);
  }

  .button--outline.button--danger:active:not(.button--disabled) {
    border-color: var(--sl-color-danger-700);
    background-color: var(--sl-color-danger-700);
    color: var(--sl-color-neutral-0);
  }

  @media (forced-colors: active) {
    .button.button--outline.button--checked:not(.button--disabled) {
      outline: solid 2px transparent;
    }
  }

  /*
   * Text buttons
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-600);
  }

  .button--text:hover:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:focus-visible:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-500);
  }

  .button--text:active:not(.button--disabled) {
    background-color: transparent;
    border-color: transparent;
    color: var(--sl-color-primary-700);
  }

  /*
   * Size modifiers
   */

  .button--small {
    height: auto;
    min-height: var(--sl-input-height-small);
    font-size: var(--sl-button-font-size-small);
    line-height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--sl-input-height-medium);
    font-size: var(--sl-button-font-size-medium);
    line-height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--sl-input-height-large);
    font-size: var(--sl-button-font-size-large);
    line-height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    border-radius: var(--sl-input-border-radius-large);
  }

  /*
   * Pill modifier
   */

  .button--pill.button--small {
    border-radius: var(--sl-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Circle modifier
   */

  .button--circle {
    padding-left: 0;
    padding-right: 0;
  }

  .button--circle.button--small {
    width: var(--sl-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--sl-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--sl-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Caret modifier
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Loading modifier
   */

  .button--loading {
    position: relative;
    cursor: wait;
  }

  .button--loading .button__prefix,
  .button--loading .button__label,
  .button--loading .button__suffix,
  .button--loading .button__caret {
    visibility: hidden;
  }

  .button--loading sl-spinner {
    --indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    top: calc(50% - 0.5em);
    left: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(sl-badge) {
    position: absolute;
    top: 0;
    right: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(sl-badge) {
    right: auto;
    left: 0;
    translate: -50% -50%;
  }

  /*
   * Button spacing
   */

  .button--has-label.button--small .button__label {
    padding: 0 var(--sl-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding: 0 var(--sl-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding: 0 var(--sl-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--sl-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--sl-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--sl-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--sl-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--sl-spacing-small);
  }

  /*
   * Button groups support a variety of button types (e.g. buttons with tooltips, buttons as dropdown triggers, etc.).
   * This means buttons aren't always direct descendants of the button group, thus we can't target them with the
   * ::slotted selector. To work around this, the button group component does some magic to add these special classes to
   * buttons and we style them here instead.
   */

  :host([data-sl-button-group__button--first]:not([data-sl-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-sl-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-sl-button-group__button--last]:not([data-sl-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* All except the first */
  :host([data-sl-button-group__button]:not([data-sl-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--sl-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-sl-button-group__button]:not(
          [data-sl-button-group__button--first],
          [data-sl-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    bottom: 0;
    border-left: solid 1px rgb(128 128 128 / 33%);
    mix-blend-mode: multiply;
  }

  /* Bump hovered, focused, and checked buttons up so their focus ring isn't clipped */
  :host([data-sl-button-group__button--hover]) {
    z-index: 1;
  }

  /* Focus and checked are always on top */
  :host([data-sl-button-group__button--focus]),
  :host([data-sl-button-group__button][checked]) {
    z-index: 2;
  }
`,B=class extends N{constructor(){super(...arguments),this.formControlController=new lu(this,{assumeInteractionOn:[`click`]}),this.hasSlotController=new oi(this,`[default]`,`prefix`,`suffix`),this.localize=new eu(this),this.hasFocus=!1,this.invalid=!1,this.title=``,this.variant=`default`,this.size=`medium`,this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type=`button`,this.name=``,this.value=``,this.href=``,this.rel=`noreferrer noopener`}get validity(){return this.isButton()?this.button.validity:uu}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=this.isLink(),t=e?rc`a`:rc`button`;return ac`
      <${t}
        part="base"
        class=${P({button:!0,"button--default":this.variant==="default","button--primary":this.variant===`primary`,"button--success":this.variant===`success`,"button--neutral":this.variant===`neutral`,"button--warning":this.variant===`warning`,"button--danger":this.variant===`danger`,"button--text":this.variant===`text`,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${L(e?void 0:this.disabled)}
        type=${L(e?void 0:this.type)}
        title=${this.title}
        name=${L(e?void 0:this.name)}
        value=${L(e?void 0:this.value)}
        href=${L(e&&!this.disabled?this.href:void 0)}
        target=${L(e?this.target:void 0)}
        download=${L(e?this.download:void 0)}
        rel=${L(e?this.rel:void 0)}
        role=${L(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        <slot part="label" class="button__label"></slot>
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?ac` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:``}
        ${this.loading?ac`<sl-spinner part="spinner"></sl-spinner>`:``}
      </${t}>
    `}};B.styles=[O,td],B.dependencies={"sl-icon":I,"sl-spinner":ru},k([M(`.button`)],B.prototype,`button`,2),k([j()],B.prototype,`hasFocus`,2),k([j()],B.prototype,`invalid`,2),k([A()],B.prototype,`title`,2),k([A({reflect:!0})],B.prototype,`variant`,2),k([A({reflect:!0})],B.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`caret`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`disabled`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`loading`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`outline`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`pill`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`circle`,2),k([A()],B.prototype,`type`,2),k([A()],B.prototype,`name`,2),k([A()],B.prototype,`value`,2),k([A()],B.prototype,`href`,2),k([A()],B.prototype,`target`,2),k([A()],B.prototype,`rel`,2),k([A()],B.prototype,`download`,2),k([A()],B.prototype,`form`,2),k([A({attribute:`formaction`})],B.prototype,`formAction`,2),k([A({attribute:`formenctype`})],B.prototype,`formEnctype`,2),k([A({attribute:`formmethod`})],B.prototype,`formMethod`,2),k([A({attribute:`formnovalidate`,type:Boolean})],B.prototype,`formNoValidate`,2),k([A({attribute:`formtarget`})],B.prototype,`formTarget`,2),k([F(`disabled`,{waitUntilFirstUpdate:!0})],B.prototype,`handleDisabledChange`,1),B.define(`sl-button`);var nd=o`
  :host {
    display: inline-block;
  }

  :host([size='small']) {
    --height: var(--sl-toggle-size-small);
    --thumb-size: calc(var(--sl-toggle-size-small) + 4px);
    --width: calc(var(--height) * 2);

    font-size: var(--sl-input-font-size-small);
  }

  :host([size='medium']) {
    --height: var(--sl-toggle-size-medium);
    --thumb-size: calc(var(--sl-toggle-size-medium) + 4px);
    --width: calc(var(--height) * 2);

    font-size: var(--sl-input-font-size-medium);
  }

  :host([size='large']) {
    --height: var(--sl-toggle-size-large);
    --thumb-size: calc(var(--sl-toggle-size-large) + 4px);
    --width: calc(var(--height) * 2);

    font-size: var(--sl-input-font-size-large);
  }

  .switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    font-family: var(--sl-input-font-family);
    font-size: inherit;
    font-weight: var(--sl-input-font-weight);
    color: var(--sl-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--sl-color-neutral-400);
    border: solid var(--sl-input-border-width) var(--sl-color-neutral-400);
    border-radius: var(--height);
    transition:
      var(--sl-transition-fast) border-color,
      var(--sl-transition-fast) background-color;
  }

  .switch__control .switch__thumb {
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--sl-color-neutral-0);
    border-radius: 50%;
    border: solid var(--sl-input-border-width) var(--sl-color-neutral-400);
    translate: calc((var(--width) - var(--height)) / -2);
    transition:
      var(--sl-transition-fast) translate ease,
      var(--sl-transition-fast) background-color,
      var(--sl-transition-fast) border-color,
      var(--sl-transition-fast) box-shadow;
  }

  .switch__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Hover */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover {
    background-color: var(--sl-color-neutral-400);
    border-color: var(--sl-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-color-neutral-400);
  }

  /* Focus */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--sl-color-neutral-400);
    border-color: var(--sl-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-color-primary-600);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  /* Checked */
  .switch--checked .switch__control {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
  }

  .switch--checked .switch__control .switch__thumb {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-color-primary-600);
    translate: calc((var(--width) - var(--height)) / 2);
  }

  /* Checked + hover */
  .switch.switch--checked:not(.switch--disabled) .switch__control:hover {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-color-primary-600);
  }

  /* Checked + focus */
  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--sl-color-primary-600);
    border-color: var(--sl-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--sl-color-neutral-0);
    border-color: var(--sl-color-primary-600);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  /* Disabled */
  .switch--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .switch__label {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .switch__label::after {
    content: var(--sl-input-required-content);
    color: var(--sl-input-required-content-color);
    margin-inline-start: var(--sl-input-required-content-offset);
  }

  @media (forced-colors: active) {
    .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb,
    .switch--checked .switch__control .switch__thumb {
      background-color: ButtonText;
    }
  }
`,rd=(e=`value`)=>(t,n)=>{let r=t.constructor,i=r.prototype.attributeChangedCallback;r.prototype.attributeChangedCallback=function(t,a,o){let s=r.getPropertyOptions(e);if(t===(typeof s.attribute==`string`?s.attribute:e)){let t=s.converter||te,r=(typeof t==`function`?t:t?.fromAttribute??te.fromAttribute)(o,s.type);this[e]!==r&&(this[n]=r)}i.call(this,t,a,o)}},id=o`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--sl-input-label-color);
    margin-bottom: var(--sl-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--sl-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--sl-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--sl-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--sl-input-required-content);
    margin-inline-start: var(--sl-input-required-content-offset);
    color: var(--sl-input-required-content-color);
  }

  /* Help text */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--sl-input-help-text-color);
    margin-top: var(--sl-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--sl-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-top: var(--sl-spacing-2x-small);
  }
`,ad=ro(class extends io{constructor(e){if(super(e),e.type!==no.PROPERTY&&e.type!==no.ATTRIBUTE&&e.type!==no.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(e.strings!==void 0)throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===E||t===D)return t;let n=e.element,r=e.name;if(e.type===no.PROPERTY){if(t===n[r])return E}else if(e.type===no.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return E}else if(e.type===no.ATTRIBUTE&&n.getAttribute(r)===t+``)return E;return os(e),t}}),V=class extends N{constructor(){super(...arguments),this.formControlController=new lu(this,{value:e=>e.checked?e.value||`on`:void 0,defaultValue:e=>e.defaultChecked,setValue:(e,t)=>e.checked=t}),this.hasSlotController=new oi(this,`help-text`),this.hasFocus=!1,this.title=``,this.name=``,this.size=`medium`,this.disabled=!1,this.checked=!1,this.defaultChecked=!1,this.form=``,this.required=!1,this.helpText=``}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleInput(){this.emit(`sl-input`)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleClick(){this.checked=!this.checked,this.emit(`sl-change`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`sl-change`),this.emit(`sl-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`sl-change`),this.emit(`sl-input`))}handleCheckedChange(){this.input.checked=this.checked,this.formControlController.updateValidity()}handleDisabledChange(){this.formControlController.setValidity(!0)}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return T`
      <div
        class=${P({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${P({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${L(this.value)}
            .checked=${ad(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            role="switch"
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @invalid=${this.handleInvalid}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
            @keydown=${this.handleKeyDown}
          />

          <span part="control" class="switch__control">
            <span part="thumb" class="switch__thumb"></span>
          </span>

          <div part="label" class="switch__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};V.styles=[O,id,nd],k([M(`input[type="checkbox"]`)],V.prototype,`input`,2),k([j()],V.prototype,`hasFocus`,2),k([A()],V.prototype,`title`,2),k([A()],V.prototype,`name`,2),k([A()],V.prototype,`value`,2),k([A({reflect:!0})],V.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],V.prototype,`disabled`,2),k([A({type:Boolean,reflect:!0})],V.prototype,`checked`,2),k([rd(`checked`)],V.prototype,`defaultChecked`,2),k([A({reflect:!0})],V.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],V.prototype,`required`,2),k([A({attribute:`help-text`})],V.prototype,`helpText`,2),k([F(`checked`,{waitUntilFirstUpdate:!0})],V.prototype,`handleCheckedChange`,1),k([F(`disabled`,{waitUntilFirstUpdate:!0})],V.prototype,`handleDisabledChange`,1),V.define(`sl-switch`);var od=class extends io{constructor(e){if(super(e),this.it=D,e.type!==no.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===D||e==null)return this._t=void 0,this.it=e;if(e===E)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};od.directiveName=`unsafeHTML`,od.resultType=1;var sd=class extends od{};sd.directiveName=`unsafeSVG`,sd.resultType=2;var cd=ro(sd),ld=`m 239.41,180.8 q 8.82,0 14.04,5.8 5.22,5.68 5.22,15.31 0,2.78 -0.23,4.29 -1.39,11.02 -8.12,17.75 -6.61,6.61 -16.12,6.61 h -7.31 q -0.46,0 -0.7,0.58 l -3.6,29.46 q -0.12,0.58 -0.58,1.04 -0.35,0.35 -0.93,0.35 h -16.01 q -0.58,0 -0.93,-0.35 -0.35,-0.46 -0.23,-1.04 l 9.63,-78.42 q 0.12,-0.58 0.46,-0.93 0.46,-0.46 1.04,-0.46 z m -7.54,34.92 q 3.48,0 5.68,-2.9 2.2,-3.02 2.2,-8.35 0,-3.48 -1.51,-5.34 -1.51,-1.86 -4.18,-1.86 h -3.13 q -0.58,0 -0.58,0.58 l -2.2,17.28 q 0,0.58 0.46,0.58 z M 287.9,262 q -1.28,0 -1.39,-1.16 l -3.83,-30.74 q -0.12,-0.46 -0.58,-0.46 h -1.62 q -0.46,0 -0.7,0.58 l -3.71,30.39 q -0.12,0.58 -0.58,1.04 -0.35,0.35 -0.93,0.35 h -16.01 q -0.58,0 -0.93,-0.35 -0.35,-0.46 -0.23,-1.04 l 9.63,-78.42 q 0.12,-0.58 0.46,-0.93 0.46,-0.46 1.04,-0.46 h 24.24 q 8.93,0 14.04,5.68 5.22,5.68 5.22,15.2 0,2.78 -0.23,4.29 -0.81,6.5 -3.83,11.72 -2.9,5.1 -7.42,8.24 -0.23,0.12 -0.35,0.35 -0.12,0.12 0,0.35 l 5.45,33.76 v 0.23 q 0,1.39 -1.28,1.39 z m -3.48,-64.73 q -0.46,0 -0.7,0.58 l -1.97,16.47 q 0,0.58 0.46,0.58 h 3.13 q 3.48,0 5.68,-2.78 2.2,-2.9 2.2,-7.89 0,-3.36 -1.51,-5.1 -1.51,-1.86 -4.18,-1.86 z`,ud=`m 187.89,316.46 q -4.87,0 -7.66,-2.67 -2.78,-2.67 -2.78,-7.31 0,-0.64 0.12,-1.91 l 2.2,-17.81 q 0.64,-5.45 4.23,-8.64 3.6,-3.19 8.93,-3.19 4.87,0 7.66,2.67 2.84,2.61 2.84,7.19 0,0.58 -0.12,1.97 l -0.06,0.52 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 l -8.06,0.35 q -0.64,0 -0.58,-0.7 l 0.23,-1.57 q 0.12,-1.33 -0.46,-2.09 -0.58,-0.81 -1.68,-0.81 -1.1,0 -1.86,0.81 -0.75,0.75 -0.93,2.09 l -2.38,19.31 q -0.12,1.28 0.41,2.09 0.58,0.75 1.68,0.75 1.1,0 1.86,-0.75 0.81,-0.81 0.99,-2.09 l 0.17,-1.68 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 l 7.95,0.35 q 0.64,0 0.64,0.7 l -0.12,0.52 q -0.64,5.39 -4.29,8.64 -3.6,3.25 -8.93,3.25 z m 36.18,-30.91 q 3.42,0 5.1,2.03 1.68,1.97 1.68,5.68 0,1.16 -0.17,2.49 l -2.44,19.55 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 2.32,-18.91 q 0.06,-0.29 0.06,-0.75 0,-1.86 -1.51,-1.86 -0.93,0 -1.57,0.7 -0.58,0.7 -0.75,1.97 l -2.32,18.85 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 4.81,-39.21 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -1.45,11.77 q 0,0.12 0.12,0.12 0.17,0 0.52,-0.35 1.97,-2.09 4.93,-2.09 z m 26.72,1.16 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -3.54,28.59 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 0.23,-1.51 q 0,-0.23 -0.12,-0.23 -0.12,0 -0.23,0.17 -1.97,2.73 -5.45,2.73 -6.67,0 -6.67,-7.48 0,-1.28 0.17,-2.55 l 1.33,-10.85 q 1.28,-10.03 8.93,-10.03 3.48,0 4.81,2.78 0.06,0.23 0.17,0.23 0.12,-0.06 0.17,-0.29 z m -4.64,21.52 q 0.93,0 1.57,-0.7 0.64,-0.7 0.75,-1.86 l 1.1,-9.34 q 0.06,-0.17 0.06,-0.58 0,-0.87 -0.46,-1.39 -0.46,-0.58 -1.22,-0.58 -0.81,0 -1.45,0.7 -0.58,0.7 -0.7,1.86 l -1.16,9.34 q -0.12,1.16 0.29,1.86 0.41,0.7 1.22,0.7 z m 27.13,8.24 q -4.7,0 -7.42,-2.15 -2.73,-2.2 -2.73,-5.86 0,-0.75 0.06,-1.16 l 0.06,-0.35 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 7.54 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 v 0.12 q -0.12,1.04 0.46,1.68 0.64,0.58 1.51,0.58 0.87,0 1.39,-0.52 0.52,-0.58 0.52,-1.45 0,-0.93 -0.93,-1.45 -0.93,-0.58 -2.78,-1.22 l -1.1,-0.35 q -2.61,-0.93 -4.41,-2.78 -1.8,-1.91 -1.8,-5.16 0,-0.87 0.06,-1.33 0.58,-4.41 3.77,-6.96 3.19,-2.55 7.95,-2.55 4.47,0 7.02,2.32 2.61,2.32 2.61,6.21 0,0.46 -0.12,1.51 -0.12,0.64 -0.75,0.64 h -7.31 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 v -0.46 q 0.12,-0.93 -0.35,-1.45 -0.41,-0.58 -1.22,-0.58 -0.99,0 -1.57,0.75 -0.52,0.7 -0.52,1.57 0,1.1 1.04,1.8 1.1,0.7 2.84,1.28 3.42,1.16 5.51,2.9 2.09,1.68 2.09,4.93 0,4.64 -3.42,7.42 -3.36,2.78 -8.76,2.78 z m 40.29,-13.51 q 0,0.29 -0.23,0.52 -0.23,0.17 -0.52,0.17 h -12.24 q -0.23,0 -0.35,0.29 l -0.17,1.74 q -0.12,1.16 0.29,1.86 0.46,0.7 1.33,0.7 1.45,0 2.26,-2.03 0.17,-0.64 0.81,-0.64 l 7.66,0.46 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.52 -0.87,4.87 -3.94,7.31 -3.02,2.38 -8.35,2.38 -4.87,0 -7.54,-2.2 -2.67,-2.26 -2.67,-6.26 0,-0.52 0.12,-1.57 l 1.33,-10.85 q 0.58,-4.52 3.89,-7.25 3.36,-2.78 8.64,-2.78 4.81,0 7.48,2.32 2.67,2.26 2.67,6.21 0,0.46 -0.12,1.51 z m -10.09,-9.16 q -0.87,0 -1.51,0.75 -0.64,0.7 -0.75,1.8 l -0.23,1.8 q -0.12,0.29 0.23,0.29 h 3.31 q 0.23,0 0.35,-0.29 l 0.17,-1.8 q 0.06,-0.17 0.06,-0.58 0,-0.87 -0.46,-1.39 -0.41,-0.58 -1.16,-0.58 z m 32.29,-8.18 q 1.33,0 2.32,0.64 0.35,0.35 0.23,0.87 l -2.32,8.18 q -0.17,0.64 -0.81,0.46 -0.81,-0.23 -1.39,-0.23 -0.99,0 -1.86,0.35 -1.04,0.35 -1.86,1.45 -0.75,1.1 -0.93,2.44 l -1.91,15.49 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 3.54,-28.54 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -0.23,1.86 q -0.06,0.23 0,0.29 0.12,0 0.23,-0.17 1.86,-3.07 4.99,-3.07 z`,dd=`48 116 416 300`,ef={xl:188,xr:324,r:110,cy:256},tf=28,nf=[{index:27,r:13,opacity:1},{index:26,r:11,opacity:.8},{index:25,r:9,opacity:.55},{index:24,r:7,opacity:.35}];function rf(e){let{xl:t,xr:n,r,cy:i}=ef,a=n-t,o=Math.PI*r,s=e/tf*(2*a+2*o);if(s<o){let e=Math.PI/2-s/r;return[n+r*Math.cos(e),i+r*Math.sin(e)]}if((s-=o)<a)return[n-s,i-r];if((s-=a)<o){let e=-Math.PI/2-s/r;return[t+r*Math.cos(e),i+r*Math.sin(e)]}return s-=o,[t+s,i+r]}var af=([e,t],n,r=``)=>`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n}"${r}/>`;function of(e=`var(--theme-color)`,t=!0,n=`var(--theme-color-light)`){return`<rect x="78" y="146" width="356" height="220" rx="110" fill="none" stroke="${e}" stroke-width="40"/><g fill="white" opacity="0.35">${Array.from({length:nf[nf.length-1].index-1},(e,t)=>af(rf(t+1),6)).join(``)}</g><rect x="317" y="326" width="14" height="80" rx="7" fill="white"/><g fill="#22c55e" stroke="black" stroke-width="4">${nf.map(e=>af(rf(e.index),e.r,e.opacity<1?` opacity="${e.opacity}"`:``)).join(``)}</g>`+(t?`<path d="${ld}" fill="white"/><path d="${ud}" fill="${n}"/>`:``)}var sf=o`
  :host {
    display: block;
  }

  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .form-control__label {
    padding: 0;
  }

  .radio-group--required .radio-group__label::after {
    content: var(--sl-input-required-content);
    margin-inline-start: var(--sl-input-required-content-offset);
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`,cf=o`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,lf=class extends N{constructor(){super(...arguments),this.disableRole=!1,this.label=``}handleFocus(e){uf(e.target)?.toggleAttribute(`data-sl-button-group__button--focus`,!0)}handleBlur(e){uf(e.target)?.toggleAttribute(`data-sl-button-group__button--focus`,!1)}handleMouseOver(e){uf(e.target)?.toggleAttribute(`data-sl-button-group__button--hover`,!0)}handleMouseOut(e){uf(e.target)?.toggleAttribute(`data-sl-button-group__button--hover`,!1)}handleSlotChange(){let e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{let n=e.indexOf(t),r=uf(t);r&&(r.toggleAttribute(`data-sl-button-group__button`,!0),r.toggleAttribute(`data-sl-button-group__button--first`,n===0),r.toggleAttribute(`data-sl-button-group__button--inner`,n>0&&n<e.length-1),r.toggleAttribute(`data-sl-button-group__button--last`,n===e.length-1),r.toggleAttribute(`data-sl-button-group__button--radio`,r.tagName.toLowerCase()===`sl-radio-button`))})}render(){return T`
      <div
        part="base"
        class="button-group"
        role="${this.disableRole?`presentation`:`group`}"
        aria-label=${this.label}
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};lf.styles=[O,cf],k([M(`slot`)],lf.prototype,`defaultSlot`,2),k([j()],lf.prototype,`disableRole`,2),k([A()],lf.prototype,`label`,2);function uf(e){let t=`sl-button, sl-radio-button`;return e.closest(t)??e.querySelector(t)}var H=class extends N{constructor(){super(...arguments),this.formControlController=new lu(this),this.hasSlotController=new oi(this,`help-text`,`label`),this.customValidityMessage=``,this.hasButtonGroup=!1,this.errorMessage=``,this.defaultValue=``,this.label=``,this.helpText=``,this.name=`option`,this.value=``,this.size=`medium`,this.form=``,this.required=!1}get validity(){let e=this.required&&!this.value;return this.customValidityMessage===``?e?du:uu:ed}get validationMessage(){let e=this.required&&!this.value;return this.customValidityMessage===``?e?this.validationInput.validationMessage:``:this.customValidityMessage}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value}firstUpdated(){this.formControlController.updateValidity()}getAllRadios(){return[...this.querySelectorAll(`sl-radio, sl-radio-button`)]}handleRadioClick(e){let t=e.target.closest(`sl-radio, sl-radio-button`),n=this.getAllRadios(),r=this.value;t&&!t.disabled&&(this.value=t.value,n.forEach(e=>e.checked=e===t),this.value!==r&&(this.emit(`sl-change`),this.emit(`sl-input`)))}handleKeyDown(e){if(![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `].includes(e.key))return;let t=this.getAllRadios().filter(e=>!e.disabled),n=t.find(e=>e.checked)??t[0],r=e.key===` `?0:[`ArrowUp`,`ArrowLeft`].includes(e.key)?-1:1,i=this.value,a=t.indexOf(n)+r;a<0&&(a=t.length-1),a>t.length-1&&(a=0),this.getAllRadios().forEach(e=>{e.checked=!1,this.hasButtonGroup||e.setAttribute(`tabindex`,`-1`)}),this.value=t[a].value,t[a].checked=!0,this.hasButtonGroup?t[a].shadowRoot.querySelector(`button`).focus():(t[a].setAttribute(`tabindex`,`0`),t[a].focus()),this.value!==i&&(this.emit(`sl-change`),this.emit(`sl-input`)),e.preventDefault()}handleLabelClick(){this.focus()}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}async syncRadioElements(){let e=this.getAllRadios();if(await Promise.all(e.map(async e=>{await e.updateComplete,e.checked=e.value===this.value,e.size=this.size})),this.hasButtonGroup=e.some(e=>e.tagName.toLowerCase()===`sl-radio-button`),e.length>0&&!e.some(e=>e.checked)){if(this.hasButtonGroup){let t=e[0].shadowRoot?.querySelector(`button`);t&&t.setAttribute(`tabindex`,`0`)}else e[0].setAttribute(`tabindex`,`0`)}if(this.hasButtonGroup){let e=this.shadowRoot?.querySelector(`sl-button-group`);e&&(e.disableRole=!0)}}syncRadios(){customElements.get(`sl-radio`)&&customElements.get(`sl-radio-button`)?this.syncRadioElements():(customElements.get(`sl-radio`)?this.syncRadioElements():customElements.whenDefined(`sl-radio`).then(()=>this.syncRadios()),customElements.get(`sl-radio-button`)?this.syncRadioElements():customElements.whenDefined(`sl-radio-button`).then(()=>this.syncRadios()))}updateCheckedRadio(){this.getAllRadios().forEach(e=>e.checked=e.value===this.value),this.formControlController.setValidity(this.validity.valid)}handleSizeChange(){this.syncRadios()}handleValueChange(){this.hasUpdated&&this.updateCheckedRadio()}checkValidity(){let e=this.required&&!this.value,t=this.customValidityMessage!==``;return e||t?(this.formControlController.emitInvalidEvent(),!1):!0}getForm(){return this.formControlController.getForm()}reportValidity(){let e=this.validity.valid;return this.errorMessage=this.customValidityMessage||e?``:this.validationInput.validationMessage,this.formControlController.setValidity(e),this.validationInput.hidden=!0,clearTimeout(this.validationTimeout),e||(this.validationInput.hidden=!1,this.validationInput.reportValidity(),this.validationTimeout=setTimeout(()=>this.validationInput.hidden=!0,1e4)),e}setCustomValidity(e=``){this.customValidityMessage=e,this.errorMessage=e,this.validationInput.setCustomValidity(e),this.formControlController.updateValidity()}focus(e){let t=this.getAllRadios(),n=t.find(e=>e.checked),r=t.find(e=>!e.disabled),i=n||r;i&&i.focus(e)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=T`
      <slot @slotchange=${this.syncRadios} @click=${this.handleRadioClick} @keydown=${this.handleKeyDown}></slot>
    `;return T`
      <fieldset
        part="form-control"
        class=${P({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--radio-group":!0,"form-control--has-label":n,"form-control--has-help-text":r})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="help-text"
        aria-errormessage="error-message"
      >
        <label
          part="form-control-label"
          id="label"
          class="form-control__label"
          aria-hidden=${n?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div class="visually-hidden">
            <div id="error-message" aria-live="assertive">${this.errorMessage}</div>
            <label class="radio-group__validation">
              <input
                type="text"
                class="radio-group__validation-input"
                ?required=${this.required}
                tabindex="-1"
                hidden
                @invalid=${this.handleInvalid}
              />
            </label>
          </div>

          ${this.hasButtonGroup?T`
                <sl-button-group part="button-group" exportparts="base:button-group__base" role="presentation">
                  ${i}
                </sl-button-group>
              `:i}
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </fieldset>
    `}};H.styles=[O,id,sf],H.dependencies={"sl-button-group":lf},k([M(`slot:not([name])`)],H.prototype,`defaultSlot`,2),k([M(`.radio-group__validation-input`)],H.prototype,`validationInput`,2),k([j()],H.prototype,`hasButtonGroup`,2),k([j()],H.prototype,`errorMessage`,2),k([j()],H.prototype,`defaultValue`,2),k([A()],H.prototype,`label`,2),k([A({attribute:`help-text`})],H.prototype,`helpText`,2),k([A()],H.prototype,`name`,2),k([A({reflect:!0})],H.prototype,`value`,2),k([A({reflect:!0})],H.prototype,`size`,2),k([A({reflect:!0})],H.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],H.prototype,`required`,2),k([F(`size`,{waitUntilFirstUpdate:!0})],H.prototype,`handleSizeChange`,1),k([F(`value`)],H.prototype,`handleValueChange`,1),H.define(`sl-radio-group`);var df=o`
  ${td}

  .button__prefix,
  .button__suffix,
  .button__label {
    display: inline-flex;
    position: relative;
    align-items: center;
  }

  /* We use a hidden input so constraint validation errors work, since they don't appear to show when used with buttons.
    We can't actually hide it, though, otherwise the messages will be suppressed by the browser. */
  .hidden-input {
    all: unset;
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    outline: dotted 1px red;
    opacity: 0;
    z-index: -1;
  }
`,ep=class extends N{constructor(){super(...arguments),this.hasSlotController=new oi(this,`[default]`,`prefix`,`suffix`),this.hasFocus=!1,this.checked=!1,this.disabled=!1,this.size=`medium`,this.pill=!1}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`presentation`)}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleClick(e){this.disabled?(e.preventDefault(),e.stopPropagation()):this.checked=!0}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){return ac`
      <div part="base" role="presentation">
        <button
          part="${`button${this.checked?` button--checked`:``}`}"
          role="radio"
          aria-checked="${this.checked}"
          class=${P({button:!0,"button--default":!0,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--checked":this.checked,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--outline":!0,"button--pill":this.pill,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
          aria-disabled=${this.disabled}
          type="button"
          value=${L(this.value)}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @click=${this.handleClick}
        >
          <slot name="prefix" part="prefix" class="button__prefix"></slot>
          <slot part="label" class="button__label"></slot>
          <slot name="suffix" part="suffix" class="button__suffix"></slot>
        </button>
      </div>
    `}};ep.styles=[O,df],k([M(`.button`)],ep.prototype,`input`,2),k([M(`.hidden-input`)],ep.prototype,`hiddenInput`,2),k([j()],ep.prototype,`hasFocus`,2),k([A({type:Boolean,reflect:!0})],ep.prototype,`checked`,2),k([A()],ep.prototype,`value`,2),k([A({type:Boolean,reflect:!0})],ep.prototype,`disabled`,2),k([A({reflect:!0})],ep.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],ep.prototype,`pill`,2),k([F(`disabled`,{waitUntilFirstUpdate:!0})],ep.prototype,`handleDisabledChange`,1),ep.define(`sl-radio-button`);var tp=o`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--sl-input-font-family);
    font-weight: var(--sl-input-font-weight);
    letter-spacing: var(--sl-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--sl-transition-fast) color,
      var(--sl-transition-fast) border,
      var(--sl-transition-fast) box-shadow,
      var(--sl-transition-fast) background-color;
  }

  /* Standard inputs */
  .input--standard {
    background-color: var(--sl-input-background-color);
    border: solid var(--sl-input-border-width) var(--sl-input-border-color);
  }

  .input--standard:hover:not(.input--disabled) {
    background-color: var(--sl-input-background-color-hover);
    border-color: var(--sl-input-border-color-hover);
  }

  .input--standard.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-background-color-focus);
    border-color: var(--sl-input-border-color-focus);
    box-shadow: 0 0 0 var(--sl-focus-ring-width) var(--sl-input-focus-ring-color);
  }

  .input--standard.input--focused:not(.input--disabled) .input__control {
    color: var(--sl-input-color-focus);
  }

  .input--standard.input--disabled {
    background-color: var(--sl-input-background-color-disabled);
    border-color: var(--sl-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input--standard.input--disabled .input__control {
    color: var(--sl-input-color-disabled);
  }

  .input--standard.input--disabled .input__control::placeholder {
    color: var(--sl-input-placeholder-color-disabled);
  }

  /* Filled inputs */
  .input--filled {
    border: none;
    background-color: var(--sl-input-filled-background-color);
    color: var(--sl-input-color);
  }

  .input--filled:hover:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-hover);
  }

  .input--filled.input--focused:not(.input--disabled) {
    background-color: var(--sl-input-filled-background-color-focus);
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .input--filled.input--disabled {
    background-color: var(--sl-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--sl-input-color);
    border: none;
    background: inherit;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--sl-color-primary-500);
    caret-color: var(--sl-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--sl-input-height-large) var(--sl-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--sl-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .input:hover:not(.input--disabled) .input__control {
    color: var(--sl-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
  }

  .input__prefix ::slotted(sl-icon),
  .input__suffix ::slotted(sl-icon) {
    color: var(--sl-input-icon-color);
  }

  /*
   * Size modifiers
   */

  .input--small {
    border-radius: var(--sl-input-border-radius-small);
    font-size: var(--sl-input-font-size-small);
    height: var(--sl-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--sl-input-height-small) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--sl-input-border-radius-medium);
    font-size: var(--sl-input-font-size-medium);
    height: var(--sl-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--sl-input-height-medium) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--sl-input-border-radius-large);
    font-size: var(--sl-input-font-size-large);
    height: var(--sl-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--sl-input-height-large) - var(--sl-input-border-width) * 2);
    padding: 0 var(--sl-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--sl-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--sl-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--sl-input-spacing-large);
  }

  /*
   * Pill modifier
   */

  .input--pill.input--small {
    border-radius: var(--sl-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--sl-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--sl-input-height-large);
  }

  /*
   * Clearable + Password Toggle
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--sl-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--sl-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--sl-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }
`,U=class extends N{constructor(){super(...arguments),this.formControlController=new lu(this,{assumeInteractionOn:[`sl-blur`,`sl-input`]}),this.hasSlotController=new oi(this,`help-text`,`label`),this.localize=new eu(this),this.hasFocus=!1,this.title=``,this.__numberInput=Object.assign(document.createElement(`input`),{type:`number`}),this.__dateInput=Object.assign(document.createElement(`input`),{type:`date`}),this.type=`text`,this.name=``,this.value=``,this.defaultValue=``,this.size=`medium`,this.filled=!1,this.pill=!1,this.label=``,this.helpText=``,this.clearable=!1,this.disabled=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form=``,this.required=!1,this.spellcheck=!0}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleChange(){this.value=this.input.value,this.emit(`sl-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`sl-clear`),this.emit(`sl-input`),this.emit(`sl-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit(`sl-input`)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return T`
      <div
        part="form-control"
        class=${P({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${P({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
              title=${this.title}
              name=${L(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${L(this.placeholder)}
              minlength=${L(this.minlength)}
              maxlength=${L(this.maxlength)}
              min=${L(this.min)}
              max=${L(this.max)}
              step=${L(this.step)}
              .value=${ad(this.value)}
              autocapitalize=${L(this.autocapitalize)}
              autocomplete=${L(this.autocomplete)}
              autocorrect=${L(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${L(this.pattern)}
              enterkeyhint=${L(this.enterkeyhint)}
              inputmode=${L(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?T`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <sl-icon name="x-circle-fill" library="system"></sl-icon>
                    </slot>
                  </button>
                `:``}
            ${this.passwordToggle&&!this.disabled?T`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?T`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:T`
                          <slot name="hide-password-icon">
                            <sl-icon name="eye" library="system"></sl-icon>
                          </slot>
                        `}
                  </button>
                `:``}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};U.styles=[O,id,tp],U.dependencies={"sl-icon":I},k([M(`.input__control`)],U.prototype,`input`,2),k([j()],U.prototype,`hasFocus`,2),k([A()],U.prototype,`title`,2),k([A({reflect:!0})],U.prototype,`type`,2),k([A()],U.prototype,`name`,2),k([A()],U.prototype,`value`,2),k([rd()],U.prototype,`defaultValue`,2),k([A({reflect:!0})],U.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`filled`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`pill`,2),k([A()],U.prototype,`label`,2),k([A({attribute:`help-text`})],U.prototype,`helpText`,2),k([A({type:Boolean})],U.prototype,`clearable`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`disabled`,2),k([A()],U.prototype,`placeholder`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`readonly`,2),k([A({attribute:`password-toggle`,type:Boolean})],U.prototype,`passwordToggle`,2),k([A({attribute:`password-visible`,type:Boolean})],U.prototype,`passwordVisible`,2),k([A({attribute:`no-spin-buttons`,type:Boolean})],U.prototype,`noSpinButtons`,2),k([A({reflect:!0})],U.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`required`,2),k([A()],U.prototype,`pattern`,2),k([A({type:Number})],U.prototype,`minlength`,2),k([A({type:Number})],U.prototype,`maxlength`,2),k([A()],U.prototype,`min`,2),k([A()],U.prototype,`max`,2),k([A()],U.prototype,`step`,2),k([A()],U.prototype,`autocapitalize`,2),k([A()],U.prototype,`autocorrect`,2),k([A()],U.prototype,`autocomplete`,2),k([A({type:Boolean})],U.prototype,`autofocus`,2),k([A()],U.prototype,`enterkeyhint`,2),k([A({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],U.prototype,`spellcheck`,2),k([A()],U.prototype,`inputmode`,2),k([F(`disabled`,{waitUntilFirstUpdate:!0})],U.prototype,`handleDisabledChange`,1),k([F(`step`,{waitUntilFirstUpdate:!0})],U.prototype,`handleStepChange`,1),k([F(`value`,{waitUntilFirstUpdate:!0})],U.prototype,`handleValueChange`,1),U.define(`sl-input`);var np=[`800`,`1500`,`1600`,`3000`,`3200`],rp=`pr-chaser:setup`,ip=class extends rr{static styles=o`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            background-color: var(--app-bg);
            width: 100%;
            height: 100%;
            --sl-input-focus-ring-color: color-mix(in srgb, var(--theme-color) 40%, transparent);
            --sl-input-border-color-focus: var(--theme-color);
        }

        .content {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: space-evenly;
            height: 100%;
            width: 100%;
            max-width: 420px;
            margin: 0 auto;
            padding: 16px;
        }

        .logo {
            align-self: center;
            flex-shrink: 0;
            width: min(60vw, 240px);
        }

        .section {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
        }

        .pr-panel-title {
            font-size: 1.4rem;
            text-align: center;
        }

        .time-inputs {
            display: flex;
            justify-content: center;
            align-items: flex-end;
            gap: 8px;
        }

        .time-separator {
            display: flex;
            align-items: center;
            height: 40px;
            font-size: 2rem;
        }

        sl-radio-group::part(form-control-input),
        sl-radio-group::part(button-group),
        sl-radio-group::part(button-group__base) {
            display: flex;
            width: 100%;
        }

        sl-radio-button {
            flex: 1;
        }

        sl-radio-button::part(button) {
            width: 100%;
        }

        sl-radio-button::part(button--checked) {
            color: white;
        }

        sl-input {
            width: 130px;
        }

        sl-input::part(form-control-label) {
            display: block;
            text-align: center;
        }

        sl-input::part(input) {
            font-size: 1.8rem;
            text-align: center;
        }

        .error {
            color: var(--sl-color-red-400);
            text-align: center;
        }

        sl-button {
            width: 100%;
        }
    `;static get properties(){return{distance:{type:Number,reflectToAttribute:!0,attribute:!0},pr:{type:Number,reflectToAttribute:!0,attribute:!0},_error:{state:!0}}}set distance(e){let t=this._distance;this._distance=e,this.requestUpdate(`distance`,t)}get distance(){return this._distance}set pr(e){let t=this._pr;this._pr=e,this.requestUpdate(`pr`,t)}get pr(){return this._pr}firstUpdated(){this._distanceGroup=this.shadowRoot.querySelector(`#distance`),this._minutesInput=this.shadowRoot.querySelector(`#minutes-pr`),this._secondsInput=this.shadowRoot.querySelector(`#seconds-pr`)}constructor(){super(),this._distance=0,this._pr=0,this._error=``,this._saved=this._loadSaved()}_loadSaved(){let e={distance:`1600`,minutes:`5`,seconds:`29`};try{Object.assign(e,JSON.parse(localStorage.getItem(rp)))}catch{}return np.includes(e.distance)||(e.distance=`1600`),e}_onTimeInput(e){this._error=``,e.target===this._minutesInput&&e.target.value.length>=2&&this._secondsInput.focus()}_onTimeKeydown(e){e.key===`Enter`&&(e.target===this._minutesInput?this._secondsInput.focus():this._moveToRace())}_moveToRace(){let e=this._distanceGroup.value,t=Number(this._minutesInput.value),n=Number(this._secondsInput.value);if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||t>=60||n<0||n>=60){this._error=`Enter minutes and seconds between 0 and 59.`;return}if(t===0&&n===0){this._error=`Enter a PR time greater than zero.`;return}this._error=``;try{localStorage.setItem(rp,JSON.stringify({distance:e,minutes:String(t),seconds:String(n)}))}catch{}this.shadowRoot.host.style.display=`none`,this.distance=e,this.pr=this._calculatePRinMilliseconds(t,n);let r=new CustomEvent(`distance-changed`,{detail:{message:`distance changed`,distance:this.distance},bubbles:!0,composed:!0});this.dispatchEvent(r),r=new CustomEvent(`pr-changed`,{detail:{message:`pr changed`,pr:this.pr},bubbles:!0,composed:!0}),this.dispatchEvent(r)}_calculatePRinMilliseconds(e,t){return(e*60+t)*1e3}render(){return T`
            <div class="root">
                <div class="content">
                    <svg class="logo" viewBox="${dd}" role="img" aria-label="PR Chaser">${cd(of())}</svg>
                    <div class="section">
                        <div class="pr-panel-title">Select Distance (m):</div>
                        <sl-radio-group id="distance" value="${this._saved.distance}">
                            ${np.map(e=>T`<sl-radio-button value="${e}">${e}</sl-radio-button>`)}
                        </sl-radio-group>
                    </div>
                    <div class="section">
                        <div class="pr-panel-title">What's your PR target?</div>
                        <div class="time-inputs">
                            <sl-input id="minutes-pr" label="Minutes" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2"
                                value="${this._saved.minutes}"
                                @sl-focus="${e=>e.target.select()}"
                                @sl-input="${this._onTimeInput}"
                                @keydown="${this._onTimeKeydown}"></sl-input>
                            <span class="time-separator">:</span>
                            <sl-input id="seconds-pr" label="Seconds" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2"
                                value="${this._saved.seconds}"
                                @sl-focus="${e=>e.target.select()}"
                                @sl-input="${this._onTimeInput}"
                                @keydown="${this._onTimeKeydown}"></sl-input>
                        </div>
                    </div>
                    ${this._error?T`<div class="error" role="alert">${this._error}</div>`:``}
                    <sl-button variant="primary" size="large" @click="${this._moveToRace}">Next</sl-button>
                </div>
            </div>
        `}};customElements.define(`setup-panel`,ip);var ap=`pr-chaser:settings`,op=`#008080`,sp=`#0a9a5f`,cp=[`last`,`last2`],lp={miles:{meters:1609.344,short:`/mi`,long:`min/mile`},km:{meters:1e3,short:`/km`,long:`min/km`}};function up(){let e={units:`miles`,accent:op,projection:`last`,oz:!1};try{Object.assign(e,JSON.parse(localStorage.getItem(ap)))}catch{}return lp[e.units]||(e.units=`miles`),/^#[0-9a-f]{6}$/i.test(e.accent)||(e.accent=op),cp.includes(e.projection)||(e.projection=`last`),e.oz=e.oz===!0,e}function dp(e){try{localStorage.setItem(ap,JSON.stringify({...up(),...e}))}catch{}}function em(e){(function(e){document.documentElement.style.setProperty(`--theme-color`,e);let t=document.querySelector(`meta[name="theme-color"]`);t&&t.setAttribute(`content`,e)})(e.oz?sp:e.accent),document.documentElement.classList.toggle(`oz`,e.oz)}function tm(e){let t=document.createElement(`span`);t.style.color=e,document.body.appendChild(t);let n=getComputedStyle(t).color;return t.remove(),n}R.define(`sl-icon-button`);var nm={x:36,y:36,width:288,height:138},rm=60,im=6,am=Array.from({length:rm},(e,t)=>function(e){let t=nm.height/2,n=nm.y+t,r=nm.x+t,i=nm.x+nm.width-t,a=i-r,o=Math.PI*t,s=(e%1+1)%1*(2*a+2*o);if(s<o){let e=Math.PI/2-s/t;return{x:i+t*Math.cos(e),y:n+t*Math.sin(e)}}if((s-=o)<a)return{x:i-s,y:n-t};if((s-=a)<o){let e=-Math.PI/2-s/t;return{x:r+t*Math.cos(e),y:n+t*Math.sin(e)}}return s-=o,{x:r+s,y:n+t}}(t/rm)),om=class extends rr{static styles=o`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            --gap: clamp(6px, 1.4vh, 14px);
            width: 100vw;
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        .header {
            width: 100vw;
            font-size: 1.3rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 4px;
            margin-top: var(--gap);
        }

        .split {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 4px 2px;
            border: solid 1px var(--state-color);
            border-radius: 12px;
            background: color-mix(in srgb, var(--state-color) 20%, transparent);
            font-size: 0.8rem;
        }

        .split-lap {
            opacity: 0.7;
        }

        .split-time {
            font-size: 1rem;
            font-weight: bold;
        }

        .split-delta {
            color: var(--state-color-light);
        }

        .splits {
            flex: 1;
            box-sizing: border-box;
            width: 100vw;
            border-top: solid 2px white;
            padding-left: 5px;
            padding-right: 5px;
            overflow-x: hidden;
            overflow-y: auto;
        }

        .timer {
            width: 100%;
            font-size: 2.5rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: var(--gap);
        }

        .track {
            position: relative;
            width: min(94vw, 340px);
            aspect-ratio: 360 / 210;
        }

        .track svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        .lane {
            fill: none;
            stroke: var(--theme-color);
            stroke-width: 2;
        }

        .lane.surface {
            fill: color-mix(in srgb, var(--theme-color) 30%, transparent);
            stroke-width: 3;
        }

        .lane.infield {
            fill: var(--app-bg);
        }

        /* Hidden Wizard of Oz theme: yellow bricks, an emerald infield and ruby lights. */
        .track.oz .lane {
            stroke: #8a6500;
        }

        .track.oz .lane.surface {
            fill: url(#bricks);
        }

        .track.oz .lane.infield {
            fill: color-mix(in srgb, var(--theme-color) 55%, black);
        }

        .track.oz .light {
            fill: #e11d48;
        }

        .finish-line {
            fill: white;
        }

        .light {
            fill: #22c55e;
        }

        .track-content {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        #elapsedTimer {
            font-size: min(2.2rem, 8.5vw);
        }

        .lap-count {
            font-size: 1rem;
            color: var(--theme-color-light);
        }

        .timer-buttons {
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-top: var(--gap);
            width: 100%;
            font-size: 1.9rem;
        }

        /* Quick repeated taps on the buttons must not zoom or select on iOS. */
        .timer-buttons sl-icon-button::part(base) {
            touch-action: manipulation;
            -webkit-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
        }

        #startButton {
            touch-action: manipulation;
            background-color: var(--theme-color);
            border: solid 1px var(--theme-color-light);
            color: white;
            border-radius: 10px;
            width: 50%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
        }

        #lapButton {
            touch-action: manipulation;
            background-color: var(--sl-color-neutral-300);
            border: solid 1px var(--theme-color);
            color: white;
            border-radius: 10px;
            width: 25%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-left: 10px;
            margin-right: 5px;
        }

        #resetButton {
            touch-action: manipulation;
            background-color: var(--sl-color-red-500);
            border: solid 1px var(--sl-color-red-200);
            color: white;
            border-radius: 10px;
            width: 25%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-right: 10px;
            margin-left: 5px;
        }

        .timer-buttons sl-icon-button::part(base):hover,
        .timer-buttons sl-icon-button::part(base):focus {
            color: white;
        }

        .timer-buttons sl-icon-button::part(base):active {
            color: white;
        }

        .projected-time {
            width: 100%;
            box-sizing: border-box;
            padding: 6px 20px 0;
            display: flex;
            flex-direction: column;
            border-top: solid 2px white;
            margin-top: var(--gap);
            margin-bottom: var(--gap);
        }

        .ahead {
            --state-color: #069a17;
            --state-color-light: var(--sl-color-green-400);
        }

        .behind {
            --state-color: #c42b2b;
            --state-color-light: var(--sl-color-red-400);
        }

        .scoreboard {
            display: flex;
            justify-content: space-between;
        }

        .score {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .caption {
            color: #9ca3af;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .value {
            font-size: 1.55rem;
            font-weight: bold;
            line-height: 1.1;
        }

        .score.ahead .value,
        .score.behind .value {
            color: var(--state-color-light);
        }

        .laps {
            display: grid;
            grid-template-columns: repeat(var(--laps), 1fr);
            margin-top: 10px;
        }

        .lap {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
        }

        /* Joins the lap dots; 20px is the number row, the gap and half a dot. */
        .lap::before {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: 26px;
            height: 2px;
            background: #3f3f46;
        }

        .lap-number {
            height: 16px;
            color: #9ca3af;
            font-size: 0.75rem;
            line-height: 16px;
        }

        .lap-dot {
            position: relative;
            width: 14px;
            height: 14px;
            box-sizing: border-box;
            border-radius: 50%;
            background: var(--state-color);
        }

        .lap.upcoming .lap-dot {
            background: var(--app-bg);
            border: solid 2px #52525b;
        }

        .lap.current .lap-dot {
            border-color: var(--theme-color-light);
        }

        .lap.finish .lap-dot {
            box-shadow: 0 0 0 2px white;
        }

        .lap-delta {
            min-height: 1.2em;
            color: var(--state-color-light);
            font-size: 0.95rem;
            font-weight: bold;
        }

        .lap.upcoming .lap-delta {
            color: #9ca3af;
            font-weight: normal;
            font-style: italic;
        }

        .projected-pace {
            color: var(--theme-color-light);
            font-size: 1.1rem;
        }

        .split-header {
            font-size: 1.5rem;
            margin-top: 10px;
            margin-bottom: 10px;
        }

        .split-list {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
            gap: 6px;
            padding-bottom: 6px;
        }

        .results {
            position: fixed;
            inset: 0;
            z-index: 20;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 16px;
            background: var(--app-bg);
            display: flex;
            justify-content: center;
        }

        .results-card {
            width: 100%;
            max-width: 420px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
        }

        .results-logo {
            width: 180px;
        }

        .results-distance {
            color: #9ca3af;
            font-size: 1.1rem;
        }

        .results-time {
            font-size: 3.4rem;
            font-weight: bold;
            line-height: 1.1;
        }

        .results-verdict {
            color: var(--state-color-light);
            font-size: 1.2rem;
            margin-bottom: 10px;
        }

        .results-table {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .results-row {
            display: grid;
            grid-template-columns: 3.2rem 1fr 1fr 1fr;
            align-items: center;
            text-align: center;
            padding: 8px 4px;
            border-radius: 10px;
            font-size: 0.95rem;
        }

        .results-row.ahead,
        .results-row.behind {
            border: solid 1px var(--state-color);
            background: color-mix(in srgb, var(--state-color) 20%, transparent);
        }

        .results-row.ahead span:last-child,
        .results-row.behind span:last-child {
            color: var(--state-color-light);
        }

        .results-head {
            color: #9ca3af;
            font-size: 0.8rem;
            padding-top: 0;
            padding-bottom: 0;
        }

        .results-total {
            font-weight: bold;
            margin-top: 6px;
        }

        .results-actions {
            position: sticky;
            bottom: 0;
            width: 100%;
            display: flex;
            gap: 12px;
            padding: 12px 0;
            background: var(--app-bg);
        }

        .results-actions sl-button {
            flex: 1;
        }

        .results-actions sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }

        /* Short screens (or a browser toolbar) get a tighter track and scoreboard so 8 laps of splits still fit. */
        @media (max-height: 740px) {
            .root {
                --gap: 6px;
            }

            .header {
                font-size: 1.15rem;
            }

            .track {
                width: min(94vw, 280px);
            }

            #elapsedTimer {
                font-size: min(1.9rem, 7.5vw);
            }

            .timer-buttons {
                font-size: 1.6rem;
            }

            .value {
                font-size: 1.3rem;
            }

            .laps {
                margin-top: 6px;
            }
        }
    `;static get properties(){return{distance:{type:Number,reflectToAttribute:!0,attribute:!0},pr:{type:Number,reflectToAttribute:!0,attribute:!0},splits:{type:Array,reflectToAttribute:!1,attribute:!0},units:{type:String},projection:{type:String},oz:{type:Boolean},_projectedFinish:{state:!0},_finished:{state:!0}}}set distance(e){let t=this._distance;this._distance=e,this._calculateNumberOfLaps(),this.requestUpdate(`distance`,t)}get distance(){return this._distance}set pr(e){let t=this._pr;this._pr=e,this.requestUpdate(`pr`,t)}get pr(){return this._pr}set splits(e){let t=this._splits;this._splits=e,this.requestUpdate(`splits`,t)}get splits(){return this._splits}firstUpdated(){this._elapsedTimer=this.shadowRoot.querySelector(`#elapsedTimer`),this._startButton=this.shadowRoot.querySelector(`#startButton`),this._resetButton=this.shadowRoot.querySelector(`#resetButton`),this._lapButton=this.shadowRoot.querySelector(`#lapButton`),this._lights=[...this.shadowRoot.querySelectorAll(`.light`)]}willUpdate(e){e.has(`projection`)&&this._splits.length>0&&this._calculateProjectedFinishTime()}updated(){this._updatePacingLights()}_distance;_pr;_numberOfLapsLeft;_timer;_elapsedTimer;_startButton;_resetButton;_lapButton;_splits=[];_elapsedTime;_startedAt=0;_wakeLock;constructor(){super(),this._distance=0,this._pr=0,this._numberOfLapsLeft=0,this._timer=null,this._elapsedTime=0,this._wakeLock=null,this._projectedFinish=null,this._finished=!1;let e=up();this.units=e.units,this.projection=e.projection,this.oz=document.documentElement.classList.contains(`oz`)}_calculateNumberOfLaps(){this._numberOfLapsLeft=Math.ceil(this.distance/400)}async _startRace(){if(this._timer!=null)this._syncElapsedTime(),this._updatePacingLights(),clearInterval(this._timer),this._timer=null,this._startButton.name=`play-circle`,this._startButton.label=`start`,this._lapButton.disabled=!0,this._wakeLock&&this._wakeLock.release().then(()=>{this._wakeLock=null});else if(this._startedAt=performance.now()-this._elapsedTime,this._timer=setInterval(()=>this._updateTimerDisplay(),10),this._startButton.name=`pause-circle`,this._startButton.label=`pause`,this._resetButton.disabled=!1,this._lapButton.disabled=!1,`wakeLock`in navigator&&this._wakeLock===null)try{this._wakeLock=await navigator.wakeLock.request(`screen`)}catch(e){console.log(`Error while trying to request Wake Lock : `+e)}}resetRace(){clearInterval(this._timer),this._timer=null,this._elapsedTime=0,this._updatePacingLights(),this.splits=[],this._calculateNumberOfLaps(),this._elapsedTimer.innerHTML=` 00 : 00 : 00`,this._lapButton.disabled=!0,this._projectedFinish=null,this._finished=!1,this._startButton.name=`play-circle`,this._startButton.label=`start`,this._wakeLock&&this._wakeLock.release().then(()=>{this._wakeLock=null})}_syncElapsedTime(){this._elapsedTime=Math.round(performance.now()-this._startedAt)}_updateTimerDisplay(){this._syncElapsedTime(),this._elapsedTimer.innerHTML=this._formatTime(this._elapsedTime),this._updatePacingLights()}_updatePacingLights(){if(!this._lights)return;let e=Number(this.distance),t=this.pr>0?Math.min(this._elapsedTime/this.pr,1)*e:0,n=(1-e%400/400+t/400)*rm;this._lights.forEach((e,t)=>{let r=((n-t)%rm+rm)%rm;r>rm/2&&(r-=rm);let i=r<0?Math.max(0,1+r):Math.max(0,1-r/im);e.setAttribute(`opacity`,.18+.82*i),e.setAttribute(`r`,1.8+1.6*i)})}_lap(){this._syncElapsedTime();let e=this._splits.reduce((e,t)=>e+t,0);this.splits=[...this._splits,this._elapsedTime-e],this._numberOfLapsLeft--,this._calculateProjectedFinishTime(),this._numberOfLapsLeft===0&&(this._lapButton.disabled=!0,this._startRace(),this._finished=!0)}_lapEstimate(){let e=this._splits.map((e,t)=>e*400/this._splitMeters(t)).slice(this.projection===`last2`?-2:-1);return e.reduce((e,t)=>e+t,0)/e.length}_calculateProjectedFinishTime(){let e=this._splits.reduce((e,t)=>e+t,0);this._projectedFinish=e+this._lapEstimate()*this._numberOfLapsLeft}_formatShortTime(e){let t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),r=Math.floor(e%1e3/10),i=e=>String(e).padStart(2,`0`);return`${t}:${i(n)}.${i(r)}`}_signedSeconds(e){let t=Math.abs(e)/1e3,n=e===0?``:e<0?`-`:`+`;return t>=60?`${n}${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,`0`)}`:`${n}${t.toFixed(1)}`}_lapMarks(){let e=Number(this.distance),t=Math.ceil(e/400),n=this._splits.length,r=n>0?this._lapEstimate():null,i=0,a=0;return Array.from({length:t},(t,o)=>{i+=this._splitMeters(o),o<n?a+=this._splits[o]:r!==null&&(a+=r*this._splitMeters(o)/400);let s=o<n||r!==null;return{lap:o+1,done:o<n,delta:s?a-this.pr*i/e:null}})}_renderTimeline(){let e=this._projectedFinish,t=e===null?0:e-this.pr,n=e===null?``:t<=0?`ahead`:`behind`,r=this._lapMarks(),i=this._splits.length;return T`
            <div class="scoreboard">
                <div class="score">
                    <span class="caption">PR</span>
                    <span class="value">${this._formatShortTime(this.pr)}</span>
                </div>
                <div class="score">
                    <span class="caption">Projected</span>
                    <span class="value">${e===null?`--`:this._formatShortTime(e)}</span>
                </div>
                <div class="score ${n}">
                    <span class="caption">${t<=0?`Ahead`:`Behind`}</span>
                    <span class="value">${e===null?`--`:this._formatShortTime(Math.abs(t))}</span>
                </div>
            </div>
            <div class="laps" style="--laps: ${r.length}">
                ${r.map((e,t)=>T`
                    <div class="lap ${e.done?e.delta<=0?`ahead`:`behind`:`upcoming`} ${t===i?`current`:``} ${t===r.length-1?`finish`:``}">
                        <div class="lap-number">${e.lap}</div>
                        <div class="lap-dot"></div>
                        <div class="lap-delta">${e.delta===null?``:this._signedSeconds(e.delta)}</div>
                    </div>
                `)}
            </div>
        `}_formatPace(e,t){let n=Math.round(e*60),r=Math.floor(n/60),i=n%60;return`${r}:${i<10?`0`:``}${i} ${t}`}_splitMeters(e){if(e===0){if(this._distance===`1500`)return 300;if(this._distance===`3000`)return 200}return 400}_computePace(e){let t=lp[this.units],n=this._splitMeters(e)/t.meters,r=this._splits[e]/6e4;return this._formatPace(r/n,t.short)}_renderSplit(e,t){let n=e-this.pr*this._splitMeters(t)/Number(this.distance);return T`
            <div class="split ${n<=0?`ahead`:`behind`}">
                <div class="split-lap">${t+1}</div>
                <div class="split-time">${this._formatShortTime(e)}</div>
                <div>${this._computePace(t)}</div>
                <div class="split-delta">${this._signedTime(n)}</div>
            </div>
        `}_signedTime(e){return`${e===0?``:e<0?`-`:`+`}${this._formatShortTime(Math.abs(e))}`}_resultSummary(){let e=Number(this.distance),t=this._splits.reduce((e,t)=>e+t,0),n=this._splits.map((t,n)=>({lap:n+1,time:t,pace:this._computePace(n),delta:t-this.pr*this._splitMeters(n)/e})),r=lp[this.units];return{distance:e,total:t,totalPace:this._formatPace(t/6e4/(e/r.meters),r.short),delta:t-this.pr,rows:n}}_verdict(e){return e.delta<0?`New PR! ${this._formatShortTime(-e.delta)} faster`:e.delta===0?`Matched your PR`:`${this._formatShortTime(e.delta)} behind PR`}_closeResults(){this._finished=!1}_renderResults(){let e=this._resultSummary(),t=e.delta<=0?`ahead`:`behind`;return T`
            <div class="results">
                <div class="results-card">
                    <svg class="results-logo" viewBox="${dd}" aria-hidden="true">${cd(of())}</svg>
                    <div class="results-distance">${e.distance} m</div>
                    <div class="results-time">${this._formatShortTime(e.total)}</div>
                    <div class="results-verdict ${t}">${this._verdict(e)}</div>
                    <div class="results-table">
                        <div class="results-row results-head"><span>Lap</span><span>Split</span><span>Pace</span><span>+/-</span></div>
                        ${e.rows.map(e=>T`
                            <div class="results-row ${e.delta<=0?`ahead`:`behind`}">
                                <span>${e.lap}</span><span>${this._formatShortTime(e.time)}</span><span>${e.pace}</span><span>${this._signedTime(e.delta)}</span>
                            </div>
                        `)}
                        <div class="results-row results-total ${t}">
                            <span>Total</span><span>${this._formatShortTime(e.total)}</span><span>${e.totalPace}</span><span>${this._signedTime(e.delta)}</span>
                        </div>
                    </div>
                    <div class="results-actions">
                        <sl-button variant="primary" size="large" @click="${this._share}">Share</sl-button>
                        <sl-button size="large" @click="${this._closeResults}">Close</sl-button>
                    </div>
                </div>
            </div>
        `}async _share(){let e=this._resultSummary(),t=await this._renderShareImage(e),n=`pr-chaser-${e.distance}m.png`,r=new File([t],n,{type:`image/png`});if(navigator.canShare&&navigator.canShare({files:[r]}))try{await navigator.share({files:[r],title:`PR Chaser`,text:`${e.distance} m in ${this._formatShortTime(e.total)} - ${this._verdict(e)}`})}catch(e){e.name!==`AbortError`&&this._download(t,n)}else this._download(t,n)}_download(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),URL.revokeObjectURL(n)}_loadImage(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e})}async _renderShareImage(e){let t=1080,n=830+(e.rows.length+1)*84+190,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=(e,t=`normal`)=>`${t} ${e}px Roboto, system-ui, sans-serif`;await document.fonts.ready,i.fillStyle=tm(`var(--app-bg)`),i.fillRect(0,0,t,n);let o=tm(`var(--theme-color)`),s=tm(`var(--theme-color-light)`),c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${dd}" width="416" height="300">${of(o,!0,s)}</svg>`,l=await this._loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(c)}`);i.drawImage(l,280,40,520,375);let u=e=>e<=0?`#4ade80`:`#f87171`;i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#9ca3af`,i.font=a(48),i.fillText(`${e.distance} m`,t/2,470),i.fillStyle=`#fff`,i.font=a(180,`bold`),i.fillText(this._formatShortTime(e.total),t/2,600),i.fillStyle=u(e.delta),i.font=a(56),i.fillText(this._verdict(e),t/2,720);let d=[110,340,650,915];i.fillStyle=`#9ca3af`,i.font=a(34),[`Lap`,`Split`,`Pace`,`+/-`].forEach((e,t)=>i.fillText(e,d[t],790));let f=(e,t,n,r)=>{let o=n<=0;i.beginPath(),i.roundRect?i.roundRect(40,e,1e3,72,20):i.rect(40,e,1e3,72),i.fillStyle=o?`rgba(6, 154, 23, 0.22)`:`rgba(196, 43, 43, 0.22)`,i.fill(),i.lineWidth=2,i.strokeStyle=o?`#069a17`:`#c42b2b`,i.stroke(),t.forEach((t,o)=>{i.fillStyle=o===3?u(n):`#fff`,i.font=a(o===1?40:36,r||o===1?`bold`:`normal`),i.fillText(t,d[o],e+36)})};e.rows.forEach((e,t)=>{f(830+t*84,[String(e.lap),this._formatShortTime(e.time),e.pace,this._signedTime(e.delta)],e.delta,!1)});let p=830+e.rows.length*84+10;return i.fillStyle=`#fff`,i.fillRect(40,p-14,1e3,3),f(p,[`Total`,this._formatShortTime(e.total),e.totalPace,this._signedTime(e.delta)],e.delta,!0),i.fillStyle=s,i.font=a(48,`bold`),i.fillText(`PR Chaser`,t/2,n-80),new Promise(e=>r.toBlob(e,`image/png`))}_computePaceFromDistance(e,t){let n=lp[this.units];if(e===0||t===0)return`00:00 ${n.long}`;let r=Number(e)/n.meters,i=t/6e4;return this._formatPace(i/r,n.long)}_lapLabel(){let e=Math.ceil(Number(this.distance)/400);return e===0?``:this.splits.length>=e?`Finished`:`Lap ${this.splits.length+1} / ${e}`}_formatTime(e){let t=e=>String(e).padStart(2,`0`),n=Math.floor(e/6e4),r=Math.floor(e%6e4/1e3),i=Math.floor(e%1e3/10);return`${t(n)} : ${t(r)} : ${t(i)}`}render(){return T`
            <div class="root">
                <div class="header">
                    Distance: ${this.distance}
                    <div class="projected-pace">Pace to PR: ${this._computePaceFromDistance(this.distance,this.pr)}</div>
                </div>
                <div class="timer">
                    <div class="track ${this.oz?`oz`:``}">
                        <svg viewBox="0 0 360 210" aria-hidden="true">
                            <defs>
                                <pattern id="bricks" width="30" height="16" patternUnits="userSpaceOnUse">
                                    <rect width="30" height="16" fill="#f5c518"/>
                                    <rect x="1" y="1" width="13" height="6" fill="#ffe066" opacity="0.55"/>
                                    <rect x="16" y="9" width="13" height="6" fill="#ffe066" opacity="0.35"/>
                                    <path d="M0 .5H30M0 8.5H30M15 0V8M0 8V16" stroke="#a87b00" stroke-width="1.2" fill="none"/>
                                </pattern>
                            </defs>
                            <rect class="lane surface" x="4" y="4" width="352" height="202" rx="101"/>
                            <rect class="lane" x="12" y="12" width="336" height="186" rx="93"/>
                            <rect class="lane" x="20" y="20" width="320" height="170" rx="85"/>
                            <rect class="lane" x="28" y="28" width="304" height="154" rx="77"/>
                            <rect class="lane infield" x="36" y="36" width="288" height="138" rx="69"/>
                            <rect class="finish-line" x="253.5" y="174" width="3" height="32"/>
                            ${am.map(e=>lt`<circle class="light" cx="${e.x}" cy="${e.y}" r="1.8" opacity="0.18"/>`)}
                        </svg>
                        <div class="track-content">
                            <div id="elapsedTimer">00 : 00 : 00</div>
                            <div class="lap-count">${this._lapLabel()}</div>
                        </div>
                    </div>
                    <div class="timer-buttons">
                        <sl-icon-button name="arrow-clockwise" @click="${this.resetRace}" disabled id="resetButton" label="reset"></sl-icon-button>
                        <sl-icon-button name="play-circle" @click="${this._startRace}" id="startButton" label="start"></sl-icon-button>
                        <sl-icon-button name="stopwatch" @click="${this._lap}" id="lapButton" label="lap"></sl-icon-button>
                    </div>
                </div>
                <div class="projected-time">
                    ${this._renderTimeline()}
                </div>
                <div class="splits">
                    <div class="split-header">Splits</div>
                    <div class="split-list">
                        ${this.splits.map((e,t)=>this._renderSplit(e,t))}
                    </div>
                </div>
                ${this._finished?this._renderResults():``}
            </div>
        `}};customElements.define(`race-panel`,om);var sm=class extends rr{static styles=o`
    :host {
        width: 100%;
        height: 100%;
        color: white;
    }

    *,
    *::after,
    *::before {
        margin: 0;
        padding: 0;
        box-sizing: inherit;
    }

    .root {
        background-color: var(--theme-color);
        font-size: 1.5rem;
        text-align: center;
        font-style: italic;
        display: flex;
        flex-direction: row;
        align-items: center;
        color: white;
    }

    .header {
        flex: 1;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        touch-action: manipulation;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }

    sl-icon-button {
        color: white;
    }

    sl-icon-button::part(base):hover,
    sl-icon-button::part(base):focus {
        color: white;
    }

    sl-icon-button::part(base):active {
        color: white;
    }
`;static get properties(){return{isMainScreen:{type:Boolean,reflectToAttribute:!0,attribute:!0},settingsOpen:{type:Boolean}}}set isMainScreen(e){let t=this._isMainScreen;this._isMainScreen=e,this.requestUpdate(`isMainScreen`,t)}get isMainScreen(){return this._isMainScreen}_backClicked(){let e=this.settingsOpen;this.dispatchEvent(new CustomEvent(`back-clicked`,{bubbles:!0,composed:!0})),e||(this.isMainScreen=!0)}_settingsClicked(){this.dispatchEvent(new CustomEvent(`settings-clicked`,{bubbles:!0,composed:!0}))}_titleClicked(){let e=Date.now();this._taps=[...this._taps.filter(t=>e-t<3e3),e],this._taps.length>=7&&(this._taps=[],this.dispatchEvent(new CustomEvent(`easter-egg`,{bubbles:!0,composed:!0})))}firstUpdated(){}_isMainScreen;constructor(){super(),this._isMainScreen=!0,this.settingsOpen=!1,this._taps=[]}render(){return T`
    <div class="root">
        <sl-icon-button name="arrow-left-square" label="Back" ?disabled=${this.isMainScreen&&!this.settingsOpen}
            @click="${this._backClicked}"></sl-icon-button>
        <div class="header" @click="${this._titleClicked}">PR Chaser</div>
        <sl-icon-button name="gear" label="Settings" @click="${this._settingsClicked}"></sl-icon-button>
    </div>
    `}};customElements.define(`main-header`,sm);var cm=o`
  :host(:not(:focus-within)) {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`,lm=class extends N{render(){return T` <slot></slot> `}};lm.styles=[O,cm];function um(e,t){function n(n){let r=e.getBoundingClientRect(),i=e.ownerDocument.defaultView,a=r.left+i.scrollX,o=r.top+i.scrollY,s=n.pageX-a,c=n.pageY-o;t?.onMove&&t.onMove(s,c)}function r(){document.removeEventListener(`pointermove`,n),document.removeEventListener(`pointerup`,r),t?.onStop&&t.onStop()}document.addEventListener(`pointermove`,n,{passive:!0}),document.addEventListener(`pointerup`,r),t?.initialEvent instanceof PointerEvent&&n(t.initialEvent)}var dm=o`
  :host {
    display: inline-block;
  }

  .dropdown::part(popup) {
    z-index: var(--sl-z-index-dropdown);
  }

  .dropdown[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .dropdown[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .dropdown[data-current-placement^='left']::part(popup) {
    transform-origin: right;
  }

  .dropdown[data-current-placement^='right']::part(popup) {
    transform-origin: left;
  }

  .dropdown__trigger {
    display: block;
  }

  .dropdown__panel {
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    box-shadow: var(--sl-shadow-large);
    border-radius: var(--sl-border-radius-medium);
    pointer-events: none;
  }

  .dropdown--open .dropdown__panel {
    display: block;
    pointer-events: all;
  }

  /* When users slot a menu, make sure it conforms to the popup's auto-size */
  ::slotted(sl-menu) {
    max-width: var(--auto-size-available-width) !important;
    max-height: var(--auto-size-available-height) !important;
  }
`;function*eh(e=document.activeElement){e!=null&&(yield e,`shadowRoot`in e&&e.shadowRoot&&e.shadowRoot.mode!==`closed`&&(yield*la(eh(e.shadowRoot.activeElement))))}var th=new WeakMap;function nh(e){let t=th.get(e);return t||(t=window.getComputedStyle(e,null),th.set(e,t)),t}var rh=o`
  :host {
    --arrow-color: var(--sl-color-neutral-1000);
    --arrow-size: 6px;

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45), which is the diagonal size of the arrow's container after rotating.
     */
    --arrow-size-diagonal: calc(var(--arrow-size) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);
  }

  .popup--fixed {
    position: fixed;
  }

  .popup:not(.popup--active) {
    display: none;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--arrow-size-diagonal) * 2);
    height: calc(var(--arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--arrow-color);
    z-index: -1;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge--visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: calc(var(--sl-z-index-dropdown) - 1);
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }
`,ih=Math.min,W=Math.max,ah=Math.round,oh=Math.floor,sh=e=>({x:e,y:e}),ch={left:`right`,right:`left`,bottom:`top`,top:`bottom`},lh={start:`end`,end:`start`};function uh(e,t,n){return W(e,ih(t,n))}function dh(e,t){return typeof e==`function`?e(t):e}function eg(e){return e.split(`-`)[0]}function tg(e){return e.split(`-`)[1]}function ng(e){return e===`x`?`y`:`x`}function rg(e){return e===`y`?`height`:`width`}function ig(e){return[`top`,`bottom`].includes(eg(e))?`y`:`x`}function ag(e){return ng(ig(e))}function og(e){return e.replace(/start|end/g,e=>lh[e])}function sg(e){return e.replace(/left|right|bottom|top/g,e=>ch[e])}function cg(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:function(e){return{top:0,right:0,bottom:0,left:0,...e}}(e)}function lg(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function ug(e,t,n){let{reference:r,floating:i}=e,a=ig(t),o=ag(t),s=rg(o),c=eg(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}switch(tg(t)){case`start`:p[o]-=f*(n&&l?-1:1);break;case`end`:p[o]+=f*(n&&l?-1:1)}return p}var dg=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=a.filter(Boolean),c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=ug(l,r,c),f=r,p={},m=0;for(let n=0;n<s.length;n++){let{name:a,fn:h}=s[n],{x:g,y:ee,data:v,reset:y}=await h({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:p,rects:l,platform:o,elements:{reference:e,floating:t}});u=g??u,d=ee??d,p={...p,[a]:{...p[a],...v}},y&&m<=50&&(m++,typeof y==`object`&&(y.placement&&(f=y.placement),y.rects&&(l=y.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):y.rects),{x:u,y:d}=ug(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:p}};async function e_(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=dh(t,e),p=cg(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=lg(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,ee=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(ee))&&await(i.getScale==null?void 0:i.getScale(ee))||{x:1,y:1},y=lg(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:ee,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var t_=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=dh(e,t)||{};if(l==null)return{};let d=cg(u),f={x:n,y:r},p=ag(i),m=rg(p),h=await o.getDimensions(l),g=p===`y`,ee=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,te=a.reference[m]+a.reference[p]-f[p]-a.floating[m],ne=f[p]-a.reference[p],re=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),b=re?re[y]:0;b&&await(o.isElement==null?void 0:o.isElement(re))||(b=s.floating[y]||a.floating[m]);let ie=te/2-ne/2,x=b/2-h[m]/2-1,S=ih(d[ee],x),C=ih(d[v],x),w=b-h[m]-C,ae=b/2-h[m]/2+ie,oe=uh(S,ae,w),se=!c.arrow&&tg(i)!=null&&ae!==oe&&a.reference[m]/2-(ae<S?S:C)-h[m]/2<0,ce=se?ae<S?ae-S:ae-w:0;return{[p]:f[p]+ce,data:{[p]:oe,centerOffset:ae-oe-ce,...se&&{alignmentOffset:ce}},reset:se}}}),n_=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n,r,i;let{placement:a,middlewareData:o,rects:s,initialPlacement:c,platform:l,elements:u}=t,{mainAxis:d=!0,crossAxis:f=!0,fallbackPlacements:p,fallbackStrategy:m=`bestFit`,fallbackAxisSideDirection:h=`none`,flipAlignment:g=!0,...ee}=dh(e,t);if((i=o.arrow)!=null&&i.alignmentOffset)return{};let v=eg(a),y=ig(c),te=eg(c)===c,ne=await(l.isRTL==null?void 0:l.isRTL(u.floating)),re=p||(te||!g?[sg(c)]:(n=c,r=sg(n),[og(n),r,og(r)])),b=h!==`none`;!p&&b&&re.push(...function(e,t,n,r){let i=tg(e),a=function(e,t,n){let r=[`left`,`right`],i=[`right`,`left`],a=[`top`,`bottom`],o=[`bottom`,`top`];switch(e){case`top`:case`bottom`:return n?t?i:r:t?r:i;case`left`:case`right`:return t?a:o;default:return[]}}(eg(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(og)))),a}(c,g,h,ne));let ie=[c,...re],x=await e_(t,ee),S=[],C=o.flip?.overflows||[];if(d&&S.push(x[v]),f){let e=function(e,t,n){n===void 0&&(n=!1);let r=tg(e),i=ag(e),a=rg(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=sg(o)),[o,sg(o)]}(a,s,ne);S.push(x[e[0]],x[e[1]])}if(C=[...C,{placement:a,overflows:S}],!S.every(e=>e<=0)){let e=(o.flip?.index||0)+1,t=ie[e];if(t){let n=f===`alignment`&&y!==ig(t),r=C[0]?.overflows[0]>0;if(!n||r)return{data:{index:e,overflows:C},reset:{placement:t}}}let n=C.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(m){case`bestFit`:{let e=C.filter(e=>{if(b){let t=ig(e.placement);return t===y||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=c}if(a!==n)return{reset:{placement:n}}}return{}}}};async function r_(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=eg(n),s=tg(n),c=ig(n)===`y`,l=[`left`,`top`].includes(o)?-1:1,u=a&&c?-1:1,d=dh(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var i_=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await r_(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},a_=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i}=t,{mainAxis:a=!0,crossAxis:o=!1,limiter:s={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...c}=dh(e,t),l={x:n,y:r},u=await e_(t,c),d=ig(eg(i)),f=ng(d),p=l[f],m=l[d];if(a){let e=f===`y`?`top`:`left`,t=f===`y`?`bottom`:`right`,n=p+u[e],r=p-u[t];p=uh(n,p,r)}if(o){let e=d===`y`?`top`:`left`,t=d===`y`?`bottom`:`right`,n=m+u[e],r=m-u[t];m=uh(n,m,r)}let h=s.fn({...t,[f]:p,[d]:m});return{...h,data:{x:h.x-n,y:h.y-r,enabled:{[f]:a,[d]:o}}}}}},o_=function(e){return e===void 0&&(e={}),{name:`size`,options:e,async fn(t){var n,r;let{placement:i,rects:a,platform:o,elements:s}=t,{apply:c=()=>{},...l}=dh(e,t),u=await e_(t,l),d=eg(i),f=tg(i),p=ig(i)===`y`,{width:m,height:h}=a.floating,g,ee;d===`top`||d===`bottom`?(g=d,ee=f===(await(o.isRTL==null?void 0:o.isRTL(s.floating))?`start`:`end`)?`left`:`right`):(ee=d,g=f===`end`?`top`:`bottom`);let v=h-u.top-u.bottom,y=m-u.left-u.right,te=ih(h-u[g],v),ne=ih(m-u[ee],y),re=!t.middlewareData.shift,b=te,ie=ne;if((n=t.middlewareData.shift)!=null&&n.enabled.x&&(ie=y),(r=t.middlewareData.shift)!=null&&r.enabled.y&&(b=v),re&&!f){let e=W(u.left,0),t=W(u.right,0),n=W(u.top,0),r=W(u.bottom,0);p?ie=m-2*(e!==0||t!==0?e+t:W(u.left,u.right)):b=h-2*(n!==0||r!==0?n+r:W(u.top,u.bottom))}await c({...t,availableWidth:ie,availableHeight:b});let x=await o.getDimensions(s.floating);return m!==x.width||h!==x.height?{reset:{rects:!0}}:{}}}};function s_(){return typeof window<`u`}function c_(e){return u_(e)?(e.nodeName||``).toLowerCase():`#document`}function G(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function l_(e){return((u_(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function u_(e){return s_()?e instanceof Node||e instanceof G(e).Node:!1}function d_(e){return s_()?e instanceof Element||e instanceof G(e).Element:!1}function e1(e){return s_()?e instanceof HTMLElement||e instanceof G(e).HTMLElement:!1}function t1(e){return!s_()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof G(e).ShadowRoot}function n1(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=c1(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&![`inline`,`contents`].includes(i)}function r1(e){return[`table`,`td`,`th`].includes(c_(e))}function i1(e){return[`:popover-open`,`:modal`].some(t=>{try{return e.matches(t)}catch{return!1}})}function a1(e){let t=o1(),n=d_(e)?c1(e):e;return[`transform`,`translate`,`scale`,`rotate`,`perspective`].some(e=>n[e]?n[e]!==`none`:!1)||(n.containerType?n.containerType!==`normal`:!1)||!t&&(n.backdropFilter?n.backdropFilter!==`none`:!1)||!t&&(n.filter?n.filter!==`none`:!1)||[`transform`,`translate`,`scale`,`rotate`,`perspective`,`filter`].some(e=>(n.willChange||``).includes(e))||[`paint`,`layout`,`strict`,`content`].some(e=>(n.contain||``).includes(e))}function o1(){return typeof CSS>`u`||!CSS.supports?!1:CSS.supports(`-webkit-backdrop-filter`,`none`)}function s1(e){return[`html`,`body`,`#document`].includes(c_(e))}function c1(e){return G(e).getComputedStyle(e)}function l1(e){return d_(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function u1(e){if(c_(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||t1(e)&&e.host||l_(e);return t1(t)?t.host:t}function d1(e){let t=u1(e);return s1(t)?e.ownerDocument?e.ownerDocument.body:e.body:e1(t)&&n1(t)?t:d1(t)}function e0(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=d1(e),i=r===e.ownerDocument?.body,a=G(r);if(i){let e=t0(a);return t.concat(a,a.visualViewport||[],n1(r)?r:[],e&&n?e0(e):[])}return t.concat(r,e0(r,[],n))}function t0(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function n0(e){let t=c1(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=e1(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=ah(n)!==a||ah(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function r0(e){return d_(e)?e:e.contextElement}function i0(e){let t=r0(e);if(!e1(t))return sh(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=n0(t),o=(a?ah(n.width):n.width)/r,s=(a?ah(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var a0=sh(0);function o0(e){let t=G(e);return!o1()||!t.visualViewport?a0:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function s0(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=r0(e),o=sh(1);t&&(r?d_(r)&&(o=i0(r)):o=i0(e));let s=function(e,t,n){return t===void 0&&(t=!1),!n||t&&n!==G(e)?!1:t}(a,n,r)?o0(a):sh(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a){let e=G(a),t=r&&d_(r)?G(r):r,n=e,i=t0(n);for(;i&&r&&t!==n;){let e=i0(i),t=i.getBoundingClientRect(),r=c1(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=G(i),i=t0(n)}}return lg({width:u,height:d,x:c,y:l})}function c0(e,t){let n=l1(e).scrollLeft;return t?t.left+n:s0(l_(e)).left+n}function l0(e,t,n){n===void 0&&(n=!1);let r=e.getBoundingClientRect();return{x:r.left+t.scrollLeft-(n?0:c0(e,r)),y:r.top+t.scrollTop}}function u0(e,t,n){let r;if(t===`viewport`)r=function(e,t){let n=G(e),r=l_(e),i=n.visualViewport,a=r.clientWidth,o=r.clientHeight,s=0,c=0;if(i){a=i.width,o=i.height;let e=o1();(!e||e&&t===`fixed`)&&(s=i.offsetLeft,c=i.offsetTop)}return{width:a,height:o,x:s,y:c}}(e,n);else if(t===`document`)r=function(e){let t=l_(e),n=l1(e),r=e.ownerDocument.body,i=W(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),a=W(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight),o=-n.scrollLeft+c0(e),s=-n.scrollTop;return c1(r).direction===`rtl`&&(o+=W(t.clientWidth,r.clientWidth)-i),{width:i,height:a,x:o,y:s}}(l_(e));else if(d_(t))r=function(e,t){let n=s0(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=e1(e)?i0(e):sh(1);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}(t,n);else{let n=o0(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return lg(r)}function d0(e,t){let n=u1(e);return n===t||!d_(n)||s1(n)?!1:c1(n).position===`fixed`||d0(n,t)}function ev(e){return c1(e).position===`static`}function tv(e,t){if(!e1(e)||c1(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return l_(e)===n&&(n=n.ownerDocument.body),n}function nv(e,t){let n=G(e);if(i1(e))return n;if(!e1(e)){let t=u1(e);for(;t&&!s1(t);){if(d_(t)&&!ev(t))return t;t=u1(t)}return n}let r=tv(e,t);for(;r&&r1(r)&&ev(r);)r=tv(r,t);return r&&s1(r)&&ev(r)&&!a1(r)?n:r||function(e){let t=u1(e);for(;e1(t)&&!s1(t);){if(a1(t))return t;if(i1(t))return null;t=u1(t)}return null}(e)||n}var rv={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=l_(r),s=t?i1(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=sh(1),u=sh(0),d=e1(r);if((d||!d&&!a)&&((c_(r)!==`body`||n1(o))&&(c=l1(r)),e1(r))){let e=s0(r);l=i0(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?l0(o,c,!0):sh(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}},getDocumentElement:l_,getClippingRect:function(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?i1(t)?[]:function(e,t){let n=t.get(e);if(n)return n;let r=e0(e,[],!1).filter(e=>d_(e)&&c_(e)!==`body`),i=null,a=c1(e).position===`fixed`,o=a?u1(e):e;for(;d_(o)&&!s1(o);){let t=c1(o),n=a1(o);!n&&t.position===`fixed`&&(i=null),(a?!n&&!i:!n&&t.position===`static`&&i&&[`absolute`,`fixed`].includes(i.position)||n1(o)&&!n&&d0(e,o))?r=r.filter(e=>e!==o):i=t,o=u1(o)}return t.set(e,r),r}(t,this._c):[].concat(n),r],o=a[0],s=a.reduce((e,n)=>{let r=u0(t,n,i);return e.top=W(r.top,e.top),e.right=ih(r.right,e.right),e.bottom=ih(r.bottom,e.bottom),e.left=W(r.left,e.left),e},u0(t,o,i));return{width:s.right-s.left,height:s.bottom-s.top,x:s.left,y:s.top}},getOffsetParent:nv,getElementRects:async function(e){let t=this.getOffsetParent||nv,n=await(0,this.getDimensions)(e.floating);return{reference:function(e,t,n){let r=e1(t),i=l_(t),a=n===`fixed`,o=s0(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=sh(0);function l(){c.x=c0(i)}if(r||!r&&!a){if((c_(t)!==`body`||n1(i))&&(s=l1(t)),r){let e=s0(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}else i&&l()}a&&!r&&i&&l();let u=i&&!r&&!a?l0(i,s):sh(0);return{x:o.left+s.scrollLeft-c.x-u.x,y:o.top+s.scrollTop-c.y-u.y,width:o.width,height:o.height}}(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(e){return Array.from(e.getClientRects())},getDimensions:function(e){let{width:t,height:n}=n0(e);return{width:t,height:n}},getScale:i0,isElement:d_,isRTL:function(e){return c1(e).direction===`rtl`}};function iv(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}var av=i_,ov=a_,sv=n_,cv=o_,lv=t_,uv=(e,t,n)=>{let r=new Map,i={platform:rv,...n},a={...i.platform,_c:r};return dg(e,t,{...i,platform:a})};function dv(e){return function(e){for(let t=e;t;t=ey(t))if(t instanceof Element&&getComputedStyle(t).display===`none`)return null;for(let t=ey(e);t;t=ey(t)){if(!(t instanceof Element))continue;let e=getComputedStyle(t);if(e.display!==`contents`&&(e.position!==`static`||a1(e)||t.tagName===`BODY`))return t}return null}(e)}function ey(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}var K=class extends N{constructor(){super(...arguments),this.localize=new eu(this),this.active=!1,this.placement=`top`,this.strategy=`absolute`,this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement=`anchor`,this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements=``,this.flipFallbackStrategy=`best-fit`,this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--hover-bridge-bottom-right-y`,`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){var e;if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||typeof(e=this.anchor)==`object`&&e&&`getBoundingClientRect`in e&&(!(`contextElement`in e)||e.contextElement instanceof Element)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){this.anchorEl&&this.active&&(this.cleanup=function(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=r0(e),u=i||a?[...l?e0(l):[],...e0(t)]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n,{passive:!0}),a&&e.addEventListener(`resize`,n)});let d=l&&s?function(e,t){let n=null,r,i=l_(e);function a(){var e;clearTimeout(r),(e=n)==null||e.disconnect(),n=null}function o(s,c){s===void 0&&(s=!1),c===void 0&&(c=1),a();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(s||t(),!f||!p)return;let m=oh(d),h=oh(i.clientWidth-(u+f)),g=oh(i.clientHeight-(d+p)),ee=oh(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-ee+`px`,threshold:W(0,ih(1,c))||1},y=!0;function te(t){let n=t[0].intersectionRatio;if(n!==c){if(!y)return o();n?o(!1,n):r=setTimeout(()=>{o(!1,1e-7)},1e3)}n===1&&!iv(l,e.getBoundingClientRect())&&o(),y=!1}try{n=new IntersectionObserver(te,{...v,root:i.ownerDocument})}catch{n=new IntersectionObserver(te,v)}n.observe(e)}return o(!0),a}(l,n):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),p.observe(t));let m,h=c?s0(e):null;function g(){let t=s0(e);h&&!iv(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return c&&g(),n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.style.removeProperty(`--auto-size-available-width`),this.style.removeProperty(`--auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;let e=[av({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(cv({apply:({rects:e})=>{let t=this.sync===`width`||this.sync===`both`,n=this.sync===`height`||this.sync===`both`;this.popup.style.width=t?`${e.reference.width}px`:``,this.popup.style.height=n?`${e.reference.height}px`:``}})):(this.popup.style.width=``,this.popup.style.height=``),this.flip&&e.push(sv({boundary:this.flipBoundary,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy===`best-fit`?`bestFit`:`initialPlacement`,padding:this.flipPadding})),this.shift&&e.push(ov({boundary:this.shiftBoundary,padding:this.shiftPadding})),this.autoSize?e.push(cv({boundary:this.autoSizeBoundary,padding:this.autoSizePadding,apply:({availableWidth:e,availableHeight:t})=>{this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--auto-size-available-height`,`${t}px`):this.style.removeProperty(`--auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--auto-size-available-width`,`${e}px`):this.style.removeProperty(`--auto-size-available-width`)}})):(this.style.removeProperty(`--auto-size-available-width`),this.style.removeProperty(`--auto-size-available-height`)),this.arrow&&e.push(lv({element:this.arrowEl,padding:this.arrowPadding}));let t=this.strategy===`absolute`?e=>rv.getOffsetParent(e,dv):rv.getOffsetParent;uv(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.strategy,platform:oa(aa({},rv),{getOffsetParent:t})}).then(({x:e,y:t,middlewareData:n,placement:r})=>{let i=this.localize.dir()===`rtl`,a={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[r.split(`-`)[0]];if(this.setAttribute(`data-current-placement`,r),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=n.arrow.x,t=n.arrow.y,r=``,o=``,s=``,c=``;if(this.arrowPlacement===`start`){let n=typeof e==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``;r=typeof t==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``,o=i?n:``,c=i?``:n}else if(this.arrowPlacement===`end`){let n=typeof e==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``;o=i?``:n,c=i?n:``,s=typeof t==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(c=typeof e==`number`?`calc(50% - var(--arrow-size-diagonal))`:``,r=typeof t==`number`?`calc(50% - var(--arrow-size-diagonal))`:``):(c=typeof e==`number`?`${e}px`:``,r=typeof t==`number`?`${t}px`:``);Object.assign(this.arrowEl.style,{top:r,right:o,bottom:s,left:c,[a]:`calc(var(--arrow-size-diagonal) * -1)`})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.emit(`sl-reposition`)}render(){return T`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${P({"popup-hover-bridge":!0,"popup-hover-bridge--visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        part="popup"
        class=${P({popup:!0,"popup--active":this.active,"popup--fixed":this.strategy===`fixed`,"popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?T`<div part="arrow" class="popup__arrow" role="presentation"></div>`:``}
      </div>
    `}};K.styles=[O,rh],k([M(`.popup`)],K.prototype,`popup`,2),k([M(`.popup__arrow`)],K.prototype,`arrowEl`,2),k([A()],K.prototype,`anchor`,2),k([A({type:Boolean,reflect:!0})],K.prototype,`active`,2),k([A({reflect:!0})],K.prototype,`placement`,2),k([A({reflect:!0})],K.prototype,`strategy`,2),k([A({type:Number})],K.prototype,`distance`,2),k([A({type:Number})],K.prototype,`skidding`,2),k([A({type:Boolean})],K.prototype,`arrow`,2),k([A({attribute:`arrow-placement`})],K.prototype,`arrowPlacement`,2),k([A({attribute:`arrow-padding`,type:Number})],K.prototype,`arrowPadding`,2),k([A({type:Boolean})],K.prototype,`flip`,2),k([A({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],K.prototype,`flipFallbackPlacements`,2),k([A({attribute:`flip-fallback-strategy`})],K.prototype,`flipFallbackStrategy`,2),k([A({type:Object})],K.prototype,`flipBoundary`,2),k([A({attribute:`flip-padding`,type:Number})],K.prototype,`flipPadding`,2),k([A({type:Boolean})],K.prototype,`shift`,2),k([A({type:Object})],K.prototype,`shiftBoundary`,2),k([A({attribute:`shift-padding`,type:Number})],K.prototype,`shiftPadding`,2),k([A({attribute:`auto-size`})],K.prototype,`autoSize`,2),k([A()],K.prototype,`sync`,2),k([A({type:Object})],K.prototype,`autoSizeBoundary`,2),k([A({attribute:`auto-size-padding`,type:Number})],K.prototype,`autoSizePadding`,2),k([A({attribute:`hover-bridge`,type:Boolean})],K.prototype,`hoverBridge`,2);var q=class extends N{constructor(){super(...arguments),this.localize=new eu(this),this.open=!1,this.placement=`bottom-start`,this.disabled=!1,this.stayOpenOnSelect=!1,this.distance=0,this.skidding=0,this.hoist=!1,this.sync=void 0,this.handleKeyDown=e=>{this.open&&e.key===`Escape`&&(e.stopPropagation(),this.hide(),this.focusOnTrigger())},this.handleDocumentKeyDown=e=>{if(e.key===`Escape`&&this.open&&!this.closeWatcher)e.stopPropagation(),this.focusOnTrigger(),this.hide();else if(e.key===`Tab`){if(this.open&&document.activeElement?.tagName.toLowerCase()===`sl-menu-item`){e.preventDefault(),this.hide(),this.focusOnTrigger();return}let t=(e,n)=>{if(!e)return null;let r=e.closest(n);if(r)return r;let i=e.getRootNode();return i instanceof ShadowRoot?t(i.host,n):null};setTimeout(()=>{let e=this.containingElement?.getRootNode()instanceof ShadowRoot?[...eh()].pop():document.activeElement;this.containingElement&&t(e,this.containingElement.tagName.toLowerCase())===this.containingElement||this.hide()})}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this.containingElement&&!t.includes(this.containingElement)&&this.hide()},this.handlePanelSelect=e=>{let t=e.target;!this.stayOpenOnSelect&&t.tagName.toLowerCase()===`sl-menu`&&(this.hide(),this.focusOnTrigger())}}connectedCallback(){super.connectedCallback(),this.containingElement||=this}firstUpdated(){this.panel.hidden=!this.open,this.open&&(this.addOpenListeners(),this.popup.active=!0)}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.hide()}focusOnTrigger(){let e=this.trigger.assignedElements({flatten:!0})[0];typeof e?.focus==`function`&&e.focus()}getMenu(){return this.panel.assignedElements({flatten:!0}).find(e=>e.tagName.toLowerCase()===`sl-menu`)}handleTriggerClick(){this.open?this.hide():(this.show(),this.focusOnTrigger())}async handleTriggerKeyDown(e){if([` `,`Enter`].includes(e.key)){e.preventDefault(),this.handleTriggerClick();return}let t=this.getMenu();if(t){let n=t.getAllItems(),r=n[0],i=n[n.length-1];[`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key)&&(e.preventDefault(),this.open||(this.show(),await this.updateComplete),n.length>0&&this.updateComplete.then(()=>{(e.key===`ArrowDown`||e.key===`Home`)&&(t.setCurrentItem(r),r.focus()),(e.key===`ArrowUp`||e.key===`End`)&&(t.setCurrentItem(i),i.focus())}))}}handleTriggerKeyUp(e){e.key===` `&&e.preventDefault()}handleTriggerSlotChange(){this.updateAccessibleTrigger()}updateAccessibleTrigger(){let e=this.trigger.assignedElements({flatten:!0}).find(e=>function(e){let t=function(e){let t=new WeakMap,n=[];function r(i){if(i instanceof Element){if(i.hasAttribute(`inert`)||i.closest(`[inert]`)||t.has(i))return;t.set(i,!0),!n.includes(i)&&function(e){let t=e.tagName.toLowerCase(),n=Number(e.getAttribute(`tabindex`));if(e.hasAttribute(`tabindex`)&&(isNaN(n)||n<=-1)||e.hasAttribute(`disabled`)||e.closest(`[inert]`))return!1;if(t===`input`&&e.getAttribute(`type`)===`radio`){let t=e.getRootNode(),n=`input[type='radio'][name="${e.getAttribute(`name`)}"]`,r=t.querySelector(`${n}:checked`);return r?r===e:t.querySelector(n)===e}return function(e){if(typeof e.checkVisibility==`function`)return e.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});let t=nh(e);return t.visibility!==`hidden`&&t.display!==`none`}(e)?(t===`audio`||t===`video`)&&e.hasAttribute(`controls`)||e.hasAttribute(`tabindex`)||e.hasAttribute(`contenteditable`)&&e.getAttribute(`contenteditable`)!==`false`||[`button`,`input`,`select`,`textarea`,`a`,`audio`,`video`,`summary`,`iframe`].includes(t)?!0:function(e){let{overflowY:t,overflowX:n}=nh(e);return t===`scroll`||n===`scroll`?!0:t!==`auto`||n!==`auto`?!1:e.scrollHeight>e.clientHeight&&t===`auto`||e.scrollWidth>e.clientWidth&&n===`auto`}(e):!1}(i)&&n.push(i),i instanceof HTMLSlotElement&&function(e,t){return e.getRootNode({composed:!0})?.host!==t}(i,e)&&i.assignedElements({flatten:!0}).forEach(e=>{r(e)}),i.shadowRoot!==null&&i.shadowRoot.mode===`open`&&r(i.shadowRoot)}for(let e of i.children)r(e)}return r(e),n.sort((e,t)=>{let n=Number(e.getAttribute(`tabindex`))||0;return(Number(t.getAttribute(`tabindex`))||0)-n})}(e);return{start:t[0]??null,end:t[t.length-1]??null}}(e).start),t;if(e){switch(e.tagName.toLowerCase()){case`sl-button`:case`sl-icon-button`:t=e.button;break;default:t=e}t.setAttribute(`aria-haspopup`,`true`),t.setAttribute(`aria-expanded`,this.open?`true`:`false`)}}async show(){if(!this.open)return this.open=!0,dc(this,`sl-after-show`)}async hide(){if(this.open)return this.open=!1,dc(this,`sl-after-hide`)}reposition(){this.popup.reposition()}addOpenListeners(){var e;this.panel.addEventListener(`sl-select`,this.handlePanelSelect),`CloseWatcher`in window?((e=this.closeWatcher)==null||e.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.hide(),this.focusOnTrigger()}):this.panel.addEventListener(`keydown`,this.handleKeyDown),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown)}removeOpenListeners(){var e;this.panel&&(this.panel.removeEventListener(`sl-select`,this.handlePanelSelect),this.panel.removeEventListener(`keydown`,this.handleKeyDown)),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),(e=this.closeWatcher)==null||e.destroy()}async handleOpenChange(){if(this.disabled)this.open=!1;else if(this.updateAccessibleTrigger(),this.open){this.emit(`sl-show`),this.addOpenListeners(),await tl(this),this.panel.hidden=!1,this.popup.active=!0;let{keyframes:e,options:t}=uc(this,`dropdown.show`,{dir:this.localize.dir()});await el(this.popup.popup,e,t),this.emit(`sl-after-show`)}else{this.emit(`sl-hide`),this.removeOpenListeners(),await tl(this);let{keyframes:e,options:t}=uc(this,`dropdown.hide`,{dir:this.localize.dir()});await el(this.popup.popup,e,t),this.panel.hidden=!0,this.popup.active=!1,this.emit(`sl-after-hide`)}}render(){return T`
      <sl-popup
        part="base"
        exportparts="popup:base__popup"
        id="dropdown"
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        strategy=${this.hoist?`fixed`:`absolute`}
        flip
        shift
        auto-size="vertical"
        auto-size-padding="10"
        sync=${L(this.sync?this.sync:void 0)}
        class=${P({dropdown:!0,"dropdown--open":this.open})}
      >
        <slot
          name="trigger"
          slot="anchor"
          part="trigger"
          class="dropdown__trigger"
          @click=${this.handleTriggerClick}
          @keydown=${this.handleTriggerKeyDown}
          @keyup=${this.handleTriggerKeyUp}
          @slotchange=${this.handleTriggerSlotChange}
        ></slot>

        <div aria-hidden=${this.open?`false`:`true`} aria-labelledby="dropdown">
          <slot part="panel" class="dropdown__panel"></slot>
        </div>
      </sl-popup>
    `}};q.styles=[O,dm],q.dependencies={"sl-popup":K},k([M(`.dropdown`)],q.prototype,`popup`,2),k([M(`.dropdown__trigger`)],q.prototype,`trigger`,2),k([M(`.dropdown__panel`)],q.prototype,`panel`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`open`,2),k([A({reflect:!0})],q.prototype,`placement`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`disabled`,2),k([A({attribute:`stay-open-on-select`,type:Boolean,reflect:!0})],q.prototype,`stayOpenOnSelect`,2),k([A({attribute:!1})],q.prototype,`containingElement`,2),k([A({type:Number})],q.prototype,`distance`,2),k([A({type:Number})],q.prototype,`skidding`,2),k([A({type:Boolean})],q.prototype,`hoist`,2),k([A({reflect:!0})],q.prototype,`sync`,2),k([F(`open`,{waitUntilFirstUpdate:!0})],q.prototype,`handleOpenChange`,1),lc(`dropdown.show`,{keyframes:[{opacity:0,scale:.9},{opacity:1,scale:1}],options:{duration:100,easing:`ease`}}),lc(`dropdown.hide`,{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.9}],options:{duration:100,easing:`ease`}});var ty=o`
  :host {
    --grid-width: 280px;
    --grid-height: 200px;
    --grid-handle-size: 16px;
    --slider-height: 15px;
    --slider-handle-size: 17px;
    --swatch-size: 25px;

    display: inline-block;
  }

  .color-picker {
    width: var(--grid-width);
    font-family: var(--sl-font-sans);
    font-size: var(--sl-font-size-medium);
    font-weight: var(--sl-font-weight-normal);
    color: var(--color);
    background-color: var(--sl-panel-background-color);
    border-radius: var(--sl-border-radius-medium);
    user-select: none;
    -webkit-user-select: none;
  }

  .color-picker--inline {
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
  }

  .color-picker--inline:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .color-picker__grid {
    position: relative;
    height: var(--grid-height);
    background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%),
      linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    border-top-left-radius: var(--sl-border-radius-medium);
    border-top-right-radius: var(--sl-border-radius-medium);
    cursor: crosshair;
    forced-color-adjust: none;
  }

  .color-picker__grid-handle {
    position: absolute;
    width: var(--grid-handle-size);
    height: var(--grid-handle-size);
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
    border: solid 2px white;
    margin-top: calc(var(--grid-handle-size) / -2);
    margin-left: calc(var(--grid-handle-size) / -2);
    transition: var(--sl-transition-fast) scale;
  }

  .color-picker__grid-handle--dragging {
    cursor: none;
    scale: 1.5;
  }

  .color-picker__grid-handle:focus-visible {
    outline: var(--sl-focus-ring);
  }

  .color-picker__controls {
    padding: var(--sl-spacing-small);
    display: flex;
    align-items: center;
  }

  .color-picker__sliders {
    flex: 1 1 auto;
  }

  .color-picker__slider {
    position: relative;
    height: var(--slider-height);
    border-radius: var(--sl-border-radius-pill);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);
    forced-color-adjust: none;
  }

  .color-picker__slider:not(:last-of-type) {
    margin-bottom: var(--sl-spacing-small);
  }

  .color-picker__slider-handle {
    position: absolute;
    top: calc(50% - var(--slider-handle-size) / 2);
    width: var(--slider-handle-size);
    height: var(--slider-handle-size);
    background-color: white;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25);
    margin-left: calc(var(--slider-handle-size) / -2);
  }

  .color-picker__slider-handle:focus-visible {
    outline: var(--sl-focus-ring);
  }

  .color-picker__hue {
    background-image: linear-gradient(
      to right,
      rgb(255, 0, 0) 0%,
      rgb(255, 255, 0) 17%,
      rgb(0, 255, 0) 33%,
      rgb(0, 255, 255) 50%,
      rgb(0, 0, 255) 67%,
      rgb(255, 0, 255) 83%,
      rgb(255, 0, 0) 100%
    );
  }

  .color-picker__alpha .color-picker__alpha-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }

  .color-picker__preview {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 2.25rem;
    height: 2.25rem;
    border: none;
    border-radius: var(--sl-border-radius-circle);
    background: none;
    margin-left: var(--sl-spacing-small);
    cursor: copy;
    forced-color-adjust: none;
  }

  .color-picker__preview:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);

    /* We use a custom property in lieu of currentColor because of https://bugs.webkit.org/show_bug.cgi?id=216780 */
    background-color: var(--preview-color);
  }

  .color-picker__preview:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .color-picker__preview-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 1px rgba(0, 0, 0, 0.125);
  }

  .color-picker__preview-color--copied {
    animation: pulse 0.75s;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--sl-color-primary-500);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  .color-picker__user-input {
    display: flex;
    padding: 0 var(--sl-spacing-small) var(--sl-spacing-small) var(--sl-spacing-small);
  }

  .color-picker__user-input sl-input {
    min-width: 0; /* fix input width in Safari */
    flex: 1 1 auto;
  }

  .color-picker__user-input sl-button-group {
    margin-left: var(--sl-spacing-small);
  }

  .color-picker__user-input sl-button {
    min-width: 3.25rem;
    max-width: 3.25rem;
    font-size: 1rem;
  }

  .color-picker__swatches {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    grid-gap: 0.5rem;
    justify-items: center;
    border-top: solid 1px var(--sl-color-neutral-200);
    padding: var(--sl-spacing-small);
    forced-color-adjust: none;
  }

  .color-picker__swatch {
    position: relative;
    width: var(--swatch-size);
    height: var(--swatch-size);
    border-radius: var(--sl-border-radius-small);
  }

  .color-picker__swatch .color-picker__swatch-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 1px rgba(0, 0, 0, 0.125);
    border-radius: inherit;
    cursor: pointer;
  }

  .color-picker__swatch:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .color-picker__transparent-bg {
    background-image: linear-gradient(45deg, var(--sl-color-neutral-300) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--sl-color-neutral-300) 75%),
      linear-gradient(45deg, transparent 75%, var(--sl-color-neutral-300) 75%),
      linear-gradient(45deg, var(--sl-color-neutral-300) 25%, transparent 25%);
    background-size: 10px 10px;
    background-position:
      0 0,
      0 0,
      -5px -5px,
      5px 5px;
  }

  .color-picker--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .color-picker--disabled .color-picker__grid,
  .color-picker--disabled .color-picker__grid-handle,
  .color-picker--disabled .color-picker__slider,
  .color-picker--disabled .color-picker__slider-handle,
  .color-picker--disabled .color-picker__preview,
  .color-picker--disabled .color-picker__swatch,
  .color-picker--disabled .color-picker__swatch-color {
    pointer-events: none;
  }

  /*
   * Color dropdown
   */

  .color-dropdown::part(panel) {
    max-height: none;
    background-color: var(--sl-panel-background-color);
    border: solid var(--sl-panel-border-width) var(--sl-panel-border-color);
    border-radius: var(--sl-border-radius-medium);
    overflow: visible;
  }

  .color-dropdown__trigger {
    display: inline-block;
    position: relative;
    background-color: transparent;
    border: none;
    cursor: pointer;
    forced-color-adjust: none;
  }

  .color-dropdown__trigger.color-dropdown__trigger--small {
    width: var(--sl-input-height-small);
    height: var(--sl-input-height-small);
    border-radius: var(--sl-border-radius-circle);
  }

  .color-dropdown__trigger.color-dropdown__trigger--medium {
    width: var(--sl-input-height-medium);
    height: var(--sl-input-height-medium);
    border-radius: var(--sl-border-radius-circle);
  }

  .color-dropdown__trigger.color-dropdown__trigger--large {
    width: var(--sl-input-height-large);
    height: var(--sl-input-height-large);
    border-radius: var(--sl-border-radius-circle);
  }

  .color-dropdown__trigger:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background-color: currentColor;
    box-shadow:
      inset 0 0 0 2px var(--sl-input-border-color),
      inset 0 0 0 4px var(--sl-color-neutral-0);
  }

  .color-dropdown__trigger--empty:before {
    background-color: transparent;
  }

  .color-dropdown__trigger:focus-visible {
    outline: none;
  }

  .color-dropdown__trigger:focus-visible:not(.color-dropdown__trigger--disabled) {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .color-dropdown__trigger.color-dropdown__trigger--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;function J(e,t,n){return(e=>Object.is(e,-0)?0:e)(e<t?t:e>n?n:e)}var ny=`important`,ry=` !`+ny,iy=ro(class extends io{constructor(e){if(super(e),e.type!==no.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce(((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`}),``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(ry);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?ny:``):n[e]=r}}return E}});function Y(e,t){var n,r;typeof(n=e)==`string`&&n.indexOf(`.`)!==-1&&parseFloat(n)===1&&(e=`100%`);let i=typeof(r=e)==`string`&&r.indexOf(`%`)!==-1;return e=t===360?e:Math.min(t,Math.max(0,parseFloat(e))),i&&(e=parseInt(String(e*t),10)/100),Math.abs(e-t)<1e-6?1:e=t===360?(e<0?e%t+t:e%t)/parseFloat(String(t)):e%t/parseFloat(String(t))}function ay(e){return Math.min(1,Math.max(0,e))}function oy(e){return e=parseFloat(e),(isNaN(e)||e<0||e>1)&&(e=1),e}function sy(e){return Number(e)<=1?`${Number(e)*100}%`:e}function cy(e){return e.length===1?`0`+e:String(e)}function ly(e,t,n){e=Y(e,255),t=Y(t,255),n=Y(n,255);let r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=0,s=(r+i)/2;if(r===i)a=o=0;else{let c=r-i;switch(o=s>.5?c/(2-r-i):c/(r+i),r){case e:a=(t-n)/c+(t<n?6:0);break;case t:a=(n-e)/c+2;break;case n:a=(e-t)/c+4}a/=6}return{h:a,s:o,l:s}}function uy(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*(6*n):n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function dy(e,t,n){e=Y(e,255),t=Y(t,255),n=Y(n,255);let r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=r-i,s=r===0?0:o/r;if(r===i)a=0;else{switch(r){case e:a=(t-n)/o+(t<n?6:0);break;case t:a=(n-e)/o+2;break;case n:a=(e-t)/o+4}a/=6}return{h:a,s,v:r}}function e2(e,t,n,r){let i=[cy(Math.round(e).toString(16)),cy(Math.round(t).toString(16)),cy(Math.round(n).toString(16))];return r&&i[0].startsWith(i[0].charAt(1))&&i[1].startsWith(i[1].charAt(1))&&i[2].startsWith(i[2].charAt(1))?i[0].charAt(0)+i[1].charAt(0)+i[2].charAt(0):i.join(``)}function t2(e,t,n){let r=1-e/255,i=1-t/255,a=1-n/255,o=Math.min(r,i,a);return o===1?a=i=r=0:(r=(r-o)/(1-o)*100,i=(i-o)/(1-o)*100,a=(a-o)/(1-o)*100),o*=100,{c:Math.round(r),m:Math.round(i),y:Math.round(a),k:Math.round(o)}}function n2(e){return X(e)/255}function X(e){return parseInt(e,16)}var r2={aliceblue:`#f0f8ff`,antiquewhite:`#faebd7`,aqua:`#00ffff`,aquamarine:`#7fffd4`,azure:`#f0ffff`,beige:`#f5f5dc`,bisque:`#ffe4c4`,black:`#000000`,blanchedalmond:`#ffebcd`,blue:`#0000ff`,blueviolet:`#8a2be2`,brown:`#a52a2a`,burlywood:`#deb887`,cadetblue:`#5f9ea0`,chartreuse:`#7fff00`,chocolate:`#d2691e`,coral:`#ff7f50`,cornflowerblue:`#6495ed`,cornsilk:`#fff8dc`,crimson:`#dc143c`,cyan:`#00ffff`,darkblue:`#00008b`,darkcyan:`#008b8b`,darkgoldenrod:`#b8860b`,darkgray:`#a9a9a9`,darkgreen:`#006400`,darkgrey:`#a9a9a9`,darkkhaki:`#bdb76b`,darkmagenta:`#8b008b`,darkolivegreen:`#556b2f`,darkorange:`#ff8c00`,darkorchid:`#9932cc`,darkred:`#8b0000`,darksalmon:`#e9967a`,darkseagreen:`#8fbc8f`,darkslateblue:`#483d8b`,darkslategray:`#2f4f4f`,darkslategrey:`#2f4f4f`,darkturquoise:`#00ced1`,darkviolet:`#9400d3`,deeppink:`#ff1493`,deepskyblue:`#00bfff`,dimgray:`#696969`,dimgrey:`#696969`,dodgerblue:`#1e90ff`,firebrick:`#b22222`,floralwhite:`#fffaf0`,forestgreen:`#228b22`,fuchsia:`#ff00ff`,gainsboro:`#dcdcdc`,ghostwhite:`#f8f8ff`,goldenrod:`#daa520`,gold:`#ffd700`,gray:`#808080`,green:`#008000`,greenyellow:`#adff2f`,grey:`#808080`,honeydew:`#f0fff0`,hotpink:`#ff69b4`,indianred:`#cd5c5c`,indigo:`#4b0082`,ivory:`#fffff0`,khaki:`#f0e68c`,lavenderblush:`#fff0f5`,lavender:`#e6e6fa`,lawngreen:`#7cfc00`,lemonchiffon:`#fffacd`,lightblue:`#add8e6`,lightcoral:`#f08080`,lightcyan:`#e0ffff`,lightgoldenrodyellow:`#fafad2`,lightgray:`#d3d3d3`,lightgreen:`#90ee90`,lightgrey:`#d3d3d3`,lightpink:`#ffb6c1`,lightsalmon:`#ffa07a`,lightseagreen:`#20b2aa`,lightskyblue:`#87cefa`,lightslategray:`#778899`,lightslategrey:`#778899`,lightsteelblue:`#b0c4de`,lightyellow:`#ffffe0`,lime:`#00ff00`,limegreen:`#32cd32`,linen:`#faf0e6`,magenta:`#ff00ff`,maroon:`#800000`,mediumaquamarine:`#66cdaa`,mediumblue:`#0000cd`,mediumorchid:`#ba55d3`,mediumpurple:`#9370db`,mediumseagreen:`#3cb371`,mediumslateblue:`#7b68ee`,mediumspringgreen:`#00fa9a`,mediumturquoise:`#48d1cc`,mediumvioletred:`#c71585`,midnightblue:`#191970`,mintcream:`#f5fffa`,mistyrose:`#ffe4e1`,moccasin:`#ffe4b5`,navajowhite:`#ffdead`,navy:`#000080`,oldlace:`#fdf5e6`,olive:`#808000`,olivedrab:`#6b8e23`,orange:`#ffa500`,orangered:`#ff4500`,orchid:`#da70d6`,palegoldenrod:`#eee8aa`,palegreen:`#98fb98`,paleturquoise:`#afeeee`,palevioletred:`#db7093`,papayawhip:`#ffefd5`,peachpuff:`#ffdab9`,peru:`#cd853f`,pink:`#ffc0cb`,plum:`#dda0dd`,powderblue:`#b0e0e6`,purple:`#800080`,rebeccapurple:`#663399`,red:`#ff0000`,rosybrown:`#bc8f8f`,royalblue:`#4169e1`,saddlebrown:`#8b4513`,salmon:`#fa8072`,sandybrown:`#f4a460`,seagreen:`#2e8b57`,seashell:`#fff5ee`,sienna:`#a0522d`,silver:`#c0c0c0`,skyblue:`#87ceeb`,slateblue:`#6a5acd`,slategray:`#708090`,slategrey:`#708090`,snow:`#fffafa`,springgreen:`#00ff7f`,steelblue:`#4682b4`,tan:`#d2b48c`,teal:`#008080`,thistle:`#d8bfd8`,tomato:`#ff6347`,turquoise:`#40e0d0`,violet:`#ee82ee`,wheat:`#f5deb3`,white:`#ffffff`,whitesmoke:`#f5f5f5`,yellow:`#ffff00`,yellowgreen:`#9acd32`},i2=`(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,a2=`[\\s|\\(]+(`+i2+`)[,|\\s]+(`+i2+`)[,|\\s]+(`+i2+`)\\s*\\)?`,o2=`[\\s|\\(]+(`+i2+`)[,|\\s]+(`+i2+`)[,|\\s]+(`+i2+`)[,|\\s]+(`+i2+`)\\s*\\)?`,Z={CSS_UNIT:new RegExp(i2),rgb:RegExp(`rgb`+a2),rgba:RegExp(`rgba`+o2),hsl:RegExp(`hsl`+a2),hsla:RegExp(`hsla`+o2),hsv:RegExp(`hsv`+a2),hsva:RegExp(`hsva`+o2),cmyk:RegExp(`cmyk`+o2),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/};function Q(e){return typeof e==`number`?!Number.isNaN(e):Z.CSS_UNIT.test(e)}var s2=class e{constructor(t=``,n={}){var r;if(t instanceof e)return t;typeof t==`number`&&(t=(r=t,{r:r>>16,g:(r&65280)>>8,b:r&255})),this.originalInput=t;let i=function(e){let t={r:0,g:0,b:0},n=1,r=null,i=null,a=null,o=!1,s=!1;return typeof e==`string`&&(e=function(e){if((e=e.trim().toLowerCase()).length===0)return!1;let t=!1;if(r2[e])e=r2[e],t=!0;else if(e===`transparent`)return{r:0,g:0,b:0,a:0,format:`name`};let n=Z.rgb.exec(e);return n?{r:n[1],g:n[2],b:n[3]}:(n=Z.rgba.exec(e))?{r:n[1],g:n[2],b:n[3],a:n[4]}:(n=Z.hsl.exec(e))?{h:n[1],s:n[2],l:n[3]}:(n=Z.hsla.exec(e))?{h:n[1],s:n[2],l:n[3],a:n[4]}:(n=Z.hsv.exec(e))?{h:n[1],s:n[2],v:n[3]}:(n=Z.hsva.exec(e))?{h:n[1],s:n[2],v:n[3],a:n[4]}:(n=Z.cmyk.exec(e))?{c:n[1],m:n[2],y:n[3],k:n[4]}:(n=Z.hex8.exec(e))?{r:X(n[1]),g:X(n[2]),b:X(n[3]),a:n2(n[4]),format:t?`name`:`hex8`}:(n=Z.hex6.exec(e))?{r:X(n[1]),g:X(n[2]),b:X(n[3]),format:t?`name`:`hex`}:(n=Z.hex4.exec(e))?{r:X(n[1]+n[1]),g:X(n[2]+n[2]),b:X(n[3]+n[3]),a:n2(n[4]+n[4]),format:t?`name`:`hex8`}:(n=Z.hex3.exec(e))?{r:X(n[1]+n[1]),g:X(n[2]+n[2]),b:X(n[3]+n[3]),format:t?`name`:`hex`}:!1}(e)),typeof e==`object`&&(Q(e.r)&&Q(e.g)&&Q(e.b)?(t=function(e,t,n){return{r:Y(e,255)*255,g:Y(t,255)*255,b:Y(n,255)*255}}(e.r,e.g,e.b),o=!0,s=String(e.r).substr(-1)===`%`?`prgb`:`rgb`):Q(e.h)&&Q(e.s)&&Q(e.v)?(r=sy(e.s),i=sy(e.v),t=function(e,t,n){e=Y(e,360)*6,t=Y(t,100),n=Y(n,100);let r=Math.floor(e),i=e-r,a=n*(1-t),o=n*(1-i*t),s=n*(1-(1-i)*t),c=r%6,l=[n,o,a,a,s,n][c],u=[s,n,n,o,a,a][c],d=[a,a,s,n,n,o][c];return{r:l*255,g:u*255,b:d*255}}(e.h,r,i),o=!0,s=`hsv`):Q(e.h)&&Q(e.s)&&Q(e.l)?(r=sy(e.s),a=sy(e.l),t=function(e,t,n){let r,i,a;if(e=Y(e,360),t=Y(t,100),n=Y(n,100),t===0)r=a=i=n;else{let o=n<.5?n*(1+t):n+t-n*t,s=2*n-o;r=uy(s,o,e+1/3),i=uy(s,o,e),a=uy(s,o,e-1/3)}return{r:r*255,g:i*255,b:a*255}}(e.h,r,a),o=!0,s=`hsl`):Q(e.c)&&Q(e.m)&&Q(e.y)&&Q(e.k)&&(t=function(e,t,n,r){let i=e/100,a=t/100,o=n/100,s=r/100;return{r:255*(1-i)*(1-s),g:255*(1-a)*(1-s),b:255*(1-o)*(1-s)}}(e.c,e.m,e.y,e.k),o=!0,s=`cmyk`),Object.prototype.hasOwnProperty.call(e,`a`)&&(n=e.a)),n=oy(n),{ok:o,format:e.format||s,r:Math.min(255,Math.max(t.r,0)),g:Math.min(255,Math.max(t.g,0)),b:Math.min(255,Math.max(t.b,0)),a:n}}(t);this.originalInput=t,this.r=i.r,this.g=i.g,this.b=i.b,this.a=i.a,this.roundA=Math.round(100*this.a)/100,this.format=n.format??i.format,this.gradientType=n.gradientType,this.r<1&&(this.r=Math.round(this.r)),this.g<1&&(this.g=Math.round(this.g)),this.b<1&&(this.b=Math.round(this.b)),this.isValid=i.ok}isDark(){return this.getBrightness()<128}isLight(){return!this.isDark()}getBrightness(){let e=this.toRgb();return(e.r*299+e.g*587+e.b*114)/1e3}getLuminance(){let e=this.toRgb(),t,n,r,i=e.r/255,a=e.g/255,o=e.b/255;return t=i<=.03928?i/12.92:((i+.055)/1.055)**2.4,n=a<=.03928?a/12.92:((a+.055)/1.055)**2.4,r=o<=.03928?o/12.92:((o+.055)/1.055)**2.4,.2126*t+.7152*n+.0722*r}getAlpha(){return this.a}setAlpha(e){return this.a=oy(e),this.roundA=Math.round(100*this.a)/100,this}isMonochrome(){let{s:e}=this.toHsl();return e===0}toHsv(){let e=dy(this.r,this.g,this.b);return{h:e.h*360,s:e.s,v:e.v,a:this.a}}toHsvString(){let e=dy(this.r,this.g,this.b),t=Math.round(e.h*360),n=Math.round(e.s*100),r=Math.round(e.v*100);return this.a===1?`hsv(${t}, ${n}%, ${r}%)`:`hsva(${t}, ${n}%, ${r}%, ${this.roundA})`}toHsl(){let e=ly(this.r,this.g,this.b);return{h:e.h*360,s:e.s,l:e.l,a:this.a}}toHslString(){let e=ly(this.r,this.g,this.b),t=Math.round(e.h*360),n=Math.round(e.s*100),r=Math.round(e.l*100);return this.a===1?`hsl(${t}, ${n}%, ${r}%)`:`hsla(${t}, ${n}%, ${r}%, ${this.roundA})`}toHex(e=!1){return e2(this.r,this.g,this.b,e)}toHexString(e=!1){return`#`+this.toHex(e)}toHex8(e=!1){return function(e,t,n,r,i){let a=[cy(Math.round(e).toString(16)),cy(Math.round(t).toString(16)),cy(Math.round(n).toString(16)),cy(function(e){return Math.round(parseFloat(e)*255).toString(16)}(r))];return i&&a[0].startsWith(a[0].charAt(1))&&a[1].startsWith(a[1].charAt(1))&&a[2].startsWith(a[2].charAt(1))&&a[3].startsWith(a[3].charAt(1))?a[0].charAt(0)+a[1].charAt(0)+a[2].charAt(0)+a[3].charAt(0):a.join(``)}(this.r,this.g,this.b,this.a,e)}toHex8String(e=!1){return`#`+this.toHex8(e)}toHexShortString(e=!1){return this.a===1?this.toHexString(e):this.toHex8String(e)}toRgb(){return{r:Math.round(this.r),g:Math.round(this.g),b:Math.round(this.b),a:this.a}}toRgbString(){let e=Math.round(this.r),t=Math.round(this.g),n=Math.round(this.b);return this.a===1?`rgb(${e}, ${t}, ${n})`:`rgba(${e}, ${t}, ${n}, ${this.roundA})`}toPercentageRgb(){let e=e=>`${Math.round(Y(e,255)*100)}%`;return{r:e(this.r),g:e(this.g),b:e(this.b),a:this.a}}toPercentageRgbString(){let e=e=>Math.round(Y(e,255)*100);return this.a===1?`rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)`:`rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`}toCmyk(){return{...t2(this.r,this.g,this.b)}}toCmykString(){let{c:e,m:t,y:n,k:r}=t2(this.r,this.g,this.b);return`cmyk(${e}, ${t}, ${n}, ${r})`}toName(){if(this.a===0)return`transparent`;if(this.a<1)return!1;let e=`#`+e2(this.r,this.g,this.b,!1);for(let[t,n]of Object.entries(r2))if(e===n)return t;return!1}toString(e){let t=!!e;e??=this.format;let n=!1,r=this.a<1&&this.a>=0;return!t&&r&&(e.startsWith(`hex`)||e===`name`)?e===`name`&&this.a===0?this.toName():this.toRgbString():(e===`rgb`&&(n=this.toRgbString()),e===`prgb`&&(n=this.toPercentageRgbString()),(e===`hex`||e===`hex6`)&&(n=this.toHexString()),e===`hex3`&&(n=this.toHexString(!0)),e===`hex4`&&(n=this.toHex8String(!0)),e===`hex8`&&(n=this.toHex8String()),e===`name`&&(n=this.toName()),e===`hsl`&&(n=this.toHslString()),e===`hsv`&&(n=this.toHsvString()),e===`cmyk`&&(n=this.toCmykString()),n||this.toHexString())}toNumber(){return(Math.round(this.r)<<16)+(Math.round(this.g)<<8)+Math.round(this.b)}clone(){return new e(this.toString())}lighten(t=10){let n=this.toHsl();return n.l+=t/100,n.l=ay(n.l),new e(n)}brighten(t=10){let n=this.toRgb();return n.r=Math.max(0,Math.min(255,n.r-Math.round(255*-(t/100)))),n.g=Math.max(0,Math.min(255,n.g-Math.round(255*-(t/100)))),n.b=Math.max(0,Math.min(255,n.b-Math.round(255*-(t/100)))),new e(n)}darken(t=10){let n=this.toHsl();return n.l-=t/100,n.l=ay(n.l),new e(n)}tint(e=10){return this.mix(`white`,e)}shade(e=10){return this.mix(`black`,e)}desaturate(t=10){let n=this.toHsl();return n.s-=t/100,n.s=ay(n.s),new e(n)}saturate(t=10){let n=this.toHsl();return n.s+=t/100,n.s=ay(n.s),new e(n)}greyscale(){return this.desaturate(100)}spin(t){let n=this.toHsl(),r=(n.h+t)%360;return n.h=r<0?360+r:r,new e(n)}mix(t,n=50){let r=this.toRgb(),i=new e(t).toRgb(),a=n/100,o={r:(i.r-r.r)*a+r.r,g:(i.g-r.g)*a+r.g,b:(i.b-r.b)*a+r.b,a:(i.a-r.a)*a+r.a};return new e(o)}analogous(t=6,n=30){let r=this.toHsl(),i=360/n,a=[this];for(r.h=(r.h-(i*t>>1)+720)%360;--t;)r.h=(r.h+i)%360,a.push(new e(r));return a}complement(){let t=this.toHsl();return t.h=(t.h+180)%360,new e(t)}monochromatic(t=6){let n=this.toHsv(),{h:r}=n,{s:i}=n,{v:a}=n,o=[],s=1/t;for(;t--;)o.push(new e({h:r,s:i,v:a})),a=(a+s)%1;return o}splitcomplement(){let t=this.toHsl(),{h:n}=t;return[this,new e({h:(n+72)%360,s:t.s,l:t.l}),new e({h:(n+216)%360,s:t.s,l:t.l})]}onBackground(t){let n=this.toRgb(),r=new e(t).toRgb(),i=n.a+r.a*(1-n.a);return new e({r:(n.r*n.a+r.r*r.a*(1-n.a))/i,g:(n.g*n.a+r.g*r.a*(1-n.a))/i,b:(n.b*n.a+r.b*r.a*(1-n.a))/i,a:i})}triad(){return this.polyad(3)}tetrad(){return this.polyad(4)}polyad(t){let n=this.toHsl(),{h:r}=n,i=[this],a=360/t;for(let o=1;o<t;o++)i.push(new e({h:(r+o*a)%360,s:n.s,l:n.l}));return i}equals(t){let n=new e(t);return this.format===`cmyk`||n.format===`cmyk`?this.toCmykString()===n.toCmykString():this.toRgbString()===n.toRgbString()}},c2=`EyeDropper`in window,$=class extends N{constructor(){super(),this.formControlController=new lu(this),this.isSafeValue=!1,this.localize=new eu(this),this.hasFocus=!1,this.isDraggingGridHandle=!1,this.isEmpty=!1,this.inputValue=``,this.hue=0,this.saturation=100,this.brightness=100,this.alpha=100,this.value=``,this.defaultValue=``,this.label=``,this.format=`hex`,this.inline=!1,this.size=`medium`,this.noFormatToggle=!1,this.name=``,this.disabled=!1,this.hoist=!1,this.opacity=!1,this.uppercase=!1,this.swatches=``,this.form=``,this.required=!1,this.handleFocusIn=()=>{this.hasFocus=!0,this.emit(`sl-focus`)},this.handleFocusOut=()=>{this.hasFocus=!1,this.emit(`sl-blur`)},this.addEventListener(`focusin`,this.handleFocusIn),this.addEventListener(`focusout`,this.handleFocusOut)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.input.updateComplete.then(()=>{this.formControlController.updateValidity()})}handleCopy(){this.input.select(),document.execCommand(`copy`),this.previewButton.focus(),this.previewButton.classList.add(`color-picker__preview-color--copied`),this.previewButton.addEventListener(`animationend`,()=>{this.previewButton.classList.remove(`color-picker__preview-color--copied`)})}handleFormatToggle(){let e=[`hex`,`rgb`,`hsl`,`hsv`],t=(e.indexOf(this.format)+1)%e.length;this.format=e[t],this.setColor(this.value),this.emit(`sl-change`),this.emit(`sl-input`)}handleAlphaDrag(e){let t=this.shadowRoot.querySelector(`.color-picker__slider.color-picker__alpha`),n=t.querySelector(`.color-picker__slider-handle`),{width:r}=t.getBoundingClientRect(),i=this.value,a=this.value;n.focus(),e.preventDefault(),um(t,{onMove:e=>{this.alpha=J(e/r*100,0,100),this.syncValues(),this.value!==a&&(a=this.value,this.emit(`sl-input`))},onStop:()=>{this.value!==i&&(i=this.value,this.emit(`sl-change`))},initialEvent:e})}handleHueDrag(e){let t=this.shadowRoot.querySelector(`.color-picker__slider.color-picker__hue`),n=t.querySelector(`.color-picker__slider-handle`),{width:r}=t.getBoundingClientRect(),i=this.value,a=this.value;n.focus(),e.preventDefault(),um(t,{onMove:e=>{this.hue=J(e/r*360,0,360),this.syncValues(),this.value!==a&&(a=this.value,this.emit(`sl-input`))},onStop:()=>{this.value!==i&&(i=this.value,this.emit(`sl-change`))},initialEvent:e})}handleGridDrag(e){let t=this.shadowRoot.querySelector(`.color-picker__grid`),n=t.querySelector(`.color-picker__grid-handle`),{width:r,height:i}=t.getBoundingClientRect(),a=this.value,o=this.value;n.focus(),e.preventDefault(),this.isDraggingGridHandle=!0,um(t,{onMove:(e,t)=>{this.saturation=J(e/r*100,0,100),this.brightness=J(100-t/i*100,0,100),this.syncValues(),this.value!==o&&(o=this.value,this.emit(`sl-input`))},onStop:()=>{this.isDraggingGridHandle=!1,this.value!==a&&(a=this.value,this.emit(`sl-change`))},initialEvent:e})}handleAlphaKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.alpha=J(this.alpha-t,0,100),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.alpha=J(this.alpha+t,0,100),this.syncValues()),e.key===`Home`&&(e.preventDefault(),this.alpha=0,this.syncValues()),e.key===`End`&&(e.preventDefault(),this.alpha=100,this.syncValues()),this.value!==n&&(this.emit(`sl-change`),this.emit(`sl-input`))}handleHueKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.hue=J(this.hue-t,0,360),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.hue=J(this.hue+t,0,360),this.syncValues()),e.key===`Home`&&(e.preventDefault(),this.hue=0,this.syncValues()),e.key===`End`&&(e.preventDefault(),this.hue=360,this.syncValues()),this.value!==n&&(this.emit(`sl-change`),this.emit(`sl-input`))}handleGridKeyDown(e){let t=e.shiftKey?10:1,n=this.value;e.key===`ArrowLeft`&&(e.preventDefault(),this.saturation=J(this.saturation-t,0,100),this.syncValues()),e.key===`ArrowRight`&&(e.preventDefault(),this.saturation=J(this.saturation+t,0,100),this.syncValues()),e.key===`ArrowUp`&&(e.preventDefault(),this.brightness=J(this.brightness+t,0,100),this.syncValues()),e.key===`ArrowDown`&&(e.preventDefault(),this.brightness=J(this.brightness-t,0,100),this.syncValues()),this.value!==n&&(this.emit(`sl-change`),this.emit(`sl-input`))}handleInputChange(e){let t=e.target,n=this.value;e.stopPropagation(),this.input.value?(this.setColor(t.value),t.value=this.value):this.value=``,this.value!==n&&(this.emit(`sl-change`),this.emit(`sl-input`))}handleInputInput(e){this.formControlController.updateValidity(),e.stopPropagation()}handleInputKeyDown(e){if(e.key===`Enter`){let e=this.value;this.input.value?(this.setColor(this.input.value),this.input.value=this.value,this.value!==e&&(this.emit(`sl-change`),this.emit(`sl-input`)),setTimeout(()=>this.input.select())):this.hue=0}}handleInputInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleTouchMove(e){e.preventDefault()}parseColor(e){let t=new s2(e);if(!t.isValid)return null;let n=t.toHsl(),r={h:n.h,s:n.s*100,l:n.l*100,a:n.a},i=t.toRgb(),a=t.toHexString(),o=t.toHex8String(),s=t.toHsv(),c={h:s.h,s:s.s*100,v:s.v*100,a:s.a};return{hsl:{h:r.h,s:r.s,l:r.l,string:this.setLetterCase(`hsl(${Math.round(r.h)}, ${Math.round(r.s)}%, ${Math.round(r.l)}%)`)},hsla:{h:r.h,s:r.s,l:r.l,a:r.a,string:this.setLetterCase(`hsla(${Math.round(r.h)}, ${Math.round(r.s)}%, ${Math.round(r.l)}%, ${r.a.toFixed(2).toString()})`)},hsv:{h:c.h,s:c.s,v:c.v,string:this.setLetterCase(`hsv(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.v)}%)`)},hsva:{h:c.h,s:c.s,v:c.v,a:c.a,string:this.setLetterCase(`hsva(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.v)}%, ${c.a.toFixed(2).toString()})`)},rgb:{r:i.r,g:i.g,b:i.b,string:this.setLetterCase(`rgb(${Math.round(i.r)}, ${Math.round(i.g)}, ${Math.round(i.b)})`)},rgba:{r:i.r,g:i.g,b:i.b,a:i.a,string:this.setLetterCase(`rgba(${Math.round(i.r)}, ${Math.round(i.g)}, ${Math.round(i.b)}, ${i.a.toFixed(2).toString()})`)},hex:this.setLetterCase(a),hexa:this.setLetterCase(o)}}setColor(e){let t=this.parseColor(e);return t!==null&&(this.hue=t.hsva.h,this.saturation=t.hsva.s,this.brightness=t.hsva.v,this.alpha=this.opacity?t.hsva.a*100:100,this.syncValues(),!0)}setLetterCase(e){return typeof e==`string`?this.uppercase?e.toUpperCase():e.toLowerCase():``}async syncValues(){let e=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);e!==null&&(this.inputValue=this.format===`hsl`?this.opacity?e.hsla.string:e.hsl.string:this.format===`rgb`?this.opacity?e.rgba.string:e.rgb.string:this.format===`hsv`?this.opacity?e.hsva.string:e.hsv.string:this.opacity?e.hexa:e.hex,this.isSafeValue=!0,this.value=this.inputValue,await this.updateComplete,this.isSafeValue=!1)}handleAfterHide(){this.previewButton.classList.remove(`color-picker__preview-color--copied`)}handleEyeDropper(){c2&&new EyeDropper().open().then(e=>{let t=this.value;this.setColor(e.sRGBHex),this.value!==t&&(this.emit(`sl-change`),this.emit(`sl-input`))}).catch(()=>{})}selectSwatch(e){let t=this.value;this.disabled||(this.setColor(e),this.value!==t&&(this.emit(`sl-change`),this.emit(`sl-input`)))}getHexString(e,t,n,r=100){let i=new s2(`hsva(${e}, ${t}%, ${n}%, ${r/100})`);return i.isValid?i.toHex8String():``}stopNestedEventPropagation(e){e.stopImmediatePropagation()}handleFormatChange(){this.syncValues()}handleOpacityChange(){this.alpha=100}handleValueChange(e,t){if(this.isEmpty=!t,t||(this.hue=0,this.saturation=0,this.brightness=100,this.alpha=100),!this.isSafeValue){let n=this.parseColor(t);n===null?this.inputValue=e??``:(this.inputValue=this.value,this.hue=n.hsva.h,this.saturation=n.hsva.s,this.brightness=n.hsva.v,this.alpha=n.hsva.a*100,this.syncValues())}}focus(e){this.inline?this.base.focus(e):this.trigger.focus(e)}blur(){let e=this.inline?this.base:this.trigger;this.hasFocus&&(e.focus({preventScroll:!0}),e.blur()),this.dropdown?.open&&this.dropdown.hide()}getFormattedValue(e=`hex`){let t=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);if(t===null)return``;switch(e){case`hex`:return t.hex;case`hexa`:return t.hexa;case`rgb`:return t.rgb.string;case`rgba`:return t.rgba.string;case`hsl`:return t.hsl.string;case`hsla`:return t.hsla.string;case`hsv`:return t.hsv.string;case`hsva`:return t.hsva.string;default:return``}}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.inline&&!this.validity.valid?(this.dropdown.show(),this.addEventListener(`sl-after-show`,()=>this.input.reportValidity(),{once:!0}),this.disabled||this.formControlController.emitInvalidEvent(),!1):this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){let e=this.saturation,t=100-this.brightness,n=Array.isArray(this.swatches)?this.swatches:this.swatches.split(`;`).filter(e=>e.trim()!==``),r=T`
      <div
        part="base"
        class=${P({"color-picker":!0,"color-picker--inline":this.inline,"color-picker--disabled":this.disabled,"color-picker--focused":this.hasFocus})}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-labelledby="label"
        tabindex=${this.inline?`0`:`-1`}
      >
        ${this.inline?T`
              <sl-visually-hidden id="label">
                <slot name="label">${this.label}</slot>
              </sl-visually-hidden>
            `:null}

        <div
          part="grid"
          class="color-picker__grid"
          style=${iy({backgroundColor:this.getHexString(this.hue,100,100)})}
          @pointerdown=${this.handleGridDrag}
          @touchmove=${this.handleTouchMove}
        >
          <span
            part="grid-handle"
            class=${P({"color-picker__grid-handle":!0,"color-picker__grid-handle--dragging":this.isDraggingGridHandle})}
            style=${iy({top:`${t}%`,left:`${e}%`,backgroundColor:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            role="application"
            aria-label="HSV"
            tabindex=${L(this.disabled?void 0:`0`)}
            @keydown=${this.handleGridKeyDown}
          ></span>
        </div>

        <div class="color-picker__controls">
          <div class="color-picker__sliders">
            <div
              part="slider hue-slider"
              class="color-picker__hue color-picker__slider"
              @pointerdown=${this.handleHueDrag}
              @touchmove=${this.handleTouchMove}
            >
              <span
                part="slider-handle hue-slider-handle"
                class="color-picker__slider-handle"
                style=${iy({left:`${this.hue===0?0:100/(360/this.hue)}%`})}
                role="slider"
                aria-label="hue"
                aria-orientation="horizontal"
                aria-valuemin="0"
                aria-valuemax="360"
                aria-valuenow=${`${Math.round(this.hue)}`}
                tabindex=${L(this.disabled?void 0:`0`)}
                @keydown=${this.handleHueKeyDown}
              ></span>
            </div>

            ${this.opacity?T`
                  <div
                    part="slider opacity-slider"
                    class="color-picker__alpha color-picker__slider color-picker__transparent-bg"
                    @pointerdown="${this.handleAlphaDrag}"
                    @touchmove=${this.handleTouchMove}
                  >
                    <div
                      class="color-picker__alpha-gradient"
                      style=${iy({backgroundImage:`linear-gradient(
                          to right,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,0)} 0%,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,100)} 100%
                        )`})}
                    ></div>
                    <span
                      part="slider-handle opacity-slider-handle"
                      class="color-picker__slider-handle"
                      style=${iy({left:`${this.alpha}%`})}
                      role="slider"
                      aria-label="alpha"
                      aria-orientation="horizontal"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${Math.round(this.alpha)}
                      tabindex=${L(this.disabled?void 0:`0`)}
                      @keydown=${this.handleAlphaKeyDown}
                    ></span>
                  </div>
                `:``}
          </div>

          <button
            type="button"
            part="preview"
            class="color-picker__preview color-picker__transparent-bg"
            aria-label=${this.localize.term(`copy`)}
            style=${iy({"--preview-color":this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            @click=${this.handleCopy}
          ></button>
        </div>

        <div class="color-picker__user-input" aria-live="polite">
          <sl-input
            part="input"
            type="text"
            name=${this.name}
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            value=${this.isEmpty?``:this.inputValue}
            ?required=${this.required}
            ?disabled=${this.disabled}
            aria-label=${this.localize.term(`currentValue`)}
            @keydown=${this.handleInputKeyDown}
            @sl-change=${this.handleInputChange}
            @sl-input=${this.handleInputInput}
            @sl-invalid=${this.handleInputInvalid}
            @sl-blur=${this.stopNestedEventPropagation}
            @sl-focus=${this.stopNestedEventPropagation}
          ></sl-input>

          <sl-button-group>
            ${this.noFormatToggle?``:T`
                  <sl-button
                    part="format-button"
                    aria-label=${this.localize.term(`toggleColorFormat`)}
                    exportparts="
                      base:format-button__base,
                      prefix:format-button__prefix,
                      label:format-button__label,
                      suffix:format-button__suffix,
                      caret:format-button__caret
                    "
                    @click=${this.handleFormatToggle}
                    @sl-blur=${this.stopNestedEventPropagation}
                    @sl-focus=${this.stopNestedEventPropagation}
                  >
                    ${this.setLetterCase(this.format)}
                  </sl-button>
                `}
            ${c2?T`
                  <sl-button
                    part="eye-dropper-button"
                    exportparts="
                      base:eye-dropper-button__base,
                      prefix:eye-dropper-button__prefix,
                      label:eye-dropper-button__label,
                      suffix:eye-dropper-button__suffix,
                      caret:eye-dropper-button__caret
                    "
                    @click=${this.handleEyeDropper}
                    @sl-blur=${this.stopNestedEventPropagation}
                    @sl-focus=${this.stopNestedEventPropagation}
                  >
                    <sl-icon
                      library="system"
                      name="eyedropper"
                      label=${this.localize.term(`selectAColorFromTheScreen`)}
                    ></sl-icon>
                  </sl-button>
                `:``}
          </sl-button-group>
        </div>

        ${n.length>0?T`
              <div part="swatches" class="color-picker__swatches">
                ${n.map(e=>{let t=this.parseColor(e);return t?T`
                    <div
                      part="swatch"
                      class="color-picker__swatch color-picker__transparent-bg"
                      tabindex=${L(this.disabled?void 0:`0`)}
                      role="button"
                      aria-label=${e}
                      @click=${()=>this.selectSwatch(e)}
                      @keydown=${e=>!this.disabled&&e.key===`Enter`&&this.setColor(t.hexa)}
                    >
                      <div
                        class="color-picker__swatch-color"
                        style=${iy({backgroundColor:t.hexa})}
                      ></div>
                    </div>
                  `:(console.error(`Unable to parse swatch color: "${e}"`,this),``)})}
              </div>
            `:``}
      </div>
    `;return this.inline?r:T`
      <sl-dropdown
        class="color-dropdown"
        aria-disabled=${this.disabled?`true`:`false`}
        .containingElement=${this}
        ?disabled=${this.disabled}
        ?hoist=${this.hoist}
        @sl-after-hide=${this.handleAfterHide}
      >
        <button
          part="trigger"
          slot="trigger"
          class=${P({"color-dropdown__trigger":!0,"color-dropdown__trigger--disabled":this.disabled,"color-dropdown__trigger--small":this.size===`small`,"color-dropdown__trigger--medium":this.size===`medium`,"color-dropdown__trigger--large":this.size===`large`,"color-dropdown__trigger--empty":this.isEmpty,"color-dropdown__trigger--focused":this.hasFocus,"color-picker__transparent-bg":!0})}
          style=${iy({color:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
          type="button"
        >
          <sl-visually-hidden>
            <slot name="label">${this.label}</slot>
          </sl-visually-hidden>
        </button>
        ${r}
      </sl-dropdown>
    `}};$.styles=[O,ty],$.dependencies={"sl-button-group":lf,"sl-button":B,"sl-dropdown":q,"sl-icon":I,"sl-input":U,"sl-visually-hidden":lm},k([M(`[part~="base"]`)],$.prototype,`base`,2),k([M(`[part~="input"]`)],$.prototype,`input`,2),k([M(`.color-dropdown`)],$.prototype,`dropdown`,2),k([M(`[part~="preview"]`)],$.prototype,`previewButton`,2),k([M(`[part~="trigger"]`)],$.prototype,`trigger`,2),k([j()],$.prototype,`hasFocus`,2),k([j()],$.prototype,`isDraggingGridHandle`,2),k([j()],$.prototype,`isEmpty`,2),k([j()],$.prototype,`inputValue`,2),k([j()],$.prototype,`hue`,2),k([j()],$.prototype,`saturation`,2),k([j()],$.prototype,`brightness`,2),k([j()],$.prototype,`alpha`,2),k([A()],$.prototype,`value`,2),k([rd()],$.prototype,`defaultValue`,2),k([A()],$.prototype,`label`,2),k([A()],$.prototype,`format`,2),k([A({type:Boolean,reflect:!0})],$.prototype,`inline`,2),k([A({reflect:!0})],$.prototype,`size`,2),k([A({attribute:`no-format-toggle`,type:Boolean})],$.prototype,`noFormatToggle`,2),k([A()],$.prototype,`name`,2),k([A({type:Boolean,reflect:!0})],$.prototype,`disabled`,2),k([A({type:Boolean})],$.prototype,`hoist`,2),k([A({type:Boolean})],$.prototype,`opacity`,2),k([A({type:Boolean})],$.prototype,`uppercase`,2),k([A()],$.prototype,`swatches`,2),k([A({reflect:!0})],$.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],$.prototype,`required`,2),k([function(e){return(t,n)=>{let r=typeof t==`function`?t:t[n];Object.assign(r,e)}}({passive:!1})],$.prototype,`handleTouchMove`,1),k([F(`format`,{waitUntilFirstUpdate:!0})],$.prototype,`handleFormatChange`,1),k([F(`opacity`,{waitUntilFirstUpdate:!0})],$.prototype,`handleOpacityChange`,1),k([F(`value`)],$.prototype,`handleValueChange`,1),$.define(`sl-color-picker`);var l2=[`#008080`,`#2563eb`,`#7c3aed`,`#db2777`,`#dc2626`,`#ea580c`,`#ca8a04`,`#16a34a`],u2=class extends rr{static styles=o`
        .root {
            position: fixed;
            inset: var(--top, 0) 0 0 0;
            z-index: 30;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 24px 16px;
            background: var(--app-bg);
            color: white;
            display: flex;
            justify-content: center;
        }

        .content {
            width: 100%;
            max-width: 420px;
            display: flex;
            flex-direction: column;
            gap: 32px;
        }

        .title {
            font-size: 1.8rem;
            text-align: center;
        }

        .setting {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .label {
            font-size: 1.2rem;
        }

        .hint {
            color: #9ca3af;
            font-size: 0.9rem;
        }

        sl-radio-group::part(form-control-input),
        sl-radio-group::part(button-group),
        sl-radio-group::part(button-group__base) {
            display: flex;
            width: 100%;
        }

        sl-radio-button {
            flex: 1;
        }

        sl-radio-button::part(button) {
            width: 100%;
        }

        sl-radio-button::part(button--checked) {
            color: white;
        }

        .accent-row {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .accent-row sl-button {
            flex: 1;
            width: auto;
        }

        sl-color-picker {
            --grid-width: 240px;
        }

        sl-button {
            width: 100%;
        }

        sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }
    `;static get properties(){return{open:{type:Boolean,reflect:!0},_units:{state:!0},_projection:{state:!0},_accent:{state:!0}}}constructor(){super(),this.open=!1;let e=up();this._units=e.units,this._projection=e.projection,this._accent=e.accent}_setAccent(e){this._accent=e,dp({accent:e}),em(up())}_accentChanged(e){this._setAccent(e.target.value)}_resetAccent(){let e=up().oz;this._accent=op,dp({accent:op,oz:!1}),em(up()),e&&this.dispatchEvent(new CustomEvent(`oz-off`,{bubbles:!0,composed:!0}))}_unitsChanged(e){this._units=e.target.value,dp({units:this._units}),this.dispatchEvent(new CustomEvent(`units-changed`,{detail:{units:this._units},bubbles:!0,composed:!0}))}_projectionChanged(e){this._projection=e.target.value,dp({projection:this._projection}),this.dispatchEvent(new CustomEvent(`projection-changed`,{detail:{projection:this._projection},bubbles:!0,composed:!0}))}_close(){this.open=!1,this.dispatchEvent(new CustomEvent(`settings-closed`,{bubbles:!0,composed:!0}))}render(){return this.open?T`
            <div class="root">
                <div class="content">
                    <div class="title">Settings</div>
                    <div class="setting">
                        <div class="label">Pace units</div>
                        <sl-radio-group value="${this._units}" @sl-change="${this._unitsChanged}">
                            <sl-radio-button value="miles">Miles</sl-radio-button>
                            <sl-radio-button value="km">Kilometers</sl-radio-button>
                        </sl-radio-group>
                        <div class="hint">Used for the pace shown during and after a race.</div>
                    </div>
                    <div class="setting">
                        <div class="label">Projection based on</div>
                        <sl-radio-group value="${this._projection}" @sl-change="${this._projectionChanged}">
                            <sl-radio-button value="last">Last lap</sl-radio-button>
                            <sl-radio-button value="last2">Last two laps</sl-radio-button>
                        </sl-radio-group>
                        <div class="hint">The pace assumed for the laps still to run. Until two laps are done, the last lap is used.</div>
                    </div>
                    <div class="setting">
                        <div class="label">Accent color</div>
                        <div class="accent-row">
                            <sl-color-picker hoist size="large" no-format-toggle format="hex" value="${this._accent}" .swatches="${l2}"
                                @sl-input="${this._accentChanged}" @sl-change="${this._accentChanged}"></sl-color-picker>
                            <sl-button @click="${this._resetAccent}">Reset to default</sl-button>
                        </div>
                    </div>
                    <sl-button variant="primary" size="large" @click="${this._close}">Done</sl-button>
                </div>
            </div>
        `:T``}};customElements.define(`settings-panel`,u2);var d2=class extends rr{static styles=o`
        :host {
            width: 100%;
            height: 100%;
            z-index: 99;
            position: absolute;
            top: 0;
            left: 0;
            visibility: hidden;
            display: flex;
            text-align: center;
            align-items: center;
            background-color: var(--app-bg);
            color: white;
        }

        *,
        *::after,
        *::before {
            margin: 0;
            padding: 0;
            box-sizing: inherit;
        }

        @media all and (orientation:landscape) {
            :host {
                visibility: visible;
            }
        }

        @media all and (orientation:portrait) {
            :host {
                visibility: hidden;
            }
        }

        #fullscreen-rotate {
            font-size: 2rem;
            width: 100%;
        }
    `;render(){return T`
        <div id="fullscreen-rotate">
            Please rotate your device to portrait.
        </div>
    `}};customElements.define(`rotate-box`,d2),so(`/will-i-pr/`),em(up());var e4=class extends rr{static styles=o`
    :host {
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      color: white;
      background-color: var(--app-bg);
    }

    *,
    *::after,
    *::before {
      margin: 0;
      padding: 0;
      box-sizing: inherit;
    }

    .alert-sw {
      position: absolute;
      bottom: 3vh;
      right: 1vw;
      z-index: 5;
    }

    .text-sw {
      padding-bottom: 10px;
    }

    .reload {
      margin-left: 5px;
    }

    main-header {
      flex: none;
      height: auto;
    }

    /* The screens take whatever height is left under the header. */
    setup-panel,
    race-panel {
      flex: 1 1 0;
      min-height: 0;
      height: auto;
    }
  `;_swAlert;_wb;_wbRegistration=void 0;_mainHeader;_setupPanel;_racePanel;static get properties(){return{viewportWidth:{type:String},viewportHeight:{type:String}}}firstUpdated(){this._swAlert=this.shadowRoot.querySelector(`#sw-alert`),`serviceWorker`in navigator&&window.addEventListener(`load`,async()=>{this._wb=new ii(`./sw.js`),this._wb.addEventListener(`waiting`,()=>this._showSWAlert()),this._wb.addEventListener(`externalwaiting`,()=>this._showSWAlert()),this._wbRegistration=await this._wb.register()}),this._setupPanel=this.shadowRoot.querySelector(`setup-panel`),this._racePanel=this.shadowRoot.querySelector(`race-panel`),this._mainHeader=this.shadowRoot.querySelector(`main-header`)}constructor(){super()}_showSWAlert(){this._swAlert.show()}_reloadSW(){this._wb.addEventListener(`controlling`,()=>{window.location.reload(),this._wbRegistration=void 0}),this._wbRegistration&&this._wbRegistration.waiting&&ir(this._wbRegistration.waiting,{type:`SKIP_WAITING`})}_distanceChanged(e){this._racePanel.style.display=``,this._racePanel.distance=e.detail.distance,this._mainHeader.isMainScreen=!1}_prChanged(e){this._racePanel.pr=e.detail.pr}_backClicked(){let e=this.shadowRoot.querySelector(`settings-panel`);e.open?(e.open=!1,this._mainHeader.settingsOpen=!1):(this._setupPanel.style.display=`block`,this._racePanel.resetRace(),this._racePanel.style.display=`none`)}_openSettings(){let e=this.shadowRoot.querySelector(`settings-panel`);e.style.setProperty(`--top`,`${this._mainHeader.getBoundingClientRect().bottom}px`),e.open=!0,this._mainHeader.settingsOpen=!0}_settingsClosed(){this._mainHeader.settingsOpen=!1}_unitsChanged(e){this._racePanel.units=e.detail.units}_projectionChanged(e){this._racePanel.projection=e.detail.projection}_easterEgg(){let e=up(),t=!e.oz;dp({oz:t}),em({...e,oz:t}),this._racePanel.oz=t,this._showToast(t?`We're not in Kansas anymore.`:`There's no place like home.`)}_ozOff(){this._racePanel.oz=!1,this._showToast(`There's no place like home.`)}_showToast(e){let t=document.createElement(`sl-alert`);t.variant=`success`,t.closable=!0,t.duration=3e3,t.textContent=e,document.body.append(t),t.toast()}render(){return T`
      <main-header @back-clicked="${this._backClicked}" @settings-clicked="${this._openSettings}" @easter-egg="${this._easterEgg}"></main-header>
      <rotate-box id="fullscreen-rotate"></rotate-box>
      <setup-panel @distance-changed="${this._distanceChanged}" @pr-changed="${this._prChanged}"></setup-panel>
      <race-panel style="display: none"></race-panel>
      <settings-panel @units-changed="${this._unitsChanged}" @projection-changed="${this._projectionChanged}" @oz-off="${this._ozOff}" @settings-closed="${this._settingsClosed}"></settings-panel>
      <div class="alert-sw">
        <sl-alert id="sw-alert" variant="primary" closable duration="10000">
          <sl-icon slot="icon" name="info-circle"></sl-icon>
          <div class="text-sw">
            <strong>A newer version of the application is available</strong>
          </div>
          Please reload to update: 
          <sl-button class="reload" size="small" @click="${this._reloadSW}">Reload</sl-button>
        </sl-alert>
      </div>
    `}};customElements.define(`main-application`,e4);