(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ie=globalThis,ae=ie.ShadowRoot&&(ie.ShadyCSS===void 0||ie.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,se=Symbol(),ue=new WeakMap,i=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==se)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ae&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ue.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ue.set(t,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,se),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce(((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1]),e[0]),e,se),s=(e,t)=>{if(ae)e.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(let n of t){let t=document.createElement(`style`),r=ie.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},c=ae?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:ee,getOwnPropertyNames:te,getOwnPropertySymbols:ne,getPrototypeOf:re}=Object,e=globalThis,t=e.trustedTypes,oe=t?t.emptyScript:``,n=e.reactiveElementPolyfillSupport,d=(e,t)=>e,f={toAttribute(e,t){switch(t){case Boolean:e=e?oe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ce=(e,t)=>!l(e,t),le={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:ce};Symbol.metadata??=Symbol(`metadata`),e.litPropertyMetadata??=new WeakMap;var p=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=le){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ee(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??le}static _$Ei(){if(this.hasOwnProperty(d(`elementProperties`)))return;let e=re(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(d(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(d(`properties`))){let e=this.properties,t=[...te(e),...ne(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e=>e(this)))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e=>e.hostConnected?.()))}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e=>e.hostDisconnected?.()))}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?f:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?f:e.converter;this._$Em=r,this[r]=i.fromAttribute(t,e.type)??this._$Ej?.get(r)??null,this._$Em=null}}requestUpdate(e,t,n){if(e!==void 0){let r=this.constructor,i=this[e];if(n??=r.getPropertyOptions(e),!((n.hasChanged??ce)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach((e=>e.hostUpdate?.())),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach((e=>this._$ET(e,this[e]))),this._$EM()}updated(e){}firstUpdated(e){}};p.elementStyles=[],p.shadowRootOptions={mode:`open`},p[d(`elementProperties`)]=new Map,p[d(`finalized`)]=new Map,n?.({ReactiveElement:p}),(e.reactiveElementVersions??=[]).push(`2.1.0`);var r=globalThis,de=r.trustedTypes,et=de?de.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,tt=`$lit$`,m=`lit$${Math.random().toFixed(9).slice(2)}$`,nt=`?`+m,rt=`<${nt}>`,h=document,it=()=>h.createComment(``),at=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ot=Array.isArray,st=e=>ot(e)||typeof e?.[Symbol.iterator]==`function`,ct=`[ 	
\f\r]`,lt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ut=/-->/g,dt=/>/g,g=RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),en=/'/g,tn=/"/g,nn=/^(?:script|style|textarea|title)$/i,rn=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),v=rn(1),an=rn(2),y=Symbol.for(`lit-noChange`),b=Symbol.for(`lit-nothing`),on=new WeakMap,x=h.createTreeWalker(h,129);function sn(e,t){if(!ot(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return et===void 0?t:et.createHTML(t)}var cn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=lt;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===lt?c[1]===`!--`?o=ut:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=g):(nn.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=g):o=dt:o===g?c[0]===`>`?(o=i??lt,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?g:c[3]===`"`?tn:en):o===tn||o===en?o=g:o===ut||o===dt?o=lt:(o=g,i=void 0);let ee=o===g&&e[t+1].startsWith(`/>`)?` `:``;a+=o===lt?n+rt:l>=0?(r.push(s),n.slice(0,l)+tt+n.slice(l)+m+ee):n+m+(l===-2?t:ee)}return[sn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ln=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=cn(t,n);if(this.el=e.createElement(l,r),x.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=x.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(tt)){let t=u[o++],n=i.getAttribute(e).split(m),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?tr:r[1]===`?`?nr:r[1]===`@`?rr:er}),i.removeAttribute(e)}else e.startsWith(m)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nn.test(i.tagName)){let e=i.textContent.split(m),t=e.length-1;if(t>0){i.textContent=de?de.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],it()),x.nextNode(),c.push({type:2,index:++a});i.append(e[t],it())}}}else if(i.nodeType===8){if(i.data===nt)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(m,e+1))!==-1;)c.push({type:7,index:a}),e+=m.length-1}}a++}}static createElement(e,t){let n=h.createElement(`template`);return n.innerHTML=e,n}};function S(e,t,n=e,r){if(t===y)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=at(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=S(e,i._$AS(e,t.values),i,r)),t}var un=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??h).importNode(t,!0);x.currentNode=r;let i=x.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new dn(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ir(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=x.nextNode(),a++)}return x.currentNode=h,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},dn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=S(this,e,t),at(e)?e===b||e==null||e===``?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==y&&this._(e):e._$litType$===void 0?e.nodeType===void 0?st(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&at(this._$AH)?this._$AA.nextSibling.data=e:this.T(h.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ln.createElement(sn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new un(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=on.get(e.strings);return t===void 0&&on.set(e.strings,t=new ln(e)),t}k(t){ot(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(it()),this.O(it()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e&&e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},er=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=b}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=S(this,e,t,0),(a=!at(e)||e!==this._$AH&&e!==y)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=S(this,r[n+o],t,o))===y&&(s=this._$AH[o]),a||=!at(s)||s!==this._$AH[o],s===b?e=b:e!==b&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},tr=class extends er{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}},nr=class extends er{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}},rr=class extends er{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=S(this,e,t,0)??b)===y)return;let n=this._$AH,r=e===b&&n!==b||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==b&&(n===b||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ir=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){S(this,e)}},ar={M:tt,P:m,A:nt,C:1,L:cn,R:un,D:st,V:S,I:dn,H:er,N:nr,U:rr,B:tr,F:ir};(0,r.litHtmlPolyfillSupport)?.(ln,dn),(r.litHtmlVersions??=[]).push(`3.3.0`);var or=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new dn(t.insertBefore(it(),e),e,void 0,n??{})}return i._$AI(e),i},sr=globalThis,C=class extends p{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=or(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return y}};C._$litElement$=!0,C.finalized=!0,sr.litElementHydrateSupport?.({LitElement:C}),(0,sr.litElementPolyfillSupport)?.({LitElement:C}),(sr.litElementVersions??=[]).push(`4.2.0`);try{self[`workbox:window:7.4.0`]&&_()}catch{}function cr(e,t){return new Promise((function(n){var r=new MessageChannel;r.port1.onmessage=function(e){n(e.data)},e.postMessage(t,[r.port2])}))}function lr(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function ur(e,t){var n=typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n)return(n=n.call(e)).next.bind(n);if(Array.isArray(e)||(n=function(e,t){if(e){if(typeof e==`string`)return lr(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?lr(e,t):void 0}}(e))||t){n&&(e=n);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function dr(e,t){return dr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},dr(e,t)}function ei(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:t+``}try{self[`workbox:core:7.4.0`]&&_()}catch{}var ti=function(){var e=this;this.promise=new Promise((function(t,n){e.resolve=t,e.reject=n}))};function ni(e,t){var n=location.href;return new URL(e,n).href===new URL(t,n).href}var w=function(e,t){this.type=e,Object.assign(this,t)};function T(e,t,n){return e&&e.then||(e=Promise.resolve(e)),t?e.then(t):e}function ri(){}var ii={type:`SKIP_WAITING`};function ai(e,t){return e&&e.then?e.then(ri):Promise.resolve()}var oi=function(e){function t(t,n){var r,i;return n===void 0&&(n={}),(r=e.call(this)||this).nn={},r.tn=0,r.rn=new ti,r.en=new ti,r.on=new ti,r.un=0,r.an=new Set,r.cn=function(){var e=r.fn,t=e.installing;r.tn>0||!ni(t.scriptURL,r.sn.toString())||performance.now()>r.un+6e4?(r.vn=t,e.removeEventListener(`updatefound`,r.cn)):(r.hn=t,r.an.add(t),r.rn.resolve(t)),++r.tn,t.addEventListener(`statechange`,r.ln)},r.ln=function(e){var t=r.fn,n=e.target,i=n.state,a=n===r.vn,o={sw:n,isExternal:a,originalEvent:e};!a&&r.mn&&(o.isUpdate=!0),r.dispatchEvent(new w(i,o)),i===`installed`?r.wn=self.setTimeout((function(){i===`installed`&&t.waiting===n&&r.dispatchEvent(new w(`waiting`,o))}),200):i===`activating`&&(clearTimeout(r.wn),a||r.en.resolve(n))},r.yn=function(e){var t=r.hn,n=t!==navigator.serviceWorker.controller;r.dispatchEvent(new w(`controlling`,{isExternal:n,originalEvent:e,sw:t,isUpdate:r.mn})),n||r.on.resolve(t)},r.gn=(i=function(e){var t=e.data,n=e.ports,i=e.source;return T(r.getSW(),(function(){r.an.has(i)&&r.dispatchEvent(new w(`message`,{data:t,originalEvent:e,ports:n,sw:i}))}))},function(){var e=[...arguments];try{return Promise.resolve(i.apply(this,e))}catch(e){return Promise.reject(e)}}),r.sn=t,r.nn=n,navigator.serviceWorker.addEventListener(`message`,r.gn),r}var n;(n=t).prototype=Object.create(e.prototype),n.prototype.constructor=n,dr(n,e);var r=t.prototype;return r.register=function(e){var t=(e===void 0?{}:e).immediate,n=t!==void 0&&t;try{var r=this;return T(function(e,t){var n=e();return n&&n.then?n.then(t):t(n)}((function(){if(!n&&document.readyState!==`complete`)return ai(new Promise((function(e){return window.addEventListener(`load`,e)})))}),(function(){return r.mn=!!navigator.serviceWorker.controller,r.dn=r.pn(),T(r.bn(),(function(e){r.fn=e,r.dn&&(r.hn=r.dn,r.en.resolve(r.dn),r.on.resolve(r.dn),r.dn.addEventListener(`statechange`,r.ln,{once:!0}));var t=r.fn.waiting;return t&&ni(t.scriptURL,r.sn.toString())&&(r.hn=t,Promise.resolve().then((function(){r.dispatchEvent(new w(`waiting`,{sw:t,wasWaitingBeforeRegister:!0}))})).then((function(){}))),r.hn&&(r.rn.resolve(r.hn),r.an.add(r.hn)),r.fn.addEventListener(`updatefound`,r.cn),navigator.serviceWorker.addEventListener(`controllerchange`,r.yn),r.fn}))})))}catch(e){return Promise.reject(e)}},r.update=function(){try{return this.fn?T(ai(this.fn.update())):T()}catch(e){return Promise.reject(e)}},r.getSW=function(){return this.hn===void 0?this.rn.promise:Promise.resolve(this.hn)},r.messageSW=function(e){try{return T(this.getSW(),(function(t){return cr(t,e)}))}catch(e){return Promise.reject(e)}},r.messageSkipWaiting=function(){this.fn&&this.fn.waiting&&cr(this.fn.waiting,ii)},r.pn=function(){var e=navigator.serviceWorker.controller;return e&&ni(e.scriptURL,this.sn.toString())?e:void 0},r.bn=function(){try{var e=this;return T(function(e,t){try{var n=e()}catch(e){return t(e)}return n&&n.then?n.then(void 0,t):n}((function(){return T(navigator.serviceWorker.register(e.sn,e.nn),(function(t){return e.un=performance.now(),t}))}),(function(e){throw e})))}catch(e){return Promise.reject(e)}},function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,ei(r.key),r)}}(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}(t,[{key:`active`,get:function(){return this.en.promise}},{key:`controlling`,get:function(){return this.on.promise}}])}(function(){function e(){this.Pn=new Map}var t=e.prototype;return t.addEventListener=function(e,t){this.jn(e).add(t)},t.removeEventListener=function(e,t){this.jn(e).delete(t)},t.dispatchEvent=function(e){e.target=this;for(var t,n=ur(this.jn(e.type));!(t=n()).done;)(0,t.value)(e)},t.jn=function(e){return this.Pn.has(e)||this.Pn.set(e,new Set),this.Pn.get(e)},e}()),si=o`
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
`,E=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){if(e.tagName.toLowerCase()===`sl-visually-hidden`)return!1;if(!e.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}},D=o`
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
`,ci=Object.defineProperty,li=Object.defineProperties,ui=Object.getOwnPropertyDescriptor,di=Object.getOwnPropertyDescriptors,ea=Object.getOwnPropertySymbols,ta=Object.prototype.hasOwnProperty,na=Object.prototype.propertyIsEnumerable,ra=e=>{throw TypeError(e)},ia=(e,t,n)=>t in e?ci(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,O=(e,t)=>{for(var n in t||={})ta.call(t,n)&&ia(e,n,t[n]);if(ea)for(var n of ea(t))na.call(t,n)&&ia(e,n,t[n]);return e},aa=(e,t)=>li(e,di(t)),k=(e,t,n,r)=>{for(var i=r>1?void 0:r?ui(t,n):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=(r?o(t,n,i):o(i))||i);return r&&i&&ci(t,n,i),i},oa=(e,t,n)=>t.has(e)||ra(`Cannot `+n),sa={attribute:!0,type:String,converter:f,reflect:!1,hasChanged:ce},ca=(e=sa,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e)}}throw Error(`Unsupported decorator location: `+r)};function A(e){return(t,n)=>typeof n==`object`?ca(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function j(e){return A({...e,state:!0,attribute:!1})}var la=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function M(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return la(n,r,{get(){let n=e.call(this);return n===void 0&&((n=a(this))!==null||this.hasUpdated)&&t.call(this,n),n}})}return la(n,r,{get(){return a(this)}})}}var ua,N=class extends C{constructor(){super(),((e,t,n)=>t.has(e)?ra(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n))(this,ua,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,O({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v`+t.version),`version`in r&&r.version&&(a=` v`+r.version),i&&a&&i===a||console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}attributeChangedCallback(e,t,n){((e,t,n)=>(oa(e,t,`read from private field`),t.get(e)))(this,ua)||(this.constructor.elementProperties.forEach((e,t)=>{e.reflect&&this[t]!=null&&this.initialReflectedProperties.set(t,this[t])}),((e,t,n,r)=>(oa(e,t,`write to private field`),t.set(e,n),n))(this,ua,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}};ua=new WeakMap,N.version=`2.20.1`,N.dependencies={},k([A()],N.prototype,`dir`,2),k([A()],N.prototype,`lang`,2);var P={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},da=e=>(...t)=>({_$litDirective$:e,values:t}),eo=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},F=da(class extends eo{constructor(e){if(super(e),e.type!==P.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter((t=>e[t])).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter((e=>e!==``))));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return y}}),to=class extends N{constructor(){super(...arguments),this.hasSlotController=new E(this,`footer`,`header`,`image`)}render(){return v`
      <div
        part="base"
        class=${F({card:!0,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`)})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};to.styles=[D,si],to.define(`sl-card`);var no=``;function ro(e){no=e}function io(e=``){if(!no){let e=[...document.getElementsByTagName(`script`)],t=e.find(e=>e.hasAttribute(`data-shoelace`));if(t)ro(t.getAttribute(`data-shoelace`));else{let t=e.find(e=>/shoelace(\.min)?\.js($|\?)/.test(e.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(e.src)),n=``;t&&(n=t.getAttribute(`src`)),ro(n.split(`/`).slice(0,-1).join(`/`))}}return no.replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var ao={name:`default`,resolver:e=>io(`assets/icons/${e}.svg`)},oo={caret:`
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
  `},so=[ao,{name:`system`,resolver:e=>e in oo?`data:image/svg+xml,${encodeURIComponent(oo[e])}`:``}],co=[];function lo(e){return so.find(t=>t.name===e)}var uo=o`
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
`;function I(e,t){let n=O({waitUntilFirstUpdate:!1},t);return(t,r)=>{let{update:i}=t,a=Array.isArray(e)?e:[e];t.update=function(e){a.forEach(t=>{if(e.has(t)){let i=e.get(t),a=this[t];i!==a&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[r](i,a)}}),i.call(this,e)}}}var{I:es}=ar,ts={},ns=(e,t=ts)=>e._$AH=t,rs=Symbol(),is=Symbol(),as,os=new Map,L=class extends N{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label=``,this.library=`default`}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=v`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(!(n=await fetch(e,{mode:`cors`})).ok)return n.status===410?rs:is}catch{return is}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if((t?.tagName)?.toLowerCase()!==`svg`)return rs;as||=new DOMParser;let r=as.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):rs}catch{return rs}}connectedCallback(){super.connectedCallback(),function(e){co.push(e)}(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),function(e){co=co.filter(t=>t!==e)}(this)}getIconSource(){let e=lo(this.library);return this.name&&e?{url:e.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){var e;let{url:t,fromLibrary:n}=this.getIconSource(),r=n?lo(this.library):void 0;if(!t){this.svg=null;return}let i=os.get(t);if(i||(i=this.resolveIcon(t,r),os.set(t,i)),!this.initialRender)return;let a=await i;if(a===is&&os.delete(t),t===this.getIconSource().url){if(((e,t)=>e?._$litType$!==void 0)(a)){if(this.svg=a,r){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof r.mutator==`function`&&e&&r.mutator(e)}}else switch(a){case is:case rs:this.svg=null,this.emit(`sl-error`);break;default:this.svg=a.cloneNode(!0),(e=r?.mutator)==null||e.call(r,this.svg),this.emit(`sl-load`)}}}render(){return this.svg}};L.styles=[D,uo],k([j()],L.prototype,`svg`,2),k([A({reflect:!0})],L.prototype,`name`,2),k([A()],L.prototype,`src`,2),k([A()],L.prototype,`label`,2),k([A({reflect:!0})],L.prototype,`library`,2),k([I(`label`)],L.prototype,`handleLabelChange`,1),k([I([`name`,`src`,`library`])],L.prototype,`setIcon`,1),L.define(`sl-icon`);var ss=e=>{var t;let{activeElement:n}=document;n&&e.contains(n)&&((t=document.activeElement)==null||t.blur())},cs=o`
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
`,ls=Symbol.for(``),us=e=>{if(e?.r===ls)return e?._$litStatic$},ds=(e,...t)=>({_$litStatic$:t.reduce(((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1]),e[0]),r:ls}),ec=new Map,R=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=us(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=ec.get(e))===void 0&&(o.raw=o,ec.set(e,t=o)),n=s}return e(t,...n)})(v),z=e=>e??b,B=class extends N{constructor(){super(...arguments),this.hasFocus=!1,this.label=``,this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleClick(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?ds`a`:ds`button`;return R`
      <${t}
        part="base"
        class=${F({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${z(e?void 0:this.disabled)}
        type=${z(e?void 0:`button`)}
        href=${z(e?this.href:void 0)}
        target=${z(e?this.target:void 0)}
        download=${z(e?this.download:void 0)}
        rel=${z(e&&this.target?`noreferrer noopener`:void 0)}
        role=${z(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${z(this.name)}
          library=${z(this.library)}
          src=${z(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${t}>
    `}};B.styles=[D,cs],B.dependencies={"sl-icon":L},k([M(`.icon-button`)],B.prototype,`button`,2),k([j()],B.prototype,`hasFocus`,2),k([A()],B.prototype,`name`,2),k([A()],B.prototype,`library`,2),k([A()],B.prototype,`src`,2),k([A()],B.prototype,`href`,2),k([A()],B.prototype,`target`,2),k([A()],B.prototype,`download`,2),k([A()],B.prototype,`label`,2),k([A({type:Boolean,reflect:!0})],B.prototype,`disabled`,2);var tc=new Map,nc=new WeakMap;function rc(e,t){return t.toLowerCase()===`rtl`?{keyframes:e.rtlKeyframes||e.keyframes,options:e.options}:e}function ic(e,t){tc.set(e,t??{keyframes:[],options:{duration:0}})}function ac(e,t,n){let r=nc.get(e);if(r?.[t])return rc(r[t],n.dir);let i=tc.get(t);return i?rc(i,n.dir):{keyframes:[],options:{duration:0}}}function oc(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}function sc(e,t,n){return new Promise(r=>{if(n?.duration===1/0)throw Error(`Promise-based animations must be finite.`);let i=e.animate(t,aa(O({},n),{duration:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:n.duration}));i.addEventListener(`cancel`,r,{once:!0}),i.addEventListener(`finish`,r,{once:!0})})}function cc(e){return Promise.all(e.getAnimations().map(e=>new Promise(t=>{e.cancel(),requestAnimationFrame(t)})))}var lc=new Set,V=new Map,H,uc=`ltr`,dc=`en`,el=typeof MutationObserver<`u`&&typeof document<`u`&&document.documentElement!==void 0;if(el){let e=new MutationObserver(nl);uc=document.documentElement.dir||`ltr`,dc=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]})}function tl(...e){e.map(e=>{let t=e.$code.toLowerCase();V.has(t)?V.set(t,Object.assign(Object.assign({},V.get(t)),e)):V.set(t,e),H||=e}),nl()}function nl(){el&&(uc=document.documentElement.dir||`ltr`,dc=document.documentElement.lang||navigator.language),[...lc.keys()].map(e=>{typeof e.requestUpdate==`function`&&e.requestUpdate()})}var rl=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){lc.add(this.host)}hostDisconnected(){lc.delete(this.host)}dir(){return`${this.host.dir||uc}`.toLowerCase()}lang(){return`${this.host.lang||dc}`.toLowerCase()}getTranslationData(e){let t=new Intl.Locale(e.replace(/_/g,`-`)),n=t?.language.toLowerCase(),r=(t?.region)?.toLowerCase()??``;return{locale:t,language:n,region:r,primary:V.get(`${n}-${r}`),secondary:V.get(n)}}exists(e,t){let{primary:n,secondary:r}=this.getTranslationData(t.lang??this.lang());return t=Object.assign({includeFallback:!1},t),!!(n&&n[e]||r&&r[e]||t.includeFallback&&H&&H[e])}term(e,...t){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(H&&H[e])i=H[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i==`function`?i(...t):i}date(e,t){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),t).format(e)}number(e,t){return e=Number(e),isNaN(e)?``:new Intl.NumberFormat(this.lang(),t).format(e)}relativeTime(e,t,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,t)}},il={$code:`en`,$name:`English`,$dir:`ltr`,carousel:`Carousel`,clearEntry:`Clear entry`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,error:`Error`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,loading:`Loading`,nextSlide:`Next slide`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,toggleColorFormat:`Toggle color format`};tl(il);var al=class extends rl{};tl(il);var ol=o`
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
`,U=class e extends N{constructor(){super(...arguments),this.hasSlotController=new E(this,`icon`,`suffix`),this.localize=new al(this),this.open=!1,this.closable=!1,this.variant=`primary`,this.duration=1/0,this.remainingTime=this.duration}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`sl-toast-stack`}),this.currentToastStack}firstUpdated(){this.base.hidden=!this.open}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){var e;(e=this.countdownAnimation)==null||e.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){var e;this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),(e=this.countdownAnimation)==null||e.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.open){this.emit(`sl-show`),this.duration<1/0&&this.restartAutoHide(),await cc(this.base),this.base.hidden=!1;let{keyframes:e,options:t}=ac(this,`alert.show`,{dir:this.localize.dir()});await sc(this.base,e,t),this.emit(`sl-after-show`)}else{ss(this),this.emit(`sl-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await cc(this.base);let{keyframes:e,options:t}=ac(this,`alert.hide`,{dir:this.localize.dir()});await sc(this.base,e,t),this.base.hidden=!0,this.emit(`sl-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,oc(this,`sl-after-show`)}async hide(){if(this.open)return this.open=!1,oc(this,`sl-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`sl-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`sl-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return v`
      <div
        part="base"
        class=${F({alert:!0,"alert--open":this.open,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),"alert--primary":this.variant===`primary`,"alert--success":this.variant===`success`,"alert--neutral":this.variant===`neutral`,"alert--warning":this.variant===`warning`,"alert--danger":this.variant===`danger`})}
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

        ${this.closable?v`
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

        ${this.countdown?v`
              <div
                class=${F({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};U.styles=[D,ol],U.dependencies={"sl-icon-button":B},k([M(`[part~="base"]`)],U.prototype,`base`,2),k([M(`.alert__countdown-elapsed`)],U.prototype,`countdownElement`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`open`,2),k([A({type:Boolean,reflect:!0})],U.prototype,`closable`,2),k([A({reflect:!0})],U.prototype,`variant`,2),k([A({type:Number})],U.prototype,`duration`,2),k([A({type:String,reflect:!0})],U.prototype,`countdown`,2),k([j()],U.prototype,`remainingTime`,2),k([I(`open`,{waitUntilFirstUpdate:!0})],U.prototype,`handleOpenChange`,1),k([I(`duration`)],U.prototype,`handleDurationChange`,1),ic(`alert.show`,{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:`ease`}}),ic(`alert.hide`,{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:`ease`}}),U.define(`sl-alert`);var sl=o`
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
`,cl=class extends N{constructor(){super(...arguments),this.localize=new al(this)}render(){return v`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};cl.styles=[D,sl];var W=new WeakMap,G=new WeakMap,K=new WeakMap,ll=new WeakSet,ul=new WeakMap,dl=class{constructor(e,t){this.handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`sl-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&r!==void 0&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))},this.handleFormSubmit=e=>{var t;let n=this.options.disabled(this.host),r=this.options.reportValidity;this.form&&!this.form.noValidate&&((t=W.get(this.form))==null||t.forEach(e=>{this.setUserInteracted(e,!0)})),this.form&&!this.form.noValidate&&!n&&!r(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),ul.set(this.host,[])},this.handleInteraction=e=>{let t=ul.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)},this.checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0},this.reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0},(this.host=e).addController(this),this.options=O({form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`sl-input`]},t)}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),ul.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),ul.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,W.has(this.form)?W.get(this.form).add(this.host):W.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),G.has(this.form)||(G.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),K.has(this.form)||(K.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=W.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),G.has(this.form)&&(this.form.reportValidity=G.get(this.form),G.delete(this.form)),K.has(this.form)&&(this.form.checkValidity=K.get(this.form),K.delete(this.form)),this.form=void 0))}setUserInteracted(e,t){t?ll.add(e):ll.delete(e),e.requestUpdate()}doAction(e,t){if(this.form){let n=document.createElement(`button`);n.type=e,n.style.position=`absolute`,n.style.width=`0`,n.style.height=`0`,n.style.clipPath=`inset(50%)`,n.style.overflow=`hidden`,n.style.whiteSpace=`nowrap`,t&&(n.name=t.name,n.value=t.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{t.hasAttribute(e)&&n.setAttribute(e,t.getAttribute(e))})),this.form.append(n),n.click(),n.remove()}}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!ll.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}emitInvalidEvent(e){let t=new CustomEvent(`sl-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});e||t.preventDefault(),this.host.dispatchEvent(t)||e?.preventDefault()}},eu=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1}),tu=Object.freeze(aa(O({},eu),{valid:!1,valueMissing:!0})),nu=Object.freeze(aa(O({},eu),{valid:!1,customError:!0})),ru=o`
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
`,q=class extends N{constructor(){super(...arguments),this.formControlController=new dl(this,{assumeInteractionOn:[`click`]}),this.hasSlotController=new E(this,`[default]`,`prefix`,`suffix`),this.localize=new al(this),this.hasFocus=!1,this.invalid=!1,this.title=``,this.variant=`default`,this.size=`medium`,this.caret=!1,this.disabled=!1,this.loading=!1,this.outline=!1,this.pill=!1,this.circle=!1,this.type=`button`,this.name=``,this.value=``,this.href=``,this.rel=`noreferrer noopener`}get validity(){return this.isButton()?this.button.validity:eu}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.isButton()&&this.formControlController.setValidity(this.disabled)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=this.isLink(),t=e?ds`a`:ds`button`;return R`
      <${t}
        part="base"
        class=${F({button:!0,"button--default":this.variant==="default","button--primary":this.variant===`primary`,"button--success":this.variant===`success`,"button--neutral":this.variant===`neutral`,"button--warning":this.variant===`warning`,"button--danger":this.variant===`danger`,"button--text":this.variant===`text`,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${z(e?void 0:this.disabled)}
        type=${z(e?void 0:this.type)}
        title=${this.title}
        name=${z(e?void 0:this.name)}
        value=${z(e?void 0:this.value)}
        href=${z(e&&!this.disabled?this.href:void 0)}
        target=${z(e?this.target:void 0)}
        download=${z(e?this.download:void 0)}
        rel=${z(e?this.rel:void 0)}
        role=${z(e?void 0:`button`)}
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
        ${this.caret?R` <sl-icon part="caret" class="button__caret" library="system" name="caret"></sl-icon> `:``}
        ${this.loading?R`<sl-spinner part="spinner"></sl-spinner>`:``}
      </${t}>
    `}};q.styles=[D,ru],q.dependencies={"sl-icon":L,"sl-spinner":cl},k([M(`.button`)],q.prototype,`button`,2),k([j()],q.prototype,`hasFocus`,2),k([j()],q.prototype,`invalid`,2),k([A()],q.prototype,`title`,2),k([A({reflect:!0})],q.prototype,`variant`,2),k([A({reflect:!0})],q.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`caret`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`disabled`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`loading`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`outline`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`pill`,2),k([A({type:Boolean,reflect:!0})],q.prototype,`circle`,2),k([A()],q.prototype,`type`,2),k([A()],q.prototype,`name`,2),k([A()],q.prototype,`value`,2),k([A()],q.prototype,`href`,2),k([A()],q.prototype,`target`,2),k([A()],q.prototype,`rel`,2),k([A()],q.prototype,`download`,2),k([A()],q.prototype,`form`,2),k([A({attribute:`formaction`})],q.prototype,`formAction`,2),k([A({attribute:`formenctype`})],q.prototype,`formEnctype`,2),k([A({attribute:`formmethod`})],q.prototype,`formMethod`,2),k([A({attribute:`formnovalidate`,type:Boolean})],q.prototype,`formNoValidate`,2),k([A({attribute:`formtarget`})],q.prototype,`formTarget`,2),k([I(`disabled`,{waitUntilFirstUpdate:!0})],q.prototype,`handleDisabledChange`,1),q.define(`sl-button`);var iu=o`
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
`,au=(e=`value`)=>(t,n)=>{let r=t.constructor,i=r.prototype.attributeChangedCallback;r.prototype.attributeChangedCallback=function(t,a,o){let s=r.getPropertyOptions(e);if(t===(typeof s.attribute==`string`?s.attribute:e)){let t=s.converter||f,r=(typeof t==`function`?t:t?.fromAttribute??f.fromAttribute)(o,s.type);this[e]!==r&&(this[n]=r)}i.call(this,t,a,o)}},ou=o`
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
`,su=da(class extends eo{constructor(e){if(super(e),e.type!==P.PROPERTY&&e.type!==P.ATTRIBUTE&&e.type!==P.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(e.strings!==void 0)throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===y||t===b)return t;let n=e.element,r=e.name;if(e.type===P.PROPERTY){if(t===n[r])return y}else if(e.type===P.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return y}else if(e.type===P.ATTRIBUTE&&n.getAttribute(r)===t+``)return y;return ns(e),t}}),J=class extends N{constructor(){super(...arguments),this.formControlController=new dl(this,{value:e=>e.checked?e.value||`on`:void 0,defaultValue:e=>e.defaultChecked,setValue:(e,t)=>e.checked=t}),this.hasSlotController=new E(this,`help-text`),this.hasFocus=!1,this.title=``,this.name=``,this.size=`medium`,this.disabled=!1,this.checked=!1,this.defaultChecked=!1,this.form=``,this.required=!1,this.helpText=``}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleInput(){this.emit(`sl-input`)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleClick(){this.checked=!this.checked,this.emit(`sl-change`)}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`sl-change`),this.emit(`sl-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`sl-change`),this.emit(`sl-input`))}handleCheckedChange(){this.input.checked=this.checked,this.formControlController.updateValidity()}handleDisabledChange(){this.formControlController.setValidity(!0)}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return v`
      <div
        class=${F({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${F({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${z(this.value)}
            .checked=${su(this.checked)}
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
    `}};J.styles=[D,ou,iu],k([M(`input[type="checkbox"]`)],J.prototype,`input`,2),k([j()],J.prototype,`hasFocus`,2),k([A()],J.prototype,`title`,2),k([A()],J.prototype,`name`,2),k([A()],J.prototype,`value`,2),k([A({reflect:!0})],J.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],J.prototype,`disabled`,2),k([A({type:Boolean,reflect:!0})],J.prototype,`checked`,2),k([au(`checked`)],J.prototype,`defaultChecked`,2),k([A({reflect:!0})],J.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],J.prototype,`required`,2),k([A({attribute:`help-text`})],J.prototype,`helpText`,2),k([I(`checked`,{waitUntilFirstUpdate:!0})],J.prototype,`handleCheckedChange`,1),k([I(`disabled`,{waitUntilFirstUpdate:!0})],J.prototype,`handleDisabledChange`,1),J.define(`sl-switch`);var cu=class extends eo{constructor(e){if(super(e),this.it=b,e.type!==P.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===b||e==null)return this._t=void 0,this.it=e;if(e===y)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};cu.directiveName=`unsafeHTML`,cu.resultType=1;var lu=class extends cu{};lu.directiveName=`unsafeSVG`,lu.resultType=2;var uu=da(lu),du=`m 239.41,180.8 q 8.82,0 14.04,5.8 5.22,5.68 5.22,15.31 0,2.78 -0.23,4.29 -1.39,11.02 -8.12,17.75 -6.61,6.61 -16.12,6.61 h -7.31 q -0.46,0 -0.7,0.58 l -3.6,29.46 q -0.12,0.58 -0.58,1.04 -0.35,0.35 -0.93,0.35 h -16.01 q -0.58,0 -0.93,-0.35 -0.35,-0.46 -0.23,-1.04 l 9.63,-78.42 q 0.12,-0.58 0.46,-0.93 0.46,-0.46 1.04,-0.46 z m -7.54,34.92 q 3.48,0 5.68,-2.9 2.2,-3.02 2.2,-8.35 0,-3.48 -1.51,-5.34 -1.51,-1.86 -4.18,-1.86 h -3.13 q -0.58,0 -0.58,0.58 l -2.2,17.28 q 0,0.58 0.46,0.58 z M 287.9,262 q -1.28,0 -1.39,-1.16 l -3.83,-30.74 q -0.12,-0.46 -0.58,-0.46 h -1.62 q -0.46,0 -0.7,0.58 l -3.71,30.39 q -0.12,0.58 -0.58,1.04 -0.35,0.35 -0.93,0.35 h -16.01 q -0.58,0 -0.93,-0.35 -0.35,-0.46 -0.23,-1.04 l 9.63,-78.42 q 0.12,-0.58 0.46,-0.93 0.46,-0.46 1.04,-0.46 h 24.24 q 8.93,0 14.04,5.68 5.22,5.68 5.22,15.2 0,2.78 -0.23,4.29 -0.81,6.5 -3.83,11.72 -2.9,5.1 -7.42,8.24 -0.23,0.12 -0.35,0.35 -0.12,0.12 0,0.35 l 5.45,33.76 v 0.23 q 0,1.39 -1.28,1.39 z m -3.48,-64.73 q -0.46,0 -0.7,0.58 l -1.97,16.47 q 0,0.58 0.46,0.58 h 3.13 q 3.48,0 5.68,-2.78 2.2,-2.9 2.2,-7.89 0,-3.36 -1.51,-5.1 -1.51,-1.86 -4.18,-1.86 z`,ed=`m 187.89,316.46 q -4.87,0 -7.66,-2.67 -2.78,-2.67 -2.78,-7.31 0,-0.64 0.12,-1.91 l 2.2,-17.81 q 0.64,-5.45 4.23,-8.64 3.6,-3.19 8.93,-3.19 4.87,0 7.66,2.67 2.84,2.61 2.84,7.19 0,0.58 -0.12,1.97 l -0.06,0.52 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 l -8.06,0.35 q -0.64,0 -0.58,-0.7 l 0.23,-1.57 q 0.12,-1.33 -0.46,-2.09 -0.58,-0.81 -1.68,-0.81 -1.1,0 -1.86,0.81 -0.75,0.75 -0.93,2.09 l -2.38,19.31 q -0.12,1.28 0.41,2.09 0.58,0.75 1.68,0.75 1.1,0 1.86,-0.75 0.81,-0.81 0.99,-2.09 l 0.17,-1.68 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 l 7.95,0.35 q 0.64,0 0.64,0.7 l -0.12,0.52 q -0.64,5.39 -4.29,8.64 -3.6,3.25 -8.93,3.25 z m 36.18,-30.91 q 3.42,0 5.1,2.03 1.68,1.97 1.68,5.68 0,1.16 -0.17,2.49 l -2.44,19.55 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 2.32,-18.91 q 0.06,-0.29 0.06,-0.75 0,-1.86 -1.51,-1.86 -0.93,0 -1.57,0.7 -0.58,0.7 -0.75,1.97 l -2.32,18.85 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 4.81,-39.21 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -1.45,11.77 q 0,0.12 0.12,0.12 0.17,0 0.52,-0.35 1.97,-2.09 4.93,-2.09 z m 26.72,1.16 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -3.54,28.59 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 0.23,-1.51 q 0,-0.23 -0.12,-0.23 -0.12,0 -0.23,0.17 -1.97,2.73 -5.45,2.73 -6.67,0 -6.67,-7.48 0,-1.28 0.17,-2.55 l 1.33,-10.85 q 1.28,-10.03 8.93,-10.03 3.48,0 4.81,2.78 0.06,0.23 0.17,0.23 0.12,-0.06 0.17,-0.29 z m -4.64,21.52 q 0.93,0 1.57,-0.7 0.64,-0.7 0.75,-1.86 l 1.1,-9.34 q 0.06,-0.17 0.06,-0.58 0,-0.87 -0.46,-1.39 -0.46,-0.58 -1.22,-0.58 -0.81,0 -1.45,0.7 -0.58,0.7 -0.7,1.86 l -1.16,9.34 q -0.12,1.16 0.29,1.86 0.41,0.7 1.22,0.7 z m 27.13,8.24 q -4.7,0 -7.42,-2.15 -2.73,-2.2 -2.73,-5.86 0,-0.75 0.06,-1.16 l 0.06,-0.35 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 7.54 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 v 0.12 q -0.12,1.04 0.46,1.68 0.64,0.58 1.51,0.58 0.87,0 1.39,-0.52 0.52,-0.58 0.52,-1.45 0,-0.93 -0.93,-1.45 -0.93,-0.58 -2.78,-1.22 l -1.1,-0.35 q -2.61,-0.93 -4.41,-2.78 -1.8,-1.91 -1.8,-5.16 0,-0.87 0.06,-1.33 0.58,-4.41 3.77,-6.96 3.19,-2.55 7.95,-2.55 4.47,0 7.02,2.32 2.61,2.32 2.61,6.21 0,0.46 -0.12,1.51 -0.12,0.64 -0.75,0.64 h -7.31 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 v -0.46 q 0.12,-0.93 -0.35,-1.45 -0.41,-0.58 -1.22,-0.58 -0.99,0 -1.57,0.75 -0.52,0.7 -0.52,1.57 0,1.1 1.04,1.8 1.1,0.7 2.84,1.28 3.42,1.16 5.51,2.9 2.09,1.68 2.09,4.93 0,4.64 -3.42,7.42 -3.36,2.78 -8.76,2.78 z m 40.29,-13.51 q 0,0.29 -0.23,0.52 -0.23,0.17 -0.52,0.17 h -12.24 q -0.23,0 -0.35,0.29 l -0.17,1.74 q -0.12,1.16 0.29,1.86 0.46,0.7 1.33,0.7 1.45,0 2.26,-2.03 0.17,-0.64 0.81,-0.64 l 7.66,0.46 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.52 -0.87,4.87 -3.94,7.31 -3.02,2.38 -8.35,2.38 -4.87,0 -7.54,-2.2 -2.67,-2.26 -2.67,-6.26 0,-0.52 0.12,-1.57 l 1.33,-10.85 q 0.58,-4.52 3.89,-7.25 3.36,-2.78 8.64,-2.78 4.81,0 7.48,2.32 2.67,2.26 2.67,6.21 0,0.46 -0.12,1.51 z m -10.09,-9.16 q -0.87,0 -1.51,0.75 -0.64,0.7 -0.75,1.8 l -0.23,1.8 q -0.12,0.29 0.23,0.29 h 3.31 q 0.23,0 0.35,-0.29 l 0.17,-1.8 q 0.06,-0.17 0.06,-0.58 0,-0.87 -0.46,-1.39 -0.41,-0.58 -1.16,-0.58 z m 32.29,-8.18 q 1.33,0 2.32,0.64 0.35,0.35 0.23,0.87 l -2.32,8.18 q -0.17,0.64 -0.81,0.46 -0.81,-0.23 -1.39,-0.23 -0.99,0 -1.86,0.35 -1.04,0.35 -1.86,1.45 -0.75,1.1 -0.93,2.44 l -1.91,15.49 q -0.06,0.29 -0.29,0.52 -0.17,0.17 -0.46,0.17 h -8 q -0.29,0 -0.46,-0.17 -0.17,-0.23 -0.12,-0.52 l 3.54,-28.54 q 0.06,-0.29 0.23,-0.46 0.23,-0.23 0.52,-0.23 h 8 q 0.29,0 0.46,0.23 0.17,0.17 0.12,0.46 l -0.23,1.86 q -0.06,0.23 0,0.29 0.12,0 0.23,-0.17 1.86,-3.07 4.99,-3.07 z`,td=`48 116 416 300`,nd={xl:188,xr:324,r:110,cy:256},rd=28,id=[{index:27,r:13,opacity:1},{index:26,r:11,opacity:.8},{index:25,r:9,opacity:.55},{index:24,r:7,opacity:.35}];function ad(e){let{xl:t,xr:n,r,cy:i}=nd,a=n-t,o=Math.PI*r,s=e/rd*(2*a+2*o);if(s<o){let e=Math.PI/2-s/r;return[n+r*Math.cos(e),i+r*Math.sin(e)]}if((s-=o)<a)return[n-s,i-r];if((s-=a)<o){let e=-Math.PI/2-s/r;return[t+r*Math.cos(e),i+r*Math.sin(e)]}return s-=o,[t+s,i+r]}var od=([e,t],n,r=``)=>`<circle cx="${e.toFixed(1)}" cy="${t.toFixed(1)}" r="${n}"${r}/>`;function sd(e=`var(--theme-color)`,t=!0){return`<rect x="78" y="146" width="356" height="220" rx="110" fill="none" stroke="${e}" stroke-width="40"/><g fill="white" opacity="0.35">${Array.from({length:id[id.length-1].index-1},(e,t)=>od(ad(t+1),6)).join(``)}</g><rect x="317" y="326" width="14" height="80" rx="7" fill="white"/><g fill="#22c55e" stroke="black" stroke-width="4">${id.map(e=>od(ad(e.index),e.r,e.opacity<1?` opacity="${e.opacity}"`:``)).join(``)}</g>`+(t?`<path d="${du}" fill="white"/><path d="${ed}" fill="#14b8a6"/>`:``)}var cd=o`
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
`,ld=o`
  :host {
    display: inline-block;
  }

  .button-group {
    display: flex;
    flex-wrap: nowrap;
  }
`,ud=class extends N{constructor(){super(...arguments),this.disableRole=!1,this.label=``}handleFocus(e){Y(e.target)?.toggleAttribute(`data-sl-button-group__button--focus`,!0)}handleBlur(e){Y(e.target)?.toggleAttribute(`data-sl-button-group__button--focus`,!1)}handleMouseOver(e){Y(e.target)?.toggleAttribute(`data-sl-button-group__button--hover`,!0)}handleMouseOut(e){Y(e.target)?.toggleAttribute(`data-sl-button-group__button--hover`,!1)}handleSlotChange(){let e=[...this.defaultSlot.assignedElements({flatten:!0})];e.forEach(t=>{let n=e.indexOf(t),r=Y(t);r&&(r.toggleAttribute(`data-sl-button-group__button`,!0),r.toggleAttribute(`data-sl-button-group__button--first`,n===0),r.toggleAttribute(`data-sl-button-group__button--inner`,n>0&&n<e.length-1),r.toggleAttribute(`data-sl-button-group__button--last`,n===e.length-1),r.toggleAttribute(`data-sl-button-group__button--radio`,r.tagName.toLowerCase()===`sl-radio-button`))})}render(){return v`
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
    `}};ud.styles=[D,ld],k([M(`slot`)],ud.prototype,`defaultSlot`,2),k([j()],ud.prototype,`disableRole`,2),k([A()],ud.prototype,`label`,2);function Y(e){let t=`sl-button, sl-radio-button`;return e.closest(t)??e.querySelector(t)}var X=class extends N{constructor(){super(...arguments),this.formControlController=new dl(this),this.hasSlotController=new E(this,`help-text`,`label`),this.customValidityMessage=``,this.hasButtonGroup=!1,this.errorMessage=``,this.defaultValue=``,this.label=``,this.helpText=``,this.name=`option`,this.value=``,this.size=`medium`,this.form=``,this.required=!1}get validity(){let e=this.required&&!this.value;return this.customValidityMessage===``?e?tu:eu:nu}get validationMessage(){let e=this.required&&!this.value;return this.customValidityMessage===``?e?this.validationInput.validationMessage:``:this.customValidityMessage}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value}firstUpdated(){this.formControlController.updateValidity()}getAllRadios(){return[...this.querySelectorAll(`sl-radio, sl-radio-button`)]}handleRadioClick(e){let t=e.target.closest(`sl-radio, sl-radio-button`),n=this.getAllRadios(),r=this.value;t&&!t.disabled&&(this.value=t.value,n.forEach(e=>e.checked=e===t),this.value!==r&&(this.emit(`sl-change`),this.emit(`sl-input`)))}handleKeyDown(e){if(![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `].includes(e.key))return;let t=this.getAllRadios().filter(e=>!e.disabled),n=t.find(e=>e.checked)??t[0],r=e.key===` `?0:[`ArrowUp`,`ArrowLeft`].includes(e.key)?-1:1,i=this.value,a=t.indexOf(n)+r;a<0&&(a=t.length-1),a>t.length-1&&(a=0),this.getAllRadios().forEach(e=>{e.checked=!1,this.hasButtonGroup||e.setAttribute(`tabindex`,`-1`)}),this.value=t[a].value,t[a].checked=!0,this.hasButtonGroup?t[a].shadowRoot.querySelector(`button`).focus():(t[a].setAttribute(`tabindex`,`0`),t[a].focus()),this.value!==i&&(this.emit(`sl-change`),this.emit(`sl-input`)),e.preventDefault()}handleLabelClick(){this.focus()}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}async syncRadioElements(){let e=this.getAllRadios();if(await Promise.all(e.map(async e=>{await e.updateComplete,e.checked=e.value===this.value,e.size=this.size})),this.hasButtonGroup=e.some(e=>e.tagName.toLowerCase()===`sl-radio-button`),e.length>0&&!e.some(e=>e.checked)){if(this.hasButtonGroup){let t=e[0].shadowRoot?.querySelector(`button`);t&&t.setAttribute(`tabindex`,`0`)}else e[0].setAttribute(`tabindex`,`0`)}if(this.hasButtonGroup){let e=this.shadowRoot?.querySelector(`sl-button-group`);e&&(e.disableRole=!0)}}syncRadios(){customElements.get(`sl-radio`)&&customElements.get(`sl-radio-button`)?this.syncRadioElements():(customElements.get(`sl-radio`)?this.syncRadioElements():customElements.whenDefined(`sl-radio`).then(()=>this.syncRadios()),customElements.get(`sl-radio-button`)?this.syncRadioElements():customElements.whenDefined(`sl-radio-button`).then(()=>this.syncRadios()))}updateCheckedRadio(){this.getAllRadios().forEach(e=>e.checked=e.value===this.value),this.formControlController.setValidity(this.validity.valid)}handleSizeChange(){this.syncRadios()}handleValueChange(){this.hasUpdated&&this.updateCheckedRadio()}checkValidity(){let e=this.required&&!this.value,t=this.customValidityMessage!==``;return e||t?(this.formControlController.emitInvalidEvent(),!1):!0}getForm(){return this.formControlController.getForm()}reportValidity(){let e=this.validity.valid;return this.errorMessage=this.customValidityMessage||e?``:this.validationInput.validationMessage,this.formControlController.setValidity(e),this.validationInput.hidden=!0,clearTimeout(this.validationTimeout),e||(this.validationInput.hidden=!1,this.validationInput.reportValidity(),this.validationTimeout=setTimeout(()=>this.validationInput.hidden=!0,1e4)),e}setCustomValidity(e=``){this.customValidityMessage=e,this.errorMessage=e,this.validationInput.setCustomValidity(e),this.formControlController.updateValidity()}focus(e){let t=this.getAllRadios(),n=t.find(e=>e.checked),r=t.find(e=>!e.disabled),i=n||r;i&&i.focus(e)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=v`
      <slot @slotchange=${this.syncRadios} @click=${this.handleRadioClick} @keydown=${this.handleKeyDown}></slot>
    `;return v`
      <fieldset
        part="form-control"
        class=${F({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--radio-group":!0,"form-control--has-label":n,"form-control--has-help-text":r})}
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

          ${this.hasButtonGroup?v`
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
    `}};X.styles=[D,ou,cd],X.dependencies={"sl-button-group":ud},k([M(`slot:not([name])`)],X.prototype,`defaultSlot`,2),k([M(`.radio-group__validation-input`)],X.prototype,`validationInput`,2),k([j()],X.prototype,`hasButtonGroup`,2),k([j()],X.prototype,`errorMessage`,2),k([j()],X.prototype,`defaultValue`,2),k([A()],X.prototype,`label`,2),k([A({attribute:`help-text`})],X.prototype,`helpText`,2),k([A()],X.prototype,`name`,2),k([A({reflect:!0})],X.prototype,`value`,2),k([A({reflect:!0})],X.prototype,`size`,2),k([A({reflect:!0})],X.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],X.prototype,`required`,2),k([I(`size`,{waitUntilFirstUpdate:!0})],X.prototype,`handleSizeChange`,1),k([I(`value`)],X.prototype,`handleValueChange`,1),X.define(`sl-radio-group`);var dd=o`
  ${ru}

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
`,Z=class extends N{constructor(){super(...arguments),this.hasSlotController=new E(this,`[default]`,`prefix`,`suffix`),this.hasFocus=!1,this.checked=!1,this.disabled=!1,this.size=`medium`,this.pill=!1}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`presentation`)}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleClick(e){this.disabled?(e.preventDefault(),e.stopPropagation()):this.checked=!0}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){return R`
      <div part="base" role="presentation">
        <button
          part="${`button${this.checked?` button--checked`:``}`}"
          role="radio"
          aria-checked="${this.checked}"
          class=${F({button:!0,"button--default":!0,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--checked":this.checked,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--outline":!0,"button--pill":this.pill,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
          aria-disabled=${this.disabled}
          type="button"
          value=${z(this.value)}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @click=${this.handleClick}
        >
          <slot name="prefix" part="prefix" class="button__prefix"></slot>
          <slot part="label" class="button__label"></slot>
          <slot name="suffix" part="suffix" class="button__suffix"></slot>
        </button>
      </div>
    `}};Z.styles=[D,dd],k([M(`.button`)],Z.prototype,`input`,2),k([M(`.hidden-input`)],Z.prototype,`hiddenInput`,2),k([j()],Z.prototype,`hasFocus`,2),k([A({type:Boolean,reflect:!0})],Z.prototype,`checked`,2),k([A()],Z.prototype,`value`,2),k([A({type:Boolean,reflect:!0})],Z.prototype,`disabled`,2),k([A({reflect:!0})],Z.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],Z.prototype,`pill`,2),k([I(`disabled`,{waitUntilFirstUpdate:!0})],Z.prototype,`handleDisabledChange`,1),Z.define(`sl-radio-button`);var ef=o`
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
`,Q=class extends N{constructor(){super(...arguments),this.formControlController=new dl(this,{assumeInteractionOn:[`sl-blur`,`sl-input`]}),this.hasSlotController=new E(this,`help-text`,`label`),this.localize=new al(this),this.hasFocus=!1,this.title=``,this.__numberInput=Object.assign(document.createElement(`input`),{type:`number`}),this.__dateInput=Object.assign(document.createElement(`input`),{type:`date`}),this.type=`text`,this.name=``,this.value=``,this.defaultValue=``,this.size=`medium`,this.filled=!1,this.pill=!1,this.label=``,this.helpText=``,this.clearable=!1,this.disabled=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.noSpinButtons=!1,this.form=``,this.required=!1,this.spellcheck=!0}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}firstUpdated(){this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`sl-blur`)}handleChange(){this.value=this.input.value,this.emit(`sl-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`sl-clear`),this.emit(`sl-input`),this.emit(`sl-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.emit(`sl-focus`)}handleInput(){this.value=this.input.value,this.formControlController.updateValidity(),this.emit(`sl-input`)}handleInvalid(e){this.formControlController.setValidity(!1),this.formControlController.emitInvalidEvent(e)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&this.formControlController.submit()})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.formControlController.setValidity(this.disabled)}handleStepChange(){this.input.step=String(this.step),this.formControlController.updateValidity()}async handleValueChange(){await this.updateComplete,this.formControlController.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.input.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return this.input.reportValidity()}setCustomValidity(e){this.input.setCustomValidity(e),this.formControlController.updateValidity()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return v`
      <div
        part="form-control"
        class=${F({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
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
            class=${F({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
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
              name=${z(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${z(this.placeholder)}
              minlength=${z(this.minlength)}
              maxlength=${z(this.maxlength)}
              min=${z(this.min)}
              max=${z(this.max)}
              step=${z(this.step)}
              .value=${su(this.value)}
              autocapitalize=${z(this.autocapitalize)}
              autocomplete=${z(this.autocomplete)}
              autocorrect=${z(this.autocorrect)}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${z(this.pattern)}
              enterkeyhint=${z(this.enterkeyhint)}
              inputmode=${z(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @invalid=${this.handleInvalid}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?v`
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
            ${this.passwordToggle&&!this.disabled?v`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?v`
                          <slot name="show-password-icon">
                            <sl-icon name="eye-slash" library="system"></sl-icon>
                          </slot>
                        `:v`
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
    `}};Q.styles=[D,ou,ef],Q.dependencies={"sl-icon":L},k([M(`.input__control`)],Q.prototype,`input`,2),k([j()],Q.prototype,`hasFocus`,2),k([A()],Q.prototype,`title`,2),k([A({reflect:!0})],Q.prototype,`type`,2),k([A()],Q.prototype,`name`,2),k([A()],Q.prototype,`value`,2),k([au()],Q.prototype,`defaultValue`,2),k([A({reflect:!0})],Q.prototype,`size`,2),k([A({type:Boolean,reflect:!0})],Q.prototype,`filled`,2),k([A({type:Boolean,reflect:!0})],Q.prototype,`pill`,2),k([A()],Q.prototype,`label`,2),k([A({attribute:`help-text`})],Q.prototype,`helpText`,2),k([A({type:Boolean})],Q.prototype,`clearable`,2),k([A({type:Boolean,reflect:!0})],Q.prototype,`disabled`,2),k([A()],Q.prototype,`placeholder`,2),k([A({type:Boolean,reflect:!0})],Q.prototype,`readonly`,2),k([A({attribute:`password-toggle`,type:Boolean})],Q.prototype,`passwordToggle`,2),k([A({attribute:`password-visible`,type:Boolean})],Q.prototype,`passwordVisible`,2),k([A({attribute:`no-spin-buttons`,type:Boolean})],Q.prototype,`noSpinButtons`,2),k([A({reflect:!0})],Q.prototype,`form`,2),k([A({type:Boolean,reflect:!0})],Q.prototype,`required`,2),k([A()],Q.prototype,`pattern`,2),k([A({type:Number})],Q.prototype,`minlength`,2),k([A({type:Number})],Q.prototype,`maxlength`,2),k([A()],Q.prototype,`min`,2),k([A()],Q.prototype,`max`,2),k([A()],Q.prototype,`step`,2),k([A()],Q.prototype,`autocapitalize`,2),k([A()],Q.prototype,`autocorrect`,2),k([A()],Q.prototype,`autocomplete`,2),k([A({type:Boolean})],Q.prototype,`autofocus`,2),k([A()],Q.prototype,`enterkeyhint`,2),k([A({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],Q.prototype,`spellcheck`,2),k([A()],Q.prototype,`inputmode`,2),k([I(`disabled`,{waitUntilFirstUpdate:!0})],Q.prototype,`handleDisabledChange`,1),k([I(`step`,{waitUntilFirstUpdate:!0})],Q.prototype,`handleStepChange`,1),k([I(`value`,{waitUntilFirstUpdate:!0})],Q.prototype,`handleValueChange`,1),Q.define(`sl-input`);var tf=[`800`,`1500`,`1600`,`3000`,`3200`],nf=`pr-chaser:setup`,rf=class extends C{static styles=o`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            background-color: black;
            width: 100%;
            height: 100%;
            --sl-color-primary-50: var(--sl-color-teal-50);
            --sl-color-primary-100: var(--sl-color-teal-100);
            --sl-color-primary-200: var(--sl-color-teal-200);
            --sl-color-primary-300: var(--sl-color-teal-300);
            --sl-color-primary-400: var(--sl-color-teal-400);
            --sl-color-primary-500: var(--sl-color-teal-500);
            --sl-color-primary-600: var(--theme-color);
            --sl-color-primary-700: var(--sl-color-teal-700);
            --sl-color-primary-800: var(--sl-color-teal-800);
            --sl-color-primary-900: var(--sl-color-teal-900);
            --sl-color-primary-950: var(--sl-color-teal-950);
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
    `;static get properties(){return{distance:{type:Number,reflectToAttribute:!0,attribute:!0},pr:{type:Number,reflectToAttribute:!0,attribute:!0},_error:{state:!0}}}set distance(e){let t=this._distance;this._distance=e,this.requestUpdate(`distance`,t)}get distance(){return this._distance}set pr(e){let t=this._pr;this._pr=e,this.requestUpdate(`pr`,t)}get pr(){return this._pr}firstUpdated(){this._distanceGroup=this.shadowRoot.querySelector(`#distance`),this._minutesInput=this.shadowRoot.querySelector(`#minutes-pr`),this._secondsInput=this.shadowRoot.querySelector(`#seconds-pr`)}constructor(){super(),this._distance=0,this._pr=0,this._error=``,this._saved=this._loadSaved()}_loadSaved(){let e={distance:`1600`,minutes:`5`,seconds:`29`};try{Object.assign(e,JSON.parse(localStorage.getItem(nf)))}catch{}return tf.includes(e.distance)||(e.distance=`1600`),e}_onTimeInput(e){this._error=``,e.target===this._minutesInput&&e.target.value.length>=2&&this._secondsInput.focus()}_onTimeKeydown(e){e.key===`Enter`&&(e.target===this._minutesInput?this._secondsInput.focus():this._moveToRace())}_moveToRace(){let e=this._distanceGroup.value,t=Number(this._minutesInput.value),n=Number(this._secondsInput.value);if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||t>=60||n<0||n>=60){this._error=`Enter minutes and seconds between 0 and 59.`;return}if(t===0&&n===0){this._error=`Enter a PR time greater than zero.`;return}this._error=``;try{localStorage.setItem(nf,JSON.stringify({distance:e,minutes:String(t),seconds:String(n)}))}catch{}this.shadowRoot.host.style.display=`none`,this.distance=e,this.pr=this._calculatePRinMilliseconds(t,n);let r=new CustomEvent(`distance-changed`,{detail:{message:`distance changed`,distance:this.distance},bubbles:!0,composed:!0});this.dispatchEvent(r),r=new CustomEvent(`pr-changed`,{detail:{message:`pr changed`,pr:this.pr},bubbles:!0,composed:!0}),this.dispatchEvent(r)}_calculatePRinMilliseconds(e,t){return(e*60+t)*1e3}render(){return v`
            <div class="root">
                <div class="content">
                    <svg class="logo" viewBox="${td}" role="img" aria-label="PR Chaser">${uu(sd())}</svg>
                    <div class="section">
                        <div class="pr-panel-title">Select Distance (m):</div>
                        <sl-radio-group id="distance" value="${this._saved.distance}">
                            ${tf.map(e=>v`<sl-radio-button value="${e}">${e}</sl-radio-button>`)}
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
                    ${this._error?v`<div class="error" role="alert">${this._error}</div>`:``}
                    <sl-button variant="primary" size="large" @click="${this._moveToRace}">Next</sl-button>
                </div>
            </div>
        `}};customElements.define(`setup-panel`,rf);var af=`pr-chaser:settings`,of={miles:{meters:1609.344,short:`/mi`,long:`min/mile`},km:{meters:1e3,short:`/km`,long:`min/km`}};function sf(){let e={units:`miles`};try{Object.assign(e,JSON.parse(localStorage.getItem(af)))}catch{}return of[e.units]||(e.units=`miles`),e}B.define(`sl-icon-button`);var cf={x:36,y:36,width:288,height:138},$=60,lf=6,uf=Array.from({length:$},(e,t)=>function(e){let t=cf.height/2,n=cf.y+t,r=cf.x+t,i=cf.x+cf.width-t,a=i-r,o=Math.PI*t,s=(e%1+1)%1*(2*a+2*o);if(s<o){let e=Math.PI/2-s/t;return{x:i+t*Math.cos(e),y:n+t*Math.sin(e)}}if((s-=o)<a)return{x:i-s,y:n-t};if((s-=a)<o){let e=-Math.PI/2-s/t;return{x:r+t*Math.cos(e),y:n+t*Math.sin(e)}}return s-=o,{x:r+s,y:n+t}}(t/$)),df=class extends C{static styles=o`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            width: 100vw;
            height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .header {
            width: 100vw;
            font-size: 1.5rem;
            height: 10vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: 10px;
        }

        .split {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 6px 2px;
            border: solid 1px var(--state-color);
            border-radius: 12px;
            background: color-mix(in srgb, var(--state-color) 20%, transparent);
            font-size: 0.85rem;
        }

        .split-lap {
            opacity: 0.7;
        }

        .split-time {
            font-size: 1.1rem;
            font-weight: bold;
        }

        .split-delta {
            color: var(--state-color-light);
        }

        .splits {
            flex: 1;
            box-sizing: border-box;
            width: 100vw;
            min-height: 20vh;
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
            margin-top: 3vh;
        }

        .track {
            position: relative;
            width: min(94vw, 380px);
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
            fill: black;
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
            font-size: min(2.5rem, 9.5vw);
        }

        .lap-count {
            font-size: 1.1rem;
            color: var(--sl-color-teal-300);
        }

        .timer-buttons {
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-top: 10px;
            width: 100%;
        }

        #startButton {
            touch-action: manipulation;
            background-color: var(--theme-color);
            border: solid 1px var(--sl-color-teal-300);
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
            padding: 8px 20px 0;
            display: flex;
            flex-direction: column;
            border-top: solid 2px white;
            margin-top: 3vh;
            margin-bottom: 3vh;
        }

        .ahead {
            --state-color: #069a17;
            --state-color-light: var(--sl-color-green-400);
        }

        .behind {
            --state-color: #c42b2b;
            --state-color-light: var(--sl-color-red-400);
        }

        .projected-row {
            display: flex;
            justify-content: space-between;
            font-size: 1.2rem;
        }

        .delta {
            color: var(--state-color);
        }

        .timeline {
            position: relative;
            height: 8px;
            margin: 16px 0 10px;
            background: #333;
            border-radius: 4px;
        }

        .timeline-delta {
            position: absolute;
            top: 0;
            bottom: 0;
            background: var(--state-color);
        }

        .timeline-pr {
            position: absolute;
            left: 50%;
            top: -6px;
            width: 2px;
            height: 20px;
            background: white;
        }

        .timeline-marker {
            position: absolute;
            top: 50%;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 2px solid white;
            background: var(--state-color);
            transform: translate(-50%, -50%);
        }

        .timeline-labels {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            font-size: 0.9rem;
        }

        .timeline-labels span:last-child {
            text-align: right;
        }

        .projected-pace {
            color: var(--sl-color-teal-400);
            font-size: 1.2rem;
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
            gap: 8px;
            padding-bottom: 8px;
        }

        .results {
            --sl-color-primary-500: var(--sl-color-teal-500);
            --sl-color-primary-600: var(--theme-color);
            --sl-color-primary-700: var(--sl-color-teal-700);
            position: fixed;
            inset: 0;
            z-index: 20;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 16px;
            background: black;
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
            background: black;
        }

        .results-actions sl-button {
            flex: 1;
        }

        .results-actions sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }
    `;static get properties(){return{distance:{type:Number,reflectToAttribute:!0,attribute:!0},pr:{type:Number,reflectToAttribute:!0,attribute:!0},splits:{type:Array,reflectToAttribute:!1,attribute:!0},units:{type:String},_projectedFinish:{state:!0},_finished:{state:!0}}}set distance(e){let t=this._distance;this._distance=e,this._calculateNumberOfLaps(),this.requestUpdate(`distance`,t)}get distance(){return this._distance}set pr(e){let t=this._pr;this._pr=e,this.requestUpdate(`pr`,t)}get pr(){return this._pr}set splits(e){let t=this._splits;this._splits=e,this.requestUpdate(`splits`,t)}get splits(){return this._splits}firstUpdated(){this._elapsedTimer=this.shadowRoot.querySelector(`#elapsedTimer`),this._startButton=this.shadowRoot.querySelector(`#startButton`),this._resetButton=this.shadowRoot.querySelector(`#resetButton`),this._lapButton=this.shadowRoot.querySelector(`#lapButton`),this._lights=[...this.shadowRoot.querySelectorAll(`.light`)]}updated(){this._updatePacingLights()}_distance;_pr;_numberOfLapsLeft;_timer;_elapsedTimer;_startButton;_resetButton;_lapButton;_splits=[];_elapsedTime;_startedAt=0;_wakeLock;constructor(){super(),this._distance=0,this._pr=0,this._numberOfLapsLeft=0,this._timer=null,this._elapsedTime=0,this._wakeLock=null,this._projectedFinish=null,this._finished=!1,this.units=sf().units}_calculateNumberOfLaps(){this._numberOfLapsLeft=Math.ceil(this.distance/400)}async _startRace(){if(this._timer!=null)this._syncElapsedTime(),this._updatePacingLights(),clearInterval(this._timer),this._timer=null,this._startButton.name=`play-circle`,this._startButton.label=`start`,this._lapButton.disabled=!0,this._wakeLock&&this._wakeLock.release().then(()=>{this._wakeLock=null});else if(this._startedAt=performance.now()-this._elapsedTime,this._timer=setInterval(()=>this._updateTimerDisplay(),10),this._startButton.name=`pause-circle`,this._startButton.label=`pause`,this._resetButton.disabled=!1,this._lapButton.disabled=!1,`wakeLock`in navigator&&this._wakeLock===null)try{this._wakeLock=await navigator.wakeLock.request(`screen`)}catch(e){console.log(`Error while trying to request Wake Lock : `+e)}}resetRace(){clearInterval(this._timer),this._timer=null,this._elapsedTime=0,this._updatePacingLights(),this.splits=[],this._calculateNumberOfLaps(),this._elapsedTimer.innerHTML=` 00 : 00 : 00`,this._lapButton.disabled=!0,this._projectedFinish=null,this._finished=!1,this._startButton.name=`play-circle`,this._startButton.label=`start`,this._wakeLock&&this._wakeLock.release().then(()=>{this._wakeLock=null})}_syncElapsedTime(){this._elapsedTime=Math.round(performance.now()-this._startedAt)}_updateTimerDisplay(){this._syncElapsedTime(),this._elapsedTimer.innerHTML=this._formatTime(this._elapsedTime),this._updatePacingLights()}_updatePacingLights(){if(!this._lights)return;let e=Number(this.distance),t=this.pr>0?Math.min(this._elapsedTime/this.pr,1)*e:0,n=(1-e%400/400+t/400)*$;this._lights.forEach((e,t)=>{let r=((n-t)%$+$)%$;r>$/2&&(r-=$);let i=r<0?Math.max(0,1+r):Math.max(0,1-r/lf);e.setAttribute(`opacity`,.18+.82*i),e.setAttribute(`r`,1.8+1.6*i)})}_lap(){this._syncElapsedTime();let e=this._splits.reduce((e,t)=>e+t,0);this.splits=[...this._splits,this._elapsedTime-e],this._numberOfLapsLeft--,this._calculateProjectedFinishTime(),this._numberOfLapsLeft===0&&(this._lapButton.disabled=!0,this._startRace(),this._finished=!0)}_calculateProjectedFinishTime(){let e=1;this._splits.length===1&&(this._distance===`1500`?e=400/300:this._distance===`3000`&&(e=2)),this._projectedFinish=this._elapsedTime+this._splits[this._splits.length-1]*e*this._numberOfLapsLeft}_formatShortTime(e){let t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),r=Math.floor(e%1e3/10),i=e=>String(e).padStart(2,`0`);return`${t}:${i(n)}.${i(r)}`}_renderTimeline(){let e=this._projectedFinish,t=e===null?0:e-this.pr,n=t<0?`ahead`:`behind`,r=50+(this.pr>0?Math.max(-1,Math.min(1,t/(this.pr*.1))):0)*50;return v`
            <div class="projected-row">
                <span>Projected ${e===null?`--`:this._formatShortTime(e)}</span>
                ${e===null?``:v`<span class="delta ${n}">${t<0?`Ahead`:`Behind`} ${this._formatShortTime(Math.abs(t))}</span>`}
            </div>
            <div class="timeline ${n}">
                <div class="timeline-delta" style="left: ${Math.min(50,r)}%; width: ${Math.abs(r-50)}%"></div>
                <div class="timeline-pr"></div>
                ${e===null?``:v`<div class="timeline-marker" style="left: ${r}%"></div>`}
            </div>
            <div class="timeline-labels">
                <span>Ahead</span>
                <span>PR ${this._formatShortTime(this.pr)}</span>
                <span>Behind</span>
            </div>
        `}_formatPace(e,t){let n=Math.round(e*60),r=Math.floor(n/60),i=n%60;return`${r}:${i<10?`0`:``}${i} ${t}`}_splitMeters(e){if(e===0){if(this._distance===`1500`)return 300;if(this._distance===`3000`)return 200}return 400}_computePace(e){let t=of[this.units],n=this._splitMeters(e)/t.meters,r=this._splits[e]/6e4;return this._formatPace(r/n,t.short)}_renderSplit(e,t){let n=e-this.pr*this._splitMeters(t)/Number(this.distance);return v`
            <div class="split ${n<=0?`ahead`:`behind`}">
                <div class="split-lap">${t+1}</div>
                <div class="split-time">${this._formatShortTime(e)}</div>
                <div>${this._computePace(t)}</div>
                <div class="split-delta">${this._signedTime(n)}</div>
            </div>
        `}_signedTime(e){return`${e===0?``:e<0?`-`:`+`}${this._formatShortTime(Math.abs(e))}`}_resultSummary(){let e=Number(this.distance),t=this._splits.reduce((e,t)=>e+t,0),n=this._splits.map((t,n)=>({lap:n+1,time:t,pace:this._computePace(n),delta:t-this.pr*this._splitMeters(n)/e})),r=of[this.units];return{distance:e,total:t,totalPace:this._formatPace(t/6e4/(e/r.meters),r.short),delta:t-this.pr,rows:n}}_verdict(e){return e.delta<0?`New PR! ${this._formatShortTime(-e.delta)} faster`:e.delta===0?`Matched your PR`:`${this._formatShortTime(e.delta)} behind PR`}_closeResults(){this._finished=!1}_renderResults(){let e=this._resultSummary(),t=e.delta<=0?`ahead`:`behind`;return v`
            <div class="results">
                <div class="results-card">
                    <svg class="results-logo" viewBox="${td}" aria-hidden="true">${uu(sd())}</svg>
                    <div class="results-distance">${e.distance} m</div>
                    <div class="results-time">${this._formatShortTime(e.total)}</div>
                    <div class="results-verdict ${t}">${this._verdict(e)}</div>
                    <div class="results-table">
                        <div class="results-row results-head"><span>Lap</span><span>Split</span><span>Pace</span><span>+/-</span></div>
                        ${e.rows.map(e=>v`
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
        `}async _share(){let e=this._resultSummary(),t=await this._renderShareImage(e),n=`pr-chaser-${e.distance}m.png`,r=new File([t],n,{type:`image/png`});if(navigator.canShare&&navigator.canShare({files:[r]}))try{await navigator.share({files:[r],title:`PR Chaser`,text:`${e.distance} m in ${this._formatShortTime(e.total)} - ${this._verdict(e)}`})}catch(e){e.name!==`AbortError`&&this._download(t,n)}else this._download(t,n)}_download(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),URL.revokeObjectURL(n)}_loadImage(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e})}async _renderShareImage(e){let t=1080,n=830+(e.rows.length+1)*84+190,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`),a=(e,t=`normal`)=>`${t} ${e}px Roboto, system-ui, sans-serif`;await document.fonts.ready,i.fillStyle=`#000`,i.fillRect(0,0,t,n);let o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${td}" width="416" height="300">${sd(`#008080`)}</svg>`,s=await this._loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`);i.drawImage(s,280,40,520,375);let c=e=>e<=0?`#4ade80`:`#f87171`;i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#9ca3af`,i.font=a(48),i.fillText(`${e.distance} m`,t/2,470),i.fillStyle=`#fff`,i.font=a(180,`bold`),i.fillText(this._formatShortTime(e.total),t/2,600),i.fillStyle=c(e.delta),i.font=a(56),i.fillText(this._verdict(e),t/2,720);let l=[110,340,650,915];i.fillStyle=`#9ca3af`,i.font=a(34),[`Lap`,`Split`,`Pace`,`+/-`].forEach((e,t)=>i.fillText(e,l[t],790));let u=(e,t,n,r)=>{let o=n<=0;i.beginPath(),i.roundRect?i.roundRect(40,e,1e3,72,20):i.rect(40,e,1e3,72),i.fillStyle=o?`rgba(6, 154, 23, 0.22)`:`rgba(196, 43, 43, 0.22)`,i.fill(),i.lineWidth=2,i.strokeStyle=o?`#069a17`:`#c42b2b`,i.stroke(),t.forEach((t,o)=>{i.fillStyle=o===3?c(n):`#fff`,i.font=a(o===1?40:36,r||o===1?`bold`:`normal`),i.fillText(t,l[o],e+36)})};e.rows.forEach((e,t)=>{u(830+t*84,[String(e.lap),this._formatShortTime(e.time),e.pace,this._signedTime(e.delta)],e.delta,!1)});let ee=830+e.rows.length*84+10;return i.fillStyle=`#fff`,i.fillRect(40,ee-14,1e3,3),u(ee,[`Total`,this._formatShortTime(e.total),e.totalPace,this._signedTime(e.delta)],e.delta,!0),i.fillStyle=`#14b8a6`,i.font=a(48,`bold`),i.fillText(`PR Chaser`,t/2,n-80),new Promise(e=>r.toBlob(e,`image/png`))}_computePaceFromDistance(e,t){let n=of[this.units];if(e===0||t===0)return`00:00 ${n.long}`;let r=Number(e)/n.meters,i=t/6e4;return this._formatPace(i/r,n.long)}_lapLabel(){let e=Math.ceil(Number(this.distance)/400);return e===0?``:this.splits.length>=e?`Finished`:`Lap ${this.splits.length+1} / ${e}`}_formatTime(e){let t=e=>String(e).padStart(2,`0`),n=Math.floor(e/6e4),r=Math.floor(e%6e4/1e3),i=Math.floor(e%1e3/10);return`${t(n)} : ${t(r)} : ${t(i)}`}render(){return v`
            <div class="root">
                <div class="header">
                    Distance: ${this.distance}
                    <div class="projected-pace">Pace to PR: ${this._computePaceFromDistance(this.distance,this.pr)}</div>
                </div>
                <div class="timer">
                    <div class="track">
                        <svg viewBox="0 0 360 210" aria-hidden="true">
                            <rect class="lane surface" x="4" y="4" width="352" height="202" rx="101"/>
                            <rect class="lane" x="12" y="12" width="336" height="186" rx="93"/>
                            <rect class="lane" x="20" y="20" width="320" height="170" rx="85"/>
                            <rect class="lane" x="28" y="28" width="304" height="154" rx="77"/>
                            <rect class="lane infield" x="36" y="36" width="288" height="138" rx="69"/>
                            <rect class="finish-line" x="253.5" y="174" width="3" height="32"/>
                            ${uf.map(e=>an`<circle class="light" cx="${e.x}" cy="${e.y}" r="1.8" opacity="0.18"/>`)}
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
        `}};customElements.define(`race-panel`,df);var ep=class extends C{static styles=o`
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
`;static get properties(){return{isMainScreen:{type:Boolean,reflectToAttribute:!0,attribute:!0},settingsOpen:{type:Boolean}}}set isMainScreen(e){let t=this._isMainScreen;this._isMainScreen=e,this.requestUpdate(`isMainScreen`,t)}get isMainScreen(){return this._isMainScreen}_backClicked(){let e=this.settingsOpen;this.dispatchEvent(new CustomEvent(`back-clicked`,{bubbles:!0,composed:!0})),e||(this.isMainScreen=!0)}_settingsClicked(){this.dispatchEvent(new CustomEvent(`settings-clicked`,{bubbles:!0,composed:!0}))}firstUpdated(){}_isMainScreen;constructor(){super(),this._isMainScreen=!0,this.settingsOpen=!1}render(){return v`
    <div class="root">
        <sl-icon-button name="arrow-left-square" label="Back" ?disabled=${this.isMainScreen&&!this.settingsOpen}
            @click="${this._backClicked}"></sl-icon-button>
        <div class="header">PR Chaser</div>
        <sl-icon-button name="gear" label="Settings" @click="${this._settingsClicked}"></sl-icon-button>
    </div>
    `}};customElements.define(`main-header`,ep);var tp=class extends C{static styles=o`
        .root {
            --sl-color-primary-500: var(--sl-color-teal-500);
            --sl-color-primary-600: var(--theme-color);
            --sl-color-primary-700: var(--sl-color-teal-700);
            position: fixed;
            inset: var(--top, 0) 0 0 0;
            z-index: 30;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 24px 16px;
            background: black;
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

        sl-button {
            width: 100%;
        }

        sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }
    `;static get properties(){return{open:{type:Boolean,reflect:!0},_units:{state:!0}}}constructor(){super(),this.open=!1,this._units=sf().units}_unitsChanged(e){this._units=e.target.value,function(e){try{localStorage.setItem(af,JSON.stringify(e))}catch{}}({units:this._units}),this.dispatchEvent(new CustomEvent(`units-changed`,{detail:{units:this._units},bubbles:!0,composed:!0}))}_close(){this.open=!1,this.dispatchEvent(new CustomEvent(`settings-closed`,{bubbles:!0,composed:!0}))}render(){return this.open?v`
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
                    <sl-button variant="primary" size="large" @click="${this._close}">Done</sl-button>
                </div>
            </div>
        `:v``}};customElements.define(`settings-panel`,tp);var np=class extends C{static styles=o`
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
            background-color: black;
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
    `;render(){return v`
        <div id="fullscreen-rotate">
            Please rotate your device to portrait.
        </div>
    `}};customElements.define(`rotate-box`,np),ro(`/will-i-pr/`);var rp=class extends C{static styles=o`
    :host {
      width: 100vw;
      height: 100vh;
      color: white;
      background-color: black;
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
      height: 5vh;
    }
  `;_swAlert;_wb;_wbRegistration=void 0;_mainHeader;_setupPanel;_racePanel;static get properties(){return{viewportWidth:{type:String},viewportHeight:{type:String}}}firstUpdated(){this._swAlert=this.shadowRoot.querySelector(`#sw-alert`),`serviceWorker`in navigator&&window.addEventListener(`load`,async()=>{this._wb=new oi(`./sw.js`),this._wb.addEventListener(`waiting`,()=>this._showSWAlert()),this._wb.addEventListener(`externalwaiting`,()=>this._showSWAlert()),this._wbRegistration=await this._wb.register()}),this._setupPanel=this.shadowRoot.querySelector(`setup-panel`),this._racePanel=this.shadowRoot.querySelector(`race-panel`),this._mainHeader=this.shadowRoot.querySelector(`main-header`)}constructor(){super()}_showSWAlert(){this._swAlert.show()}_reloadSW(){this._wb.addEventListener(`controlling`,()=>{window.location.reload(),this._wbRegistration=void 0}),this._wbRegistration&&this._wbRegistration.waiting&&cr(this._wbRegistration.waiting,{type:`SKIP_WAITING`})}_distanceChanged(e){this._racePanel.distance=e.detail.distance,this._mainHeader.isMainScreen=!1}_prChanged(e){this._racePanel.pr=e.detail.pr}_backClicked(){let e=this.shadowRoot.querySelector(`settings-panel`);e.open?(e.open=!1,this._mainHeader.settingsOpen=!1):(this._setupPanel.style.display=`block`,this._racePanel.resetRace())}_openSettings(){let e=this.shadowRoot.querySelector(`settings-panel`);e.style.setProperty(`--top`,`${this._mainHeader.getBoundingClientRect().bottom}px`),e.open=!0,this._mainHeader.settingsOpen=!0}_settingsClosed(){this._mainHeader.settingsOpen=!1}_unitsChanged(e){this._racePanel.units=e.detail.units}render(){return v`
      <main-header @back-clicked="${this._backClicked}" @settings-clicked="${this._openSettings}"></main-header>
      <rotate-box id="fullscreen-rotate"></rotate-box>
      <setup-panel @distance-changed="${this._distanceChanged}" @pr-changed="${this._prChanged}"></setup-panel>
      <race-panel></race-panel>
      <settings-panel @units-changed="${this._unitsChanged}" @settings-closed="${this._settingsClosed}"></settings-panel>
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
    `}};customElements.define(`main-application`,rp);