/**
 * ==========================================
 * ☀️ SOLAR MASTER CARD
 * https://github.com/xez7082/solar-master-card
 * ==========================================
 * La bibliothèque Lit est incluse juste en dessous (une seule longue ligne) :
 * la carte fonctionne donc sans accès Internet. Ne pas modifier cette ligne.
 */
const CARD_VERSION = '48.9.9';

/*! Lit 3.3.3 — Copyright Google LLC — SPDX-License-Identifier: BSD-3-Clause */
const { LitElement, html, svg, css } = (()=>{var D=Object.defineProperty;var mt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var gt=Object.prototype.hasOwnProperty;var yt=(r,t)=>{for(var e in t)D(r,e,{get:t[e],enumerable:!0})},vt=(r,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of At(t))!gt.call(r,i)&&i!==e&&D(r,i,{get:()=>t[i],enumerable:!(s=mt(t,i))||s.enumerable});return r};var St=r=>vt(D({},"__esModule",{value:!0}),r);var Lt={};yt(Lt,{LitElement:()=>A,css:()=>B,html:()=>ut,svg:()=>$t});var R=globalThis,L=R.ShadowRoot&&(R.ShadyCSS===void 0||R.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,j=Symbol(),Q=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==j)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(L&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Q.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Q.set(e,t))}return t}toString(){return this.cssText}},X=r=>new C(typeof r=="string"?r:r+"",void 0,j),B=(r,...t)=>{let e=r.length===1?r[0]:t.reduce((s,i,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new C(e,r,j)},Y=(r,t)=>{if(L)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=R.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},z=L?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return X(e)})(r):r;var{is:Et,defineProperty:bt,getOwnPropertyDescriptor:Ct,getOwnPropertyNames:wt,getOwnPropertySymbols:xt,getPrototypeOf:Pt}=Object,f=globalThis,tt=f.trustedTypes,Ut=tt?tt.emptyScript:"",Ot=f.reactiveElementPolyfillSupport,w=(r,t)=>r,I={toAttribute(r,t){switch(t){case Boolean:r=r?Ut:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},st=(r,t)=>!Et(r,t),et={attribute:!0,type:String,converter:I,reflect:!1,useDefault:!1,hasChanged:st};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=new WeakMap);var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=et){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&bt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:o}=Ct(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:i,set(n){let l=i?.call(this);o?.call(this,n),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??et}static _$Ei(){if(this.hasOwnProperty(w("elementProperties")))return;let t=Pt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(w("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(w("properties"))){let e=this.properties,s=[...wt(e),...xt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(z(i))}else t!==void 0&&e.push(z(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Y(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:I).toAttribute(e,s.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:I;this._$Em=i;let l=n.fromAttribute(e,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(t!==void 0){let n=this.constructor;if(i===!1&&(o=this[t]),s??(s=n.getPropertyOptions(t)),!((s.hasChanged??st)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},n){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,n??e??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:n}=o,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[w("elementProperties")]=new Map,$[w("finalized")]=new Map,Ot?.({ReactiveElement:$}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.2");var P=globalThis,it=r=>r,k=P.trustedTypes,rt=k?k.createPolicy("lit-html",{createHTML:r=>r}):void 0,ct="$lit$",m=`lit$${Math.random().toFixed(9).slice(2)}$`,pt="?"+m,Ht=`<${pt}>`,v=document,U=()=>v.createComment(""),O=r=>r===null||typeof r!="object"&&typeof r!="function",Z=Array.isArray,Mt=r=>Z(r)||typeof r?.[Symbol.iterator]=="function",V=`[ 	
\f\r]`,x=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ot=/-->/g,nt=/>/g,g=RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ht=/'/g,at=/"/g,dt=/^(?:script|style|textarea|title)$/i,G=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),ut=G(1),$t=G(2),It=G(3),S=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),lt=new WeakMap,y=v.createTreeWalker(v,129);function _t(r,t){if(!Z(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return rt!==void 0?rt.createHTML(t):t}var Nt=(r,t)=>{let e=r.length-1,s=[],i,o=t===2?"<svg>":t===3?"<math>":"",n=x;for(let l=0;l<e;l++){let h=r[l],c,d,a=-1,u=0;for(;u<h.length&&(n.lastIndex=u,d=n.exec(h),d!==null);)u=n.lastIndex,n===x?d[1]==="!--"?n=ot:d[1]!==void 0?n=nt:d[2]!==void 0?(dt.test(d[2])&&(i=RegExp("</"+d[2],"g")),n=g):d[3]!==void 0&&(n=g):n===g?d[0]===">"?(n=i??x,a=-1):d[1]===void 0?a=-2:(a=n.lastIndex-d[2].length,c=d[1],n=d[3]===void 0?g:d[3]==='"'?at:ht):n===at||n===ht?n=g:n===ot||n===nt?n=x:(n=g,i=void 0);let _=n===g&&r[l+1].startsWith("/>")?" ":"";o+=n===x?h+Ht:a>=0?(s.push(c),h.slice(0,a)+ct+h.slice(a)+m+_):h+m+(a===-2?l:_)}return[_t(r,o+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},H=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,n=0,l=t.length-1,h=this.parts,[c,d]=Nt(t,e);if(this.el=r.createElement(c,s),y.currentNode=this.el.content,e===2||e===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(i=y.nextNode())!==null&&h.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let a of i.getAttributeNames())if(a.endsWith(ct)){let u=d[n++],_=i.getAttribute(a).split(m),T=/([.?@])?(.*)/.exec(u);h.push({type:1,index:o,name:T[2],strings:_,ctor:T[1]==="."?q:T[1]==="?"?K:T[1]==="@"?F:b}),i.removeAttribute(a)}else a.startsWith(m)&&(h.push({type:6,index:o}),i.removeAttribute(a));if(dt.test(i.tagName)){let a=i.textContent.split(m),u=a.length-1;if(u>0){i.textContent=k?k.emptyScript:"";for(let _=0;_<u;_++)i.append(a[_],U()),y.nextNode(),h.push({type:2,index:++o});i.append(a[u],U())}}}else if(i.nodeType===8)if(i.data===pt)h.push({type:2,index:o});else{let a=-1;for(;(a=i.data.indexOf(m,a+1))!==-1;)h.push({type:7,index:o}),a+=m.length-1}o++}}static createElement(t,e){let s=v.createElement("template");return s.innerHTML=t,s}};function E(r,t,e=r,s){if(t===S)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,o=O(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=E(r,i._$AS(r,t.values),i,s)),t}var W=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??v).importNode(e,!0);y.currentNode=i;let o=y.nextNode(),n=0,l=0,h=s[0];for(;h!==void 0;){if(n===h.index){let c;h.type===2?c=new M(o,o.nextSibling,this,t):h.type===1?c=new h.ctor(o,h.name,h.strings,this,t):h.type===6&&(c=new J(o,this,t)),this._$AV.push(c),h=s[++l]}n!==h?.index&&(o=y.nextNode(),n++)}return y.currentNode=v,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},M=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=E(this,t,e),O(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==S&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Mt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(v.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=H.createElement(_t(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let o=new W(i,this),n=o.u(this.options);o.p(e),this.T(n),this._$AH=o}}_$AC(t){let e=lt.get(t.strings);return e===void 0&&lt.set(t.strings,e=new H(t)),e}k(t){Z(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let o of t)i===e.length?e.push(s=new r(this.O(U()),this.O(U()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=it(t).nextSibling;it(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},b=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let o=this.strings,n=!1;if(o===void 0)t=E(this,t,e,0),n=!O(t)||t!==this._$AH&&t!==S,n&&(this._$AH=t);else{let l=t,h,c;for(t=o[0],h=0;h<o.length-1;h++)c=E(this,l[s+h],e,h),c===S&&(c=this._$AH[h]),n||(n=!O(c)||c!==this._$AH[h]),c===p?t=p:t!==p&&(t+=(c??"")+o[h+1]),this._$AH[h]=c}n&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},q=class extends b{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},K=class extends b{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},F=class extends b{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=E(this,t,e,0)??p)===S)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},J=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){E(this,t)}};var Tt=P.litHtmlPolyfillSupport;Tt?.(H,M),(P.litHtmlVersions??(P.litHtmlVersions=[])).push("3.3.3");var ft=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let o=e?.renderBefore??null;s._$litPart$=i=new M(t.insertBefore(U(),o),o,void 0,e??{})}return i._$AI(r),i};var N=globalThis,A=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ft(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};A._$litElement$=!0,A.finalized=!0,N.litElementHydrateSupport?.({LitElement:A});var Rt=N.litElementPolyfillSupport;Rt?.({LitElement:A});(N.litElementVersions??(N.litElementVersions=[])).push("4.2.2");return St(Lt);})();

/**
 * ==========================================
 * 🧠 ÉDITEUR DE CONFIGURATION
 * ==========================================
 */
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

const EDITOR_SCHEMAS = {
  tab_solar: [
    { name: "bg_url",           label: "Image de fond (URL)",                        selector: { text: {} } },
    { name: "bg_opacity",       label: "Opacité (0.1 à 1)",                          selector: { number: { min: 0.1, max: 1, step: 0.1 } } },
    { name: "conso_entity",     label: "Import/Export Réseau (W, + import / − export)", selector: { entity: {} } },
    { name: "total_now",        label: "① Production totale du mois (kWh)",          selector: { entity: {} } },
    { name: "solar_target",     label: "② Objectif mensuel (kWh)",                   selector: { entity: {} } },
    { name: "solar_pct_sensor", label: "Capteur % progression (optionnel)",          selector: { entity: {} } },
    { name: "autoconso_pct",    label: "🔄 Autoconsommation du jour (%)",            selector: { entity: {} } },
    { name: "autoconso_nuit",   label: "🌙 Autoconso nuit 20h→8h (kWh ou W)",        selector: { entity: {} } },
    { name: "card_height",      label: "Hauteur (px)",                               selector: { number: { min: 400, max: 1000 } } },
    ...range(1, 4).flatMap(i => [
      { name: `p${i}_name`, label: `Nom Panneau ${i}`,              selector: { text: {} } },
      { name: `p${i}_w`,    label: `Watts actuels Panneau ${i}`,    selector: { entity: {} } },
      { name: `p${i}_max`,  label: `Puissance max Wc Panneau ${i}`, selector: { number: { min: 100, max: 5000, step: 10 } } }
    ]),
    ...range(4, 9).flatMap(i => [
      { name: `d${i}_label`,  label: `Label Info ${i}`,  selector: { text: {} } },
      { name: `d${i}_entity`, label: `Entité Info ${i}`, selector: { entity: {} } }
    ])
  ],
  tab_weather: [
    { name: "weather_entity", label: "Météo Principale", selector: { entity: { domain: "weather" } } },
    { name: "moon_entity",    label: "Phase de Lune (optionnel : calculée sinon)", selector: { entity: {} } },
    { name: "sky_path",       label: "Dossier des images de ciel (défaut : /local/sky)", selector: { text: {} } },
    ...range(1, 9).flatMap(i => [
      { name: `w${i}_l`, label: `Label ${i}`,           selector: { text: {} } },
      { name: `w${i}_e`, label: `Entité ${i}`,          selector: { entity: {} } },
      { name: `w${i}_i`, label: `Icône (mdi:...) ${i}`, selector: { text: {} } }
    ])
  ],
  tab_batt: range(1, 4).flatMap(i => [
    { name: `b${i}_n`,   label: `Nom Bat ${i}`,     selector: { text: {} } },
    { name: `b${i}_s`,   label: `SOC % ${i}`,       selector: { entity: {} } },
    { name: `b${i}_out`, label: `Puissance W ${i} (négatif = charge)`, selector: { entity: {} } },
    { name: `b${i}_inv`, label: `Bat ${i} : inverser le signe (si positif = charge)`, selector: { boolean: {} } },
    { name: `b${i}_t`,   label: `Température ${i}`, selector: { entity: {} } }
  ]),
  tab_eco: [
    { name: "eco_money",    label: "Total Économies (€)", selector: { entity: {} } },
    { name: "eco_day_euro", label: "Gain Jour (€)",       selector: { entity: {} } },
    { name: "main_cons",    label: "Conso Maison (W)",    selector: { entity: {} } },
    ...range(1, 6).flatMap(i => [
      { name: `e${i}_l`, label: `Label ${i}`,  selector: { text: {} } },
      { name: `e${i}_e`, label: `Entité ${i}`, selector: { entity: {} } }
    ])
  ]
};

const EDITOR_TABS = {
  tab_solar:   '☀️ Solar',
  tab_weather: '🌤 Météo',
  tab_batt:    '🔋 Batt',
  tab_eco:     '💰 Éco'
};

class SolarMasterCardEditor extends LitElement {
  static get properties() {
    return {
      hass:         { attribute: false },
      _config:      { state: true },
      _selectedTab: { state: true }
    };
  }
  constructor() { super(); this._selectedTab = 'tab_solar'; }
  setConfig(config) { this._config = config; }

  // ha-form n'utilise pas « label » du schéma : il faut lui fournir cette fonction.
  _computeLabel(schema) { return schema.label || schema.name; }

  _valueChanged(ev) {
    ev.stopPropagation();
    if (!this._config || !this.hass) return;
    const config = { ...this._config, ...ev.detail.value };
    // Un champ vidé est retiré de la configuration
    Object.keys(config).forEach(k => { if (config[k] === '' || config[k] == null) delete config[k]; });
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.hass || !this._config) return html``;
    return html`
      <div class="edit-tabs">
        ${Object.keys(EDITOR_TABS).map(t => html`
          <button type="button" class="${this._selectedTab === t ? 'active' : ''}"
            @click=${() => { this._selectedTab = t; }}>
            ${EDITOR_TABS[t]}
          </button>
        `)}
      </div>
      <ha-form .hass=${this.hass} .data=${this._config}
        .schema=${EDITOR_SCHEMAS[this._selectedTab]}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}></ha-form>
    `;
  }

  static styles = css`
    .edit-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
    button { flex: 1; min-height: 48px; padding: 9px 4px; font-size: 14px; cursor: pointer; background: #111; color: #ddd; border: 1px solid #555; border-radius: 8px; transition: all .2s; }
    button.active { background: linear-gradient(135deg, #ffc107, #ff8f00); color: #000; font-weight: bold; border-color: transparent; }
  `;
}

/**
 * ==========================================
 * ⚡ SOLAR MASTER CARD
 * ==========================================
 */
const NAV_TABS = [
  { key: 'SOLAIRE',  icon: 'mdi:solar-power',    label: 'SOLAR' },
  { key: 'METEO',    icon: 'mdi:weather-cloudy', label: 'MÉTÉO' },
  { key: 'BATTERIE', icon: 'mdi:battery-high',   label: 'BATT'  },
  { key: 'ECONOMIE', icon: 'mdi:cash-multiple',  label: 'ÉCO'   }
];

const MOON_LABELS = {
  new_moon:      '🌑 Nouvelle lune',  waxing_crescent: '🌒 Premier croissant',
  first_quarter: '🌓 1er quartier',   waxing_gibbous:  '🌔 Gibbeuse croissante',
  full_moon:     '🌕 Pleine lune',    waning_gibbous:  '🌖 Gibbeuse décroissante',
  last_quarter:  '🌗 Dernier quartier', waning_crescent: '🌘 Dernier croissant'
};
const MOON_ORDER = Object.keys(MOON_LABELS);

const POWER_FACTORS  = { W: 1, VA: 1, kW: 1000, kVA: 1000, MW: 1e6 };   // → W
const ENERGY_FACTORS = { Wh: 0.001, kWh: 1, MWh: 1000 };                // → kWh
const NO_VALUE = '—';

class SolarMasterCard extends LitElement {
  static getConfigElement() { return document.createElement("solar-master-card-editor"); }
  static getStubConfig()    { return { card_height: 570, bg_opacity: 0.25 }; }
  static get properties() {
    return {
      hass:   { attribute: false },
      config: { attribute: false },
      _tab:   { state: true }
    };
  }

  constructor() { super(); this._tab = 'SOLAIRE'; }

  setConfig(config) {
    if (!config) throw new Error('Solar Master Card : configuration manquante');
    this.config = config;
    // Entités réellement utilisées par la carte (voir shouldUpdate)
    this._watched = ['sun.sun', ...Object.values(config)
      .filter(v => typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v))];
  }

  get _height() { return parseFloat(this.config?.card_height) || 570; }
  getCardSize() { return Math.ceil(this._height / 50); }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }

  /** HA envoie un nouveau « hass » à chaque changement de n'importe quel
   *  appareil : on ne redessine que si une entité de la carte a changé. */
  shouldUpdate(changed) {
    if (!changed.has('hass') || changed.size > 1) return true;
    const old = changed.get('hass');
    if (!old || !this.hass) return true;
    return old.locale !== this.hass.locale
      || old.entities !== this.hass.entities
      || this._watched.some(id => old.states[id] !== this.hass.states[id]);
  }

  /* ── Lecture et mise en forme des capteurs ── */

  _state(id) { return id ? this.hass?.states?.[id] : undefined; }

  /** Valeur numérique d'une entité, ou null si absente / indisponible / texte */
  _num(id) {
    const raw = this._state(id)?.state;
    if (raw == null || String(raw).trim() === '') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  }
  _unit(id) { return this._state(id)?.attributes?.unit_of_measurement || ''; }

  _convert(id, factors) {
    const n = this._num(id);
    return n === null ? null : n * (factors[this._unit(id)] ?? 1);
  }
  _watts(id) { return this._convert(id, POWER_FACTORS); }
  _kwh(id)   { return this._convert(id, ENERGY_FACTORS); }

  /** Nombre au format local ; « — » si la valeur n'est pas disponible */
  _fmt(n, max = 0, min = max) {
    if (n === null || !Number.isFinite(n)) return NO_VALUE;
    const lang = this.hass?.locale?.language || this.hass?.language || 'fr';
    const value = Math.abs(n) < 0.5 * 10 ** -max ? 0 : n;   // évite « -0 »
    return value.toLocaleString(lang, { minimumFractionDigits: min, maximumFractionDigits: max });
  }

  /** { val, unit } prêt à afficher pour un capteur quelconque (nombre ou texte) */
  _display(id) {
    const s = this._state(id);
    if (!s || s.state === 'unavailable' || s.state === 'unknown') return { val: NO_VALUE, unit: '' };
    const n = this._num(id);
    if (n !== null) {
      const precision = this.hass.entities?.[id]?.display_precision;
      return { val: precision != null ? this._fmt(n, precision) : this._fmt(n, 2, 0), unit: this._unit(id) };
    }
    return { val: this.hass.formatEntityState ? this.hass.formatEntityState(s) : s.state, unit: '' };
  }

  render() {
    if (!this.config || !this.hass) return html``;
    const c = this.config;
    return html`
      <ha-card style="height:${this._height}px;">
        <div class="main-container">
          ${c.bg_url ? html`<div class="bg-img" style="background-image:url(${JSON.stringify(c.bg_url)});opacity:${c.bg_opacity ?? 0.25};"></div>` : ''}
          <div class="content-area">
            ${this._tab === 'SOLAIRE'  ? this._renderSolar()   : ''}
            ${this._tab === 'METEO'    ? this._renderWeather() : ''}
            ${this._tab === 'BATTERIE' ? this._renderBattery() : ''}
            ${this._tab === 'ECONOMIE' ? this._renderEco()     : ''}
          </div>
          <nav class="bottom-nav">
            ${NAV_TABS.map(n => html`
              <button type="button" class="nav-item ${this._tab === n.key ? 'active' : ''}"
                aria-pressed="${this._tab === n.key}"
                @click=${() => { this._tab = n.key; }}>
                <ha-icon icon="${n.icon}"></ha-icon>
                <span>${n.label}</span>
              </button>
            `)}
          </nav>
        </div>
      </ha-card>`;
  }

  /* ── Tab: SOLAIRE ── */
  _renderSolar() {
    const c = this.config;
    const net       = this._watts(c.conso_entity);
    const targetKwh = this._kwh(c.solar_target);
    const prodKwh   = this._kwh(c.total_now);

    // Priorité : capteur % direct. Sinon : calcul interne.
    let progress = null;
    if (c.solar_pct_sensor) progress = this._num(c.solar_pct_sensor);
    else if (prodKwh !== null && targetKwh > 0) progress = (prodKwh / targetKwh) * 100;
    const progressCapped = Math.max(0, Math.min(100, progress ?? 0));
    const filledSegs     = Math.floor(progressCapped / 5);

    // Autoconsommation de nuit : en énergie (kWh) ou en puissance (W)
    const nuitIsEnergy = this._unit(c.autoconso_nuit) in ENERGY_FACTORS;
    const nuitVal  = nuitIsEnergy ? this._kwh(c.autoconso_nuit) : this._watts(c.autoconso_nuit);
    const nuitUnit = nuitIsEnergy ? 'kWh' : 'W';

    // Sens du flux réseau ; ni import ni export à 0 W ou si le capteur est indisponible
    const netW = Math.round(net ?? 0);
    const flow = netW > 0
      ? { cls: 'import', icon: 'mdi:transmission-tower',        label: 'IMPORT' }
      : netW < 0
        ? { cls: 'export', icon: 'mdi:transmission-tower-export', label: 'EXPORT' }
        : { cls: '',       icon: 'mdi:transmission-tower',        label: 'RÉSEAU' };
    const monthName = new Date().toLocaleDateString('fr-FR', { month: 'long' }).toUpperCase();

    return html`
      <div class="page page-solar">

        <!-- ── TOP ROW ── -->
        <div class="top-row">
          <div class="net-box ${flow.cls}">
            <ha-icon icon="${flow.icon}"></ha-icon>
            <span>${this._fmt(net === null ? null : Math.abs(net))} <em>W</em></span>
            <small>${flow.label}</small>
            ${flow.cls ? html`
              <div class="flow-dots flow-${flow.cls}"><span></span><span></span><span></span></div>` : ''}
          </div>

          <!-- Centre : production + autoconso côte à côte -->
          <div class="center-prod">
            <div class="month-label">${monthName}</div>
            <div class="prod-ac-row">
              <div class="prod-col">
                <div class="big-w">${this._fmt(prodKwh, 1)}<em class="unit-w"> kWh</em></div>
                <div class="target-info">OBJECTIF <b class="unit-kwh">${this._fmt(targetKwh, 1, 0)} kWh</b></div>
              </div>
              ${c.autoconso_pct ? html`
                <div class="ac-divider"></div>
                <div class="ac-col">
                  <div class="ac-pct">${this._fmt(this._num(c.autoconso_pct))}<em class="ac-unit">%</em></div>
                  <div class="ac-label">AUTOCONSO<br>JOUR</div>
                </div>
              ` : ''}
            </div>
          </div>

          <div class="net-box transparent">
            <ha-icon icon="mdi:sun-compass" style="color:#ffc107;"></ha-icon>
            <span class="prod-tag">PROD</span>
          </div>
        </div>

        <!-- ── PROGRESS + % inline ── -->
        <div class="progress-row">
          <div class="progress-bar">
            ${range(0, 19).map(i => html`
              <div class="seg ${i < filledSegs ? 'on' : i === filledSegs && progressCapped % 5 > 0 ? 'half' : ''}"></div>
            `)}
          </div>
          <span class="progress-pct ${progress > 100 ? 'over' : ''}">${this._fmt(progress)}<em>%</em></span>
        </div>

        <!-- ── AUTOCONSO NUIT ── (bande pleine largeur si configurée) -->
        ${c.autoconso_nuit ? html`
          <div class="ac-nuit-bar">
            <ha-icon icon="mdi:weather-night" class="ac-nuit-icon"></ha-icon>
            <span class="ac-nuit-label">AUTOCONSO NUIT <em>(20h → 8h)</em></span>
            <span class="ac-nuit-val">${this._fmt(nuitVal, nuitIsEnergy ? 2 : 0)}<em class="ac-nuit-unit"> ${nuitUnit}</em></span>
          </div>
        ` : ''}

        <!-- ── PANNEAUX ── -->
        <div class="neon-grid">
          ${range(1, 4).map(i => {
            if (!c[`p${i}_w`]) return '';
            const w    = this._watts(c[`p${i}_w`]);
            const maxW = parseFloat(c[`p${i}_max`]) || 500;
            const pct  = Math.max(0, Math.min(100, ((w ?? 0) / maxW) * 100));
            const circ = 2 * Math.PI * 26;
            return html`
              <div class="neon-item">
                <div class="neon-ring">
                  <svg class="ring-svg" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4"/>
                    ${pct > 0 ? svg`
                      <circle cx="30" cy="30" r="26" fill="none" stroke-width="4"
                        class="ring-arc arc-${i}"
                        stroke-dasharray="${circ * pct / 100} ${circ}"
                        stroke-linecap="round"/>` : ''}
                  </svg>
                  <div class="ring-inner">
                    <span class="nv">${this._fmt(w)}</span>
                    <span class="nu arc-color-${i}">W</span>
                  </div>
                </div>
                <div class="nlabel">${c[`p${i}_name`] || 'P' + i}</div>
              </div>`;
          })}
        </div>

        <!-- ── INFO CARDS ── -->
        <div class="info-grid">
          ${range(4, 9).map(i => {
            if (!c[`d${i}_entity`]) return '';
            const d = this._display(c[`d${i}_entity`]);
            return html`
              <div class="info-card">
                <span class="ic-label">${c[`d${i}_label`] || NO_VALUE}</span>
                <b class="ic-val">${d.val}<em class="ic-unit"> ${d.unit}</em></b>
              </div>`;
          })}
        </div>
      </div>`;
  }

  /* ── Soleil et lune ── */

  /** Heure locale HH:MM depuis une date ISO de HA */
  _hhmm(iso) {
    const d = new Date(iso ?? NaN);
    if (isNaN(d)) return '--:--';
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  /** Position de l'astre sur l'arc Bézier (viewBox 0 0 200 48).
   *  Le jour : soleil, du lever au coucher. La nuit : lune, du coucher au lever.
   *  Retourne { bx, by, t, night, rise, set } */
  _calcSkyPos() {
    const attrs  = this._state('sun.sun')?.attributes;
    const rise   = this._hhmm(attrs?.next_rising);
    const set    = this._hhmm(attrs?.next_setting);
    const toMin  = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
    const now    = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const RISE   = toMin(rise), SET = toMin(set);
    const night  = attrs?.elevation != null ? attrs.elevation < 0 : (nowMin < RISE || nowMin > SET);

    const from = night ? SET : RISE;
    const len  = ((night ? RISE - SET : SET - RISE) + 1440) % 1440;
    let t = 0.5;
    if (len > 0) {
      // Écart signé (−12 h à +12 h) par rapport au milieu de l'arc
      const delta = ((nowMin - from - len / 2 + 2160) % 1440) - 720;
      t = Math.max(0, Math.min(1, 0.5 + delta / len));
    }
    // Bézier : gauche(10,42) → contrôle(100,4) → droite(190,42)
    const bx = Math.round((1-t)*(1-t)*10 + 2*(1-t)*t*100 + t*t*190);
    const by = Math.round((1-t)*(1-t)*42 + 2*(1-t)*t*4  + t*t*42);
    return { bx, by, t, night, rise, set };
  }

  /** Âge de la lune : 0 = nouvelle, 0.25 = 1er quartier, 0.5 = pleine, 0.75 = dernier quartier */
  _moonPhase() {
    const known = Date.UTC(2026, 4, 16, 20, 1);   // nouvelle lune du 16/05/2026, 20:01 UTC
    const cycle = 29.530588853 * 24 * 3600000;
    return ((((Date.now() - known) / cycle) % 1) + 1) % 1;
  }

  /** Soleil (couches de halo + cœur) centré sur (cx,cy) */
  _sunSVG(cx, cy) {
    return svg`
      <circle cx="${cx}" cy="${cy}" r="20" fill="rgba(255,200,50,0.5)" opacity="0.1">
        <animate attributeName="r" values="18;24;18" dur="3.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.12;0.28;0.12" dur="3.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="${cx}" cy="${cy}" r="13" fill="rgba(255,220,100,0.16)"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="rgba(255,240,160,0.35)"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="rgba(255,255,220,0.72)"/>
      <circle cx="${cx}" cy="${cy}" r="4" fill="#ffffff"/>`;
  }

  /** Lune centrée sur (cx,cy) : bord éclairé + terminateur elliptique */
  _moonSVG(cx, cy) {
    const p = this._moonPhase();
    const r = 7;
    const waxing = p < 0.5;                          // éclairée à droite (hémisphère nord)
    const k  = Math.cos(p * 2 * Math.PI);            // +1 nouvelle, 0 quartier, −1 pleine
    const rx = Math.abs(k) * r;
    const limb = waxing ? 1 : 0;
    const term = (k > 0) === waxing ? 0 : 1;
    const lit = `M ${cx},${cy - r} A ${r},${r} 0 0 ${limb} ${cx},${cy + r} A ${rx},${r} 0 0 ${term} ${cx},${cy - r} Z`;
    return svg`
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(8,15,45,0.75)" stroke="rgba(200,220,255,0.35)" stroke-width="0.6"/>
      <path class="moon-lit" d="${lit}" fill="#dfe6f2"/>`;
  }

  /** Choisit l'image de fond selon la météo + heure */
  _skyKey(condition, night, t) {
    const cond = (condition || '').toLowerCase();
    const isDawn = !night && t < 0.18;
    const isDusk = !night && t > 0.82;
    if (cond.includes('thunder') || cond.includes('lightning')) return 'sky-thunderstorm';
    if (cond.includes('snow') || cond.includes('sleet') || cond.includes('hail')) return 'sky-snowy-day';
    if (cond.includes('fog') || cond.includes('mist') || cond.includes('haze')) return 'sky-fog-day';
    if (cond.includes('rain') || cond.includes('drizzle') || cond.includes('pour')) return night ? 'sky-rainy-night' : 'sky-rainy-day';
    if (cond.includes('partly') || cond.includes('overcast')) return night ? 'sky-partlycloudy-night' : 'sky-partlycloudy-day';
    if (cond.includes('cloud') || cond === 'windy-variant') return night ? 'sky-cloudy-night' : 'sky-cloudy-day';
    // Clear / sunny
    if (night) return 'sky-night-clear';
    if (isDawn) return 'sky-clear-dawn';
    if (isDusk) return 'sky-clear-dusk';
    return 'sky-clear-day';
  }

  /* ── Tab: MÉTÉO ── (fond photographique dynamique) */
  _renderWeather() {
    const c   = this.config;
    const sun = this._state('sun.sun');
    if (!sun) return html`<div class="err">☀️ Entité <code>sun.sun</code> introuvable.</div>`;

    const { bx, by, t, night, rise, set } = this._calcSkyPos();
    const skyKey  = this._skyKey(this._state(c.weather_entity)?.state, night, t);
    const skyPath = (c.sky_path || '/local/sky').replace(/\/+$/, '');
    const skyImg  = JSON.stringify(`${skyPath}/${skyKey}.png`);

    // Capteur de lune s'il est valide, sinon phase calculée
    const moonState = this._state(c.moon_entity)?.state;
    const moonLabel = MOON_LABELS[moonState]
      || (moonState && !['unavailable', 'unknown'].includes(moonState) ? moonState : null)
      || MOON_LABELS[MOON_ORDER[Math.round(this._moonPhase() * 8) % 8]];

    return html`
      <div class="page page-weather">
        <!-- Dégradé de secours, visible si l'image n'existe pas -->
        <div class="sky-base ${night ? 'night' : 'day'}"></div>
        <!-- Fond photographique plein cadre -->
        <div class="sky-bg" style="background-image:url(${skyImg})"></div>
        <div class="sky-fade"></div>

        <!-- Arc soleil/lune -->
        <div class="sky-arc-wrap">
          <svg viewBox="0 0 200 48" xmlns="http://www.w3.org/2000/svg"
            style="width:100%;height:56px;display:block;overflow:visible;">
            <line x1="8" y1="42" x2="192" y2="42" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
            <circle cx="10"  cy="42" r="3" fill="${night ? '#e05030' : '#f5c842'}"/>
            <circle cx="190" cy="42" r="3" fill="${night ? '#f5c842' : '#e05030'}"/>
            <path d="M 10,42 Q 100,4 190,42" fill="none"
              stroke="${night ? 'rgba(160,185,255,0.5)' : 'rgba(255,210,50,0.5)'}"
              stroke-width="1.5" stroke-dasharray="5,3"/>
            ${night ? this._moonSVG(bx, by) : this._sunSVG(bx, by)}
          </svg>
          <div class="sky-times">
            <span>${night ? `🌇 ${set}` : `🌅 ${rise}`}</span>
            <span class="sky-elev">${this._fmt(sun.attributes.elevation ?? null, 1)}°</span>
            <span>${night ? `🌅 ${rise}` : `🌇 ${set}`}</span>
          </div>
        </div>

        <!-- Phase de lune -->
        <div class="sky-moon-row"><span>${moonLabel}</span></div>

        <!-- Grille données météo -->
        <div class="w-grid">
          ${range(1, 9).map(i => {
            const eId = c[`w${i}_e`];
            if (!eId) return '';
            const s = this._display(eId);
            return html`
              <div class="w-card">
                <ha-icon icon="${c[`w${i}_i`] || 'mdi:information-outline'}" class="w-icon"></ha-icon>
                <span class="w-label">${c[`w${i}_l`] || ''}</span>
                <span class="w-val">${s.val}<em class="w-unit"> ${s.unit}</em></span>
              </div>`;
          })}
        </div>
      </div>`;
  }

  /* ── Tab: BATTERIE ── */
  _renderBattery() {
    const c = this.config;
    const segments = 18;
    return html`
      <div class="page page-batt">
        <div class="rack-list">
          ${range(1, 4).map(i => {
            if (!c[`b${i}_s`]) return '';
            const soc    = this._num(c[`b${i}_s`]);
            const socPct = Math.max(0, Math.min(100, soc ?? 0));
            const temp   = this._display(c[`b${i}_t`]);
            const color  = soc === null ? 'var(--clr-muted)' : soc < 20 ? 'var(--clr-red)' : soc < 50 ? 'var(--clr-amber)' : 'var(--clr-cyan)';
            // Convention : négatif = charge (option b{i}_inv pour la convention inverse)
            const raw    = this._watts(c[`b${i}_out`]);
            const power  = raw === null ? null : Math.round(c[`b${i}_inv`] ? -raw : raw);
            const mode   = power === null || power === 0
              ? { cls: '',          icon: 'mdi:power-standby',  label: power === null ? '' : 'Repos' }
              : power < 0
                ? { cls: 'charge',    icon: 'mdi:arrow-down-bold', label: 'Charge' }
                : { cls: 'discharge', icon: 'mdi:arrow-up-bold',   label: 'Décharge' };
            return html`
              <div class="rack-unit">
                <div class="rack-head">
                  <span class="rack-name">${c[`b${i}_n`] || 'BAT ' + i}</span>
                  <div class="rack-badges">
                    ${c[`b${i}_t`] ? html`<span class="badge"><ha-icon icon="mdi:thermometer"></ha-icon>${temp.val} ${temp.unit}</span>` : ''}
                    ${c[`b${i}_out`] ? html`
                      <span class="badge ${mode.cls}">
                        <ha-icon icon="${mode.icon}"></ha-icon>
                        ${mode.label} ${this._fmt(power === null ? null : Math.abs(power))} W
                      </span>` : ''}
                  </div>
                </div>
                <div class="seg-bar">
                  ${range(0, segments - 1).map(idx => html`
                    <div class="seg-slot ${idx < Math.round(socPct / (100 / segments)) ? 'on' : ''}"
                      style="--clr:${color}"></div>
                  `)}
                </div>
                <div class="soc-row">
                  <div class="soc-pct" style="color:${color}">${this._fmt(soc, 1)}<small>%</small></div>
                  <div class="soc-bar-wrap">
                    <div class="soc-bar-fill" style="width:${socPct}%;background:${color};box-shadow:0 0 8px ${color};"></div>
                  </div>
                </div>
              </div>`;
          })}
        </div>
      </div>`;
  }

  /* ── Tab: ÉCONOMIE ── */
  _renderEco() {
    const c = this.config;
    return html`
      <div class="page page-eco">
        <div class="eco-hero">
          <div class="eco-label">ÉCONOMIES TOTALES</div>
          <div class="eco-amount">${this._fmt(this._num(c.eco_money), 2)}<span> €</span></div>
          <div class="eco-shine"></div>
        </div>
        <div class="eco-grid">
          <div class="e-card highlight">
            <ha-icon icon="mdi:calendar-today" class="e-icon"></ha-icon>
            <span>GAIN JOUR</span>
            <b>${this._fmt(this._num(c.eco_day_euro), 2)} €</b>
          </div>
          <div class="e-card highlight">
            <ha-icon icon="mdi:home-lightning-bolt" class="e-icon"></ha-icon>
            <span>CONSO MAISON</span>
            <b>${this._fmt(this._watts(c.main_cons))} W</b>
          </div>
          ${range(1, 6).map(i => {
            if (!c[`e${i}_e`]) return '';
            const e = this._display(c[`e${i}_e`]);
            return html`
              <div class="e-card">
                <span>${c[`e${i}_l`] || NO_VALUE}</span>
                <b>${e.val}<small> ${e.unit}</small></b>
              </div>`;
          })}
        </div>
      </div>`;
  }

  /* ── Styles ── */
  static styles = css`
    :host {
      --clr-bg:     #050a0e;
      --clr-panel:  rgba(255,255,255,0.04);
      --clr-border: rgba(255,255,255,0.08);
      --clr-amber:  #ffc107;
      --clr-cyan:   #00e5ff;
      --clr-green:  #00e676;
      --clr-red:    #ff5252;
      --clr-pink:   #f048a8;
      --clr-text:   #e0e0e0;
      --clr-muted:  #b4bcc4;
      --nav-h:      62px;
    }

    ha-card {
      background: var(--clr-bg); color: var(--clr-text);
      border-radius: 22px; overflow: hidden;
      border: 1px solid var(--clr-border);
      box-shadow: 0 8px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06);
      font-family: 'Segoe UI', system-ui, sans-serif;
    }
    .main-container { height: 100%; display: flex; flex-direction: column; position: relative; }
    .bg-img { position: absolute; inset: 0; background-size: cover; background-position: center; z-index: 0; mask-image: linear-gradient(to bottom, rgba(0,0,0,0.6) 60%, transparent 100%); }
    .content-area { flex: 1; padding: 14px 14px 6px; z-index: 1; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }
    .content-area::-webkit-scrollbar { display: none; }

    /* ── Nav ── */
    .bottom-nav { display: flex; height: var(--nav-h); background: rgba(0,0,0,0.85); border-top: 1px solid var(--clr-border); backdrop-filter: blur(12px); z-index: 2; }
    .nav-item { appearance: none; background: none; border: 0; padding: 0; font-family: inherit; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; cursor: pointer; color: var(--clr-muted); transition: color .2s, transform .15s; border-top: 2px solid transparent; }
    .nav-item:hover { color: #fff; transform: translateY(-1px); }
    .nav-item:focus-visible { outline: 2px solid var(--clr-amber); outline-offset: -3px; }
    .nav-item.active { color: var(--clr-amber); border-top-color: var(--clr-amber); }
    .nav-item ha-icon { --mdc-icon-size: 22px; }
    .nav-item span { font-size: 12px; font-weight: 700; letter-spacing: .8px; }

    /* ── Page base ── */
    .page { display: flex; flex-direction: column; gap: 7px; height: 100%; }

    /* ── SOLAR top row ── */
    .top-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .net-box { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 7px 6px; border-radius: 14px; min-width: 62px; gap: 2px; border: 1px solid var(--clr-border); background: var(--clr-panel); font-weight: 700; font-size: 13px; }
    .net-box ha-icon { --mdc-icon-size: 18px; }
    .net-box em { font-style: normal; }
    .net-box .prod-tag { font-size: 12px; color: #b4bcc4; }
    .net-box small { font-size: 12px; font-weight: 600; letter-spacing: .4px; }
    .net-box.transparent { background: transparent; border-color: transparent; }
    .import { color: var(--clr-red);   background: rgba(255,82,82,.08)!important;  border-color: rgba(255,82,82,.2)!important; }
    .export { color: var(--clr-green); background: rgba(0,230,118,.08)!important; border-color: rgba(0,230,118,.2)!important; }

    /* Dots de flux animés */
    .flow-dots { display: flex; gap: 3px; align-items: center; margin-top: 1px; }
    .flow-dots span { width: 5px; height: 5px; border-radius: 50%; opacity: 0; }
    .flow-import span { background: var(--clr-red); }
    .flow-export span { background: var(--clr-green); }
    .flow-dots span:nth-child(1) { animation: flowPulse .9s ease-in-out -.6s infinite; }
    .flow-dots span:nth-child(2) { animation: flowPulse .9s ease-in-out -.3s infinite; }
    .flow-dots span:nth-child(3) { animation: flowPulse .9s ease-in-out 0s  infinite; }
    @keyframes flowPulse { 0%,100%{opacity:.15} 50%{opacity:1;box-shadow:0 0 4px currentColor} }

    /* Écran étroit : on masque le pictogramme décoratif « PROD » */
    .main-container { container-type: inline-size; }
    @container (max-width: 400px) { .net-box.transparent { display: none; } }

    .center-prod { flex: 1; min-width: 0; text-align: center; }
    .month-label { font-size: 12px; letter-spacing: 2px; color: var(--clr-muted); font-weight: 600; margin-bottom: 2px; }
    .prod-ac-row { display: flex; align-items: center; justify-content: center; gap: 0; }
    .prod-col { display: flex; flex-direction: column; align-items: center; }
    .big-w { font-size: 30px; font-weight: 900; color: var(--clr-amber); line-height: 1; text-shadow: 0 0 20px rgba(255,193,7,.5); }
    .big-w .unit-w { font-size: 13px; font-weight: 400; color: var(--clr-amber); opacity: .7; }
    .target-info { font-size: 12px; color: #b4bcc4; margin-top: 1px; }
    .unit-kwh { color: var(--clr-cyan); font-style: normal; }
    .ac-divider { width: 1px; height: 38px; background: rgba(255,255,255,0.1); margin: 0 8px; }
    .ac-col { display: flex; flex-direction: column; align-items: center; }
    .ac-pct { font-size: 24px; font-weight: 900; color: var(--clr-green); line-height: 1; text-shadow: 0 0 14px rgba(0,230,118,.5); }
    .ac-unit { font-size: 12px; font-style: normal; opacity: .8; }
    .ac-label { font-size: 12px; color: #b4bcc4; font-weight: 600; letter-spacing: .6px; margin-top: 2px; text-align: center; line-height: 1.3; }

    /* ── Progress ── */
    .progress-row { display: flex; align-items: center; gap: 8px; }
    .progress-bar { flex: 1; display: flex; gap: 3px; height: 6px; }
    .progress-pct { font-size: 14px; font-weight: 900; color: var(--clr-amber); white-space: nowrap; min-width: 42px; text-align: right; }
    .progress-pct em { font-size: 12px; font-style: normal; color: #b4bcc4; }
    .progress-pct.over { color: var(--clr-green); text-shadow: 0 0 8px var(--clr-green); }
    .seg { flex: 1; border-radius: 3px; background: rgba(255,255,255,0.07); transition: background .3s; }
    .seg.on   { background: var(--clr-amber); box-shadow: 0 0 6px var(--clr-amber); }
    .seg.half { background: linear-gradient(90deg, var(--clr-amber) 50%, rgba(255,255,255,0.07) 50%); }

    /* ── Autoconso nuit (bande) ── */
    .ac-nuit-bar {
      display: flex; align-items: center; gap: 8px;
      background: rgba(0,100,200,0.08);
      border: 1px solid rgba(100,180,255,0.15);
      border-radius: 10px; padding: 5px 10px;
    }
    .ac-nuit-icon { color: #6ab4ff; --mdc-icon-size: 16px; flex-shrink: 0; }
    .ac-nuit-label { font-size: 12px; font-weight: 700; color: #7ab8ff; letter-spacing: .5px; flex: 1; }
    .ac-nuit-label em { font-style: normal; color: #b4bcc4; font-size: 12px; }
    .ac-nuit-val { font-size: 16px; font-weight: 900; color: #a0cfff; }
    .ac-nuit-unit { font-size: 12px; font-style: normal; color: #6ab4ff; }

    /* ── Neon rings ── */
    .neon-grid { display: flex; justify-content: space-around; align-items: center; gap: 4px; }
    .neon-item { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .neon-ring { position: relative; width: 75px; height: 75px; }
    .ring-svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
    .arc-1 { stroke: var(--clr-amber); filter: drop-shadow(0 0 4px var(--clr-amber)); }
    .arc-2 { stroke: var(--clr-cyan);  filter: drop-shadow(0 0 4px var(--clr-cyan)); }
    .arc-3 { stroke: var(--clr-green); filter: drop-shadow(0 0 4px var(--clr-green)); }
    .arc-4 { stroke: var(--clr-pink);  filter: drop-shadow(0 0 4px var(--clr-pink)); }
    .ring-inner { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .nv { font-size: 20px; font-weight: 900; line-height: 1; }
    .nu { font-size: 12px; font-weight: 700; }
    .arc-color-1 { color: var(--clr-amber); } .arc-color-2 { color: var(--clr-cyan); }
    .arc-color-3 { color: var(--clr-green); } .arc-color-4 { color: var(--clr-pink); }
    .nlabel { font-size: 12px; color: #b4bcc4; font-weight: 600; letter-spacing: .5px; }

    /* ── Info cards ── */
    .info-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
    .info-card { background: var(--clr-panel); border: 1px solid var(--clr-border); border-radius: 10px; padding: 8px 6px; display: flex; flex-direction: column; align-items: center; gap: 3px; }
    .ic-label { font-size: 12px; color: #b4bcc4; font-weight: 600; letter-spacing: .4px; text-align: center; }
    .ic-val { font-size: 15px; font-weight: 800; color: var(--clr-text); text-align: center; font-style: normal; }
    .ic-unit { font-size: 12px; font-weight: 400; color: var(--clr-cyan); font-style: normal; }

    /* ── WEATHER ── */
    .page-weather {
      position: relative; height: 100%; overflow: hidden;
      border-radius: 10px; margin: -14px -14px -6px;
      padding: 14px 14px 6px;
      display: flex; flex-direction: column; gap: 7px;
    }
    /* Image de fond plein cadre */
    .sky-bg {
      position: absolute; inset: 0;
      background-size: 100% auto;
      background-position: center 0%;
      background-repeat: no-repeat;
      border-radius: 10px;
      z-index: 0;
    }
    /* Dégradé de secours si l'image du ciel est absente */
    .sky-base { position: absolute; inset: 0; border-radius: 10px; z-index: 0; }
    .sky-base.day   { background: linear-gradient(to bottom, #2f78b7, #1c4a75 55%, #10283f); }
    .sky-base.night { background: linear-gradient(to bottom, #0a1230, #131d42 55%, #0a0f22); }
    /* Fondu bas pour lisibilité */
    .sky-fade {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(to bottom,
        rgba(0,0,0,0.05) 0%,
        rgba(0,0,0,0.15) 40%,
        rgba(0,0,0,0.60) 72%,
        rgba(0,0,0,0.82) 100%);
      border-radius: 10px;
    }
    /* Éléments au-dessus du fond */
    .sky-arc-wrap, .sky-moon-row, .w-grid { position: relative; z-index: 2; }

    /* Arc soleil */
    .sky-arc-wrap {
      background: rgba(0,0,0,0.25);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 12px; padding: 5px 12px 4px;
      flex-shrink: 0;
    }
    .sky-times {
      display: flex; justify-content: space-between;
      font-size: 12px; color: #eee; font-weight: 700;
      margin-top: 2px; text-shadow: 0 1px 3px rgba(0,0,0,0.8);
    }
    .sky-elev { color: var(--clr-amber); }

    /* Lune */
    .sky-moon-row {
      display: flex; align-items: center; gap: 8px;
      background: rgba(0,0,0,0.28);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 10px; padding: 5px 14px;
      font-size: 12px; color: #eee;
      flex-shrink: 0;
      text-shadow: 0 1px 3px rgba(0,0,0,0.8);
    }

    /* Grille météo */
    .w-grid {
      display: grid; grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      gap: 5px; flex: 1; min-height: 0;
    }
    .w-card {
      background: rgba(0,0,0,0.30);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 10px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 2px;
    }
    .w-icon { color: var(--clr-cyan); --mdc-icon-size: 15px; }
    .w-label {
      max-width: 100%;
      font-size: 12px; color: #fff;
      font-weight: 600; letter-spacing: .4px;
      text-align: center; line-height: 1.1;
      text-shadow: 0 1px 2px rgba(0,0,0,0.7);
    }
    .w-val { font-size: 15px; font-weight: 900; color: white; text-shadow: 0 1px 4px rgba(0,0,0,0.8); }
    .w-unit { font-size: 12px; font-weight: 400; color: var(--clr-cyan); font-style: normal; }

    /* ── BATTERY ── */
    .rack-list { display: flex; flex-direction: column; gap: 10px; }
    .rack-unit { background: var(--clr-panel); border: 1px solid var(--clr-border); border-radius: 14px; padding: 12px 14px; display: flex; flex-direction: column; gap: 8px; }
    .rack-head { display: flex; justify-content: space-between; align-items: center; }
    .rack-name { font-size: 12px; font-weight: 700; color: var(--clr-text); letter-spacing: .5px; }
    .rack-badges { display: flex; gap: 6px; align-items: center; }
    .badge { display: flex; align-items: center; gap: 3px; font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 20px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: #b4bcc4; }
    .badge ha-icon { --mdc-icon-size: 12px; }
    .badge.charge    { color: var(--clr-green); border-color: rgba(0,230,118,.25); }
    .badge.discharge { color: var(--clr-red);   border-color: rgba(255,82,82,.25); }
    .seg-bar { display: flex; gap: 3px; height: 8px; }
    .seg-slot { flex: 1; border-radius: 3px; background: rgba(255,255,255,0.07); transition: background .3s, box-shadow .3s; }
    .seg-slot.on { background: var(--clr); box-shadow: 0 0 5px var(--clr); }
    .soc-row { display: flex; align-items: center; gap: 10px; }
    .soc-pct { font-size: 24px; font-weight: 900; line-height: 1; min-width: 60px; }
    .soc-pct small { font-size: 12px; font-weight: 400; }
    .soc-bar-wrap { flex: 1; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.07); overflow: hidden; }
    .soc-bar-fill { height: 100%; border-radius: 3px; transition: width .5s ease; }

    /* ── ECONOMY ── */
    .eco-hero { position: relative; overflow: hidden; text-align: center; padding: 22px 16px; border-radius: 16px; background: linear-gradient(135deg, rgba(0,230,118,.08), rgba(0,229,255,.05)); border: 1px solid rgba(0,230,118,.2); }
    .eco-label { font-size: 12px; letter-spacing: 2.5px; color: var(--clr-green); font-weight: 700; margin-bottom: 4px; }
    .eco-amount { font-size: 46px; font-weight: 900; color: #fff; text-shadow: 0 0 30px rgba(0,230,118,.4); line-height: 1; }
    .eco-amount span { font-size: 24px; color: var(--clr-green); }
    .eco-shine { position: absolute; top: -20px; right: -20px; width: 100px; height: 100px; background: radial-gradient(circle, rgba(0,230,118,.15), transparent 70%); pointer-events: none; }
    .eco-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .e-card { background: var(--clr-panel); border: 1px solid var(--clr-border); border-radius: 12px; padding: 12px 10px; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }
    .e-card.highlight { border-color: rgba(0,230,118,.2); background: rgba(0,230,118,.04); }
    .e-icon { color: var(--clr-green); --mdc-icon-size: 20px; margin-bottom: 2px; }
    .e-card span { font-size: 12px; color: #b4bcc4; font-weight: 600; letter-spacing: .5px; }
    .e-card b { font-size: 18px; font-weight: 900; color: white; }
    .e-card b small { font-size: 12px; font-weight: 400; color: #b4bcc4; }

    /* ── Misc ── */
    .err { padding: 20px; color: var(--clr-red); background: rgba(255,82,82,.08); border-radius: 12px; font-size: 13px; border: 1px solid rgba(255,82,82,.2); }
  `;
}
// Garde-fou : évite l'erreur « already been used » si le fichier est chargé deux fois
if (!customElements.get("solar-master-card-editor")) customElements.define("solar-master-card-editor", SolarMasterCardEditor);
if (!customElements.get("solar-master-card"))        customElements.define("solar-master-card", SolarMasterCard);

window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === "solar-master-card")) {
  window.customCards.push({
    type: "solar-master-card",
    name: "Nexus Solar Master",
    description: "Tableau de bord solaire : production, météo, batterie, économies",
    preview: false,
    documentationURL: "https://github.com/xez7082/solar-master-card"
  });
  console.info(`%c ☀️ SOLAR-MASTER-CARD %c v${CARD_VERSION} `, 'background:#ffc107;color:#000;font-weight:bold', 'background:#222;color:#fff');
}
