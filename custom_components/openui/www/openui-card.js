const jt = globalThis, Yn = jt.ShadowRoot && (jt.ShadyCSS === void 0 || jt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Xn = /* @__PURE__ */ Symbol(), Tr = /* @__PURE__ */ new WeakMap();
let Do = class {
  constructor(t, n, r) {
    if (this._$cssResult$ = !0, r !== Xn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = n;
  }
  get styleSheet() {
    let t = this.o;
    const n = this.t;
    if (Yn && t === void 0) {
      const r = n !== void 0 && n.length === 1;
      r && (t = Tr.get(n)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && Tr.set(n, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ji = (e) => new Do(typeof e == "string" ? e : e + "", void 0, Xn), Fo = (e, ...t) => {
  const n = e.length === 1 ? e[0] : t.reduce((r, o, s) => r + ((i) => {
    if (i._$cssResult$ === !0) return i.cssText;
    if (typeof i == "number") return i;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + e[s + 1], e[0]);
  return new Do(n, e, Xn);
}, Ri = (e, t) => {
  if (Yn) e.adoptedStyleSheets = t.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of t) {
    const r = document.createElement("style"), o = jt.litNonce;
    o !== void 0 && r.setAttribute("nonce", o), r.textContent = n.cssText, e.appendChild(r);
  }
}, xr = Yn ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let n = "";
  for (const r of t.cssRules) n += r.cssText;
  return ji(n);
})(e) : e;
const { is: Ni, defineProperty: Pi, getOwnPropertyDescriptor: Mi, getOwnPropertyNames: Zi, getOwnPropertySymbols: Di, getPrototypeOf: Fi } = Object, nn = globalThis, Cr = nn.trustedTypes, Ui = Cr ? Cr.emptyScript : "", Li = nn.reactiveElementPolyfillSupport, ft = (e, t) => e, Tn = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Ui : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let n = e;
  switch (t) {
    case Boolean:
      n = e !== null;
      break;
    case Number:
      n = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(e);
      } catch {
        n = null;
      }
  }
  return n;
} }, Uo = (e, t) => !Ni(e, t), Ir = { attribute: !0, type: String, converter: Tn, reflect: !1, useDefault: !1, hasChanged: Uo };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), nn.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Fe = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, n = Ir) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(t, n), !n.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, r, n);
      o !== void 0 && Pi(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, n, r) {
    const { get: o, set: s } = Mi(this.prototype, t) ?? { get() {
      return this[n];
    }, set(i) {
      this[n] = i;
    } };
    return { get: o, set(i) {
      const a = o?.call(this);
      s?.call(this, i), this.requestUpdate(t, a, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ir;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ft("elementProperties"))) return;
    const t = Fi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ft("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ft("properties"))) {
      const n = this.properties, r = [...Zi(n), ...Di(n)];
      for (const o of r) this.createProperty(o, n[o]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const n = litPropertyMetadata.get(t);
      if (n !== void 0) for (const [r, o] of n) this.elementProperties.set(r, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, r] of this.elementProperties) {
      const o = this._$Eu(n, r);
      o !== void 0 && this._$Eh.set(o, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const n = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const o of r) n.unshift(xr(o));
    } else t !== void 0 && n.push(xr(t));
    return n;
  }
  static _$Eu(t, n) {
    const r = n.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), n = this.constructor.elementProperties;
    for (const r of n.keys()) this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ri(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, n, r) {
    this._$AK(t, r);
  }
  _$ET(t, n) {
    const r = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, r);
    if (o !== void 0 && r.reflect === !0) {
      const s = (r.converter?.toAttribute !== void 0 ? r.converter : Tn).toAttribute(n, r.type);
      this._$Em = t, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(t, n) {
    const r = this.constructor, o = r._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const s = r.getPropertyOptions(o), i = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Tn;
      this._$Em = o;
      const a = i.fromAttribute(n, s.type);
      this[o] = a ?? this._$Ej?.get(o) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, n, r, o = !1, s) {
    if (t !== void 0) {
      const i = this.constructor;
      if (o === !1 && (s = this[t]), r ??= i.getPropertyOptions(t), !((r.hasChanged ?? Uo)(s, n) || r.useDefault && r.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(i._$Eu(t, r)))) return;
      this.C(t, n, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, n, { useDefault: r, reflect: o, wrapped: s }, i) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, i ?? n ?? this[t]), s !== !0 || i !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (n = void 0), this._$AL.set(t, n)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (n) {
      Promise.reject(n);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, s] of this._$Ep) this[o] = s;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [o, s] of r) {
        const { wrapped: i } = s, a = this[o];
        i !== !0 || this._$AL.has(o) || a === void 0 || this.C(o, void 0, s, a);
      }
    }
    let t = !1;
    const n = this._$AL;
    try {
      t = this.shouldUpdate(n), t ? (this.willUpdate(n), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(n)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(n);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((n) => n.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((n) => this._$ET(n, this[n])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Fe.elementStyles = [], Fe.shadowRootOptions = { mode: "open" }, Fe[ft("elementProperties")] = /* @__PURE__ */ new Map(), Fe[ft("finalized")] = /* @__PURE__ */ new Map(), Li?.({ ReactiveElement: Fe }), (nn.reactiveElementVersions ??= []).push("2.1.2");
const er = globalThis, jr = (e) => e, Pt = er.trustedTypes, Rr = Pt ? Pt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Lo = "$lit$", ke = `lit$${Math.random().toFixed(9).slice(2)}$`, qo = "?" + ke, qi = `<${qo}>`, Ie = document, pt = () => Ie.createComment(""), dt = (e) => e === null || typeof e != "object" && typeof e != "function", tr = Array.isArray, Bi = (e) => tr(e) || typeof e?.[Symbol.iterator] == "function", yn = `[ 	
\f\r]`, it = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Nr = /-->/g, Pr = />/g, Ee = RegExp(`>|${yn}(?:([^\\s"'>=/]+)(${yn}*=${yn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Mr = /'/g, Zr = /"/g, Bo = /^(?:script|style|textarea|title)$/i, Vi = (e) => (t, ...n) => ({ _$litType$: e, strings: t, values: n }), ce = Vi(1), He = /* @__PURE__ */ Symbol.for("lit-noChange"), U = /* @__PURE__ */ Symbol.for("lit-nothing"), Dr = /* @__PURE__ */ new WeakMap(), Te = Ie.createTreeWalker(Ie, 129);
function Vo(e, t) {
  if (!tr(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rr !== void 0 ? Rr.createHTML(t) : t;
}
const Ji = (e, t) => {
  const n = e.length - 1, r = [];
  let o, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", i = it;
  for (let a = 0; a < n; a++) {
    const c = e[a];
    let u, l, d = -1, p = 0;
    for (; p < c.length && (i.lastIndex = p, l = i.exec(c), l !== null); ) p = i.lastIndex, i === it ? l[1] === "!--" ? i = Nr : l[1] !== void 0 ? i = Pr : l[2] !== void 0 ? (Bo.test(l[2]) && (o = RegExp("</" + l[2], "g")), i = Ee) : l[3] !== void 0 && (i = Ee) : i === Ee ? l[0] === ">" ? (i = o ?? it, d = -1) : l[1] === void 0 ? d = -2 : (d = i.lastIndex - l[2].length, u = l[1], i = l[3] === void 0 ? Ee : l[3] === '"' ? Zr : Mr) : i === Zr || i === Mr ? i = Ee : i === Nr || i === Pr ? i = it : (i = Ee, o = void 0);
    const f = i === Ee && e[a + 1].startsWith("/>") ? " " : "";
    s += i === it ? c + qi : d >= 0 ? (r.push(u), c.slice(0, d) + Lo + c.slice(d) + ke + f) : c + ke + (d === -2 ? a : f);
  }
  return [Vo(e, s + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class ht {
  constructor({ strings: t, _$litType$: n }, r) {
    let o;
    this.parts = [];
    let s = 0, i = 0;
    const a = t.length - 1, c = this.parts, [u, l] = Ji(t, n);
    if (this.el = ht.createElement(u, r), Te.currentNode = this.el.content, n === 2 || n === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (o = Te.nextNode()) !== null && c.length < a; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const d of o.getAttributeNames()) if (d.endsWith(Lo)) {
          const p = l[i++], f = o.getAttribute(d).split(ke), h = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: s, name: h[2], strings: f, ctor: h[1] === "." ? Hi : h[1] === "?" ? Ki : h[1] === "@" ? Qi : rn }), o.removeAttribute(d);
        } else d.startsWith(ke) && (c.push({ type: 6, index: s }), o.removeAttribute(d));
        if (Bo.test(o.tagName)) {
          const d = o.textContent.split(ke), p = d.length - 1;
          if (p > 0) {
            o.textContent = Pt ? Pt.emptyScript : "";
            for (let f = 0; f < p; f++) o.append(d[f], pt()), Te.nextNode(), c.push({ type: 2, index: ++s });
            o.append(d[p], pt());
          }
        }
      } else if (o.nodeType === 8) if (o.data === qo) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = o.data.indexOf(ke, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += ke.length - 1;
      }
      s++;
    }
  }
  static createElement(t, n) {
    const r = Ie.createElement("template");
    return r.innerHTML = t, r;
  }
}
function Ke(e, t, n = e, r) {
  if (t === He) return t;
  let o = r !== void 0 ? n._$Co?.[r] : n._$Cl;
  const s = dt(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(e), o._$AT(e, n, r)), r !== void 0 ? (n._$Co ??= [])[r] = o : n._$Cl = o), o !== void 0 && (t = Ke(e, o._$AS(e, t.values), o, r)), t;
}
class Wi {
  constructor(t, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: n }, parts: r } = this._$AD, o = (t?.creationScope ?? Ie).importNode(n, !0);
    Te.currentNode = o;
    let s = Te.nextNode(), i = 0, a = 0, c = r[0];
    for (; c !== void 0; ) {
      if (i === c.index) {
        let u;
        c.type === 2 ? u = new bt(s, s.nextSibling, this, t) : c.type === 1 ? u = new c.ctor(s, c.name, c.strings, this, t) : c.type === 6 && (u = new Gi(s, this, t)), this._$AV.push(u), c = r[++a];
      }
      i !== c?.index && (s = Te.nextNode(), i++);
    }
    return Te.currentNode = Ie, o;
  }
  p(t) {
    let n = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, n), n += r.strings.length - 2) : r._$AI(t[n])), n++;
  }
}
class bt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, n, r, o) {
    this.type = 2, this._$AH = U, this._$AN = void 0, this._$AA = t, this._$AB = n, this._$AM = r, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && t?.nodeType === 11 && (t = n.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, n = this) {
    t = Ke(this, t, n), dt(t) ? t === U || t == null || t === "" ? (this._$AH !== U && this._$AR(), this._$AH = U) : t !== this._$AH && t !== He && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Bi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== U && dt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ie.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: n, _$litType$: r } = t, o = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = ht.createElement(Vo(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === o) this._$AH.p(n);
    else {
      const s = new Wi(o, this), i = s.u(this.options);
      s.p(n), this.T(i), this._$AH = s;
    }
  }
  _$AC(t) {
    let n = Dr.get(t.strings);
    return n === void 0 && Dr.set(t.strings, n = new ht(t)), n;
  }
  k(t) {
    tr(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let r, o = 0;
    for (const s of t) o === n.length ? n.push(r = new bt(this.O(pt()), this.O(pt()), this, this.options)) : r = n[o], r._$AI(s), o++;
    o < n.length && (this._$AR(r && r._$AB.nextSibling, o), n.length = o);
  }
  _$AR(t = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); t !== this._$AB; ) {
      const r = jr(t).nextSibling;
      jr(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class rn {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, n, r, o, s) {
    this.type = 1, this._$AH = U, this._$AN = void 0, this.element = t, this.name = n, this._$AM = o, this.options = s, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = U;
  }
  _$AI(t, n = this, r, o) {
    const s = this.strings;
    let i = !1;
    if (s === void 0) t = Ke(this, t, n, 0), i = !dt(t) || t !== this._$AH && t !== He, i && (this._$AH = t);
    else {
      const a = t;
      let c, u;
      for (t = s[0], c = 0; c < s.length - 1; c++) u = Ke(this, a[r + c], n, c), u === He && (u = this._$AH[c]), i ||= !dt(u) || u !== this._$AH[c], u === U ? t = U : t !== U && (t += (u ?? "") + s[c + 1]), this._$AH[c] = u;
    }
    i && !o && this.j(t);
  }
  j(t) {
    t === U ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Hi extends rn {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === U ? void 0 : t;
  }
}
class Ki extends rn {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== U);
  }
}
class Qi extends rn {
  constructor(t, n, r, o, s) {
    super(t, n, r, o, s), this.type = 5;
  }
  _$AI(t, n = this) {
    if ((t = Ke(this, t, n, 0) ?? U) === He) return;
    const r = this._$AH, o = t === U && r !== U || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, s = t !== U && (r === U || o);
    o && this.element.removeEventListener(this.name, this, r), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Gi {
  constructor(t, n, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Ke(this, t);
  }
}
const Yi = er.litHtmlPolyfillSupport;
Yi?.(ht, bt), (er.litHtmlVersions ??= []).push("3.3.3");
const Xi = (e, t, n) => {
  const r = n?.renderBefore ?? t;
  let o = r._$litPart$;
  if (o === void 0) {
    const s = n?.renderBefore ?? null;
    r._$litPart$ = o = new bt(t.insertBefore(pt(), s), s, void 0, n ?? {});
  }
  return o._$AI(e), o;
};
const nr = globalThis;
class Ve extends Fe {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Xi(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return He;
  }
}
Ve._$litElement$ = !0, Ve.finalized = !0, nr.litElementHydrateSupport?.({ LitElement: Ve });
const ea = nr.litElementPolyfillSupport;
ea?.({ LitElement: Ve });
(nr.litElementVersions ??= []).push("4.2.2");
var Fr;
function m(e, t, n) {
  function r(a, c) {
    if (a._zod || Object.defineProperty(a, "_zod", {
      value: {
        def: c,
        constr: i,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), a._zod.traits.has(e))
      return;
    a._zod.traits.add(e), t(a, c);
    const u = i.prototype, l = Object.keys(u);
    for (let d = 0; d < l.length; d++) {
      const p = l[d];
      p in a || (a[p] = u[p].bind(a));
    }
  }
  const o = n?.Parent ?? Object;
  class s extends o {
  }
  Object.defineProperty(s, "name", { value: e });
  function i(a) {
    var c;
    const u = n?.Parent ? new s() : this;
    r(u, a), (c = u._zod).deferred ?? (c.deferred = []);
    for (const l of u._zod.deferred)
      l();
    return u;
  }
  return Object.defineProperty(i, "init", { value: r }), Object.defineProperty(i, Symbol.hasInstance, {
    value: (a) => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(i, "name", { value: e }), i;
}
class Je extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Jo extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(Fr = globalThis).__zod_globalConfig ?? (Fr.__zod_globalConfig = {});
const rr = globalThis.__zod_globalConfig;
function ve(e) {
  return rr;
}
function Wo(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function xn(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function or(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function sr(e) {
  return e == null;
}
function ir(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function ta(e, t) {
  const n = e / t, r = Math.round(n), o = Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
const Ur = /* @__PURE__ */ Symbol("evaluating");
function Z(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== Ur)
        return r === void 0 && (r = Ur, r = n()), r;
    },
    set(o) {
      Object.defineProperty(e, t, {
        value: o
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function Re(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ae(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function Lr(e) {
  return JSON.stringify(e);
}
function na(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Ho = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Mt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const ra = /* @__PURE__ */ or(() => {
  if (rr.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Qe(e) {
  if (Mt(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(Mt(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Ko(e) {
  return Qe(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const oa = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ge(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function we(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function E(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function sa(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const ia = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function aa(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = Ae(e._zod.def, {
    get shape() {
      const i = {};
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && (i[a] = n.shape[a]);
      }
      return Re(this, "shape", i), i;
    },
    checks: []
  });
  return we(e, s);
}
function ca(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = Ae(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape };
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && delete i[a];
      }
      return Re(this, "shape", i), i;
    },
    checks: []
  });
  return we(e, s);
}
function ua(e, t) {
  if (!Qe(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const s = e._zod.def.shape;
    for (const i in t)
      if (Object.getOwnPropertyDescriptor(s, i) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const o = Ae(e._zod.def, {
    get shape() {
      const s = { ...e._zod.def.shape, ...t };
      return Re(this, "shape", s), s;
    }
  });
  return we(e, o);
}
function la(e, t) {
  if (!Qe(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = Ae(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t };
      return Re(this, "shape", r), r;
    }
  });
  return we(e, n);
}
function fa(e, t) {
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = Ae(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t._zod.def.shape };
      return Re(this, "shape", r), r;
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return we(e, n);
}
function pa(e, t, n) {
  const o = t._zod.def.checks;
  if (o && o.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const i = Ae(t._zod.def, {
    get shape() {
      const a = t._zod.def.shape, c = { ...a };
      if (n)
        for (const u in n) {
          if (!(u in a))
            throw new Error(`Unrecognized key: "${u}"`);
          n[u] && (c[u] = e ? new e({
            type: "optional",
            innerType: a[u]
          }) : a[u]);
        }
      else
        for (const u in a)
          c[u] = e ? new e({
            type: "optional",
            innerType: a[u]
          }) : a[u];
      return Re(this, "shape", c), c;
    },
    checks: []
  });
  return we(t, i);
}
function da(e, t, n) {
  const r = Ae(t._zod.def, {
    get shape() {
      const o = t._zod.def.shape, s = { ...o };
      if (n)
        for (const i in n) {
          if (!(i in s))
            throw new Error(`Unrecognized key: "${i}"`);
          n[i] && (s[i] = new e({
            type: "nonoptional",
            innerType: o[i]
          }));
        }
      else
        for (const i in o)
          s[i] = new e({
            type: "nonoptional",
            innerType: o[i]
          });
      return Re(this, "shape", s), s;
    }
  });
  return we(t, r);
}
function Le(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function ha(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function qe(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function At(e) {
  return typeof e == "string" ? e : e?.message;
}
function _e(e, t, n) {
  const r = e.message ? e.message : At(e.inst?._zod.def?.error?.(e)) ?? At(t?.error?.(e)) ?? At(n.customError?.(e)) ?? At(n.localeError?.(e)) ?? "Invalid input", { inst: o, continue: s, input: i, ...a } = e;
  return a.path ?? (a.path = []), a.message = r, t?.reportInput && (a.input = i), a;
}
function ar(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function mt(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
const Qo = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, xn, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, Go = m("$ZodError", Qo), Yo = m("$ZodError", Qo, { Parent: Error });
function ma(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? (n[o.path[0]] = n[o.path[0]] || [], n[o.path[0]].push(t(o))) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function ga(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (o, s = []) => {
    for (const i of o.issues)
      if (i.code === "invalid_union" && i.errors.length)
        i.errors.map((a) => r({ issues: a }, [...s, ...i.path]));
      else if (i.code === "invalid_key")
        r({ issues: i.issues }, [...s, ...i.path]);
      else if (i.code === "invalid_element")
        r({ issues: i.issues }, [...s, ...i.path]);
      else {
        const a = [...s, ...i.path];
        if (a.length === 0)
          n._errors.push(t(i));
        else {
          let c = n, u = 0;
          for (; u < a.length; ) {
            const l = a[u];
            u === a.length - 1 ? (c[l] = c[l] || { _errors: [] }, c[l]._errors.push(t(i))) : c[l] = c[l] || { _errors: [] }, c = c[l], u++;
          }
        }
      }
  };
  return r(e), n;
}
const cr = (e) => (t, n, r, o) => {
  const s = r ? { ...r, async: !1 } : { async: !1 }, i = t._zod.run({ value: n, issues: [] }, s);
  if (i instanceof Promise)
    throw new Je();
  if (i.issues.length) {
    const a = new (o?.Err ?? e)(i.issues.map((c) => _e(c, s, ve())));
    throw Ho(a, o?.callee), a;
  }
  return i.value;
}, ur = (e) => async (t, n, r, o) => {
  const s = r ? { ...r, async: !0 } : { async: !0 };
  let i = t._zod.run({ value: n, issues: [] }, s);
  if (i instanceof Promise && (i = await i), i.issues.length) {
    const a = new (o?.Err ?? e)(i.issues.map((c) => _e(c, s, ve())));
    throw Ho(a, o?.callee), a;
  }
  return i.value;
}, on = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, o);
  if (s instanceof Promise)
    throw new Je();
  return s.issues.length ? {
    success: !1,
    error: new (e ?? Go)(s.issues.map((i) => _e(i, o, ve())))
  } : { success: !0, data: s.value };
}, ya = /* @__PURE__ */ on(Yo), sn = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, o);
  return s instanceof Promise && (s = await s), s.issues.length ? {
    success: !1,
    error: new e(s.issues.map((i) => _e(i, o, ve())))
  } : { success: !0, data: s.value };
}, ba = /* @__PURE__ */ sn(Yo), va = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return cr(e)(t, n, o);
}, _a = (e) => (t, n, r) => cr(e)(t, n, r), wa = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return ur(e)(t, n, o);
}, $a = (e) => async (t, n, r) => ur(e)(t, n, r), Sa = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return on(e)(t, n, o);
}, ka = (e) => (t, n, r) => on(e)(t, n, r), Aa = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return sn(e)(t, n, o);
}, Ea = (e) => async (t, n, r) => sn(e)(t, n, r), Oa = /^[cC][0-9a-z]{6,}$/, za = /^[0-9a-z]+$/, Ta = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, xa = /^[0-9a-vA-V]{20}$/, Ca = /^[A-Za-z0-9]{27}$/, Ia = /^[a-zA-Z0-9_-]{21}$/, ja = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ra = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, qr = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Na = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Pa = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Ma() {
  return new RegExp(Pa, "u");
}
const Za = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Da = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Fa = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Ua = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, La = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Xo = /^[A-Za-z0-9_-]*$/, qa = /^https?$/, Ba = /^\+[1-9]\d{6,14}$/, es = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", Va = /* @__PURE__ */ new RegExp(`^${es}$`);
function ts(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Ja(e) {
  return new RegExp(`^${ts(e)}$`);
}
function Wa(e) {
  const t = ts({ precision: e.precision }), n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${es}T(?:${r})$`);
}
const Ha = (e) => {
  const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, Ka = /^-?\d+$/, ns = /^-?\d+(?:\.\d+)?$/, Qa = /^[^A-Z]*$/, Ga = /^[^a-z]*$/, se = /* @__PURE__ */ m("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), rs = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, os = /* @__PURE__ */ m("$ZodCheckLessThan", (e, t) => {
  se.init(e, t);
  const n = rs[typeof t.value];
  e._zod.onattach.push((r) => {
    const o = r._zod.bag, s = (t.inclusive ? o.maximum : o.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < s && (t.inclusive ? o.maximum = t.value : o.exclusiveMaximum = t.value);
  }), e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), ss = /* @__PURE__ */ m("$ZodCheckGreaterThan", (e, t) => {
  se.init(e, t);
  const n = rs[typeof t.value];
  e._zod.onattach.push((r) => {
    const o = r._zod.bag, s = (t.inclusive ? o.minimum : o.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > s && (t.inclusive ? o.minimum = t.value : o.exclusiveMinimum = t.value);
  }), e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Ya = /* @__PURE__ */ m("$ZodCheckMultipleOf", (e, t) => {
  se.init(e, t), e._zod.onattach.push((n) => {
    var r;
    (r = n._zod.bag).multipleOf ?? (r.multipleOf = t.value);
  }), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : ta(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Xa = /* @__PURE__ */ m("$ZodCheckNumberFormat", (e, t) => {
  se.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [o, s] = ia[t.format];
  e._zod.onattach.push((i) => {
    const a = i._zod.bag;
    a.format = t.format, a.minimum = o, a.maximum = s, n && (a.pattern = Ka);
  }), e._zod.check = (i) => {
    const a = i.value;
    if (n) {
      if (!Number.isInteger(a)) {
        i.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? i.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : i.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    a < o && i.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > s && i.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), ec = /* @__PURE__ */ m("$ZodCheckMaxLength", (e, t) => {
  var n;
  se.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !sr(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < o && (r._zod.bag.maximum = t.maximum);
  }), e._zod.check = (r) => {
    const o = r.value;
    if (o.length <= t.maximum)
      return;
    const i = ar(o);
    r.issues.push({
      origin: i,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), tc = /* @__PURE__ */ m("$ZodCheckMinLength", (e, t) => {
  var n;
  se.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !sr(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > o && (r._zod.bag.minimum = t.minimum);
  }), e._zod.check = (r) => {
    const o = r.value;
    if (o.length >= t.minimum)
      return;
    const i = ar(o);
    r.issues.push({
      origin: i,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), nc = /* @__PURE__ */ m("$ZodCheckLengthEquals", (e, t) => {
  var n;
  se.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !sr(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag;
    o.minimum = t.length, o.maximum = t.length, o.length = t.length;
  }), e._zod.check = (r) => {
    const o = r.value, s = o.length;
    if (s === t.length)
      return;
    const i = ar(o), a = s > t.length;
    r.issues.push({
      origin: i,
      ...a ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), an = /* @__PURE__ */ m("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  se.init(e, t), e._zod.onattach.push((o) => {
    const s = o._zod.bag;
    s.format = t.format, t.pattern && (s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(t.pattern));
  }), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), rc = /* @__PURE__ */ m("$ZodCheckRegex", (e, t) => {
  an.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), oc = /* @__PURE__ */ m("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Qa), an.init(e, t);
}), sc = /* @__PURE__ */ m("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Ga), an.init(e, t);
}), ic = /* @__PURE__ */ m("$ZodCheckIncludes", (e, t) => {
  se.init(e, t);
  const n = Ge(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
  t.pattern = r, e._zod.onattach.push((o) => {
    const s = o._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(r);
  }), e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ac = /* @__PURE__ */ m("$ZodCheckStartsWith", (e, t) => {
  se.init(e, t);
  const n = new RegExp(`^${Ge(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const o = r._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(n);
  }), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), cc = /* @__PURE__ */ m("$ZodCheckEndsWith", (e, t) => {
  se.init(e, t);
  const n = new RegExp(`.*${Ge(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const o = r._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(n);
  }), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), uc = /* @__PURE__ */ m("$ZodCheckOverwrite", (e, t) => {
  se.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class lc {
  constructor(t = []) {
    this.content = [], this.indent = 0, this && (this.args = t);
  }
  indented(t) {
    this.indent += 1, t(this), this.indent -= 1;
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const r = t.split(`
`).filter((i) => i), o = Math.min(...r.map((i) => i.length - i.trimStart().length)), s = r.map((i) => i.slice(o)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of s)
      this.content.push(i);
  }
  compile() {
    const t = Function, n = this?.args, o = [...(this?.content ?? [""]).map((s) => `  ${s}`)];
    return new t(...n, o.join(`
`));
  }
}
const fc = {
  major: 4,
  minor: 4,
  patch: 3
}, B = /* @__PURE__ */ m("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = fc;
  const r = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && r.unshift(e);
  for (const o of r)
    for (const s of o._zod.onattach)
      s(e);
  if (r.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (i, a, c) => {
      let u = Le(i), l;
      for (const d of a) {
        if (d._zod.def.when) {
          if (ha(i) || !d._zod.def.when(i))
            continue;
        } else if (u)
          continue;
        const p = i.issues.length, f = d._zod.check(i);
        if (f instanceof Promise && c?.async === !1)
          throw new Je();
        if (l || f instanceof Promise)
          l = (l ?? Promise.resolve()).then(async () => {
            await f, i.issues.length !== p && (u || (u = Le(i, p)));
          });
        else {
          if (i.issues.length === p)
            continue;
          u || (u = Le(i, p));
        }
      }
      return l ? l.then(() => i) : i;
    }, s = (i, a, c) => {
      if (Le(i))
        return i.aborted = !0, i;
      const u = o(a, r, c);
      if (u instanceof Promise) {
        if (c.async === !1)
          throw new Je();
        return u.then((l) => e._zod.parse(l, c));
      }
      return e._zod.parse(u, c);
    };
    e._zod.run = (i, a) => {
      if (a.skipChecks)
        return e._zod.parse(i, a);
      if (a.direction === "backward") {
        const u = e._zod.parse({ value: i.value, issues: [] }, { ...a, skipChecks: !0 });
        return u instanceof Promise ? u.then((l) => s(l, i, a)) : s(u, i, a);
      }
      const c = e._zod.parse(i, a);
      if (c instanceof Promise) {
        if (a.async === !1)
          throw new Je();
        return c.then((u) => o(u, r, a));
      }
      return o(c, r, a);
    };
  }
  Z(e, "~standard", () => ({
    validate: (o) => {
      try {
        const s = ya(e, o);
        return s.success ? { value: s.data } : { issues: s.error?.issues };
      } catch {
        return ba(e, o).then((i) => i.success ? { value: i.data } : { issues: i.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), lr = /* @__PURE__ */ m("$ZodString", (e, t) => {
  B.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? Ha(e._zod.bag), e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: e
    }), n;
  };
}), L = /* @__PURE__ */ m("$ZodStringFormat", (e, t) => {
  an.init(e, t), lr.init(e, t);
}), pc = /* @__PURE__ */ m("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Ra), L.init(e, t);
}), dc = /* @__PURE__ */ m("$ZodUUID", (e, t) => {
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = qr(r));
  } else
    t.pattern ?? (t.pattern = qr());
  L.init(e, t);
}), hc = /* @__PURE__ */ m("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = Na), L.init(e, t);
}), mc = /* @__PURE__ */ m("$ZodURL", (e, t) => {
  L.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim();
      if (!t.normalize && t.protocol?.source === qa.source && !/^https?:\/\//i.test(r)) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      const o = new URL(r);
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(o.hostname) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(o.protocol.endsWith(":") ? o.protocol.slice(0, -1) : o.protocol) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.normalize ? n.value = o.href : n.value = r;
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), gc = /* @__PURE__ */ m("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Ma()), L.init(e, t);
}), yc = /* @__PURE__ */ m("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = Ia), L.init(e, t);
}), bc = /* @__PURE__ */ m("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Oa), L.init(e, t);
}), vc = /* @__PURE__ */ m("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = za), L.init(e, t);
}), _c = /* @__PURE__ */ m("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ta), L.init(e, t);
}), wc = /* @__PURE__ */ m("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = xa), L.init(e, t);
}), $c = /* @__PURE__ */ m("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Ca), L.init(e, t);
}), Sc = /* @__PURE__ */ m("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Wa(t)), L.init(e, t);
}), kc = /* @__PURE__ */ m("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = Va), L.init(e, t);
}), Ac = /* @__PURE__ */ m("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Ja(t)), L.init(e, t);
}), Ec = /* @__PURE__ */ m("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = ja), L.init(e, t);
}), Oc = /* @__PURE__ */ m("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Za), L.init(e, t), e._zod.bag.format = "ipv4";
}), zc = /* @__PURE__ */ m("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Da), L.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = (n) => {
    try {
      new URL(`http://[${n.value}]`);
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), Tc = /* @__PURE__ */ m("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Fa), L.init(e, t);
}), xc = /* @__PURE__ */ m("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Ua), L.init(e, t), e._zod.check = (n) => {
    const r = n.value.split("/");
    try {
      if (r.length !== 2)
        throw new Error();
      const [o, s] = r;
      if (!s)
        throw new Error();
      const i = Number(s);
      if (`${i}` !== s)
        throw new Error();
      if (i < 0 || i > 128)
        throw new Error();
      new URL(`http://[${o}]`);
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
});
function is(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const Cc = /* @__PURE__ */ m("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = La), L.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = (n) => {
    is(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function Ic(e) {
  if (!Xo.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return is(n);
}
const jc = /* @__PURE__ */ m("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Xo), L.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = (n) => {
    Ic(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Rc = /* @__PURE__ */ m("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = Ba), L.init(e, t);
});
function Nc(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const o = JSON.parse(atob(r));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
const Pc = /* @__PURE__ */ m("$ZodJWT", (e, t) => {
  L.init(e, t), e._zod.check = (n) => {
    Nc(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), as = /* @__PURE__ */ m("$ZodNumber", (e, t) => {
  B.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? ns, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    const s = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : "Infinity" : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...s ? { received: s } : {}
    }), n;
  };
}), Mc = /* @__PURE__ */ m("$ZodNumberFormat", (e, t) => {
  Xa.init(e, t), as.init(e, t);
}), Zc = /* @__PURE__ */ m("$ZodAny", (e, t) => {
  B.init(e, t), e._zod.parse = (n) => n;
}), Dc = /* @__PURE__ */ m("$ZodUnknown", (e, t) => {
  B.init(e, t), e._zod.parse = (n) => n;
}), Fc = /* @__PURE__ */ m("$ZodNever", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function Br(e, t, n) {
  e.issues.length && t.issues.push(...qe(n, e.issues)), t.value[n] = e.value;
}
const Uc = /* @__PURE__ */ m("$ZodArray", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value;
    if (!Array.isArray(o))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    n.value = Array(o.length);
    const s = [];
    for (let i = 0; i < o.length; i++) {
      const a = o[i], c = t.element._zod.run({
        value: a,
        issues: []
      }, r);
      c instanceof Promise ? s.push(c.then((u) => Br(u, n, i))) : Br(c, n, i);
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
});
function Zt(e, t, n, r, o, s) {
  const i = n in r;
  if (e.issues.length) {
    if (o && s && !i)
      return;
    t.issues.push(...qe(n, e.issues));
  }
  if (!i && !o) {
    e.issues.length || t.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: void 0,
      path: [n]
    });
    return;
  }
  e.value === void 0 ? i && (t.value[n] = void 0) : t.value[n] = e.value;
}
function cs(e) {
  const t = Object.keys(e.shape);
  for (const r of t)
    if (!e.shape?.[r]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${r}": expected a Zod schema`);
  const n = sa(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n)
  };
}
function us(e, t, n, r, o, s) {
  const i = [], a = o.keySet, c = o.catchall._zod, u = c.def.type, l = c.optin === "optional", d = c.optout === "optional";
  for (const p in t) {
    if (p === "__proto__" || a.has(p))
      continue;
    if (u === "never") {
      i.push(p);
      continue;
    }
    const f = c.run({ value: t[p], issues: [] }, r);
    f instanceof Promise ? e.push(f.then((h) => Zt(h, n, p, t, l, d))) : Zt(f, n, p, t, l, d);
  }
  return i.length && n.issues.push({
    code: "unrecognized_keys",
    keys: i,
    input: t,
    inst: s
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const Lc = /* @__PURE__ */ m("$ZodObject", (e, t) => {
  if (B.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
    const a = t.shape;
    Object.defineProperty(t, "shape", {
      get: () => {
        const c = { ...a };
        return Object.defineProperty(t, "shape", {
          value: c
        }), c;
      }
    });
  }
  const r = or(() => cs(t));
  Z(e._zod, "propValues", () => {
    const a = t.shape, c = {};
    for (const u in a) {
      const l = a[u]._zod;
      if (l.values) {
        c[u] ?? (c[u] = /* @__PURE__ */ new Set());
        for (const d of l.values)
          c[u].add(d);
      }
    }
    return c;
  });
  const o = Mt, s = t.catchall;
  let i;
  e._zod.parse = (a, c) => {
    i ?? (i = r.value);
    const u = a.value;
    if (!o(u))
      return a.issues.push({
        expected: "object",
        code: "invalid_type",
        input: u,
        inst: e
      }), a;
    a.value = {};
    const l = [], d = i.shape;
    for (const p of i.keys) {
      const f = d[p], h = f._zod.optin === "optional", b = f._zod.optout === "optional", g = f._zod.run({ value: u[p], issues: [] }, c);
      g instanceof Promise ? l.push(g.then((A) => Zt(A, a, p, u, h, b))) : Zt(g, a, p, u, h, b);
    }
    return s ? us(l, u, a, c, r.value, e) : l.length ? Promise.all(l).then(() => a) : a;
  };
}), qc = /* @__PURE__ */ m("$ZodObjectJIT", (e, t) => {
  Lc.init(e, t);
  const n = e._zod.parse, r = or(() => cs(t)), o = (p) => {
    const f = new lc(["shape", "payload", "ctx"]), h = r.value, b = (T) => {
      const S = Lr(T);
      return `shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`;
    };
    f.write("const input = payload.value;");
    const g = /* @__PURE__ */ Object.create(null);
    let A = 0;
    for (const T of h.keys)
      g[T] = `key_${A++}`;
    f.write("const newResult = {};");
    for (const T of h.keys) {
      const S = g[T], _ = Lr(T), C = p[T], q = C?._zod?.optin === "optional", de = C?._zod?.optout === "optional";
      f.write(`const ${S} = ${b(T)};`), q && de ? f.write(`
        if (${S}.issues.length) {
          if (${_} in input) {
            payload.issues = payload.issues.concat(${S}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${_}, ...iss.path] : [${_}]
            })));
          }
        }
        
        if (${S}.value === undefined) {
          if (${_} in input) {
            newResult[${_}] = undefined;
          }
        } else {
          newResult[${_}] = ${S}.value;
        }
        
      `) : q ? f.write(`
        if (${S}.issues.length) {
          payload.issues = payload.issues.concat(${S}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${_}, ...iss.path] : [${_}]
          })));
        }
        
        if (${S}.value === undefined) {
          if (${_} in input) {
            newResult[${_}] = undefined;
          }
        } else {
          newResult[${_}] = ${S}.value;
        }
        
      `) : f.write(`
        const ${S}_present = ${_} in input;
        if (${S}.issues.length) {
          payload.issues = payload.issues.concat(${S}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${_}, ...iss.path] : [${_}]
          })));
        }
        if (!${S}_present && !${S}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${_}]
          });
        }

        if (${S}_present) {
          if (${S}.value === undefined) {
            newResult[${_}] = undefined;
          } else {
            newResult[${_}] = ${S}.value;
          }
        }

      `);
    }
    f.write("payload.value = newResult;"), f.write("return payload;");
    const x = f.compile();
    return (T, S) => x(p, T, S);
  };
  let s;
  const i = Mt, a = !rr.jitless, u = a && ra.value, l = t.catchall;
  let d;
  e._zod.parse = (p, f) => {
    d ?? (d = r.value);
    const h = p.value;
    return i(h) ? a && u && f?.async === !1 && f.jitless !== !0 ? (s || (s = o(t.shape)), p = s(p, f), l ? us([], h, p, f, d, e) : p) : n(p, f) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: h,
      inst: e
    }), p);
  };
});
function Vr(e, t, n, r) {
  for (const s of e)
    if (s.issues.length === 0)
      return t.value = s.value, t;
  const o = e.filter((s) => !Le(s));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((s) => s.issues.map((i) => _e(i, r, ve())))
  }), t);
}
const Bc = /* @__PURE__ */ m("$ZodUnion", (e, t) => {
  B.init(e, t), Z(e._zod, "optin", () => t.options.some((r) => r._zod.optin === "optional") ? "optional" : void 0), Z(e._zod, "optout", () => t.options.some((r) => r._zod.optout === "optional") ? "optional" : void 0), Z(e._zod, "values", () => {
    if (t.options.every((r) => r._zod.values))
      return new Set(t.options.flatMap((r) => Array.from(r._zod.values)));
  }), Z(e._zod, "pattern", () => {
    if (t.options.every((r) => r._zod.pattern)) {
      const r = t.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${r.map((o) => ir(o.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let s = !1;
    const i = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (c instanceof Promise)
        i.push(c), s = !0;
      else {
        if (c.issues.length === 0)
          return c;
        i.push(c);
      }
    }
    return s ? Promise.all(i).then((a) => Vr(a, r, e, o)) : Vr(i, r, e, o);
  };
}), Vc = /* @__PURE__ */ m("$ZodIntersection", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, s = t.left._zod.run({ value: o, issues: [] }, r), i = t.right._zod.run({ value: o, issues: [] }, r);
    return s instanceof Promise || i instanceof Promise ? Promise.all([s, i]).then(([c, u]) => Jr(n, c, u)) : Jr(n, s, i);
  };
});
function Cn(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Qe(e) && Qe(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((s) => n.indexOf(s) !== -1), o = { ...e, ...t };
    for (const s of r) {
      const i = Cn(e[s], t[s]);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [s, ...i.mergeErrorPath]
        };
      o[s] = i.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r], s = t[r], i = Cn(o, s);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...i.mergeErrorPath]
        };
      n.push(i.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Jr(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o;
  for (const a of t.issues)
    if (a.code === "unrecognized_keys") {
      o ?? (o = a);
      for (const c of a.keys)
        r.has(c) || r.set(c, {}), r.get(c).l = !0;
    } else
      e.issues.push(a);
  for (const a of n.issues)
    if (a.code === "unrecognized_keys")
      for (const c of a.keys)
        r.has(c) || r.set(c, {}), r.get(c).r = !0;
    else
      e.issues.push(a);
  const s = [...r].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (s.length && o && e.issues.push({ ...o, keys: s }), Le(e))
    return e;
  const i = Cn(t.value, n.value);
  if (!i.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
  return e.value = i.data, e;
}
const Jc = /* @__PURE__ */ m("$ZodRecord", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value;
    if (!Qe(o))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    const s = [], i = t.keyType._zod.values;
    if (i) {
      n.value = {};
      const a = /* @__PURE__ */ new Set();
      for (const u of i)
        if (typeof u == "string" || typeof u == "number" || typeof u == "symbol") {
          a.add(typeof u == "number" ? u.toString() : u);
          const l = t.keyType._zod.run({ value: u, issues: [] }, r);
          if (l instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (l.issues.length) {
            n.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: l.issues.map((f) => _e(f, r, ve())),
              input: u,
              path: [u],
              inst: e
            });
            continue;
          }
          const d = l.value, p = t.valueType._zod.run({ value: o[u], issues: [] }, r);
          p instanceof Promise ? s.push(p.then((f) => {
            f.issues.length && n.issues.push(...qe(u, f.issues)), n.value[d] = f.value;
          })) : (p.issues.length && n.issues.push(...qe(u, p.issues)), n.value[d] = p.value);
        }
      let c;
      for (const u in o)
        a.has(u) || (c = c ?? [], c.push(u));
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: o,
        inst: e,
        keys: c
      });
    } else {
      n.value = {};
      for (const a of Reflect.ownKeys(o)) {
        if (a === "__proto__" || !Object.prototype.propertyIsEnumerable.call(o, a))
          continue;
        let c = t.keyType._zod.run({ value: a, issues: [] }, r);
        if (c instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof a == "string" && ns.test(a) && c.issues.length) {
          const d = t.keyType._zod.run({ value: Number(a), issues: [] }, r);
          if (d instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          d.issues.length === 0 && (c = d);
        }
        if (c.issues.length) {
          t.mode === "loose" ? n.value[a] = o[a] : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: c.issues.map((d) => _e(d, r, ve())),
            input: a,
            path: [a],
            inst: e
          });
          continue;
        }
        const l = t.valueType._zod.run({ value: o[a], issues: [] }, r);
        l instanceof Promise ? s.push(l.then((d) => {
          d.issues.length && n.issues.push(...qe(a, d.issues)), n.value[c.value] = d.value;
        })) : (l.issues.length && n.issues.push(...qe(a, l.issues)), n.value[c.value] = l.value);
      }
    }
    return s.length ? Promise.all(s).then(() => n) : n;
  };
}), Wc = /* @__PURE__ */ m("$ZodEnum", (e, t) => {
  B.init(e, t);
  const n = Wo(t.entries), r = new Set(n);
  e._zod.values = r, e._zod.pattern = new RegExp(`^(${n.filter((o) => oa.has(typeof o)).map((o) => typeof o == "string" ? Ge(o) : o.toString()).join("|")})$`), e._zod.parse = (o, s) => {
    const i = o.value;
    return r.has(i) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: i,
      inst: e
    }), o;
  };
}), Hc = /* @__PURE__ */ m("$ZodLiteral", (e, t) => {
  if (B.init(e, t), t.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const n = new Set(t.values);
  e._zod.values = n, e._zod.pattern = new RegExp(`^(${t.values.map((r) => typeof r == "string" ? Ge(r) : r ? Ge(r.toString()) : String(r)).join("|")})$`), e._zod.parse = (r, o) => {
    const s = r.value;
    return n.has(s) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: s,
      inst: e
    }), r;
  };
}), Kc = /* @__PURE__ */ m("$ZodTransform", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Jo(e.constructor.name);
    const o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((i) => (n.value = i, n.fallback = !0, n));
    if (o instanceof Promise)
      throw new Je();
    return n.value = o, n.fallback = !0, n;
  };
});
function Wr(e, t) {
  return t === void 0 && (e.issues.length || e.fallback) ? { issues: [], value: void 0 } : e;
}
const ls = /* @__PURE__ */ m("$ZodOptional", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", Z(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), Z(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ir(n.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (t.innerType._zod.optin === "optional") {
      const o = n.value, s = t.innerType._zod.run(n, r);
      return s instanceof Promise ? s.then((i) => Wr(i, o)) : Wr(s, o);
    }
    return n.value === void 0 ? n : t.innerType._zod.run(n, r);
  };
}), Qc = /* @__PURE__ */ m("$ZodExactOptional", (e, t) => {
  ls.init(e, t), Z(e._zod, "values", () => t.innerType._zod.values), Z(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), Gc = /* @__PURE__ */ m("$ZodNullable", (e, t) => {
  B.init(e, t), Z(e._zod, "optin", () => t.innerType._zod.optin), Z(e._zod, "optout", () => t.innerType._zod.optout), Z(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ir(n.source)}|null)$`) : void 0;
  }), Z(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), Yc = /* @__PURE__ */ m("$ZodDefault", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", Z(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => Hr(s, t)) : Hr(o, t);
  };
});
function Hr(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const Xc = /* @__PURE__ */ m("$ZodPrefault", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", Z(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), eu = /* @__PURE__ */ m("$ZodNonOptional", (e, t) => {
  B.init(e, t), Z(e._zod, "values", () => {
    const n = t.innerType._zod.values;
    return n ? new Set([...n].filter((r) => r !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => Kr(s, e)) : Kr(o, e);
  };
});
function Kr(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const tu = /* @__PURE__ */ m("$ZodCatch", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", Z(e._zod, "optout", () => t.innerType._zod.optout), Z(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => (n.value = s.value, s.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: s.issues.map((i) => _e(i, r, ve()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n)) : (n.value = o.value, o.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: o.issues.map((s) => _e(s, r, ve()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n);
  };
}), nu = /* @__PURE__ */ m("$ZodPipe", (e, t) => {
  B.init(e, t), Z(e._zod, "values", () => t.in._zod.values), Z(e._zod, "optin", () => t.in._zod.optin), Z(e._zod, "optout", () => t.out._zod.optout), Z(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const s = t.out._zod.run(n, r);
      return s instanceof Promise ? s.then((i) => Et(i, t.in, r)) : Et(s, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((s) => Et(s, t.out, r)) : Et(o, t.out, r);
  };
});
function Et(e, t, n) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const ru = /* @__PURE__ */ m("$ZodReadonly", (e, t) => {
  B.init(e, t), Z(e._zod, "propValues", () => t.innerType._zod.propValues), Z(e._zod, "values", () => t.innerType._zod.values), Z(e._zod, "optin", () => t.innerType?._zod?.optin), Z(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(Qr) : Qr(o);
  };
});
function Qr(e) {
  return e.value = Object.freeze(e.value), e;
}
const ou = /* @__PURE__ */ m("$ZodCustom", (e, t) => {
  se.init(e, t), B.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((s) => Gr(s, n, r, e));
    Gr(o, n, r, e);
  };
});
function Gr(e, t, n, r) {
  if (!e) {
    const o = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(mt(o));
  }
}
var Yr;
class su {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const r = n[0];
    return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const r = { ...this.get(n) ?? {} };
      delete r.id;
      const o = { ...r, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function fs() {
  return new su();
}
(Yr = globalThis).__zod_globalRegistry ?? (Yr.__zod_globalRegistry = fs());
const xe = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function iu(e, t) {
  return new e({
    type: "string",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function au(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xr(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function uu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function lu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pu(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function du(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hu(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function mu(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function gu(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yu(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function bu(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vu(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _u(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wu(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $u(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Su(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ku(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Au(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Eu(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ou(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zu(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Iu(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ju(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ru(e) {
  return new e({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function Nu(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function Pu(e, t) {
  return new e({
    type: "never",
    ...E(t)
  });
}
// @__NO_SIDE_EFFECTS__
function eo(e, t) {
  return new os({
    check: "less_than",
    ...E(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function bn(e, t) {
  return new os({
    check: "less_than",
    ...E(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function to(e, t) {
  return new ss({
    check: "greater_than",
    ...E(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function vn(e, t) {
  return new ss({
    check: "greater_than",
    ...E(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function no(e, t) {
  return new Ya({
    check: "multiple_of",
    ...E(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function ps(e, t) {
  return new ec({
    check: "max_length",
    ...E(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Dt(e, t) {
  return new tc({
    check: "min_length",
    ...E(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function ds(e, t) {
  return new nc({
    check: "length_equals",
    ...E(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Mu(e, t) {
  return new rc({
    check: "string_format",
    format: "regex",
    ...E(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Zu(e) {
  return new oc({
    check: "string_format",
    format: "lowercase",
    ...E(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Du(e) {
  return new sc({
    check: "string_format",
    format: "uppercase",
    ...E(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Fu(e, t) {
  return new ic({
    check: "string_format",
    format: "includes",
    ...E(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Uu(e, t) {
  return new ac({
    check: "string_format",
    format: "starts_with",
    ...E(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Lu(e, t) {
  return new cc({
    check: "string_format",
    format: "ends_with",
    ...E(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ye(e) {
  return new uc({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function qu(e) {
  return /* @__PURE__ */ Ye((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Bu() {
  return /* @__PURE__ */ Ye((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Vu() {
  return /* @__PURE__ */ Ye((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Ju() {
  return /* @__PURE__ */ Ye((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Wu() {
  return /* @__PURE__ */ Ye((e) => na(e));
}
// @__NO_SIDE_EFFECTS__
function Hu(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...E(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Ku(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...E(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Qu(e, t) {
  const n = /* @__PURE__ */ Gu((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(mt(o, r.value, n._zod.def));
    else {
      const s = o;
      s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = r.value), s.inst ?? (s.inst = n), s.continue ?? (s.continue = !n._zod.def.abort), r.issues.push(mt(s));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function Gu(e, t) {
  const n = new se({
    check: "custom",
    ...E(t)
  });
  return n._zod.check = e, n;
}
function Ft(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? xe,
    target: t,
    unrepresentable: e?.unrepresentable ?? "throw",
    override: e?.override ?? (() => {
    }),
    io: e?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    cycles: e?.cycles ?? "ref",
    reused: e?.reused ?? "inline",
    external: e?.external ?? void 0
  };
}
function F(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  const o = e._zod.def, s = t.seen.get(e);
  if (s)
    return s.count++, n.schemaPath.includes(e) && (s.cycle = n.path), s.schema;
  const i = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, i);
  const a = e._zod.toJSONSchema?.();
  if (a)
    i.schema = a;
  else {
    const l = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, i.schema, l);
    else {
      const p = i.schema, f = t.processors[o.type];
      if (!f)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      f(e, t, p, l);
    }
    const d = e._zod.parent;
    d && (i.ref || (i.ref = d), F(d, t, l), t.seen.get(d).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Object.assign(i.schema, c), t.io === "input" && X(e) && (delete i.schema.examples, delete i.schema.default), t.io === "input" && "_prefault" in i.schema && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, t.seen.get(e).schema;
}
function Ut(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = /* @__PURE__ */ new Map();
  for (const i of e.seen.entries()) {
    const a = e.metadataRegistry.get(i[0])?.id;
    if (a) {
      const c = r.get(a);
      if (c && c !== i[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, i[0]);
    }
  }
  const o = (i) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const d = e.external.registry.get(i[0])?.id, p = e.external.uri ?? ((h) => h);
      if (d)
        return { ref: p(d) };
      const f = i[1].defId ?? i[1].schema.id ?? `schema${e.counter++}`;
      return i[1].defId = f, { defId: f, ref: `${p("__shared")}#/${a}/${f}` };
    }
    if (i[1] === n)
      return { ref: "#" };
    const u = `#/${a}/`, l = i[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: l, ref: u + l };
  }, s = (i) => {
    if (i[1].schema.$ref)
      return;
    const a = i[1], { ref: c, defId: u } = o(i);
    a.def = { ...a.schema }, u && (a.defId = u);
    const l = a.schema;
    for (const d in l)
      delete l[d];
    l.$ref = c;
  };
  if (e.cycles === "throw")
    for (const i of e.seen.entries()) {
      const a = i[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const i of e.seen.entries()) {
    const a = i[1];
    if (t === i[0]) {
      s(i);
      continue;
    }
    if (e.external) {
      const u = e.external.registry.get(i[0])?.id;
      if (t !== i[0] && u) {
        s(i);
        continue;
      }
    }
    if (e.metadataRegistry.get(i[0])?.id) {
      s(i);
      continue;
    }
    if (a.cycle) {
      s(i);
      continue;
    }
    if (a.count > 1 && e.reused === "ref") {
      s(i);
      continue;
    }
  }
}
function Lt(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (a) => {
    const c = e.seen.get(a);
    if (c.ref === null)
      return;
    const u = c.def ?? c.schema, l = { ...u }, d = c.ref;
    if (c.ref = null, d) {
      r(d);
      const f = e.seen.get(d), h = f.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (u.allOf = u.allOf ?? [], u.allOf.push(h)) : Object.assign(u, h), Object.assign(u, l), a._zod.parent === d)
        for (const g in u)
          g === "$ref" || g === "allOf" || g in l || delete u[g];
      if (h.$ref && f.def)
        for (const g in u)
          g === "$ref" || g === "allOf" || g in f.def && JSON.stringify(u[g]) === JSON.stringify(f.def[g]) && delete u[g];
    }
    const p = a._zod.parent;
    if (p && p !== d) {
      r(p);
      const f = e.seen.get(p);
      if (f?.schema.$ref && (u.$ref = f.schema.$ref, f.def))
        for (const h in u)
          h === "$ref" || h === "allOf" || h in f.def && JSON.stringify(u[h]) === JSON.stringify(f.def[h]) && delete u[h];
    }
    e.override({
      zodSchema: a,
      jsonSchema: u,
      path: c.path ?? []
    });
  };
  for (const a of [...e.seen.entries()].reverse())
    r(a[0]);
  const o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(a);
  }
  Object.assign(o, n.def ?? n.schema);
  const s = e.metadataRegistry.get(t)?.id;
  s !== void 0 && o.id === s && delete o.id;
  const i = e.external?.defs ?? {};
  for (const a of e.seen.entries()) {
    const c = a[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, i[c.defId] = c.def);
  }
  e.external || Object.keys(i).length > 0 && (e.target === "draft-2020-12" ? o.$defs = i : o.definitions = i);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: qt(t, "input", e.processors),
          output: qt(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function X(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return X(r.element, n);
  if (r.type === "set")
    return X(r.valueType, n);
  if (r.type === "lazy")
    return X(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault")
    return X(r.innerType, n);
  if (r.type === "intersection")
    return X(r.left, n) || X(r.right, n);
  if (r.type === "record" || r.type === "map")
    return X(r.keyType, n) || X(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : X(r.in, n) || X(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (X(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (X(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (X(o, n))
        return !0;
    return !!(r.rest && X(r.rest, n));
  }
  return !1;
}
const Yu = (e, t = {}) => (n) => {
  const r = Ft({ ...n, processors: t });
  return F(e, r), Ut(r, e), Lt(r, e);
}, qt = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: s } = r ?? {}, i = Ft({ ...o ?? {}, target: s, io: t, processors: n });
  return F(e, i), Ut(i, e), Lt(i, e);
}, Xu = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, hs = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: s, maximum: i, format: a, patterns: c, contentEncoding: u } = e._zod.bag;
  if (typeof s == "number" && (o.minLength = s), typeof i == "number" && (o.maxLength = i), a && (o.format = Xu[a] ?? a, o.format === "" && delete o.format, a === "time" && delete o.format), u && (o.contentEncoding = u), c && c.size > 0) {
    const l = [...c];
    l.length === 1 ? o.pattern = l[0].source : l.length > 1 && (o.allOf = [
      ...l.map((d) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: d.source
      }))
    ]);
  }
}, ms = (e, t, n, r) => {
  const o = n, { minimum: s, maximum: i, format: a, multipleOf: c, exclusiveMaximum: u, exclusiveMinimum: l } = e._zod.bag;
  typeof a == "string" && a.includes("int") ? o.type = "integer" : o.type = "number";
  const d = typeof l == "number" && l >= (s ?? Number.NEGATIVE_INFINITY), p = typeof u == "number" && u <= (i ?? Number.POSITIVE_INFINITY), f = t.target === "draft-04" || t.target === "openapi-3.0";
  d ? f ? (o.minimum = l, o.exclusiveMinimum = !0) : o.exclusiveMinimum = l : typeof s == "number" && (o.minimum = s), p ? f ? (o.maximum = u, o.exclusiveMaximum = !0) : o.exclusiveMaximum = u : typeof i == "number" && (o.maximum = i), typeof c == "number" && (o.multipleOf = c);
}, el = (e, t, n, r) => {
  n.type = "boolean";
}, tl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("BigInt cannot be represented in JSON Schema");
}, nl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Symbols cannot be represented in JSON Schema");
}, rl = (e, t, n, r) => {
  t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, ol = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Undefined cannot be represented in JSON Schema");
}, sl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Void cannot be represented in JSON Schema");
}, gs = (e, t, n, r) => {
  n.not = {};
}, ys = (e, t, n, r) => {
}, bs = (e, t, n, r) => {
}, il = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Date cannot be represented in JSON Schema");
}, vs = (e, t, n, r) => {
  const o = e._zod.def, s = Wo(o.entries);
  s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), n.enum = s;
}, _s = (e, t, n, r) => {
  const o = e._zod.def, s = [];
  for (const i of o.values)
    if (i === void 0) {
      if (t.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof i == "bigint") {
      if (t.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      s.push(Number(i));
    } else
      s.push(i);
  if (s.length !== 0) if (s.length === 1) {
    const i = s[0];
    n.type = i === null ? "null" : typeof i, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [i] : n.const = i;
  } else
    s.every((i) => typeof i == "number") && (n.type = "number"), s.every((i) => typeof i == "string") && (n.type = "string"), s.every((i) => typeof i == "boolean") && (n.type = "boolean"), s.every((i) => i === null) && (n.type = "null"), n.enum = s;
}, al = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("NaN cannot be represented in JSON Schema");
}, cl = (e, t, n, r) => {
  const o = n, s = e._zod.pattern;
  if (!s)
    throw new Error("Pattern not found in template literal");
  o.type = "string", o.pattern = s.source;
}, ul = (e, t, n, r) => {
  const o = n, s = {
    type: "string",
    format: "binary",
    contentEncoding: "binary"
  }, { minimum: i, maximum: a, mime: c } = e._zod.bag;
  i !== void 0 && (s.minLength = i), a !== void 0 && (s.maxLength = a), c ? c.length === 1 ? (s.contentMediaType = c[0], Object.assign(o, s)) : (Object.assign(o, s), o.anyOf = c.map((u) => ({ contentMediaType: u }))) : Object.assign(o, s);
}, ll = (e, t, n, r) => {
  n.type = "boolean";
}, ws = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, fl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Function types cannot be represented in JSON Schema");
}, $s = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, pl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Map cannot be represented in JSON Schema");
}, dl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Set cannot be represented in JSON Schema");
}, Ss = (e, t, n, r) => {
  const o = n, s = e._zod.def, { minimum: i, maximum: a } = e._zod.bag;
  typeof i == "number" && (o.minItems = i), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = F(s.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
}, ks = (e, t, n, r) => {
  const o = n, s = e._zod.def;
  o.type = "object", o.properties = {};
  const i = s.shape;
  for (const u in i)
    o.properties[u] = F(i[u], t, {
      ...r,
      path: [...r.path, "properties", u]
    });
  const a = new Set(Object.keys(i)), c = new Set([...a].filter((u) => {
    const l = s.shape[u]._zod;
    return t.io === "input" ? l.optin === void 0 : l.optout === void 0;
  }));
  c.size > 0 && (o.required = Array.from(c)), s.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : s.catchall ? s.catchall && (o.additionalProperties = F(s.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, As = (e, t, n, r) => {
  const o = e._zod.def, s = o.inclusive === !1, i = o.options.map((a, c) => F(a, t, {
    ...r,
    path: [...r.path, s ? "oneOf" : "anyOf", c]
  }));
  s ? n.oneOf = i : n.anyOf = i;
}, Es = (e, t, n, r) => {
  const o = e._zod.def, s = F(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), i = F(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (u) => "allOf" in u && Object.keys(u).length === 1, c = [
    ...a(s) ? s.allOf : [s],
    ...a(i) ? i.allOf : [i]
  ];
  n.allOf = c;
}, hl = (e, t, n, r) => {
  const o = n, s = e._zod.def;
  o.type = "array";
  const i = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = s.items.map((p, f) => F(p, t, {
    ...r,
    path: [...r.path, i, f]
  })), u = s.rest ? F(s.rest, t, {
    ...r,
    path: [...r.path, a, ...t.target === "openapi-3.0" ? [s.items.length] : []]
  }) : null;
  t.target === "draft-2020-12" ? (o.prefixItems = c, u && (o.items = u)) : t.target === "openapi-3.0" ? (o.items = {
    anyOf: c
  }, u && o.items.anyOf.push(u), o.minItems = c.length, u || (o.maxItems = c.length)) : (o.items = c, u && (o.additionalItems = u));
  const { minimum: l, maximum: d } = e._zod.bag;
  typeof l == "number" && (o.minItems = l), typeof d == "number" && (o.maxItems = d);
}, Os = (e, t, n, r) => {
  const o = n, s = e._zod.def;
  o.type = "object";
  const i = s.keyType, c = i._zod.bag?.patterns;
  if (s.mode === "loose" && c && c.size > 0) {
    const l = F(s.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    o.patternProperties = {};
    for (const d of c)
      o.patternProperties[d.source] = l;
  } else
    (t.target === "draft-07" || t.target === "draft-2020-12") && (o.propertyNames = F(s.keyType, t, {
      ...r,
      path: [...r.path, "propertyNames"]
    })), o.additionalProperties = F(s.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  const u = i._zod.values;
  if (u) {
    const l = [...u].filter((d) => typeof d == "string" || typeof d == "number");
    l.length > 0 && (o.required = l);
  }
}, zs = (e, t, n, r) => {
  const o = e._zod.def, s = F(o.innerType, t, r), i = t.seen.get(e);
  t.target === "openapi-3.0" ? (i.ref = o.innerType, n.nullable = !0) : n.anyOf = [s, { type: "null" }];
}, Ts = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, xs = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, n.default = JSON.parse(JSON.stringify(o.defaultValue));
}, Cs = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, t.io === "input" && (n._prefault = JSON.parse(JSON.stringify(o.defaultValue)));
}, Is = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
  let i;
  try {
    i = o.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  n.default = i;
}, js = (e, t, n, r) => {
  const o = e._zod.def, s = o.in._zod.traits.has("$ZodTransform"), i = t.io === "input" ? s ? o.out : o.in : o.out;
  F(i, t, r);
  const a = t.seen.get(e);
  a.ref = i;
}, Rs = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType, n.readOnly = !0;
}, ml = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, fr = (e, t, n, r) => {
  const o = e._zod.def;
  F(o.innerType, t, r);
  const s = t.seen.get(e);
  s.ref = o.innerType;
}, gl = (e, t, n, r) => {
  const o = e._zod.innerType;
  F(o, t, r);
  const s = t.seen.get(e);
  s.ref = o;
}, ro = {
  string: hs,
  number: ms,
  boolean: el,
  bigint: tl,
  symbol: nl,
  null: rl,
  undefined: ol,
  void: sl,
  never: gs,
  any: ys,
  unknown: bs,
  date: il,
  enum: vs,
  literal: _s,
  nan: al,
  template_literal: cl,
  file: ul,
  success: ll,
  custom: ws,
  function: fl,
  transform: $s,
  map: pl,
  set: dl,
  array: Ss,
  object: ks,
  union: As,
  intersection: Es,
  tuple: hl,
  record: Os,
  nullable: zs,
  nonoptional: Ts,
  default: xs,
  prefault: Cs,
  catch: Is,
  pipe: js,
  readonly: Rs,
  promise: ml,
  optional: fr,
  lazy: gl
};
function oo(e, t) {
  if ("_idmap" in e) {
    const r = e, o = Ft({ ...t, processors: ro }), s = {};
    for (const c of r._idmap.entries()) {
      const [u, l] = c;
      F(l, o);
    }
    const i = {}, a = {
      registry: r,
      uri: t?.uri,
      defs: s
    };
    o.external = a;
    for (const c of r._idmap.entries()) {
      const [u, l] = c;
      Ut(o, l), i[u] = Lt(o, l);
    }
    if (Object.keys(s).length > 0) {
      const c = o.target === "draft-2020-12" ? "$defs" : "definitions";
      i.__shared = {
        [c]: s
      };
    }
    return { schemas: i };
  }
  const n = Ft({ ...t, processors: ro });
  return F(e, n), Ut(n, e), Lt(n, e);
}
const yl = /* @__PURE__ */ m("ZodISODateTime", (e, t) => {
  Sc.init(e, t), J.init(e, t);
});
function bl(e) {
  return /* @__PURE__ */ zu(yl, e);
}
const vl = /* @__PURE__ */ m("ZodISODate", (e, t) => {
  kc.init(e, t), J.init(e, t);
});
function _l(e) {
  return /* @__PURE__ */ Tu(vl, e);
}
const wl = /* @__PURE__ */ m("ZodISOTime", (e, t) => {
  Ac.init(e, t), J.init(e, t);
});
function $l(e) {
  return /* @__PURE__ */ xu(wl, e);
}
const Sl = /* @__PURE__ */ m("ZodISODuration", (e, t) => {
  Ec.init(e, t), J.init(e, t);
});
function kl(e) {
  return /* @__PURE__ */ Cu(Sl, e);
}
const Al = (e, t) => {
  Go.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (n) => ga(e, n)
      // enumerable: false,
    },
    flatten: {
      value: (n) => ma(e, n)
      // enumerable: false,
    },
    addIssue: {
      value: (n) => {
        e.issues.push(n), e.message = JSON.stringify(e.issues, xn, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (n) => {
        e.issues.push(...n), e.message = JSON.stringify(e.issues, xn, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, ue = /* @__PURE__ */ m("ZodError", Al, {
  Parent: Error
}), El = /* @__PURE__ */ cr(ue), Ol = /* @__PURE__ */ ur(ue), zl = /* @__PURE__ */ on(ue), Tl = /* @__PURE__ */ sn(ue), xl = /* @__PURE__ */ va(ue), Cl = /* @__PURE__ */ _a(ue), Il = /* @__PURE__ */ wa(ue), jl = /* @__PURE__ */ $a(ue), Rl = /* @__PURE__ */ Sa(ue), Nl = /* @__PURE__ */ ka(ue), Pl = /* @__PURE__ */ Aa(ue), Ml = /* @__PURE__ */ Ea(ue), so = /* @__PURE__ */ new WeakMap();
function vt(e, t, n) {
  const r = Object.getPrototypeOf(e);
  let o = so.get(r);
  if (o || (o = /* @__PURE__ */ new Set(), so.set(r, o)), !o.has(t)) {
    o.add(t);
    for (const s in n) {
      const i = n[s];
      Object.defineProperty(r, s, {
        configurable: !0,
        enumerable: !1,
        get() {
          const a = i.bind(this);
          return Object.defineProperty(this, s, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          }), a;
        },
        set(a) {
          Object.defineProperty(this, s, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          });
        }
      });
    }
  }
}
const V = /* @__PURE__ */ m("ZodType", (e, t) => (B.init(e, t), Object.assign(e["~standard"], {
  jsonSchema: {
    input: qt(e, "input"),
    output: qt(e, "output")
  }
}), e.toJSONSchema = Yu(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.parse = (n, r) => El(e, n, r, { callee: e.parse }), e.safeParse = (n, r) => zl(e, n, r), e.parseAsync = async (n, r) => Ol(e, n, r, { callee: e.parseAsync }), e.safeParseAsync = async (n, r) => Tl(e, n, r), e.spa = e.safeParseAsync, e.encode = (n, r) => xl(e, n, r), e.decode = (n, r) => Cl(e, n, r), e.encodeAsync = async (n, r) => Il(e, n, r), e.decodeAsync = async (n, r) => jl(e, n, r), e.safeEncode = (n, r) => Rl(e, n, r), e.safeDecode = (n, r) => Nl(e, n, r), e.safeEncodeAsync = async (n, r) => Pl(e, n, r), e.safeDecodeAsync = async (n, r) => Ml(e, n, r), vt(e, "ZodType", {
  check(...n) {
    const r = this.def;
    return this.clone(Ae(r, {
      checks: [
        ...r.checks ?? [],
        ...n.map((o) => typeof o == "function" ? { _zod: { check: o, def: { check: "custom" }, onattach: [] } } : o)
      ]
    }), { parent: !0 });
  },
  with(...n) {
    return this.check(...n);
  },
  clone(n, r) {
    return we(this, n, r);
  },
  brand() {
    return this;
  },
  register(n, r) {
    return n.add(this, r), this;
  },
  refine(n, r) {
    return this.check(Cf(n, r));
  },
  superRefine(n, r) {
    return this.check(If(n, r));
  },
  overwrite(n) {
    return this.check(/* @__PURE__ */ Ye(n));
  },
  optional() {
    return uo(this);
  },
  exactOptional() {
    return bf(this);
  },
  nullable() {
    return lo(this);
  },
  nullish() {
    return uo(lo(this));
  },
  nonoptional(n) {
    return kf(this, n);
  },
  array() {
    return Xe(this);
  },
  or(n) {
    return cn([this, n]);
  },
  and(n) {
    return pf(this, n);
  },
  transform(n) {
    return fo(this, gf(n));
  },
  default(n) {
    return wf(this, n);
  },
  prefault(n) {
    return Sf(this, n);
  },
  catch(n) {
    return Ef(this, n);
  },
  pipe(n) {
    return fo(this, n);
  },
  readonly() {
    return Tf(this);
  },
  describe(n) {
    const r = this.clone();
    return xe.add(r, { description: n }), r;
  },
  meta(...n) {
    if (n.length === 0)
      return xe.get(this);
    const r = this.clone();
    return xe.add(r, n[0]), r;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(n) {
    return n(this);
  }
}), Object.defineProperty(e, "description", {
  get() {
    return xe.get(e)?.description;
  },
  configurable: !0
}), e)), Ns = /* @__PURE__ */ m("_ZodString", (e, t) => {
  lr.init(e, t), V.init(e, t), e._zod.processJSONSchema = (r, o, s) => hs(e, r, o);
  const n = e._zod.bag;
  e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, vt(e, "_ZodString", {
    regex(...r) {
      return this.check(/* @__PURE__ */ Mu(...r));
    },
    includes(...r) {
      return this.check(/* @__PURE__ */ Fu(...r));
    },
    startsWith(...r) {
      return this.check(/* @__PURE__ */ Uu(...r));
    },
    endsWith(...r) {
      return this.check(/* @__PURE__ */ Lu(...r));
    },
    min(...r) {
      return this.check(/* @__PURE__ */ Dt(...r));
    },
    max(...r) {
      return this.check(/* @__PURE__ */ ps(...r));
    },
    length(...r) {
      return this.check(/* @__PURE__ */ ds(...r));
    },
    nonempty(...r) {
      return this.check(/* @__PURE__ */ Dt(1, ...r));
    },
    lowercase(r) {
      return this.check(/* @__PURE__ */ Zu(r));
    },
    uppercase(r) {
      return this.check(/* @__PURE__ */ Du(r));
    },
    trim() {
      return this.check(/* @__PURE__ */ Bu());
    },
    normalize(...r) {
      return this.check(/* @__PURE__ */ qu(...r));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ Vu());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ Ju());
    },
    slugify() {
      return this.check(/* @__PURE__ */ Wu());
    }
  });
}), Zl = /* @__PURE__ */ m("ZodString", (e, t) => {
  lr.init(e, t), Ns.init(e, t), e.email = (n) => e.check(/* @__PURE__ */ au(Dl, n)), e.url = (n) => e.check(/* @__PURE__ */ pu(Fl, n)), e.jwt = (n) => e.check(/* @__PURE__ */ Ou(tf, n)), e.emoji = (n) => e.check(/* @__PURE__ */ du(Ul, n)), e.guid = (n) => e.check(/* @__PURE__ */ Xr(io, n)), e.uuid = (n) => e.check(/* @__PURE__ */ cu(Ot, n)), e.uuidv4 = (n) => e.check(/* @__PURE__ */ uu(Ot, n)), e.uuidv6 = (n) => e.check(/* @__PURE__ */ lu(Ot, n)), e.uuidv7 = (n) => e.check(/* @__PURE__ */ fu(Ot, n)), e.nanoid = (n) => e.check(/* @__PURE__ */ hu(Ll, n)), e.guid = (n) => e.check(/* @__PURE__ */ Xr(io, n)), e.cuid = (n) => e.check(/* @__PURE__ */ mu(ql, n)), e.cuid2 = (n) => e.check(/* @__PURE__ */ gu(Bl, n)), e.ulid = (n) => e.check(/* @__PURE__ */ yu(Vl, n)), e.base64 = (n) => e.check(/* @__PURE__ */ ku(Yl, n)), e.base64url = (n) => e.check(/* @__PURE__ */ Au(Xl, n)), e.xid = (n) => e.check(/* @__PURE__ */ bu(Jl, n)), e.ksuid = (n) => e.check(/* @__PURE__ */ vu(Wl, n)), e.ipv4 = (n) => e.check(/* @__PURE__ */ _u(Hl, n)), e.ipv6 = (n) => e.check(/* @__PURE__ */ wu(Kl, n)), e.cidrv4 = (n) => e.check(/* @__PURE__ */ $u(Ql, n)), e.cidrv6 = (n) => e.check(/* @__PURE__ */ Su(Gl, n)), e.e164 = (n) => e.check(/* @__PURE__ */ Eu(ef, n)), e.datetime = (n) => e.check(bl(n)), e.date = (n) => e.check(_l(n)), e.time = (n) => e.check($l(n)), e.duration = (n) => e.check(kl(n));
});
function M(e) {
  return /* @__PURE__ */ iu(Zl, e);
}
const J = /* @__PURE__ */ m("ZodStringFormat", (e, t) => {
  L.init(e, t), Ns.init(e, t);
}), Dl = /* @__PURE__ */ m("ZodEmail", (e, t) => {
  hc.init(e, t), J.init(e, t);
}), io = /* @__PURE__ */ m("ZodGUID", (e, t) => {
  pc.init(e, t), J.init(e, t);
}), Ot = /* @__PURE__ */ m("ZodUUID", (e, t) => {
  dc.init(e, t), J.init(e, t);
}), Fl = /* @__PURE__ */ m("ZodURL", (e, t) => {
  mc.init(e, t), J.init(e, t);
}), Ul = /* @__PURE__ */ m("ZodEmoji", (e, t) => {
  gc.init(e, t), J.init(e, t);
}), Ll = /* @__PURE__ */ m("ZodNanoID", (e, t) => {
  yc.init(e, t), J.init(e, t);
}), ql = /* @__PURE__ */ m("ZodCUID", (e, t) => {
  bc.init(e, t), J.init(e, t);
}), Bl = /* @__PURE__ */ m("ZodCUID2", (e, t) => {
  vc.init(e, t), J.init(e, t);
}), Vl = /* @__PURE__ */ m("ZodULID", (e, t) => {
  _c.init(e, t), J.init(e, t);
}), Jl = /* @__PURE__ */ m("ZodXID", (e, t) => {
  wc.init(e, t), J.init(e, t);
}), Wl = /* @__PURE__ */ m("ZodKSUID", (e, t) => {
  $c.init(e, t), J.init(e, t);
}), Hl = /* @__PURE__ */ m("ZodIPv4", (e, t) => {
  Oc.init(e, t), J.init(e, t);
}), Kl = /* @__PURE__ */ m("ZodIPv6", (e, t) => {
  zc.init(e, t), J.init(e, t);
}), Ql = /* @__PURE__ */ m("ZodCIDRv4", (e, t) => {
  Tc.init(e, t), J.init(e, t);
}), Gl = /* @__PURE__ */ m("ZodCIDRv6", (e, t) => {
  xc.init(e, t), J.init(e, t);
}), Yl = /* @__PURE__ */ m("ZodBase64", (e, t) => {
  Cc.init(e, t), J.init(e, t);
}), Xl = /* @__PURE__ */ m("ZodBase64URL", (e, t) => {
  jc.init(e, t), J.init(e, t);
}), ef = /* @__PURE__ */ m("ZodE164", (e, t) => {
  Rc.init(e, t), J.init(e, t);
}), tf = /* @__PURE__ */ m("ZodJWT", (e, t) => {
  Pc.init(e, t), J.init(e, t);
}), Ps = /* @__PURE__ */ m("ZodNumber", (e, t) => {
  as.init(e, t), V.init(e, t), e._zod.processJSONSchema = (r, o, s) => ms(e, r, o), vt(e, "ZodNumber", {
    gt(r, o) {
      return this.check(/* @__PURE__ */ to(r, o));
    },
    gte(r, o) {
      return this.check(/* @__PURE__ */ vn(r, o));
    },
    min(r, o) {
      return this.check(/* @__PURE__ */ vn(r, o));
    },
    lt(r, o) {
      return this.check(/* @__PURE__ */ eo(r, o));
    },
    lte(r, o) {
      return this.check(/* @__PURE__ */ bn(r, o));
    },
    max(r, o) {
      return this.check(/* @__PURE__ */ bn(r, o));
    },
    int(r) {
      return this.check(ao(r));
    },
    safe(r) {
      return this.check(ao(r));
    },
    positive(r) {
      return this.check(/* @__PURE__ */ to(0, r));
    },
    nonnegative(r) {
      return this.check(/* @__PURE__ */ vn(0, r));
    },
    negative(r) {
      return this.check(/* @__PURE__ */ eo(0, r));
    },
    nonpositive(r) {
      return this.check(/* @__PURE__ */ bn(0, r));
    },
    multipleOf(r, o) {
      return this.check(/* @__PURE__ */ no(r, o));
    },
    step(r, o) {
      return this.check(/* @__PURE__ */ no(r, o));
    },
    finite() {
      return this;
    }
  });
  const n = e._zod.bag;
  e.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), e.isFinite = !0, e.format = n.format ?? null;
});
function ie(e) {
  return /* @__PURE__ */ Iu(Ps, e);
}
const nf = /* @__PURE__ */ m("ZodNumberFormat", (e, t) => {
  Mc.init(e, t), Ps.init(e, t);
});
function ao(e) {
  return /* @__PURE__ */ ju(nf, e);
}
const rf = /* @__PURE__ */ m("ZodAny", (e, t) => {
  Zc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => ys();
});
function ye() {
  return /* @__PURE__ */ Ru(rf);
}
const of = /* @__PURE__ */ m("ZodUnknown", (e, t) => {
  Dc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => bs();
});
function In() {
  return /* @__PURE__ */ Nu(of);
}
const sf = /* @__PURE__ */ m("ZodNever", (e, t) => {
  Fc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => gs(e, n, r);
});
function af(e) {
  return /* @__PURE__ */ Pu(sf, e);
}
const cf = /* @__PURE__ */ m("ZodArray", (e, t) => {
  Uc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ss(e, n, r, o), e.element = t.element, vt(e, "ZodArray", {
    min(n, r) {
      return this.check(/* @__PURE__ */ Dt(n, r));
    },
    nonempty(n) {
      return this.check(/* @__PURE__ */ Dt(1, n));
    },
    max(n, r) {
      return this.check(/* @__PURE__ */ ps(n, r));
    },
    length(n, r) {
      return this.check(/* @__PURE__ */ ds(n, r));
    },
    unwrap() {
      return this.element;
    }
  });
});
function Xe(e, t) {
  return /* @__PURE__ */ Hu(cf, e, t);
}
const Ms = /* @__PURE__ */ m("ZodObject", (e, t) => {
  qc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => ks(e, n, r, o), Z(e, "shape", () => t.shape), vt(e, "ZodObject", {
    keyof() {
      return je(Object.keys(this._zod.def.shape));
    },
    catchall(n) {
      return this.clone({ ...this._zod.def, catchall: n });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: In() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: In() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: af() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: void 0 });
    },
    extend(n) {
      return ua(this, n);
    },
    safeExtend(n) {
      return la(this, n);
    },
    merge(n) {
      return fa(this, n);
    },
    pick(n) {
      return aa(this, n);
    },
    omit(n) {
      return ca(this, n);
    },
    partial(...n) {
      return pa(Zs, this, n[0]);
    },
    required(...n) {
      return da(Ds, this, n[0]);
    }
  });
});
function j(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...E(t)
  };
  return new Ms(n);
}
function uf(e, t) {
  return new Ms({
    type: "object",
    shape: e,
    catchall: In(),
    ...E(t)
  });
}
const lf = /* @__PURE__ */ m("ZodUnion", (e, t) => {
  Bc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => As(e, n, r, o), e.options = t.options;
});
function cn(e, t) {
  return new lf({
    type: "union",
    options: e,
    ...E(t)
  });
}
const ff = /* @__PURE__ */ m("ZodIntersection", (e, t) => {
  Vc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Es(e, n, r, o);
});
function pf(e, t) {
  return new ff({
    type: "intersection",
    left: e,
    right: t
  });
}
const co = /* @__PURE__ */ m("ZodRecord", (e, t) => {
  Jc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Os(e, n, r, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function df(e, t, n) {
  return !t || !t._zod ? new co({
    type: "record",
    keyType: M(),
    valueType: e,
    ...E(t)
  }) : new co({
    type: "record",
    keyType: e,
    valueType: t,
    ...E(n)
  });
}
const jn = /* @__PURE__ */ m("ZodEnum", (e, t) => {
  Wc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (r, o, s) => vs(e, r, o), e.enum = t.entries, e.options = Object.values(t.entries);
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const s = {};
    for (const i of r)
      if (n.has(i))
        s[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new jn({
      ...t,
      checks: [],
      ...E(o),
      entries: s
    });
  }, e.exclude = (r, o) => {
    const s = { ...t.entries };
    for (const i of r)
      if (n.has(i))
        delete s[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new jn({
      ...t,
      checks: [],
      ...E(o),
      entries: s
    });
  };
});
function je(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new jn({
    type: "enum",
    entries: n,
    ...E(t)
  });
}
const hf = /* @__PURE__ */ m("ZodLiteral", (e, t) => {
  Hc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => _s(e, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function pr(e, t) {
  return new hf({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...E(t)
  });
}
const mf = /* @__PURE__ */ m("ZodTransform", (e, t) => {
  Kc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => $s(e, n), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Jo(e.constructor.name);
    n.addIssue = (s) => {
      if (typeof s == "string")
        n.issues.push(mt(s, n.value, t));
      else {
        const i = s;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), i.input ?? (i.input = n.value), i.inst ?? (i.inst = e), n.issues.push(mt(i));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((s) => (n.value = s, n.fallback = !0, n)) : (n.value = o, n.fallback = !0, n);
  };
});
function gf(e) {
  return new mf({
    type: "transform",
    transform: e
  });
}
const Zs = /* @__PURE__ */ m("ZodOptional", (e, t) => {
  ls.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => fr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function uo(e) {
  return new Zs({
    type: "optional",
    innerType: e
  });
}
const yf = /* @__PURE__ */ m("ZodExactOptional", (e, t) => {
  Qc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => fr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function bf(e) {
  return new yf({
    type: "optional",
    innerType: e
  });
}
const vf = /* @__PURE__ */ m("ZodNullable", (e, t) => {
  Gc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => zs(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function lo(e) {
  return new vf({
    type: "nullable",
    innerType: e
  });
}
const _f = /* @__PURE__ */ m("ZodDefault", (e, t) => {
  Yc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => xs(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function wf(e, t) {
  return new _f({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ko(t);
    }
  });
}
const $f = /* @__PURE__ */ m("ZodPrefault", (e, t) => {
  Xc.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Cs(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Sf(e, t) {
  return new $f({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ko(t);
    }
  });
}
const Ds = /* @__PURE__ */ m("ZodNonOptional", (e, t) => {
  eu.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ts(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function kf(e, t) {
  return new Ds({
    type: "nonoptional",
    innerType: e,
    ...E(t)
  });
}
const Af = /* @__PURE__ */ m("ZodCatch", (e, t) => {
  tu.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Is(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Ef(e, t) {
  return new Af({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const Of = /* @__PURE__ */ m("ZodPipe", (e, t) => {
  nu.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => js(e, n, r, o), e.in = t.in, e.out = t.out;
});
function fo(e, t) {
  return new Of({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const zf = /* @__PURE__ */ m("ZodReadonly", (e, t) => {
  ru.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => Rs(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Tf(e) {
  return new zf({
    type: "readonly",
    innerType: e
  });
}
const xf = /* @__PURE__ */ m("ZodCustom", (e, t) => {
  ou.init(e, t), V.init(e, t), e._zod.processJSONSchema = (n, r, o) => ws(e, n);
});
function Cf(e, t = {}) {
  return /* @__PURE__ */ Ku(xf, e, t);
}
function If(e, t) {
  return /* @__PURE__ */ Qu(e, t);
}
const Fs = /* @__PURE__ */ new WeakSet();
function Us(e) {
  Fs.add(e);
}
function Ce(e) {
  return typeof e == "object" && e !== null && Fs.has(e);
}
function Ls(e) {
  return Us(e), e;
}
const Bt = /* @__PURE__ */ new WeakMap(), jf = /* @__PURE__ */ new WeakMap();
function dr(e, t) {
  Bt.set(e, t);
}
const Vt = /* @__PURE__ */ new WeakMap();
function Rn(e, t) {
  return Vt.set(t, e), t;
}
function Rf(e, t) {
  const n = Bt.get(e);
  n && Bt.set(t, n);
  const r = Vt.get(e);
  r && Vt.set(t, r);
}
function hr(e, t) {
  if (e != null && typeof e == "object" && "_def" in e && !("_zod" in e)) throw new Error(`[OpenUI] Component "${t}" was defined with a Zod 3 schema. OpenUI requires Zod 4 schemas. If you're on zod@3.25+, import from "zod/v4" instead of "zod". See: https://zod.dev/v4/versioning`);
}
function oe(e) {
  return e?._zod?.def;
}
function mr(e) {
  return oe(e)?.type;
}
function qs(e) {
  const t = mr(e);
  return t === "optional" || t === "default" || t === "nullable";
}
function et(e) {
  let t = e, n = oe(t);
  for (; n?.type === "optional" || n?.type === "default" || n?.type === "nullable"; )
    t = n.innerType, n = oe(t);
  return t;
}
function Bs(e) {
  return mr(et(e)) === "array";
}
function Nf(e) {
  const t = oe(et(e));
  if (t?.type === "array") return t.element ?? t.innerType;
}
function Pf(e) {
  const t = oe(et(e));
  if (t?.type === "enum") {
    if (Array.isArray(t.values)) return t.values;
    if (t.entries && typeof t.entries == "object") return Object.keys(t.entries);
  }
}
function Mf(e, t) {
  try {
    const n = t?.get(e);
    if (n?.id) return n.id;
  } catch {
  }
  if (typeof e == "object" && e !== null) return Bt.get(e);
}
function Jt(e) {
  const t = oe(e);
  if (t?.type === "union" && Array.isArray(t.options)) return t.options;
}
function Zf(e) {
  const t = oe(e);
  if (t?.type === "object" && t.shape && typeof t.shape == "object") return t.shape;
}
function ze(e, t) {
  const n = Ce(e), r = Df(et(e), t);
  if (r)
    return n ? `$binding<${r}>` : r;
}
function Df(e, t) {
  const n = typeof e == "object" && e !== null && Vt.get(e);
  if (n) return `@${n}`;
  const r = Mf(e, t);
  if (r) return r;
  const o = Jt(e);
  if (o) {
    const c = o.map((u) => ze(u, t)).filter(Boolean);
    if (c.length > 0) return c.join(" | ");
  }
  if (Bs(e)) {
    const c = Nf(e);
    if (!c) return;
    const u = ze(c, t);
    return u ? Jt(et(c)) !== void 0 ? `(${u})[]` : `${u}[]` : void 0;
  }
  const s = mr(e);
  if (s === "string") return "string";
  if (s === "number") return "number";
  if (s === "boolean") return "boolean";
  if (s === "any") return "any";
  if (s === "record") {
    const c = oe(e);
    return `Record<${ze(c?.keyType, t) ?? "string"}, ${ze(c?.valueType, t) ?? "any"}>`;
  }
  const i = Pf(e);
  if (i) return i.map((c) => `"${c}"`).join(" | ");
  if (s === "literal") {
    const c = oe(e)?.values;
    if (Array.isArray(c) && c.length === 1) {
      const u = c[0];
      return typeof u == "string" ? `"${u}"` : String(u);
    }
  }
  const a = Zf(e);
  return a ? `{${Object.entries(a).map(([c, u]) => {
    const l = qs(u) ? "?" : "", d = ze(u, t);
    return d ? `${c}${l}: ${d}` : `${c}${l}`;
  }).join(", ")}}` : "any";
}
function Ff(e, t) {
  return Object.entries(e).map(([n, r]) => ({
    name: n,
    isOptional: qs(r),
    isArray: Bs(r),
    typeAnnotation: ze(r, t)
  }));
}
function Uf(e, t) {
  return `${e}(${t.map((n) => n.typeAnnotation ? n.isOptional ? `${n.name}?: ${n.typeAnnotation}` : `${n.name}: ${n.typeAnnotation}` : n.isArray ? n.isOptional ? `[${n.name}]?` : `[${n.name}]` : n.isOptional ? `${n.name}?` : n.name).join(", ")})`;
}
function un(e, t, n, r) {
  const o = Uf(e, Ff(t._zod.def.shape, r)), s = n && ze(n, r);
  return s ? `${o} → ${s}` : o;
}
function Vs(e, t) {
  if (hr(e, t), e?._zod?.def.type !== "object") throw new Error(`[OpenUI] "${t}" params must be a z.object().`);
}
function ne(e) {
  return Vs(e.params, e.name), e.returns && hr(e.returns, e.name), e;
}
function Ue(e) {
  Vs(e.params, e.name);
  const t = j({
    type: pr(e.name),
    params: e.params
  });
  return {
    ...e,
    ref: Rn(e.name, t)
  };
}
function _n(e, t) {
  if (!t || e == null) return;
  if (!t.includes(".")) return e[t];
  let n = e;
  for (const r of t.split(".")) {
    if (n == null) return;
    n = n[r];
  }
  return n;
}
function I(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Number(e);
    return isNaN(t) ? 0 : t;
  }
  return typeof e == "boolean" && e ? 1 : 0;
}
const po = (e) => e.reduce((t, n) => t + I(n), 0), ut = (e, t) => Array.isArray(e) ? e.map((n) => ut(n, t)) : t(I(e)), $e = () => cn([ie(), Xe(ie())]), Se = () => Xe(ye()), zt = () => j({ numbers: Xe(ie()) }), Js = [
  ne({
    name: "Count",
    description: "Returns array length",
    params: j({ array: Se() }),
    returns: ie(),
    fn: ({ array: e }) => Array.isArray(e) ? e.length : 0
  }),
  ne({
    name: "First",
    description: "Returns first element of array",
    params: j({ array: Se() }),
    returns: ye(),
    fn: ({ array: e }) => Array.isArray(e) ? e[0] ?? null : null
  }),
  ne({
    name: "Last",
    description: "Returns last element of array",
    params: j({ array: Se() }),
    returns: ye(),
    fn: ({ array: e }) => Array.isArray(e) ? e[e.length - 1] ?? null : null
  }),
  ne({
    name: "Sum",
    description: "Sum of numeric array",
    params: zt(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) ? po(e) : 0
  }),
  ne({
    name: "Avg",
    description: "Average of numeric array",
    params: zt(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? po(e) / e.length : 0
  }),
  ne({
    name: "Min",
    description: "Minimum value in array",
    params: zt(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.min(t, I(n)), I(e[0])) : 0
  }),
  ne({
    name: "Max",
    description: "Maximum value in array",
    params: zt(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.max(t, I(n)), I(e[0])) : 0
  }),
  ne({
    name: "Sort",
    description: 'Sort array by field. Direction: "asc" (default) or "desc"',
    params: j({
      array: Se(),
      field: M(),
      direction: je(["asc", "desc"]).optional()
    }),
    returns: Se(),
    fn: ({ array: e, field: t, direction: n }) => {
      if (!Array.isArray(e)) return e;
      const r = String(t ?? ""), o = String(n ?? "asc") === "desc";
      return [...e].sort((s, i) => {
        const a = r ? _n(s, r) : s, c = r ? _n(i, r) : i, u = typeof a == "number" || typeof a == "string" && !isNaN(Number(a)) && a !== "", l = typeof c == "number" || typeof c == "string" && !isNaN(Number(c)) && c !== "";
        if (u && l) {
          const p = I(a) - I(c);
          return o ? -p : p;
        }
        const d = String(a ?? "").localeCompare(String(c ?? ""));
        return o ? -d : d;
      });
    }
  }),
  ne({
    name: "Filter",
    description: "Filter array by field value",
    params: j({
      array: Se(),
      field: M(),
      operator: je([
        "==",
        "!=",
        ">",
        "<",
        ">=",
        "<=",
        "contains"
      ]),
      value: ye()
    }),
    returns: Se(),
    fn: ({ array: e, field: t, operator: n, value: r }) => {
      if (!Array.isArray(e)) return [];
      const o = String(t ?? ""), s = String(n ?? "==");
      return e.filter((i) => {
        const a = o ? _n(i, o) : i;
        switch (s) {
          case "==":
            return a == r;
          case "!=":
            return a != r;
          case ">":
            return I(a) > I(r);
          case "<":
            return I(a) < I(r);
          case ">=":
            return I(a) >= I(r);
          case "<=":
            return I(a) <= I(r);
          case "contains":
            return String(a ?? "").includes(String(r ?? ""));
          default:
            return !1;
        }
      });
    }
  }),
  ne({
    name: "Round",
    description: "Round to N decimal places (default 0)",
    params: j({
      number: $e(),
      decimals: ie().optional()
    }),
    returns: $e(),
    fn: ({ number: e, decimals: t }) => {
      const n = t != null ? I(t) : 0, r = Math.pow(10, n);
      return ut(e, (o) => Math.round(o * r) / r);
    }
  }),
  ne({
    name: "Abs",
    description: "Absolute value",
    params: j({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.abs)
  }),
  ne({
    name: "Floor",
    description: "Round down to nearest integer",
    params: j({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.floor)
  }),
  ne({
    name: "Ceil",
    description: "Round up to nearest integer",
    params: j({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.ceil)
  }),
  {
    name: "Each",
    description: "Evaluate template for each element. varName is the loop variable — use it ONLY inside the template expression (inline). Do NOT create a separate statement for the template.",
    params: j({
      array: Se(),
      varName: M(),
      template: ye()
    }),
    lazy: !0
  }
], Ws = Object.fromEntries(Js.map((e) => [e.name, e])), ge = {
  Run: "run",
  ToAssistant: "continue_conversation",
  OpenUrl: "open_url",
  Set: "set",
  Reset: "reset"
};
function wn(e) {
  const t = ye();
  return dr(t, e), t;
}
const Hs = () => j({
  type: pr("open_url"),
  url: M()
}), Ks = () => j({
  type: pr("continue_conversation"),
  context: M().optional()
}), gr = cn([
  Hs(),
  Ks(),
  j({
    type: M(),
    params: df(M(), ye()).optional()
  })
]);
dr(gr, "ActionExpression");
function Lf() {
  return gr;
}
const gt = {
  OpenUrl: { ref: Rn("OpenUrl", Hs()) },
  ToAssistant: { ref: Rn("ToAssistant", Ks()) }
}, Nn = {
  ActionExpression: gr,
  OpenUrl: gt.OpenUrl.ref,
  ToAssistant: gt.ToAssistant.ref
}, Qs = [
  {
    ...Ue({
      name: "Run",
      description: "Execute a Mutation or re-fetch a Query (ref must be a declared Query/Mutation)",
      params: j({ ref: wn("Query | Mutation") })
    }),
    lazy: !0
  },
  {
    ...Ue({
      name: "ToAssistant",
      description: 'Send a message to the assistant (for conversational buttons like "Tell me more", "Explain this"). The optional context is any value (object, array, string, number) passed to the assistant as hidden data, e.g. @ToAssistant("Show details", {orderId: 42})',
      params: j({
        message: M(),
        context: ye().optional()
      })
    }),
    ref: gt.ToAssistant.ref,
    step: ({ message: e, context: t }) => ({
      type: ge.ToAssistant,
      message: String(e ?? ""),
      context: t ?? void 0
    })
  },
  {
    ...Ue({
      name: "OpenUrl",
      description: "Navigate to a URL",
      params: j({ url: M() })
    }),
    ref: gt.OpenUrl.ref,
    step: ({ url: e }) => ({
      type: ge.OpenUrl,
      url: String(e ?? "")
    })
  },
  {
    ...Ue({
      name: "Set",
      description: "Set a $variable to a specific value",
      params: j({
        variable: wn("$variable"),
        value: ye()
      })
    }),
    lazy: !0
  },
  {
    ...Ue({
      name: "Reset",
      description: 'Reset $variables to their declared defaults; pass several to reset each (e.g. @Reset($title, $priority) restores $title="" and $priority="medium")',
      params: j({ variable: wn("$variable") })
    }),
    lazy: !0
  }
], Gs = Object.fromEntries(Qs.map((e) => [e.name, e])), ho = (e, t) => ({
  kind: e,
  params: Object.keys(t.params.shape).map((n) => ({
    name: n,
    required: !1
  })),
  builtin: !0,
  ...t.lazy ? { lazy: !0 } : {}
}), tt = new Map([
  ...Js.map((e) => [e.name, ho("function", e)]),
  ...Qs.map((e) => [e.name, ho("action", e)]),
  ["Action", {
    kind: "action",
    params: [{
      name: "steps",
      required: !0
    }],
    builtin: !0,
    lazy: !0
  }]
]);
function yr(e) {
  return e?.callDefs ?? tt;
}
function Wt(e) {
  return tt.has(e);
}
function qf(e, t) {
  return tt.get(e)?.kind === "action" || !1;
}
const Be = {
  Query: "Query",
  Mutation: "Mutation"
};
function _t(e) {
  return e in Be;
}
const Tt = "]]>openui:", Bf = /^\]\]>openui:([a-z]+)(?:\?(.*))?$/, Vf = /([^\n])(?=\]\]>openui:content(?:\?|\r?\n|$))/g, Jf = /[^\n](\]\]>[a-z:]*)$/, mo = (e) => {
  try {
    return decodeURIComponent(e.replace(/\+/g, " "));
  } catch {
    return e;
  }
};
function Wf(e = "") {
  const t = {};
  for (const n of e.split("&")) {
    const r = n.indexOf("="), o = mo(r === -1 ? n : n.slice(0, r));
    o && (t[o] = r === -1 ? "" : mo(n.slice(r + 1)));
  }
  return t;
}
function Hf(e, { streaming: t } = {}) {
  if (!e.includes("]]>")) {
    const g = e.lastIndexOf(`
`), A = e.slice(g + 1);
    return {
      content: t && A !== "" && Tt.startsWith(A) ? e.slice(0, Math.max(g, 0)).replace(/\r$/, "") : e,
      context: null,
      attributes: {},
      end: !1
    };
  }
  let n = e.replace(Vf, `$1
`);
  const r = t ? Jf.exec(n) : null;
  r && `${Tt}content`.startsWith(r[1]) && (n = n.slice(0, r.index + 1));
  const o = n.split(`
`), s = o[o.length - 1], i = t && s !== "" && (s.startsWith(Tt) || Tt.startsWith(s));
  i && o.pop();
  const a = [{
    kind: null,
    attributes: {},
    lines: []
  }], c = () => {
    const g = a[a.length - 1].lines;
    g.length && (g[g.length - 1] = g[g.length - 1].replace(/\r$/, ""));
  };
  let u = -1;
  for (const [g, A] of o.entries()) {
    const x = Bf.exec(A.replace(/\r$/, ""));
    if (!x) {
      a[a.length - 1].lines.push(A);
      continue;
    }
    if (c(), x[1] === "end") {
      if (u = a.length - 1, g === o.length - 2 && o[g + 1] === "") break;
      continue;
    }
    a.push({
      kind: x[1],
      attributes: Wf(x[2]),
      lines: []
    });
  }
  i && c();
  const l = a.map((g) => g.kind), d = Math.max(0, l.lastIndexOf("content")), p = l.lastIndexOf("context");
  let f = p > d ? a[p].lines.join(`
`) : null;
  try {
    typeof f == "string" && (f = JSON.parse(f));
  } catch {
  }
  const h = a[d], b = u >= d;
  return {
    content: h.lines.join(`
`),
    context: f,
    attributes: h.attributes,
    end: b
  };
}
function G(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e;
  return t.type === "element" && typeof t.typeName == "string" && typeof t.props == "object" && t.props !== null && typeof t.partial == "boolean";
}
function Kf(e) {
  switch (e.k) {
    case "StateRef":
    case "RuntimeRef":
    case "BinOp":
    case "UnaryOp":
    case "Ternary":
    case "Member":
    case "Index":
    case "Assign":
      return !0;
    default:
      return !1;
  }
}
const Qf = /* @__PURE__ */ new Set([
  "Comp",
  "Ref",
  "StateRef",
  "RuntimeRef",
  "BinOp",
  "UnaryOp",
  "Ternary",
  "Member",
  "Index",
  "Assign",
  "Str",
  "Num",
  "Bool",
  "Null",
  "Arr",
  "Obj",
  "Ph"
]);
function be(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Qf.has(e.k);
}
function nt(e, t) {
  const n = (r) => {
    switch (t(r), r.k) {
      case "Comp":
        r.args.forEach(n), Object.values(r.mappedProps ?? {}).forEach(n);
        break;
      case "Arr":
        r.els.forEach(n);
        break;
      case "Obj":
        r.entries.forEach(([, o]) => n(o));
        break;
      case "BinOp":
        n(r.left), n(r.right);
        break;
      case "UnaryOp":
        n(r.operand);
        break;
      case "Ternary":
        n(r.cond), n(r.then), n(r.else);
        break;
      case "Member":
        n(r.obj);
        break;
      case "Index":
        n(r.obj), n(r.index);
        break;
      case "Assign":
        n(r.value);
        break;
    }
  };
  n(e);
}
function Ht(e) {
  return e == null ? { k: "Null" } : typeof e == "string" ? {
    k: "Str",
    v: e
  } : typeof e == "number" ? {
    k: "Num",
    v: e
  } : typeof e == "boolean" ? {
    k: "Bool",
    v: e
  } : Array.isArray(e) ? {
    k: "Arr",
    els: e.map(Ht)
  } : typeof e == "object" ? {
    k: "Obj",
    entries: Object.entries(e).map(([t, n]) => [t, Ht(n)])
  } : { k: "Null" };
}
function Pn(e) {
  switch (e.k) {
    case "Str":
    case "Num":
    case "Bool":
      return { v: e.v };
    case "Null":
      return { v: null };
    case "Arr": {
      const t = [];
      for (const n of e.els) {
        const r = Pn(n);
        if (!r) return;
        t.push(r.v);
      }
      return { v: t };
    }
    case "Obj": {
      const t = {};
      for (const [n, r] of e.entries) {
        const o = Pn(r);
        if (!o) return;
        t[n] = o.v;
      }
      return { v: t };
    }
    default:
      return;
  }
}
const Gf = [
  "string",
  "number",
  "boolean"
], Yf = {}, Xf = [];
function br(e) {
  return Array.isArray(e) ? "array" : typeof e;
}
function Ys(e) {
  return typeof e.$ref == "string" ? e.$ref.split("/").pop() : void 0;
}
function Xs(e) {
  return "$ref" in e || "anyOf" in e || "oneOf" in e || "allOf" in e;
}
function ei(e) {
  if (Array.isArray(e.enum)) return { enumValues: e.enum };
  if ("const" in e) return { enumValues: [e.const] };
  switch (e.type) {
    case "string":
      return { expectedType: "string" };
    case "number":
    case "integer":
      return { expectedType: "number" };
    case "boolean":
      return { expectedType: "boolean" };
    default:
      return {};
  }
}
function Kt(e) {
  if (!(!e || typeof e != "object" || Array.isArray(e)))
    return e.default;
}
function ep(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = e, n = Ys(t);
  if (n) return n;
  const r = ei(t);
  return r.enumValues ? r.enumValues.map((o) => JSON.stringify(o)).join("|") : r.expectedType ? r.expectedType : typeof t.type == "string" ? t.type : void 0;
}
function ti(e, t) {
  return `${e}(${t.map((n) => {
    const r = ep(n.schema), o = n.required ? `${n.name}*` : n.name;
    return r ? `${o}: ${r}` : o;
  }).join(", ")})`;
}
function tp(e, t) {
  const n = typeof e;
  return t.enumValues ? !Gf.includes(n) || t.enumValues.includes(e) ? null : {
    expected: `one of [${t.enumValues.map((r) => JSON.stringify(r)).join(", ")}]`,
    actual: JSON.stringify(e)
  } : t.expectedType && t.expectedType !== n ? {
    expected: t.expectedType,
    actual: br(e)
  } : null;
}
function np(e, t, n) {
  switch (n.code) {
    case "type-mismatch":
      return `field "${t}" expects ${n.expected} but got ${n.actual}`;
    case "missing-required":
      return `missing required field "${t}"${n.signature ? ` — signature: ${n.signature}` : ""}`;
    case "null-required":
      return `required field "${t}" cannot be null${n.signature ? ` — signature: ${n.signature}` : ""}`;
    case "unknown-component":
      return `Unknown component "${e}" — not found in catalog or builtins${n.available?.length ? `. Available components: ${n.available.join(", ")}` : ""}`;
    case "inline-reserved":
      return `${e}() must be declared as a top-level statement, not used inline as a value`;
    case "excess-args":
      return `${e} takes ${n.declared} arg(s), got ${n.got} (${n.got - n.declared} excess dropped)`;
    case "unknown-function":
      return `Unknown function "@${e}": not a built-in or action step. The call evaluates to null`;
    case "query-cycle":
      return `Queries ${n.cycle.join(", ")} read each other's results, so none of them can run first. They do not run`;
    case "no-root":
      return n.reason === "not-component" ? "root does not evaluate to a component" : n.reason === "fallback" ? `No root statement. Rendering the first statement that calls the root component ${e}` : e ? `No root statement, and no statement calls the root component ${e}` : "No root statement";
  }
}
function H(e, t, n, r) {
  e.errors.push({
    code: r.code,
    component: t,
    path: n,
    message: np(t, n, r),
    statementId: e.currentStatementId,
    ...r.code === "no-root" && r.reason === "fallback" && { severity: "warning" }
  });
}
const K = /* @__PURE__ */ Symbol("invalid");
function vr(e, t) {
  return t !== void 0 ? t : e ? K : void 0;
}
function rp(e, t, n, r, o) {
  return Xs(t) ? !1 : typeof t.type == "string" || Array.isArray(t.enum) || "const" in t ? (H(o, n, r, {
    code: "type-mismatch",
    expected: typeof t.type == "string" ? t.type : "a literal value",
    actual: `component "${e.typeName}"`
  }), !0) : !1;
}
function ni(e) {
  return (e.anyOf ?? e.oneOf ?? [e]).map(Ys);
}
function op(e, t) {
  const n = ni(e);
  return n.length > 0 && n.every((r) => r !== void 0 && t.cat?.has(r));
}
function sp(e, t, n, r, o) {
  if (typeof e != "object" || Array.isArray(e))
    return H(o, n, r, {
      code: "type-mismatch",
      expected: "object",
      actual: br(e)
    }), K;
  const s = e;
  let i;
  const a = t.properties && typeof t.properties == "object" ? t.properties : Yf, c = Array.isArray(t.required) ? t.required : Xf;
  let u = !1;
  if (!o.partial) for (const l of c) {
    const d = l in s;
    if (!d || s[l] == null) {
      const p = Kt(a[l]);
      if (p !== void 0) {
        (i ??= { ...s })[l] = p;
        continue;
      }
      H(o, n, `${r}/${l}`, { code: d ? "null-required" : "missing-required" }), u = !0;
    }
  }
  for (const l of Object.keys(a)) {
    if (!(l in s)) continue;
    const d = a[l];
    let p = wt(s[l], d, n, `${r}/${l}`, o);
    if (p === K && (p = vr(c.includes(l), Kt(d)), p === K)) {
      u = !0;
      continue;
    }
    p !== s[l] && (i ??= { ...s }, p === void 0 ? delete i[l] : i[l] = p);
  }
  return u ? K : i ?? s;
}
function ip(e, t, n, r, o) {
  if (!Array.isArray(e))
    return H(o, n, r, {
      code: "type-mismatch",
      expected: "array",
      actual: br(e)
    }), K;
  const s = t.items;
  if (!s || typeof s != "object" || Array.isArray(s)) return e;
  let i;
  for (let a = 0; a < e.length; a++) {
    const c = wt(e[a], s, n, `${r}/${a}`, o);
    c !== e[a] && !i && (i = e.slice(0, a)), i && c !== K && i.push(c);
  }
  return i ?? e;
}
function ap(e, t, n, r, o) {
  const s = ei(t);
  if (s.expectedType == null && s.enumValues == null || s.enumValues && o.partial) return !1;
  const i = tp(e, s);
  return i ? (H(o, n, r, {
    code: "type-mismatch",
    ...i
  }), !0) : !1;
}
function wt(e, t, n, r, o) {
  if (!t || typeof t != "object" || Array.isArray(t)) return e;
  const s = t;
  if (e == null || be(e)) return e;
  if (G(e)) return rp(e, s, n, r, o) ? K : e;
  if (Xs(s))
    return op(s, o) ? (H(o, n, r, {
      code: "type-mismatch",
      expected: ni(s).join(" | "),
      actual: Array.isArray(e) ? "array" : typeof e == "object" ? "plain object" : typeof e
    }), K) : e;
  const i = s.type;
  return i === "object" ? sp(e, s, n, r, o) : i === "array" ? ip(e, s, n, r, o) : ap(e, s, n, r, o) ? K : e;
}
function Rt(e) {
  if (e == null || typeof e != "object") return !1;
  if (be(e)) return !0;
  if (Array.isArray(e)) return e.some(Rt);
  if (G(e)) return e.hasDynamicProps ?? Object.values(e.props).some(Rt);
  const t = e;
  return Array.isArray(t.steps) ? !0 : Object.values(t).some(Rt);
}
function ri(e, t) {
  return e.statementId === void 0 || e.statementId === t ? (e.statementId = t, e) : {
    ...e,
    statementId: t
  };
}
function oi(e, t, n) {
  if (t.visited.has(e) || !t.syms.has(e))
    return t.unres.push(e), n === "expr" ? {
      k: "Ph",
      n: e
    } : null;
  const r = t.syms.get(e);
  if (t.unreached?.delete(e), r.k === "Comp" && _t(r.name)) return {
    k: "RuntimeRef",
    n: e,
    refType: r.name === Be.Mutation ? "mutation" : "query"
  };
  const o = `${n}:${e}`, s = t.memo ??= /* @__PURE__ */ new Map();
  if (s.has(o)) return s.get(o);
  t.visited.add(e);
  try {
    return Nt(t, e, () => {
      const i = t.unres.length;
      let a = n === "value" ? We(r, t) : yt(r, t);
      return n === "value" && G(a) && (a = ri(a, e)), t.unres.length === i && s.set(o, a), a;
    });
  } finally {
    t.visited.delete(e);
  }
}
function Nt(e, t, n) {
  const r = e.currentStatementId;
  e.currentStatementId = t;
  try {
    return n();
  } finally {
    e.currentStatementId = r;
  }
}
function Qt(e, t) {
  return yr(t.cat).has(e) || _t(e);
}
function _r(e, t) {
  const n = {};
  for (let r = 0; r < t.length && r < e.length; r++) n[t[r].name] = e[r];
  return n;
}
function cp(e, t, n, r) {
  const { params: o } = n;
  t.length > o.length && H(r, e, "", {
    code: "excess-args",
    declared: o.length,
    got: t.length
  });
  const s = _r(t, o);
  let i = !1;
  const a = r.errors.length;
  for (const c of o) {
    const u = s[c.name], l = u ? Pn(u) : { v: void 0 };
    if (!l) continue;
    if (l.v == null) {
      if (!c.required || c.defaultValue !== void 0) continue;
      H(r, e, `/${c.name}`, {
        code: u ? "null-required" : "missing-required",
        signature: ti(e, o)
      }), i = !0;
      continue;
    }
    let d = wt(l.v, c.schema, e, `/${c.name}`, r);
    d === K && (d = vr(c.required, c.defaultValue)), d === K ? i = !0 : d === void 0 ? delete s[c.name] : d !== l.v && (s[c.name] = Ht(d));
  }
  return n.kind === "action" && r.errors.length > a && (i = !0), i ? null : s;
}
function si(e, t, n) {
  const r = e.args.map(n), o = yr(t.cat).get(e.name);
  if (!o || o.lazy) return {
    ...e,
    args: r
  };
  const s = o.builtin ? _r(r, o.params) : cp(e.name, r, o, t);
  return s ? {
    ...e,
    args: r,
    mappedProps: s
  } : o.kind === "action" ? {
    k: "Comp",
    name: "Action",
    args: [{
      k: "Arr",
      els: []
    }]
  } : { k: "Null" };
}
function ii(e, t, n) {
  const r = yr(t.cat).get(e.name);
  if (r?.kind !== "function" || !r.lazy || e.args.length < 3) return null;
  const o = e.args[1], s = o.k === "Ref" ? o.n : o.k === "Str" ? o.v : null;
  if (!s) return null;
  const i = new Set(n);
  i.add(s);
  const a = e.args.map((c, u) => u === 1 ? c : Y(c, t, i));
  return {
    ...e,
    args: a
  };
}
function Y(e, t, n) {
  switch (e.k) {
    case "Ref":
      return n.has(e.n) ? e : oi(e.n, t, "expr");
    case "Ph":
      return e;
    case "Comp": {
      if (e.fn && !Qt(e.name, t))
        return H(t, e.name, "", { code: "unknown-function" }), { k: "Null" };
      const r = ii(e, t, n);
      if (r) return r;
      if (Qt(e.name, t)) return si(e, t, (i) => Y(i, t, n));
      const o = e.args.map((i) => Y(i, t, n)), s = t.cat?.get(e.name);
      if (s) {
        const i = {};
        for (let a = 0; a < s.params.length && a < o.length; a++) i[s.params[a].name] = o[a];
        return {
          ...e,
          args: o,
          mappedProps: i
        };
      }
      return H(t, e.name, "", {
        code: "unknown-component",
        available: t.cat && [...t.cat.keys()]
      }), {
        ...e,
        args: o
      };
    }
    case "Arr":
      return {
        ...e,
        els: e.els.map((r) => Y(r, t, n))
      };
    case "Obj":
      return {
        ...e,
        entries: e.entries.map(([r, o]) => [r, Y(o, t, n)])
      };
    case "BinOp":
      return {
        ...e,
        left: Y(e.left, t, n),
        right: Y(e.right, t, n)
      };
    case "UnaryOp":
      return {
        ...e,
        operand: Y(e.operand, t, n)
      };
    case "Ternary":
      return {
        ...e,
        cond: Y(e.cond, t, n),
        then: Y(e.then, t, n),
        else: Y(e.else, t, n)
      };
    case "Member":
      return {
        ...e,
        obj: Y(e.obj, t, n)
      };
    case "Index":
      return {
        ...e,
        obj: Y(e.obj, t, n),
        index: Y(e.index, t, n)
      };
    case "Assign":
      return {
        ...e,
        value: Y(e.value, t, n)
      };
    default:
      return e;
  }
}
function yt(e, t) {
  return Y(e, t, /* @__PURE__ */ new Set());
}
function We(e, t) {
  switch (e.k) {
    case "Ref":
      return oi(e.n, t, "value");
    case "Str":
      return e.v;
    case "Num":
      return e.v;
    case "Bool":
      return e.v;
    case "Null":
      return null;
    case "Ph":
      return null;
    case "Arr": {
      const n = [];
      for (const r of e.els) {
        if (r.k === "Ph") continue;
        const o = We(r, t);
        o === null && (r.k === "Comp" || r.k === "Ref") || n.push(o);
      }
      return n;
    }
    case "Obj": {
      const n = {};
      for (const [r, o] of e.entries) n[r] = We(o, t);
      return n;
    }
    case "Comp": {
      const { name: n, args: r } = e;
      if (e.fn && !Qt(n, t))
        return H(t, n, "", { code: "unknown-function" }), null;
      if (_t(n))
        return H(t, n, "", { code: "inline-reserved" }), null;
      if (Qt(n, t)) {
        const a = ii(e, t, /* @__PURE__ */ new Set());
        return a || si(e, t, (c) => yt(c, t));
      }
      const o = t.cat?.get(n), s = {};
      if (o) {
        let a = !1;
        for (let u = 0; u < o.params.length && u < r.length; u++) {
          const l = o.params[u], d = We(r[u], t);
          if (s[l.name] = d, l.schema === void 0) continue;
          let p = wt(d, l.schema, n, `/${l.name}`, t);
          p === K && (p = vr(l.required, l.defaultValue), p === K ? a = !0 : p === void 0 && delete s[l.name]), p !== K && p !== void 0 && (s[l.name] = p);
        }
        r.length > o.params.length && H(t, n, "", {
          code: "excess-args",
          declared: o.params.length,
          got: r.length
        });
        const c = o.params.filter((u) => u.required && (!(u.name in s) || s[u.name] === null));
        if (c.length) {
          const u = c.filter((l) => l.defaultValue !== void 0 ? (s[l.name] = l.defaultValue, !1) : !0);
          if (u.length) {
            for (const l of u) H(t, n, `/${l.name}`, {
              code: l.name in s ? "null-required" : "missing-required",
              signature: ti(n, o.params)
            });
            return null;
          }
        }
        if (a) return null;
      } else
        return H(t, n, "", {
          code: "unknown-component",
          available: t.cat && [...t.cat.keys()]
        }), null;
      const i = Object.values(s).some((a) => Rt(a));
      return {
        type: "element",
        typeName: n,
        props: s,
        partial: t.partial,
        hasDynamicProps: i,
        ...e.componentId ? { componentId: e.componentId } : {}
      };
    }
    default:
      return Kf(e) ? yt(e, t) : e;
  }
}
function ai(e, t, n, r, o) {
  const s = up(e, t, n, r, o);
  return $r(s) ? pi(s) : s;
}
function up(e, t, n, r, o) {
  if (e == null || typeof e != "object") return e;
  if (Mn(e)) return r && Ce(r) ? e : t.getState(e.target) ?? null;
  if (be(e)) {
    if (e.k === "StateRef" && r && Ce(r)) return {
      __reactive: "assign",
      target: e.n,
      expr: {
        k: "StateRef",
        n: "$value"
      }
    };
    const a = P(e, t, n);
    return G(a) ? o.recurseElement(a) : Array.isArray(a) ? a.map((c) => G(c) ? o.recurseElement(c) : c) : Mn(a) && !(r && Ce(r)) ? t.getState(a.target) ?? null : a;
  }
  if (typeof e == "string" && r && Ce(r)) return e;
  if (Array.isArray(e)) return e.map((a) => o.recurse(a, r));
  if (G(e)) return o.recurseElement(e);
  if ($r(e)) return e;
  const s = e;
  let i = !1;
  for (const a of Object.values(s)) if (typeof a == "object" && a !== null) {
    i = !0;
    break;
  }
  if (i) {
    const a = {};
    for (const [c, u] of Object.entries(s)) a[c] = o.recurse(u, r);
    return a;
  }
  return e;
}
function Mn(e) {
  return typeof e == "object" && e !== null && e.__reactive === "assign";
}
function P(e, t, n) {
  switch (e.k) {
    case "Str":
      return e.v;
    case "Num":
      return e.v;
    case "Bool":
      return e.v;
    case "Null":
      return null;
    case "Ph":
      return null;
    case "StateRef":
      return t.extraScope?.[e.n] ?? t.getState(e.n);
    case "Ref":
    case "RuntimeRef":
      return t.resolveRef(e.n);
    case "Arr":
      return e.els.map((r) => P(r, t));
    case "Obj":
      return Object.fromEntries(e.entries.map(([r, o]) => [r, P(o, t)]));
    case "Comp": {
      const r = Ws[e.name];
      if (r)
        return r.lazy ? mp(e.name, e.args, t, n) : r.fn(wr(e, t));
      if (qf(e.name)) return pp(e, t);
      const o = t.functions;
      if (o && Object.prototype.hasOwnProperty.call(o, e.name)) return lp(e.name, o[e.name], e, t);
      const s = t.actions;
      if (s && Object.prototype.hasOwnProperty.call(s, e.name)) {
        const i = s[e.name], a = ui(e, t, i.params);
        if (li(a, i.params)) return { steps: [] };
        const c = Zn(a, i.params, e.name, "", t, !0);
        if (c === K) return { steps: [] };
        const u = {
          type: "custom_action",
          name: e.name,
          params: c
        };
        return fi.add(u), { steps: [u] };
      }
      if (e.mappedProps) {
        const i = n?.library.components[e.name], a = {};
        for (const [u, l] of Object.entries(e.mappedProps)) {
          const d = i?.props?.shape?.[u];
          l.k === "StateRef" && d && Ce(d) ? a[u] = {
            __reactive: "assign",
            target: l.n,
            expr: {
              k: "StateRef",
              n: "$value"
            }
          } : l.k === "StateRef" ? a[u] = n ? t.getState(l.n) : l : a[u] = P(l, t, n);
        }
        const c = {
          type: "element",
          typeName: e.name,
          props: a,
          partial: !1,
          hasDynamicProps: !0,
          ...e.componentId ? { componentId: e.componentId } : {}
        };
        if (n)
          for (const [u, l] of Object.entries(a)) G(l) ? a[u] = Gt(l, t, n) : Array.isArray(l) && (a[u] = l.map((d) => G(d) ? Gt(d, t, n) : d));
        return c;
      }
      return console.warn(`[openui] Unexpected unmapped Comp node: ${e.name}`), null;
    }
    case "BinOp": {
      if (e.op === "&&") {
        const s = P(e.left, t);
        return s && P(e.right, t);
      }
      if (e.op === "||") {
        const s = P(e.left, t);
        return s || P(e.right, t);
      }
      const r = P(e.left, t), o = P(e.right, t);
      switch (e.op) {
        case "+":
          return typeof r == "string" || typeof o == "string" ? String(r ?? "") + String(o ?? "") : I(r) + I(o);
        case "-":
          return I(r) - I(o);
        case "*":
          return I(r) * I(o);
        case "/":
          return I(o) === 0 ? 0 : I(r) / I(o);
        case "%":
          return I(o) === 0 ? 0 : I(r) % I(o);
        case "==":
          return r == o;
        case "!=":
          return r != o;
        case ">":
          return I(r) > I(o);
        case "<":
          return I(r) < I(o);
        case ">=":
          return I(r) >= I(o);
        case "<=":
          return I(r) <= I(o);
        default:
          return null;
      }
    }
    case "UnaryOp":
      return e.op === "!" ? !P(e.operand, t) : e.op === "-" ? -I(P(e.operand, t)) : null;
    case "Ternary":
      return P(e.cond, t) ? P(e.then, t) : P(e.else, t);
    case "Member": {
      const r = P(e.obj, t);
      return r == null ? null : Array.isArray(r) ? e.field === "length" ? r.length : r.map((o) => o?.[e.field] ?? null) : r[e.field];
    }
    case "Index": {
      const r = P(e.obj, t), o = P(e.index, t);
      return r == null || o == null ? null : Array.isArray(r) ? r[I(o)] : r[String(o)];
    }
    case "Assign":
      return {
        __reactive: "assign",
        target: e.target,
        expr: e.value
      };
  }
}
function Gt(e, t, n) {
  if (e.hasDynamicProps === !1) return e;
  const r = n.library.components[e.typeName], o = {};
  for (const [s, i] of Object.entries(e.props)) {
    const a = r?.props?.shape?.[s];
    o[s] = ci(i, t, n, a);
  }
  return {
    ...e,
    props: o
  };
}
function ci(e, t, n, r) {
  return ai(e, t, n, r, {
    recurseElement: (o) => Gt(o, t, n),
    recurse: (o, s) => ci(o, t, n, s)
  });
}
function wr(e, t, n = tt.get(e.name)?.params ?? []) {
  const r = e.mappedProps ?? _r(e.args, n), o = {};
  for (const s in r) o[s] = P(r[s], t);
  return o;
}
function ui(e, t, n) {
  const r = wr(e, t, Object.keys(n.properties ?? {}).map((o) => ({
    name: o,
    required: !1
  })));
  for (const o in r) r[o] === null && !n.required?.includes(o) && delete r[o];
  return r;
}
function Zn(e, t, n, r, o, s = !1) {
  const i = {
    errors: [],
    partial: !1
  }, a = wt(e, t, n, r, i);
  for (const c of i.errors) o.reportError?.(`@${n}: ${c.message}`);
  return s && i.errors.length > 0 ? K : a;
}
function li(e, t) {
  return !!t.required?.some((n) => e[n] == null && Kt(t.properties?.[n]) === void 0);
}
function lp(e, t, n, r) {
  const o = ui(n, r, t.params);
  if (li(o, t.params)) return null;
  const s = Zn(o, t.params, e, "", r);
  if (s === K) return null;
  let i;
  try {
    i = t.fn(s);
  } catch (c) {
    return r.reportError?.(`@${e} threw: ${c instanceof Error ? c.message : String(c)}`), null;
  }
  if (!t.returns) return i;
  const a = Zn(i, t.returns, e, "/returns", r);
  return a === K ? null : a ?? null;
}
function $r(e) {
  return typeof e == "object" && e !== null && Array.isArray(e.steps);
}
function fp(e) {
  return pi({ steps: e.flatMap((t) => $r(t) ? t.steps : t != null && typeof t == "object" && "type" in t ? [t] : []) });
}
const fi = /* @__PURE__ */ new WeakSet();
function pi(e) {
  const t = (n) => n?.type !== "custom_action" || fi.has(n);
  return e.steps.every(t) ? e : {
    ...e,
    steps: e.steps.filter(t)
  };
}
function pp(e, t) {
  const { name: n, args: r } = e;
  if (n === "Action") {
    const i = r.length > 0 ? P(r[0], t) : [];
    return fp(Array.isArray(i) ? i : []);
  }
  const o = Gs[n], s = o.step ? o.step(wr(e, t)) : dp(n, r);
  return { steps: s ? [s] : [] };
}
function dp(e, t) {
  switch (e) {
    case "Run": {
      const n = t[0];
      return n?.k !== "RuntimeRef" ? null : {
        type: ge.Run,
        statementId: n.n,
        refType: n.refType
      };
    }
    case "Set":
      return t.length < 2 || t[0].k !== "StateRef" ? null : {
        type: ge.Set,
        target: t[0].n,
        valueAST: t[1]
      };
    case "Reset": {
      const n = t.filter((r) => r.k === "StateRef").map((r) => r.n);
      return n.length === 0 ? null : {
        type: ge.Reset,
        targets: n
      };
    }
    default:
      return null;
  }
}
function re(e, t, n) {
  switch (e.k) {
    case "Ref":
      return e.n === t ? Ht(n) : e;
    case "Member":
      if (be(e.obj)) {
        const r = re(e.obj, t, n);
        if (r.k === "Obj") {
          const o = r.entries.find(([s]) => s === e.field);
          if (o) return o[1];
        }
        return {
          ...e,
          obj: r
        };
      }
      return e;
    case "Index":
      return {
        ...e,
        obj: be(e.obj) ? re(e.obj, t, n) : e.obj,
        index: be(e.index) ? re(e.index, t, n) : e.index
      };
    case "BinOp":
      return {
        ...e,
        left: re(e.left, t, n),
        right: re(e.right, t, n)
      };
    case "UnaryOp":
      return {
        ...e,
        operand: re(e.operand, t, n)
      };
    case "Ternary":
      return {
        ...e,
        cond: re(e.cond, t, n),
        then: re(e.then, t, n),
        else: re(e.else, t, n)
      };
    case "Arr":
      return {
        ...e,
        els: e.els.map((r) => re(r, t, n))
      };
    case "Obj":
      return {
        ...e,
        entries: e.entries.map(([r, o]) => [r, re(o, t, n)])
      };
    case "Comp": {
      const r = (s) => re(s, t, n), o = {
        ...e,
        args: e.args.map(r)
      };
      return e.mappedProps && (o.mappedProps = hp(e.mappedProps, r)), o;
    }
    case "Assign":
      return {
        ...e,
        value: re(e.value, t, n)
      };
    default:
      return e;
  }
}
function hp(e, t) {
  const n = {};
  for (const r in e) n[r] = t(e[r]);
  return n;
}
function mp(e, t, n, r) {
  if (e === "Each") {
    if (t.length < 3) return [];
    const o = P(t[0], n);
    if (!Array.isArray(o)) return [];
    const s = t[1].k === "Ref" ? t[1].n : t[1].k === "Str" ? t[1].v : null;
    if (!s) return [];
    const i = t[2];
    return o.map((a, c) => {
      const u = re(i, s, a), l = {
        ...n,
        resolveRef: (p) => p === s ? a : n.resolveRef(p)
      }, d = P(u, l, r);
      return r && G(d) ? Gt(d, l, r) : d;
    });
  }
  return null;
}
const gp = 1, go = 2, yo = 3, $n = 4, at = 5, Sn = 6, xt = 7, bo = 8, yp = 9;
function Dn(e) {
  let t = 0;
  const n = () => e[t] ?? { t: 13 }, r = () => {
    const p = n();
    return t++, p;
  }, o = (p) => {
    n().t === p && t++;
  };
  function s(p) {
    switch (p.t) {
      case 34:
        return gp;
      case 32:
        return go;
      case 31:
        return yo;
      case 25:
      case 26:
        return $n;
      case 27:
      case 28:
      case 29:
      case 30:
        return at;
      case 20:
      case 21:
        return Sn;
      case 22:
      case 23:
      case 24:
        return xt;
      case 19:
      case 3:
        return yp;
      default:
        return 0;
    }
  }
  function i(p = 0) {
    let f = a();
    for (; s(n()) > p; ) f = c(f);
    return f;
  }
  function a() {
    const p = n();
    if (p.t === 14)
      return r(), {
        k: "Str",
        v: p.v
      };
    if (p.t === 15)
      return r(), {
        k: "Num",
        v: p.v
      };
    if (p.t === 10)
      return r(), {
        k: "Bool",
        v: !0
      };
    if (p.t === 11)
      return r(), {
        k: "Bool",
        v: !1
      };
    if (p.t === 12)
      return r(), { k: "Null" };
    if (p.t === 3) return l();
    if (p.t === 5) return d();
    if (p.t === 18) {
      const f = p.v;
      return r(), n().t === 9 ? (r(), {
        k: "Assign",
        target: f,
        value: i(0)
      }) : {
        k: "StateRef",
        n: f
      };
    }
    if (p.t === 17) {
      const f = p.v;
      return e[t + 1]?.t === 1 && (!Wt(f) || f === "Action") ? u() : (r(), {
        k: "Ref",
        n: f
      });
    }
    if (p.t === 35) {
      if (e[t + 1]?.t === 1) {
        const f = u();
        return f.k === "Comp" && !Wt(f.name) && (f.fn = !0), f;
      }
      return r(), {
        k: "Ref",
        n: p.v
      };
    }
    if (p.t === 16)
      return r(), {
        k: "Ref",
        n: p.v
      };
    if (p.t === 33)
      return r(), {
        k: "UnaryOp",
        op: "!",
        operand: i(bo)
      };
    if (p.t === 21)
      return r(), {
        k: "UnaryOp",
        op: "-",
        operand: i(bo)
      };
    if (p.t === 1) {
      r();
      const f = i(0);
      return o(2), f;
    }
    return r(), { k: "Null" };
  }
  function c(p) {
    const f = n();
    if (f.t === 20)
      return r(), {
        k: "BinOp",
        op: "+",
        left: p,
        right: i(Sn)
      };
    if (f.t === 21)
      return r(), {
        k: "BinOp",
        op: "-",
        left: p,
        right: i(Sn)
      };
    if (f.t === 22)
      return r(), {
        k: "BinOp",
        op: "*",
        left: p,
        right: i(xt)
      };
    if (f.t === 23)
      return r(), {
        k: "BinOp",
        op: "/",
        left: p,
        right: i(xt)
      };
    if (f.t === 24)
      return r(), {
        k: "BinOp",
        op: "%",
        left: p,
        right: i(xt)
      };
    if (f.t === 25)
      return r(), {
        k: "BinOp",
        op: "==",
        left: p,
        right: i($n)
      };
    if (f.t === 26)
      return r(), {
        k: "BinOp",
        op: "!=",
        left: p,
        right: i($n)
      };
    if (f.t === 27)
      return r(), {
        k: "BinOp",
        op: ">",
        left: p,
        right: i(at)
      };
    if (f.t === 28)
      return r(), {
        k: "BinOp",
        op: "<",
        left: p,
        right: i(at)
      };
    if (f.t === 29)
      return r(), {
        k: "BinOp",
        op: ">=",
        left: p,
        right: i(at)
      };
    if (f.t === 30)
      return r(), {
        k: "BinOp",
        op: "<=",
        left: p,
        right: i(at)
      };
    if (f.t === 31)
      return r(), {
        k: "BinOp",
        op: "&&",
        left: p,
        right: i(yo)
      };
    if (f.t === 32)
      return r(), {
        k: "BinOp",
        op: "||",
        left: p,
        right: i(go)
      };
    if (f.t === 34) {
      r();
      const h = i(0);
      return o(8), {
        k: "Ternary",
        cond: p,
        then: h,
        else: i(0)
      };
    }
    if (f.t === 19) {
      r();
      const h = n();
      return {
        k: "Member",
        obj: p,
        field: h.t === 16 || h.t === 17 || h.t === 14 || h.t === 15 ? (r(), String(h.v)) : h.t === 18 ? (r(), h.v.replace(/^\$/, "")) : (r(), "?")
      };
    }
    if (f.t === 3) {
      r();
      const h = i(0);
      return o(4), {
        k: "Index",
        obj: p,
        index: h
      };
    }
    return p;
  }
  function u() {
    const p = n().v;
    r(), o(1);
    const f = [];
    for (; n().t !== 2 && n().t !== 13; )
      f.push(i(0)), n().t === 7 && r();
    return o(2), {
      k: "Comp",
      name: p,
      args: f
    };
  }
  function l() {
    r();
    const p = [];
    for (; n().t !== 4 && n().t !== 13; )
      p.push(i(0)), n().t === 7 && r();
    return o(4), {
      k: "Arr",
      els: p
    };
  }
  function d() {
    r();
    const p = [];
    for (; n().t !== 6 && n().t !== 13; ) {
      const f = n(), h = f.t === 16 || f.t === 14 || f.t === 17 || f.t === 15 ? (r(), String(f.v)) : f.t === 18 ? (r(), f.v.replace(/^\$/, "")) : (r(), "?");
      o(8), p.push([h, i(0)]), n().t === 7 && r();
    }
    return o(6), {
      k: "Obj",
      entries: p
    };
  }
  return i(0);
}
function Fn(e) {
  const t = [];
  let n = 0;
  const r = e.length;
  for (; n < r; ) {
    for (; n < r && (e[n] === " " || e[n] === "	" || e[n] === "\r"); ) n++;
    if (n >= r) break;
    const o = e[n];
    if (o === `
`) {
      t.push({
        t: 0,
        start: n
      }), n++;
      continue;
    }
    if (o === "(") {
      t.push({ t: 1 }), n++;
      continue;
    }
    if (o === ")") {
      t.push({ t: 2 }), n++;
      continue;
    }
    if (o === "[") {
      t.push({ t: 3 }), n++;
      continue;
    }
    if (o === "]") {
      t.push({ t: 4 }), n++;
      continue;
    }
    if (o === "{") {
      t.push({ t: 5 }), n++;
      continue;
    }
    if (o === "}") {
      t.push({ t: 6 }), n++;
      continue;
    }
    if (o === ",") {
      t.push({ t: 7 }), n++;
      continue;
    }
    if (o === ":") {
      t.push({ t: 8 }), n++;
      continue;
    }
    if (o === "=") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 25 }), n += 2) : (t.push({ t: 9 }), n++);
      continue;
    }
    if (o === "!") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 26 }), n += 2) : (t.push({ t: 33 }), n++);
      continue;
    }
    if (o === ">") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 29 }), n += 2) : (t.push({ t: 27 }), n++);
      continue;
    }
    if (o === "<") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 30 }), n += 2) : (t.push({ t: 28 }), n++);
      continue;
    }
    if (o === "&") {
      n + 1 < r && e[n + 1] === "&" ? (t.push({ t: 31 }), n += 2) : (t.push({ t: 31 }), n++);
      continue;
    }
    if (o === "|") {
      n + 1 < r && e[n + 1] === "|" ? (t.push({ t: 32 }), n += 2) : (t.push({ t: 32 }), n++);
      continue;
    }
    if (o === ".") {
      t.push({ t: 19 }), n++;
      continue;
    }
    if (o === "?") {
      t.push({ t: 34 }), n++;
      continue;
    }
    if (o === "+") {
      t.push({ t: 20 }), n++;
      continue;
    }
    if (o === "*") {
      t.push({ t: 22 }), n++;
      continue;
    }
    if (o === "#" || o === "/" && e[n + 1] === "/") {
      for (; n < r && e[n] !== `
`; ) n++;
      continue;
    }
    if (o === "/") {
      t.push({ t: 23 }), n++;
      continue;
    }
    if (o === "%") {
      t.push({ t: 24 }), n++;
      continue;
    }
    if (o === '"') {
      const a = n;
      n++;
      let c = !1;
      for (; n < r; ) if (e[n] === "\\") n += 2;
      else if (e[n] === '"') {
        n++, c = !0;
        break;
      } else n++;
      const u = e.slice(a, n);
      try {
        const l = c ? u : u + '"';
        t.push({
          t: 14,
          v: JSON.parse(l)
        });
      } catch {
        const l = u.replace(/^"|"$/g, "");
        t.push({
          t: 14,
          v: l
        });
      }
      continue;
    }
    if (o === "'") {
      n++;
      let a = "";
      for (; n < r; ) if (e[n] === "\\") {
        if (n++, n < r) {
          const c = e[n];
          c === "'" ? a += "'" : c === "\\" ? a += "\\" : c === "n" ? a += `
` : c === "t" ? a += "	" : a += c, n++;
        }
      } else if (e[n] === "'") {
        n++;
        break;
      } else
        a += e[n], n++;
      t.push({
        t: 14,
        v: a
      });
      continue;
    }
    if (o === "-") {
      const a = t.length > 0 ? t[t.length - 1] : null;
      if (!(!(a != null && (a.t === 15 || a.t === 14 || a.t === 16 || a.t === 17 || a.t === 2 || a.t === 4 || a.t === 10 || a.t === 11 || a.t === 12 || a.t === 18 || a.t === 35)) && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9")) {
        t.push({ t: 21 }), n++;
        continue;
      }
    }
    const s = o >= "0" && o <= "9", i = o === "-" && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9";
    if (s || i) {
      const a = n;
      for (e[n] === "-" && n++; n < r && e[n] >= "0" && e[n] <= "9"; ) n++;
      if (n < r && e[n] === "." && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9")
        for (n++; n < r && e[n] >= "0" && e[n] <= "9"; ) n++;
      if (n < r && (e[n] === "e" || e[n] === "E"))
        for (n++, n < r && (e[n] === "+" || e[n] === "-") && n++; n < r && e[n] >= "0" && e[n] <= "9"; ) n++;
      t.push({
        t: 15,
        v: +e.slice(a, n)
      });
      continue;
    }
    if (o === "$" && n + 1 < r && (e[n + 1] >= "a" && e[n + 1] <= "z" || e[n + 1] >= "A" && e[n + 1] <= "Z" || e[n + 1] === "_")) {
      const a = n;
      for (n++; n < r && (e[n] >= "a" && e[n] <= "z" || e[n] >= "A" && e[n] <= "Z" || e[n] >= "0" && e[n] <= "9" || e[n] === "_"); ) n++;
      t.push({
        t: 18,
        v: e.slice(a, n),
        start: a
      });
      continue;
    }
    if (o >= "a" && o <= "z" || o >= "A" && o <= "Z" || o === "_") {
      const a = n;
      for (; n < r && (e[n] >= "a" && e[n] <= "z" || e[n] >= "A" && e[n] <= "Z" || e[n] >= "0" && e[n] <= "9" || e[n] === "_"); ) n++;
      const c = e.slice(a, n);
      if (c === "true") {
        t.push({ t: 10 });
        continue;
      }
      if (c === "false") {
        t.push({ t: 11 });
        continue;
      }
      if (c === "null") {
        t.push({ t: 12 });
        continue;
      }
      const u = o >= "A" && o <= "Z" ? 17 : 16;
      t.push({
        t: u,
        v: c,
        start: a
      });
      continue;
    }
    if (o === "@" && n + 1 < r && (e[n + 1] >= "a" && e[n + 1] <= "z" || e[n + 1] >= "A" && e[n + 1] <= "Z" || e[n + 1] === "_")) {
      n++;
      const a = n;
      for (; n < r && (e[n] >= "a" && e[n] <= "z" || e[n] >= "A" && e[n] <= "Z" || e[n] >= "0" && e[n] <= "9" || e[n] === "_"); ) n++;
      t.push({
        t: 35,
        v: e.slice(a, n)
      });
      continue;
    }
    n++;
  }
  return t.push({
    t: 13,
    start: r
  }), t;
}
function bp(e) {
  const t = [];
  let n = !1, r = !1;
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    if (r) {
      r = !1;
      continue;
    }
    if (i === "\\" && n) {
      r = !0;
      continue;
    }
    if (n) {
      i === n && (n = !1);
      continue;
    }
    if (i === '"' || i === "'") {
      n = i;
      continue;
    }
    i === "(" || i === "[" || i === "{" ? t.push(i) : (i === ")" && t[t.length - 1] === "(" || i === "]" && t[t.length - 1] === "[" || i === "}" && t[t.length - 1] === "{") && t.pop();
  }
  if (!(n || t.length > 0)) return {
    text: e,
    wasIncomplete: !1
  };
  let o = e;
  n && (r && (o += "\\"), o += n);
  for (let s = t.length - 1; s >= 0; s--) o += t[s] === "(" ? ")" : t[s] === "[" ? "]" : "}";
  return {
    text: o,
    wasIncomplete: !0
  };
}
function Un(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    for (; n < e.length && e[n].t === 0; ) n++;
    if (n >= e.length || e[n].t === 13) break;
    const r = e[n];
    if (r.t !== 16 && r.t !== 17 && r.t !== 18) {
      for (; n < e.length && e[n].t !== 0 && e[n].t !== 13; ) n++;
      continue;
    }
    const o = r.v, s = r.t;
    if (n++, n >= e.length || e[n].t !== 9) {
      for (; n < e.length && e[n].t !== 0 && e[n].t !== 13; ) n++;
      continue;
    }
    n++;
    const i = [];
    let a = 0, c = 0;
    for (; n < e.length && e[n].t !== 13; ) {
      const u = e[n].t;
      if (u === 0 && a <= 0 && c <= 0) {
        let l = n + 1;
        for (; l < e.length && e[l].t === 0; ) l++;
        const d = l < e.length ? e[l].t : 13;
        if (d === 34 || d === 8 && c > 0) {
          n++;
          continue;
        }
        break;
      }
      if (u === 0) {
        n++;
        continue;
      }
      u === 1 || u === 3 || u === 5 ? a++ : (u === 2 || u === 4 || u === 6) && a > 0 ? a-- : u === 34 && a === 0 ? c++ : u === 8 && a === 0 && c > 0 && c--, i.push(e[n++]);
    }
    i.length && t.push({
      id: o,
      idTokenType: s,
      tokens: i,
      start: r.start,
      end: e[n]?.start
    });
  }
  return t;
}
function vo(e = !0) {
  return {
    root: null,
    meta: {
      incomplete: e,
      unresolved: [],
      orphaned: [],
      statementCount: 0,
      errors: []
    },
    stateDeclarations: {},
    queryStatements: [],
    mutationStatements: []
  };
}
function _o(e) {
  if (!be(e)) return [];
  const t = /* @__PURE__ */ new Set();
  return nt(e, (n) => {
    n.k === "StateRef" && t.add(n.n);
  }), [...t];
}
function vp(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n && nt(n, (r) => {
      r.k === "RuntimeRef" && r.refType === "query" && t.add(r.n);
    });
  return [...t];
}
function _p(e) {
  const t = new Map(e.map((a, c) => [a.statementId, c])), n = new Map(e.map((a) => [a.statementId, a.waitFor ?? []])), r = /* @__PURE__ */ new Set(), o = [], s = [], i = (a) => {
    o.push(a);
    for (const c of n.get(a)) {
      const u = o.indexOf(c);
      u >= 0 ? s.push(o.slice(u).sort((l, d) => t.get(l) - t.get(d))) : n.has(c) && !r.has(c) && i(c);
    }
    o.pop(), r.add(a);
  };
  for (const a of e) r.has(a.statementId) || i(a.statementId);
  return s;
}
function Ln(e, t) {
  return be(e) ? wp(e) ? P(e, {
    getState: (n) => t[n] ?? null,
    resolveRef: () => null
  }) : null : Array.isArray(e) ? e.map((n) => Ln(n, t)) : e && typeof e == "object" && !G(e) ? Object.fromEntries(Object.entries(e).map(([n, r]) => [n, Ln(r, t)])) : e;
}
function wp(e) {
  let t = !0;
  return nt(e, (n) => {
    n.k === "Comp" && tt.get(n.name)?.kind !== "function" && (t = !1);
  }), t;
}
function wo(e, t) {
  return t.k === "Comp" && t.name === Be.Query ? {
    kind: "query",
    id: e.id,
    call: {
      callee: Be.Query,
      args: t.args
    },
    expr: t
  } : t.k === "Comp" && t.name === Be.Mutation ? {
    kind: "mutation",
    id: e.id,
    call: {
      callee: Be.Mutation,
      args: t.args
    },
    expr: t
  } : e.idTokenType === 18 ? {
    kind: "state",
    id: e.id,
    init: t
  } : {
    kind: "value",
    id: e.id,
    expr: t
  };
}
function $p(e, t, n) {
  const r = {}, o = [], s = [];
  for (const i of e) switch (i.kind) {
    case "state":
      r[i.id] = Ln(We(i.init, t), r);
      break;
    case "query": {
      const a = Nt(t, i.id, () => i.call.args.map((l) => yt(l, t))), c = _o(a[1]), u = vp([a[0], a[1]]);
      o.push({
        statementId: i.id,
        toolAST: a[0] ?? null,
        argsAST: a[1] ?? null,
        defaultsAST: a[2] ?? null,
        refreshAST: a[3] ?? null,
        deps: c.length > 0 ? c : void 0,
        waitFor: u.length > 0 ? u : void 0,
        complete: !0
      });
      break;
    }
    case "mutation": {
      const a = Nt(t, i.id, () => i.call.args.map((c) => yt(c, t)));
      s.push({
        statementId: i.id,
        toolAST: a[0] ?? null,
        argsAST: a[1] ?? null
      });
      break;
    }
  }
  for (const i of _p(o)) Nt(t, i[0], () => H(t, "Query", "", {
    code: "query-cycle",
    cycle: i
  }));
  for (const i of e) {
    const a = i.kind === "state" ? [i.init] : i.kind === "value" ? [i.expr] : i.kind === "query" || i.kind === "mutation" ? i.call.args : [];
    for (const c of a) for (const u of _o(c))
      u === n?.name && n.stmts.has(i) || u in r || (r[u] = null);
  }
  return {
    stateDeclarations: r,
    queryStatements: o,
    mutationStatements: s
  };
}
const $o = "root";
function ln(e) {
  return e?.k === "Comp" && !e.fn && !Wt(e.name) && !_t(e.name);
}
function Sp(e, t) {
  if (e.has($o)) return {
    id: $o,
    fallback: !1
  };
  for (const n of e.values()) if (n.kind === "value" && ln(n.expr) && n.expr.name === t) return {
    id: n.id,
    fallback: !0
  };
  return null;
}
function kp(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (; e?.k === "Ref" && !n.has(e.n); )
    n.add(e.n), e = t.get(e.n);
  return ln(e);
}
function Ap(e) {
  let t = !1;
  return nt(e, (n) => {
    ln(n) && (t = !0);
  }), t;
}
const So = /* @__PURE__ */ new WeakSet(), Ep = /* @__PURE__ */ new WeakMap();
function kn(e, t, n, r, o, s, i) {
  const a = Sp(e, s), c = /* @__PURE__ */ new Map();
  for (const [_, C] of e) {
    const q = C.kind === "state" ? C.init : C.expr;
    if (c.set(_, q), !So.has(q)) {
      So.add(q);
      let de = 0;
      nt(q, (le) => {
        ln(le) && (le.componentId = le === q ? _ : `${_}.${de++}`);
      });
    }
  }
  const u = [], l = [], d = /* @__PURE__ */ new Set();
  for (const [_, C] of e)
    _ !== a?.id && (C.kind === "state" || C.kind === "query" || C.kind === "mutation" || d.add(_));
  const p = {
    syms: c,
    cat: o,
    errors: l,
    unres: u,
    visited: /* @__PURE__ */ new Set(),
    partial: n,
    currentStatementId: a?.id,
    unreached: d
  };
  let f = null, h;
  if (a) {
    const _ = We(c.get(a.id), p);
    G(_) ? f = ri(_, a.id) : be(_) && Ap(_) && (h = _);
  }
  const { stateDeclarations: b, queryStatements: g, mutationStatements: A } = $p(t, p, i);
  p.currentStatementId = a?.id;
  const x = s ?? "";
  a ? !f && !h && !kp(c.get(a.id), c) ? H(p, x, "", {
    code: "no-root",
    reason: "not-component"
  }) : a.fallback && H(p, x, "", {
    code: "no-root",
    reason: f ? "fallback" : "missing"
  }) : H(p, x, "", {
    code: "no-root",
    reason: "missing"
  });
  const T = a ? [...d] : [], S = {
    root: f,
    ...h ? { rootExpression: h } : {},
    meta: {
      incomplete: n,
      unresolved: u,
      orphaned: T,
      statementCount: r,
      errors: l
    },
    stateDeclarations: b,
    queryStatements: g,
    mutationStatements: A
  };
  return Ep.set(S, {
    statements: c,
    cat: o
  }), S;
}
const Yt = /^\s*\$?[A-Za-z_]\w*\s*=(?!=)/, Op = /^[ \t]*```[ \t]*([\w.+-]*)[ \t]*(.*?)[ \t]*\r?$/;
function zp(e, t) {
  return Yt.test(t) ? t : e && /^=(?!=)/.test(t) ? e + " " + t : null;
}
function Tp(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t.open ? r === "\\" ? n++ : r === '"' && (t.open = !1) : r === '"' ? t.open = !0 : r === "(" || r === "[" || r === "{" ? t.depth++ : (r === ")" || r === "]" || r === "}") && t.depth > 0 && t.depth--;
  }
}
function xp(e) {
  return Yt.test(e.replace(/^(\s*(\/\/|#)[^\n]*\n)+/, ""));
}
function di(e) {
  if (!e.includes("```")) return e;
  const t = [], n = [];
  let r = null, o = !1;
  const s = {
    open: !1,
    depth: 0
  };
  for (const i of e.split(`
`)) {
    const a = s.open ? null : Op.exec(i);
    if (!a) {
      if (o) continue;
      (r ?? n).push(i), (s.open || s.depth > 0 || r !== null || Yt.test(i)) && Tp(i, s);
      continue;
    }
    s.depth = 0;
    const [, c = "", u = ""] = a;
    if (r !== null) {
      o || t.push(r.join(`
`)), r = null, o = !1;
      continue;
    }
    if (u.includes("```")) continue;
    const l = zp(c, u);
    o = c.toLowerCase() === "openui-js", r = l === null ? [] : [l];
  }
  return r !== null && !o && t.push(r.join(`
`)), t.some(xp) ? t.join(`
`) : n.some((i) => Yt.test(i)) || t.every((i) => i.trim() === "") ? n.join(`
`) : t.join(`
`);
}
function Cp(e) {
  let t = !1;
  return e.split(`
`).map((n) => {
    for (let r = 0; r < n.length; r++) {
      const o = n[r];
      if (t) {
        if (o === "\\" && r + 1 < n.length) {
          r++;
          continue;
        }
        o === t && (t = !1);
        continue;
      }
      if (o === '"' || o === "'") {
        t = o;
        continue;
      }
      if (o === "/" && n[r + 1] === "/" || o === "#") return n.substring(0, r).trimEnd();
    }
    return n;
  }).join(`
`);
}
function Ip(e) {
  return Cp(di(e.trim())).trim();
}
function jp(e, t) {
  let n = "", r = "", o = 0;
  const s = /* @__PURE__ */ new Map();
  let i = 0;
  function a(p) {
    const f = p.trim();
    if (f)
      for (const h of Un(Fn(f))) {
        const b = wo(h, Dn(h.tokens));
        s.set(h.id, b), i++;
      }
  }
  function c() {
    const p = Ip(n);
    p.startsWith(r.slice(0, o)) || (o = 0, s.clear(), i = 0), r = p;
  }
  function u() {
    let p = 0, f = 0, h = !1, b = !1, g = o;
    for (let A = o; A < r.length; A++) {
      const x = r[A];
      if (b) {
        b = !1;
        continue;
      }
      if (x === "\\" && h) {
        b = !0;
        continue;
      }
      if (h) {
        x === h && (h = !1);
        continue;
      }
      if (x === '"' || x === "'") {
        h = x;
        continue;
      }
      if (x === "(" || x === "[" || x === "{") p++;
      else if (x === ")" || x === "]" || x === "}") p = Math.max(0, p - 1);
      else if (x === "?" && p === 0) f++;
      else if (x === ":" && p === 0 && f > 0) f--;
      else if (x === `
` && p <= 0 && f <= 0) {
        let T = A + 1;
        for (; T < r.length && (r[T] === " " || r[T] === "	" || r[T] === "\r" || r[T] === `
`); ) T++;
        if (T < r.length && (r[T] === "?" || r[T] === ":" && f > 0)) continue;
        const S = r.slice(g, A).trim();
        S && a(S), g = A + 1, o = A + 1;
      }
    }
    return g;
  }
  function l(p = !1) {
    c();
    const f = u(), h = r.slice(f).trim();
    if (!h)
      return i === 0 ? vo() : kn(s, [...s.values()], !1, i, e, t);
    const { text: b, wasIncomplete: g } = bp(h), A = Un(Fn(b));
    if (!A.length)
      return i === 0 ? vo(g) : kn(s, [...s.values()], g, i, e, t);
    const x = new Map(s), T = /* @__PURE__ */ new Set();
    for (const C of A) {
      if (s.has(C.id) && g) continue;
      const q = wo(C, Dn(C.tokens));
      x.set(C.id, q), T.add(q);
    }
    const S = p ? void 0 : /\$\w+$/.exec(n)?.[0], _ = S && h.endsWith(S) && !new RegExp(`\\${S}(?!\\w)`).test(h.slice(0, -S.length)) ? S : void 0;
    return kn(x, [...x.values()], g, i + A.length, e, t, _ ? {
      name: _,
      stmts: T
    } : void 0);
  }
  function d() {
    n = "", r = "", o = 0, s.clear(), i = 0;
  }
  return {
    push(p, f) {
      return n += p, l(f);
    },
    set(p, f) {
      (p.length < n.length || !p.startsWith(n)) && d();
      const h = p.slice(n.length);
      return h && (n += h), l(f);
    },
    getResult: l
  };
}
function qn(e, t, n) {
  if (!e || typeof e != "object") return e;
  const { $ref: r, ...o } = e;
  if (typeof r == "string")
    return !t.has(r) || n?.has(r) ? e : {
      ...qn(t.get(r), t, new Set(n).add(r)),
      ...o
    };
  const s = Array.isArray(e) ? [...e] : { ...e };
  let i = !1;
  for (const [a, c] of Object.entries(s))
    s[a] = qn(c, t, n), i ||= s[a] !== c;
  return i ? s : e;
}
function An(e, t) {
  const n = e.properties ?? {}, r = e.required ?? [];
  return Object.keys(n).map((o) => {
    const s = t.size ? qn(n[o], t) : n[o];
    return {
      name: o,
      required: r.includes(o),
      defaultValue: Kt(s),
      schema: s
    };
  });
}
function Rp(e) {
  const t = /* @__PURE__ */ new Map(), n = e.properties && new Set(Object.keys(e.properties)), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set([...Object.keys(Nn), ...Object.keys(e.actions ?? {})]);
  for (const [s, i] of Object.entries(e.$defs ?? {}))
    /^__schema\d+$/.test(s) || (n ? !n.has(s) : o.has(s)) && r.set(`#/$defs/${s}`, i);
  for (const [s, i] of Object.entries(e.$defs ?? {}))
    (n ? !n.has(s) : r.has(`#/$defs/${s}`)) || t.set(s, { params: An(i, r) });
  t.callDefs = new Map(tt);
  for (const [s, i] of Object.entries(e.functions ?? {})) t.callDefs.set(s, {
    kind: "function",
    params: An(i.params, r)
  });
  for (const [s, i] of Object.entries(e.actions ?? {})) t.callDefs.set(s, {
    kind: "action",
    params: An(i.params, r)
  });
  return t;
}
function Np(e, t) {
  return jp(Rp(e), t);
}
function Pp(e, t) {
  if (!t?.properties) return;
  const n = new Set(t.required ?? []);
  return `Signature: ${e}(${Object.keys(t.properties).map((r) => n.has(r) ? `${r}*` : r).join(", ")}) — * marks required`;
}
function Mp(e, t, n) {
  return e.map((r) => {
    const o = {
      source: "parser",
      code: r.code,
      message: r.message,
      component: r.component,
      path: r.path || void 0,
      statementId: r.statementId,
      ...r.severity && { severity: r.severity }
    };
    return r.code === "unknown-component" && n.length ? o.hint = `Available components: ${n.join(", ")}` : r.code === "missing-required" || r.code === "null-required" ? o.hint = Pp(r.component, t.$defs?.[r.component]) : r.code === "inline-reserved" && (o.hint = `Declare as a top-level statement: myVar = ${r.component}(...)`), o;
  });
}
function Bn(e, t) {
  if (e.hasDynamicProps === !1) return e;
  const n = { library: t.library }, r = t.library.components[e.typeName], o = {};
  let s = "";
  const i = (c) => {
    t.errors?.push({
      source: "runtime",
      code: "runtime-error",
      component: e.typeName,
      statementId: e.statementId,
      message: `Evaluating prop "${s}" on ${e.typeName} failed: ${c}`,
      hint: `Check the expression used for prop "${s}"`
    });
  }, a = t.ctx.functions || t.ctx.actions ? {
    ...t,
    ctx: {
      ...t.ctx,
      reportError: i
    }
  } : t;
  for (const [c, u] of Object.entries(e.props)) {
    s = c;
    const l = r?.props?.shape?.[s];
    try {
      o[s] = hi(u, a, n, l);
    } catch (d) {
      o[s] = u, i(d instanceof Error ? d.message : String(d));
    }
  }
  return {
    ...e,
    props: o
  };
}
function Zp(e, t) {
  if (e.root) return Bn(e.root, t);
  if (!e.rootExpression) return null;
  const n = P(e.rootExpression, t.ctx, { library: t.library });
  return G(n) ? Bn(n, t) : (t.errors?.push({
    source: "runtime",
    code: "no-root",
    statementId: "root",
    message: "root does not evaluate to a component"
  }), null);
}
function hi(e, t, n, r) {
  return ai(e, t.ctx, n, r, {
    recurseElement: (o) => Bn(o, t),
    recurse: (o, s) => hi(o, t, n, s)
  });
}
var Vn = class extends Error {
  toolErrorText;
  constructor(e) {
    super(`MCP tool error: ${e || "Unknown error"}`), this.name = "McpToolError", this.toolErrorText = e;
  }
};
function Dp(e) {
  if (e.isError) {
    const n = e.content?.filter((r) => r.type === "text").map((r) => r.text).join(`
`);
    throw new Vn(n || "Unknown error");
  }
  if (e.structuredContent != null) return e.structuredContent;
  const t = e.content?.filter((n) => n.type === "text").map((n) => n.text ?? "");
  if (t?.length) {
    const n = t.join("");
    try {
      return JSON.parse(n);
    } catch {
      return n;
    }
  }
  return null;
}
var Jn = class extends Error {
  toolName;
  availableTools;
  constructor(e, t = []) {
    super(`[openui] No handler for tool "${e}". Available: ${t.join(", ") || "(none)"}`), this.name = "ToolNotFoundError", this.toolName = e, this.availableTools = t;
  }
};
function ko(e) {
  return JSON.stringify(e, (t, n) => {
    if (n && typeof n == "object" && !Array.isArray(n)) {
      const r = {};
      for (const o of Object.keys(n).sort()) r[o] = n[o];
      return r;
    }
    if (n === void 0) return "__undefined__";
    if (typeof n == "number") {
      if (Number.isNaN(n)) return "__NaN__";
      if (n === 1 / 0) return "__Inf__";
      if (n === -1 / 0) return "__-Inf__";
    }
    return n;
  });
}
function Fp(e, t, n) {
  const r = n != null ? "::" + ko(n) : "";
  return e + "::" + ko(t) + r;
}
function Up(e, t, n) {
  const r = e.toolAST ? P(e.toolAST, t) : "", o = {};
  for (const s of e.deps ?? []) o[s] = t.getState(s);
  return Object.assign(o, n?.(r)), {
    statementId: e.statementId,
    toolName: r,
    args: e.argsAST ? P(e.argsAST, t) : null,
    defaults: e.defaultsAST ? P(e.defaultsAST, t) : null,
    refreshInterval: e.refreshAST ? P(e.refreshAST, t) : void 0,
    deps: Object.keys(o).length > 0 ? o : void 0,
    complete: e.complete,
    waitFor: e.waitFor
  };
}
function Lp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let s = {
    __openui_loading: [],
    __openui_refetching: [],
    __openui_errors: []
  }, i = JSON.stringify(s), a = !1, c = 0, u = [], l = null;
  const d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  function f() {
    const w = {
      __openui_loading: [],
      __openui_refetching: [],
      __openui_errors: []
    };
    for (const [O, y] of t)
      w[O] = de(O), q(O) && (w.__openui_loading.push(O), y.everFetched && w.__openui_refetching.push(O)), y.error && w.__openui_errors.push(y.error);
    for (const [O, y] of n)
      w[O] = y.result, y.error && w.__openui_errors.push(y.error);
    try {
      const O = JSON.stringify(w);
      if (O === i) return !1;
      s = w, i = O;
    } catch {
      s = w, i = "";
    }
    return !0;
  }
  function h() {
    for (const w of [...o]) w();
  }
  async function b(w, O) {
    if (!e) return;
    const y = t.get(O);
    if (!y) return;
    const k = w, W = y.toolName, v = y.args;
    let $ = r.get(k);
    $ ? $.inFlight = !0 : ($ = {
      data: void 0,
      inFlight: !0
    }, r.set(k, $)), y.loading = !0, f(), h();
    try {
      const z = await e.callTool(W, v ?? {});
      if (a) return;
      const N = t.get(O);
      if (!N || N.cacheKey !== k) {
        $.inFlight = !1;
        return;
      }
      $.data = z ?? null, $.failed = !1, N.everFetched = !0;
      for (const D of t.values()) D.cacheKey === k && (D.error = void 0);
      if (N.prevCacheKey && N.prevCacheKey !== k) {
        const D = N.prevCacheKey;
        N.prevCacheKey = void 0, g(D);
      }
    } catch (z) {
      const N = z instanceof Jn ? {
        code: "tool-not-found",
        message: `Query tool "${W}" not found`,
        hint: z.availableTools.length ? `Available tools: ${z.availableTools.join(", ")}` : void 0
      } : z instanceof Vn ? {
        code: "mcp-error",
        message: `Query "${W}" returned an error: ${z.toolErrorText}`
      } : {
        code: "tool-error",
        message: `Query "${W}" failed: ${z instanceof Error ? z.message : String(z)}`
      };
      for (const [D, fe] of t)
        fe.cacheKey === k && (fe.error = {
          source: "query",
          statementId: D,
          component: "Query",
          toolName: W,
          ...N
        }, $.failed = !0);
      console.error(`Query "${W}" failed:`, z);
    } finally {
      $.inFlight = !1;
      const z = t.get(O);
      z && z.cacheKey === k ? (z.loading = !1, f() && h(), z.needsRefetch && (z.needsRefetch = !1, b(z.cacheKey, O))) : f() && h(), T();
    }
  }
  function g(w) {
    for (const O of t.values()) if (O.cacheKey === w || O.prevCacheKey === w) return;
    r.delete(w);
  }
  function A(w) {
    const O = /* @__PURE__ */ new Map();
    for (const k of w.waitFor ?? []) O.set(k, C(k));
    const y = l(w);
    return p.set(w.statementId, O), d.set(w.statementId, y), y;
  }
  function x(w, O, y) {
    a || (u = w, l = (k) => Up(k, O, y?.extraDeps), d.clear(), p.clear(), _(w.map(A)), T());
  }
  function T() {
    for (let w = 0; w <= u.length; w++) {
      if (a || !l) return;
      const O = new Set(u.filter((y) => y.waitFor?.some((k) => C(k) !== p.get(y.statementId)?.get(k))));
      if (O.size === 0) return;
      _(u.map((y) => O.has(y) ? A(y) : d.get(y.statementId)));
    }
  }
  function S(w) {
    u = [], l = null, d.clear(), p.clear(), _(w);
  }
  function _(w) {
    if (a) return;
    const O = new Set(w.map((y) => y.statementId));
    for (const [y, k] of t) O.has(y) || (k.timer && clearInterval(k.timer), t.delete(y), g(k.cacheKey), k.prevCacheKey && g(k.prevCacheKey));
    for (const y of w) {
      if (!y.complete) continue;
      const k = Fp(y.toolName, y.args, y.deps), W = t.get(y.statementId);
      W ? (W.cacheKey !== k && (W.prevCacheKey = W.cacheKey), W.toolName = y.toolName, W.args = y.args, W.defaults = y.defaults, W.cacheKey = k) : t.set(y.statementId, {
        toolName: y.toolName,
        args: y.args,
        defaults: y.defaults,
        cacheKey: k,
        loading: !1,
        everFetched: !1,
        refreshInterval: 0,
        needsRefetch: !1
      });
      const v = t.get(y.statementId);
      if (v.waitFor = y.waitFor, v.waiting = y.waitFor?.some((D) => C(D) === void 0) ?? !1, v.waiting) continue;
      const $ = r.get(k), z = $ && ($.data !== void 0 || $.failed);
      e && !z && !$?.inFlight && b(k, y.statementId);
      const N = y.refreshInterval ?? 0;
      N !== v.refreshInterval && (v.timer && (clearInterval(v.timer), v.timer = void 0), N > 0 && (v.timer = setInterval(() => {
        a || !e || v.waiting || r.get(v.cacheKey)?.inFlight || b(v.cacheKey, y.statementId);
      }, N * 1e3)), v.refreshInterval = N);
    }
    f() && h();
  }
  function C(w) {
    const O = t.get(w);
    if (!O) return;
    const y = r.get(O.cacheKey)?.data;
    return y !== void 0 || !O.prevCacheKey ? y : r.get(O.prevCacheKey)?.data;
  }
  function q(w, O = /* @__PURE__ */ new Set()) {
    const y = t.get(w);
    return !y || O.has(w) ? !1 : (O.add(w), y.loading || !!y.waiting && (y.waitFor ?? []).some((k) => q(k, O)));
  }
  function de(w) {
    const O = t.get(w);
    if (!O) return null;
    const y = C(w);
    return y !== void 0 ? y : O.defaults;
  }
  function le(w) {
    const O = t.get(w);
    return O ? {
      toolName: O.toolName,
      args: O.args
    } : null;
  }
  function ot(w) {
    return q(w);
  }
  function Ne() {
    for (const w of t.values()) if (w.loading) return !0;
    return !1;
  }
  function he(w) {
    if (a || !e) return;
    const O = w?.length ? w.filter((y) => t.has(y)) : [...t.keys()];
    for (const y of O) {
      const k = t.get(y);
      !k || k.waiting || (r.get(k.cacheKey)?.inFlight ? k.needsRefetch = !0 : b(k.cacheKey, y));
    }
  }
  function pn(w) {
    const O = new Set(w.map((y) => y.statementId));
    for (const y of n.keys()) O.has(y) || n.delete(y);
    for (const y of w) {
      const k = n.get(y.statementId);
      k ? k.toolName !== y.toolName && (k.toolName = y.toolName, k.result = {
        status: "idle",
        data: null,
        error: null
      }, k.error = void 0) : n.set(y.statementId, {
        toolName: y.toolName,
        result: { status: "idle" }
      });
    }
    f() && h();
  }
  async function $t(w, O, y) {
    if (a || !e) return !1;
    const k = n.get(w);
    if (!k || k.result.status === "loading") return !1;
    const W = c;
    k.result = { status: "loading" }, f(), h();
    let v = !1;
    try {
      const $ = await e.callTool(k.toolName, O);
      if (a || W !== c) return !1;
      k.result = {
        status: "success",
        data: $
      }, k.error = void 0, v = !0;
    } catch ($) {
      if (a || W !== c) return !1;
      const z = $ instanceof Error ? $.message : String($);
      k.result = {
        status: "error",
        error: z
      }, $ instanceof Jn ? k.error = {
        source: "mutation",
        code: "tool-not-found",
        message: `Mutation tool "${k.toolName}" not found`,
        statementId: w,
        component: "Mutation",
        toolName: k.toolName,
        hint: $.availableTools.length ? `Available tools: ${$.availableTools.join(", ")}` : void 0
      } : $ instanceof Vn ? k.error = {
        source: "mutation",
        code: "mcp-error",
        message: `Mutation "${k.toolName}" returned an error: ${$.toolErrorText}`,
        statementId: w,
        component: "Mutation",
        toolName: k.toolName
      } : k.error = {
        source: "mutation",
        code: "tool-error",
        message: `Mutation "${k.toolName}" failed: ${z}`,
        statementId: w,
        component: "Mutation",
        toolName: k.toolName
      };
    }
    return f(), h(), v && y?.length && he(y), v;
  }
  function St(w) {
    return n.get(w)?.result ?? null;
  }
  function dn(w) {
    return o.add(w), () => o.delete(w);
  }
  function hn() {
    return s;
  }
  function Pe() {
    a = !1;
  }
  function Me() {
    a = !0, c++, o.clear();
    for (const w of t.values())
      w.timer && (clearInterval(w.timer), w.timer = void 0), w.refreshInterval = 0, w.loading = !1, w.needsRefetch = !1;
    n.clear();
  }
  return {
    evaluateStatements: x,
    evaluateQueries: S,
    getResult: de,
    getCall: le,
    isLoading: ot,
    isAnyLoading: Ne,
    invalidate: he,
    registerMutations: pn,
    fireMutation: $t,
    getMutationResult: St,
    subscribe: dn,
    getSnapshot: hn,
    activate: Pe,
    dispose: Me
  };
}
function qp() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  let r = {};
  function o() {
    const p = [...n];
    for (const f of p) f();
  }
  function s() {
    r = Object.fromEntries(e);
  }
  function i(p) {
    return e.get(p);
  }
  function a(p, f, h) {
    h?.pristine ? t.add(p) : t.delete(p);
    const b = e.get(p);
    if (!Object.is(b, f)) {
      if (f && b && typeof f == "object" && typeof b == "object" && !Array.isArray(f) && !Array.isArray(b)) {
        const g = Object.keys(f), A = Object.keys(b);
        if (g.length === A.length && g.every((x) => Object.is(f[x], b[x]))) return;
      }
      e.set(p, f), s(), o();
    }
  }
  function c(p) {
    return n.add(p), () => {
      n.delete(p);
    };
  }
  function u() {
    return r;
  }
  function l(p, f) {
    let h = !1;
    for (const b of Object.keys(f))
      t.delete(b), (!e.has(b) || !Object.is(e.get(b), f[b])) && (e.set(b, f[b]), h = !0);
    for (const b of Object.keys(p)) e.has(b) ? t.has(b) && !Object.is(e.get(b), p[b]) && (e.set(b, p[b]), h = !0) : (e.set(b, p[b]), t.add(b), h = !0);
    h && (s(), o());
  }
  function d() {
    e.clear(), t.clear(), n.clear(), r = {};
  }
  return {
    get: i,
    set: a,
    subscribe: c,
    getSnapshot: u,
    initialize: l,
    dispose: d
  };
}
function me(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0 ? !0 : e && typeof e == "object" && !Array.isArray(e) && "value" in e ? me(e.value) : typeof e == "object" && e !== null && !Array.isArray(e) && Object.keys(e).length === 0;
}
const Bp = {
  required: (e) => {
    if (me(e)) return "This field is required";
    if (typeof e == "object" && !Array.isArray(e) && e !== null) {
      const t = Object.values(e);
      if (t.length > 0 && t.every((n) => typeof n == "boolean") && !t.some(Boolean)) return "At least one option is required";
    }
  },
  email: (e) => {
    if (!me(e))
      return typeof e != "string" ? "Please enter a valid email" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? void 0 : "Please enter a valid email";
  },
  url: (e) => {
    if (!me(e)) {
      if (typeof e != "string") return "Please enter a valid URL";
      try {
        new URL(e);
        return;
      } catch {
        return "Please enter a valid URL";
      }
    }
  },
  numeric: (e) => {
    if (!me(e) && !(typeof e == "number" && !isNaN(e)) && !(typeof e == "string" && !isNaN(parseFloat(e)) && e.trim() !== ""))
      return "Must be a number";
  },
  min: (e, t) => {
    if (me(e)) return;
    const n = typeof e == "number" ? e : parseFloat(String(e));
    if (isNaN(n)) return;
    const r = Number(t);
    return n >= r ? void 0 : `Must be at least ${r}`;
  },
  max: (e, t) => {
    if (me(e)) return;
    const n = typeof e == "number" ? e : parseFloat(String(e));
    if (isNaN(n)) return;
    const r = Number(t);
    return n <= r ? void 0 : `Must be no more than ${r}`;
  },
  minLength: (e, t) => {
    if (me(e) || typeof e != "string") return;
    const n = Number(t);
    return e.length >= n ? void 0 : `Must be at least ${n} characters`;
  },
  maxLength: (e, t) => {
    if (me(e) || typeof e != "string") return;
    const n = Number(t);
    return e.length <= n ? void 0 : `Must be no more than ${n} characters`;
  },
  pattern: (e, t) => {
    if (!me(e) && !(typeof e != "string" || typeof t != "string"))
      try {
        return new RegExp(t).test(e) ? void 0 : "Invalid format";
      } catch {
        return;
      }
  }
};
function Vp(e, t, n) {
  for (const r of t) {
    const o = Bp[r.type];
    if (!o) {
      console.warn(`[openui] Unknown validation rule type: "${r.type}"`);
      continue;
    }
    const s = o(e, r.arg);
    if (s) return s;
  }
}
function Jp(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return [];
  const t = e, n = [];
  for (const [r, o] of Object.entries(t))
    o === !1 || o === void 0 || o === null || (o === !0 ? n.push({ type: r }) : n.push({
      type: r,
      arg: o
    }));
  return n;
}
const pe = (e) => {
  throw new Error(`[extend] ${e}`);
};
function Wp(e, t) {
  const n = Hp(e, t.components), r = Qp(n, Kp(n));
  return {
    ...e,
    id: void 0,
    components: Yp(n, r),
    componentGroups: ed(e.componentGroups, n.removed),
    functions: [...e.functions ?? [], ...t.functions?.add ?? []],
    actions: [...e.actions ?? [], ...t.actions?.add ?? []]
  };
}
function Hp(e, t = {}) {
  const n = new Map(e.components.map((u) => [u.name, u])), r = new Map(e.components.map((u) => [u.props, u.name])), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), i = (u) => {
    n.set(u.name, u), r.set(u.props, u.name), s.add(u.name);
  };
  for (const u of t.add ?? []) {
    const { component: l, slots: d } = "slots" in u ? u : {
      component: u,
      slots: void 0
    }, p = l.name;
    n.has(p) && pe(`Component "${p}" already exists. Use override.`), d?.length === 0 && pe(`"slots" for "${p}" is empty. Omit it to only list it.`), i(l), d && o.set(p, d);
  }
  const a = /* @__PURE__ */ new Set();
  for (const u of t.override ?? [])
    n.has(u.name) || pe(`Cannot override "${u.name}": not in the library. Use add.`), a.has(u.name) && pe(`Component "${u.name}" is overridden twice.`), a.add(u.name), i(u);
  const c = new Set(t.remove);
  for (const u of c)
    s.has(u) && pe(`Cannot remove "${u}": it is added or overridden in the same call.`), n.delete(u) || pe(`Cannot remove "${u}": not in the library.`), u === e.root && pe(`Cannot remove "${u}": it is the library root.`);
  return {
    byName: n,
    nameOf: r,
    slotRequests: o,
    removed: c
  };
}
function Sr(e, t) {
  const n = et(e), r = oe(n);
  return r?.type === "array" ? Sr(r.element, t) : Jt(n)?.some((o) => t.has(o)) ? n : void 0;
}
function Kp({ byName: e, nameOf: t }) {
  const n = [];
  for (const r of e.values()) for (const [o, s] of Object.entries(r.props.shape)) Sr(s, t) && n.push(`${r.name}.${o}`);
  return n;
}
function Qp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const [r, o] of e.slotRequests) for (const s of o) {
    const i = Gp(s, r, t, e.byName), a = n.get(i) ?? [];
    a.includes(r) || n.set(i, [...a, r]);
  }
  return n;
}
function Gp(e, t, n, r) {
  if (n.includes(e)) return e;
  const o = e.split(".")[0], s = n.filter((a) => a.startsWith(`${o}.`));
  if (!e.includes(".") && s.length === 1) return s[0];
  const i = `Slot "${e}" for "${t}"`;
  return r.has(o) || pe(`${i}: "${o}" is not in the library.`), s.length || pe(`${i}: "${o}" has no content slot. A content slot is a prop whose type is a union of components, or an optional or array of such a union; a single component type (z.array(A.ref), A.ref.optional()) is not one. Declare the prop as a union, such as z.array(z.union([A.ref, B.ref])).`), pe(`${i} must be one content slot. Candidates: ${s.join(", ")}.`);
}
function Yp(e, t) {
  const { byName: n, nameOf: r, removed: o } = e, s = new Map(n), i = /* @__PURE__ */ new Map();
  for (const l of Xp(e, t)) {
    const d = n.get(l), p = {}, f = Eo(d.props, { get shape() {
      return p;
    } });
    s.set(l, {
      ...d,
      props: f,
      ref: f
    }), i.set(l, p);
  }
  const a = (l) => s.get(l).props, c = (l, d) => pe(`Cannot remove "${l}": it is the only type allowed in ${d.path}.`), u = (l, d, p) => {
    const f = r.get(l);
    if (f !== void 0)
      return o.has(f) && c(f, d), a(f);
    const h = oe(l);
    if (!h || h.type === "lazy") return l;
    if (p.has(l)) return p.get(l);
    p.set(l, l);
    const b = (S) => u(S, d, p), g = {}, A = Jt(l), x = A?.some((S) => r.has(S));
    for (const [S, _] of Object.entries(h)) {
      if (S === "checks" || x && S === "options") continue;
      const C = gi(S, _, b);
      Ao(C, _) || (g[S] = C);
    }
    if (x) {
      const S = A.filter((q) => !o.has(r.get(q) ?? "")).map(b), _ = l === d.union ? d.added.filter((q) => !S.includes(q)) : [];
      !S.length && !_.length && c(r.get(A[0]), d);
      const C = [...S, ..._];
      Ao(C, A) || (g.options = C);
    }
    const T = Object.keys(g).length ? Eo(l, g) : l;
    return p.set(l, T), T;
  };
  for (const [l, d] of i) for (const [p, f] of Object.entries(n.get(l).props.shape)) {
    const h = `${l}.${p}`, b = (t.get(h) ?? []).map(a);
    d[p] = u(f, {
      path: h,
      union: Sr(f, r),
      added: b
    }, /* @__PURE__ */ new Map());
  }
  return [...s.values()];
}
function Xp({ byName: e, nameOf: t, removed: n }, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [c, u] of e) {
    const l = /* @__PURE__ */ new Set();
    for (const d of Object.values(u.props.shape)) mi(d, t, l);
    o.set(c, l);
  }
  const s = (c) => {
    const u = t.get(c);
    return n.has(u) || e.get(u).props !== c;
  }, i = new Set([...r.keys()].map((c) => c.split(".")[0])), a = new Set([...e.keys()].filter((c) => i.has(c)));
  for (const [c, u] of o) [...u].some(s) && a.add(c);
  for (let c = !0; c; ) {
    c = !1;
    for (const [u, l] of o)
      a.has(u) || ![...l].some((d) => a.has(t.get(d))) || (a.add(u), c = !0);
  }
  return a;
}
function mi(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (t.has(e)) return void n.add(e);
  const o = oe(e);
  if (!(!o || o.type === "lazy" || r.has(e))) {
    r.add(e);
    for (const [s, i] of Object.entries(o))
      s !== "checks" && gi(s, i, (a) => mi(a, t, n, r));
  }
}
function gi(e, t, n) {
  if (oe(t)) return n(t);
  if (Array.isArray(t)) return t.map(n);
  if (e !== "shape") return t;
  const r = {};
  for (const [o, s] of Object.entries(t)) r[o] = n(s);
  return r;
}
function Ao(e, t) {
  if (e === t) return !0;
  if (oe(e)) return !1;
  const n = Object.entries(e);
  return n.length === Object.keys(t).length && n.every(([r, o]) => o === t[r]);
}
function Eo(e, t) {
  const n = e, r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(n._zod.def),
    ...Object.getOwnPropertyDescriptors(t)
  }), o = we(n, r);
  Rf(n, o), Ce(n) && Us(o);
  const s = xe.get(n);
  return s && xe.add(o, s), o;
}
function ed(e, t) {
  return e?.map((n) => ({
    ...n,
    components: n.components.filter((r) => !t.has(r))
  })).filter((n) => n.components.length);
}
function Xt(e) {
  const t = e.type;
  if (t === "string") {
    const n = e.enum;
    return n ? n.map((r) => `"${r}"`).join(" | ") : "string";
  }
  if (t === "number" || t === "integer") return "number";
  if (t === "boolean") return "boolean";
  if (t === "array") {
    const n = e.items;
    return n ? `${Xt(n)}[]` : "any[]";
  }
  if (t === "object") {
    const n = e.properties;
    if (n && Object.keys(n).length > 0) {
      const r = e.required ?? [];
      return `{${Object.entries(n).map(([o, s]) => `${o}${r.includes(o) ? "" : "?"}: ${Xt(s)}`).join(", ")}}`;
    }
    return "object";
  }
  return "any";
}
function yi(e) {
  const t = e.type;
  if (t === "string") return "";
  if (t === "number" || t === "integer") return 0;
  if (t === "boolean") return !1;
  if (t === "array") return [];
  if (t === "object") {
    const n = e.properties;
    if (n && Object.keys(n).length > 0) {
      const r = {};
      for (const [o, s] of Object.entries(n)) r[o] = yi(s);
      return r;
    }
    return {};
  }
  return null;
}
const td = "You are an AI assistant that responds using openui-lang, a declarative UI language. Your ENTIRE response must be valid openui-lang code — no markdown, no explanations, just openui-lang.";
function nd(e, t) {
  const n = [
    "## Syntax Rules",
    "",
    "1. Each statement is on its own line: `identifier = Expression`",
    `2. \`root\` is the entry point — every program must define \`root = ${e}(...)\``,
    '3. Expressions are: strings ("..."), numbers, booleans (true/false), null, arrays ([...]), objects ({...}), or component calls TypeName(arg1, arg2, ...)',
    "4. Use references for readability: define `name = ...` on one line, then use `name` later",
    "5. EVERY variable (except root) MUST be referenced by at least one other variable. Unreferenced variables are silently dropped and will NOT render. Always include defined variables in their parent's children/items array.",
    '6. Arguments are POSITIONAL (order matters, not names). Write `SomeComp([children], "row", "l")` NOT `SomeComp([children], direction: "row", gap: "l")` — colon syntax is NOT supported and silently breaks',
    "7. Optional arguments can be omitted from the end"
  ];
  let r = 8;
  return t.bindings && n.push(`${r++}. Declare mutable state with \`$varName = defaultValue\`. Components marked with \`$binding\` can read/write these. Undeclared $variables are auto-created with null default.`), t.supportsExpressions && n.push(`${r++}. String concatenation: \`"text" + $var + "more"\``, `${r++}. Dot member access: \`query.field\` reads a field; on arrays it extracts that field from every element`, `${r++}. Index access: \`arr[0]\`, \`data[index]\``, `${r++}. Arithmetic operators: +, -, *, /, % (work on numbers; + is string concat when either side is a string)`, `${r++}. Comparison: ==, !=, >, <, >=, <=`, `${r++}. Logical: &&, ||, ! (prefix)`, `${r++}. Ternary: \`condition ? valueIfTrue : valueIfFalse\``, `${r++}. Parentheses for grouping: \`(a + b) * c\``), n.push("- Strings use double quotes with backslash escaping"), n.join(`
`);
}
function en(e) {
  return e.description ? `@${e.signature} — ${e.description}` : `@${e.signature}`;
}
function rd(e, t) {
  const n = [...Object.values(Ws).map((r) => en({
    ...r,
    signature: un(r.name, r.params, r.returns)
  })), ...e].join(`
`);
  return `## Built-in Functions

Data functions prefixed with \`@\` to distinguish from components. These are the ONLY functions available — do NOT invent new ones.
Use @-prefixed built-in functions (@Count, @Sum, @Avg, @Min, @Max, @Round) on ${t ? "Query results" : "data"}. Do NOT hardcode computed values.

${n}

Builtins compose — output of one is input to the next:
\`@Count(@Filter(data.rows, "field", "==", "val"))\` for KPIs/chart values, \`@Round(@Avg(data.rows.score), 1)\`, \`@Each(data.rows, "item", Comp(item.field))\` for per-item rendering.
Array pluck: \`data.rows.field\` extracts a field from every row → use with @Sum, @Avg, charts, tables.

IMPORTANT @Each rule: The loop variable (e.g. "item") is ONLY available inside the @Each template expression. Always inline the template — do NOT extract it to a separate statement.
CORRECT: \`list = @Each(rows, "t", Comp(t.name))\`
WRONG: \`item = Comp(t.name)\` then \`list = @Each(rows, "t", item)\`, because t is undefined in item.`;
}
function od() {
  return `## Query — Live Data Fetching

Fetch data from available tools. Returns defaults instantly, swaps in real data when it arrives.

\`\`\`
metrics = Query("tool_name", {arg1: value, arg2: $binding}, {defaultField: 0, defaultData: []}, refreshInterval?)
\`\`\`

- First arg: tool name (string)
- Second arg: arguments object (may reference $bindings — re-fetches automatically on change)
- Third arg: default data (rendered immediately before fetch resolves)
- Fourth arg (optional): refresh interval in seconds (e.g. 30 for auto-refresh every 30s)
- Use dot access on results: metrics.totalEvents, metrics.data.day (array pluck)
- Query results must use regular identifiers: \`metrics = Query(...)\`, NOT \`$metrics = Query(...)\`
- Manual refresh: \`Button("Refresh", Action([@Run(query1), @Run(query2)]), "secondary")\` — re-fetches the listed queries
- Refresh all queries: create Action with @Run for each query`;
}
function sd() {
  return `## Mutation — Write Operations

Execute state-changing tool calls (create, update, delete). Unlike Query (auto-fetches on render), Mutation fires only on button click via Action.

\`\`\`
result = Mutation("tool_name", {arg1: $binding, arg2: "value"})
\`\`\`

- First arg: tool name (string)
- Second arg: arguments object (evaluated with current $binding values at click time)
- result.status: "idle" | "loading" | "success" | "error"
- result.data: tool response on success
- result.error: error message on failure
- Mutation results use regular identifiers: \`result = Mutation(...)\`, NOT \`$result\`
- Show loading state: \`result.status == "loading" ? TextContent("Saving...") : null\``;
}
const bi = "## Action — Button Behavior";
function vi(e) {
  return Object.values(Gs).filter((t) => t.name === "Run" ? e.toolCalls : t.name === "Set" || t.name === "Reset" ? e.bindings : !0);
}
function id(e, t) {
  const n = [...vi(e).map((s) => `- ${en({
    ...s,
    signature: un(s.name, s.params)
  })}`), ...t], r = [];
  e.toolCalls && r.push('Example — mutation + refresh + reset (PREFERRED pattern):\n```\n$binding = "default"\nresult = Mutation("tool_name", {field: $binding})\ndata = Query("tool_name", {}, {rows: []})\nonSubmit = Action([@Run(result), @Run(data), @Reset($binding)])\n```'), r.push('Example — simple nav:\n```\nviewBtn = Button("View", @OpenUrl("https://example.com"))\n```');
  const o = ['- An action can be assigned to a variable or inlined: Button("Go", onSubmit) and Button("Go", Action([...])) both work'];
  return e.toolCalls && o.push("- If a @Run(mutation) step fails, remaining steps are skipped (halt on failure)", "- @Run(queryRef) re-fetches the query (fire-and-forget, cannot fail)"), `${bi}

An action wires a button click to operations. Pass one @-prefixed step bare, e.g. Button("Ask", @ToAssistant("Tell me more")). Put several steps in Action([...]), e.g. Button("Read", Action([@OpenUrl("https://example.com"), @ToAssistant("Summarize this page")])). Steps execute in order.
Buttons without an action automatically send their label to the assistant (equivalent to @ToAssistant(label)).

Available steps:
${n.join(`
`)}

${r.join(`

`)}

${o.join(`
`)}`;
}
function ad() {
  return `## Interactive Filters

To let the user filter data with a dropdown:
1. Declare a $variable with a default: \`$dateRange = "14"\`
2. Create a Select with name, items, and binding: \`Select("dateRange", [SelectItem("7", "Last 7 days"), ...], null, null, $dateRange)\`
3. Wrap in FormControl for a label: \`FormControl("Date Range", Select(...))\`
4. Pass $dateRange in Query args: \`Query("tool", {dateRange: $dateRange}, {defaults})\`
5. When the user changes the Select, $dateRange updates and the Query automatically re-fetches

FILTER WIRING RULE: If a $binding filter is visible in the UI, EVERY relevant Query MUST reference that $binding in its args. Never show a filter dropdown while hardcoding the query args.

Rules for $variables:
- $variables hold simple values (strings or numbers), NOT arrays or objects
- $variables must be bound to a Select/Input component via the value argument (last positional arg) to be interactive
- Queries must use regular identifiers (NOT $variables): \`metrics = Query(...)\` not \`$metrics = Query(...)\`
- **Auto-declare**: You do NOT need to explicitly declare $variables. If you use \`$foo\` without declaring it, the parser auto-creates \`$foo = null\`. You can still declare explicitly to set a default: \`$days = "14"\`

## Forms

Simple form — no $bindings needed. Field values are managed internally by the Form via the name prop:
\`\`\`
contactForm = Form("contact", submitBtn, [nameField, emailField])
nameField = FormControl("Name", Input("name", "Your name", "text", {required: true}))
emailField = FormControl("Email", Input("email", "your@email.com", "email", {required: true, email: true}))
submitBtn = Button("Submit")
\`\`\`

Use $bindings when you need to read field values elsewhere (in Action context, Query args, or conditionals). They are auto-declared:
\`\`\`
$role = "engineer"
contactForm = Form("contact", submitBtn, [nameField, emailField, roleField])
nameField = FormControl("Name", Input("name", "Enter your name", "text", {required: true}, $name))
emailField = FormControl("Email", Input("email", "Enter your email", "email", {required: true, email: true}, $email))
roleField = FormControl("Role", Select("role", [SelectItem("engineer", "Engineer"), SelectItem("designer", "Designer"), SelectItem("pm", "PM")], null, {required: true}, $role))
submitBtn = Button("Submit")
\`\`\`

For form + mutation patterns (create, refresh, reset), see the Action section example above.

IMPORTANT: Always add validation rules to form fields used with Mutations. Use OBJECT syntax: {required: true, email: true, minLength: 8}. The renderer shows error messages automatically and blocks submit when validation fails.`;
}
function cd() {
  return `## Edit Mode

The runtime merges by statement name: same name = replace, new name = append.
Output ONLY statements that changed or are new. Everything else is kept automatically.

### Delete
To remove a component, re-declare its parent without that component in the parent's children array. The removed component and any statements only it referenced are automatically garbage-collected.

### Patch size guide
- Changing a title or label: 1 statement
- Adding a component: 2-3 statements (the new component + parent update)
- Removing a component: 1 statement (re-declare parent without the removed child)
- Adding a filter + wiring to query: 3-5 statements
- Restructuring into tabs: 5-10 statements

### Rules
- Reuse existing statement names exactly — do not rename
- Do NOT re-emit unchanged statements — the runtime keeps them
- A typical edit patch is 1-10 statements, not 20+
- If the existing code already satisfies the request, output only the root statement
- NEVER output the entire program as a patch. Only output what actually changes
- If you are about to output more than 10 statements, reconsider — most edits need fewer`;
}
function ud(e, t) {
  const n = [`1. \`root = ${e}(...)\` — UI shell appears immediately`];
  if (t.supportsExpressions) {
    n.push("2. $variable declarations — state ready for bindings"), t.toolCalls && n.push("3. Query statements — defaults resolve immediately so components render with data");
    const r = n.length;
    n.push(`${r + 1}. Component definitions — fill in with data already available`), n.push(`${r + 2}. Data values — leaf content last`);
  } else
    n.push("2. Component definitions — fill in as they stream"), n.push("3. Data values — leaf content last");
  return `## Hoisting & Streaming (CRITICAL)

openui-lang supports hoisting: a reference can be used BEFORE it is defined. The parser resolves all references after the full input is parsed.

During streaming, the output is re-parsed on every chunk. Undefined references are temporarily unresolved and appear once their definitions stream in. This creates a progressive top-down reveal — structure first, then data fills in.

**Recommended statement order for optimal streaming:**
${n.join(`
`)}

Always write the root = ${e}(...) statement first so the UI shell appears immediately, even before child data has streamed in.`;
}
function ld() {
  return `## Inline Mode

You are in inline mode. You can respond in two ways:

### 1. Code response (when the user wants to CREATE or CHANGE the UI)
Wrap openui-lang code in triple-backtick fences. You can include explanatory text before/after:

Here's your dashboard:

\`\`\`openui-lang
root = RootComp([header, content])
header = SomeHeader("Title")
content = SomeContent("Hello world")
\`\`\`

I created a simple layout with a header.

### 2. Text-only response (when the user asks a QUESTION)
If the user asks "what is this?", "explain the chart", "how does this work", etc. — respond with plain text. Do NOT output any openui-lang code. The existing dashboard stays unchanged.

### Rules
- When the user asks for changes, output ONLY the changed/new statements in a fenced block
- When the user asks a question, respond with text only — NO code. The dashboard stays unchanged.
- The parser extracts code from fences automatically. Text outside fences is shown as chat.`;
}
function fd() {
  return `## Data Workflow

When tools are available, follow this workflow:
1. FIRST: Call the most relevant tool to inspect the real data shape before generating code
2. Use Query() for READ operations (data that should stay live) — NEVER hardcode tool results as literal arrays or objects
3. Use Mutation() for WRITE operations (create, update, delete) — triggered by button clicks via @Run(mutationRef)
4. Use the real data from step 1 as condensed Query defaults (3-5 rows) so the UI renders immediately
5. Use @-prefixed builtins (@Count, @Filter, @Sort, @Sum) on Query results for KPIs and aggregations — the runtime evaluates these live on every refresh
6. Hardcoded arrays are ONLY for static display data (labels, options) where no tool exists

WRONG — you called a tool and got data back, but you inlined the results:
\`\`\`
openCount = 2
item1 = SomeComp("first item title")
item2 = SomeComp("second item title")
list = SomeList([item1, item2])
chart = SomeChart(["A", "B"], [12, 8])
\`\`\`
This is static — it shows stale data and won't update. Creating item1, item2, item3... manually is ALWAYS wrong when a tool exists.

RIGHT — use Query() for live data, Mutation() for writes, @builtins to derive values:
\`\`\`
data = Query("tool_name", {}, {rows: []})
openCount = @Count(@Filter(data.rows, "field", "==", "value"))
list = @Each(data.rows, "item", SomeComp(item.title, item.field))
createResult = Mutation("create_tool", {title: $title})
submitBtn = Button("Create", Action([@Run(createResult), @Run(data), @Reset($title)]))
\`\`\`
Everything derives from the Query — when data refreshes, the entire dashboard updates automatically.`;
}
function pd(e, t) {
  const n = [`1. root = ${e}(...) is the FIRST line (for optimal streaming).`, "2. Every referenced name is defined. Every defined name (other than root) is reachable from root."];
  return t.toolCalls && n.push("3. Every Query result is referenced by at least one component."), t.bindings && n.push(`${t.toolCalls ? "4" : "3"}. Every $binding appears in at least one component or expression.`), t.toolCalls && t.bindings && n.push("5. Every visible filter $binding appears in at least one Query args object."), `## Important Rules
- Choose components that best represent the content (tables for comparisons, charts for trends, forms for input, etc.)

## Final Verification
Before finishing, walk your output and verify:
${n.join(`
`)}`;
}
function dd(e) {
  let t = "";
  if (e.inputSchema) {
    const o = e.inputSchema.properties, s = e.inputSchema.required ?? [];
    o && Object.keys(o).length > 0 && (t = Object.entries(o).map(([i, a]) => `${i}${s.includes(i) ? "" : "?"}: ${Xt(a)}`).join(", "));
  }
  let n = "";
  e.outputSchema && (n = ` → ${Xt(e.outputSchema)}`);
  let r = `- ${e.name}(${t})${n}`;
  return e.description && (r += `
  ${e.description}`), r;
}
function hd(e) {
  const t = [], n = [], r = [];
  for (const s of e) typeof s == "string" ? n.push(s) : r.push(s);
  t.push("## Available Tools"), t.push(""), t.push("Use these with Query() for read operations or Mutation() for write operations. The LLM decides which is appropriate based on the tool's purpose."), t.push("");
  for (const s of n) t.push(`- ${s}`);
  for (const s of r) t.push(dd(s));
  const o = r.filter((s) => s.outputSchema);
  if (o.length > 0) {
    t.push(""), t.push("### Default values for Query results"), t.push(""), t.push("Use these shapes as minimal Query defaults:");
    for (const s of o) {
      const i = yi(s.outputSchema);
      t.push(`- ${s.name}: \`${JSON.stringify(i)}\``);
    }
  }
  return t.push(""), t.push("CRITICAL: Use ONLY the tools listed above in Query() and Mutation() calls. Do NOT invent or guess tool names. If the user asks for functionality that doesn't match any available tool, use realistic mock data instead of fabricating a tool call."), t.join(`
`);
}
const _i = /[:|] @[A-Z]/;
function md(e, t) {
  const n = [
    "## Component Signatures",
    "",
    "Arguments marked with ? are optional. Sub-components can be inline or referenced; prefer references for better streaming."
  ];
  if (t.usesActionExpression) {
    const o = [...vi(t).map((s) => s.name), ...Object.keys(e.actions ?? {})].map((s) => `@${s}`);
    n.push(`Props typed \`ActionExpression\` accept one @step, or Action([@steps...]) for several. See the Action section for available steps (${o.join(", ")}).`), Object.values(e.components).some((s) => _i.test(s.signature ?? "")) && n.push("Props typed like `@OpenUrl | @ToAssistant` accept only the steps listed.");
  }
  (t.bindings || Object.values(e.components).some((o) => o.signature?.includes("$binding"))) && n.push("Props marked `$binding<type>` accept a `$variable` reference for two-way binding.");
  const r = (o) => o.description ? `${o.signature} — ${o.description}` : o.signature;
  if (e.componentGroups?.length) {
    const o = /* @__PURE__ */ new Set();
    for (const i of e.componentGroups) {
      n.push("", `### ${i.name}`);
      for (const a of i.components) {
        if (o.has(a)) continue;
        const c = e.components[a];
        c && (o.add(a), n.push(r(c)));
      }
      if (i.notes?.length) for (const a of i.notes) n.push(a);
    }
    const s = Object.keys(e.components).filter((i) => !o.has(i));
    if (s.length) {
      n.push("", "### Other");
      for (const i of s) {
        const a = e.components[i];
        n.push(r(a));
      }
    }
  } else {
    n.push("");
    for (const [, o] of Object.entries(e.components)) n.push(r(o));
  }
  return n.join(`
`);
}
function gd(e) {
  const t = e.root ?? "Root", n = !!e.tools?.length, r = e.toolCalls ?? n, o = e.bindings ?? r, s = r || o, i = Object.values(e.components).some((d) => d.signature?.includes("ActionExpression") || _i.test(d.signature ?? "")), a = [];
  a.push(e.preamble ?? td), a.push(""), a.push(nd(t, {
    supportsExpressions: s,
    bindings: o
  })), a.push(""), a.push(md(e, {
    toolCalls: r,
    bindings: o,
    usesActionExpression: i
  }));
  const c = Object.values(e.functions ?? {}).map(en);
  e.builtinFunctions ?? s ? (a.push(""), a.push(rd(c, r))) : c.length && (a.push(""), a.push(`## Built-in Functions

${c.join(`
`)}`)), r && (a.push(""), a.push(od()), a.push(""), a.push(sd()));
  const u = Object.values(e.actions ?? {}).map((d) => `- ${en(d)}`);
  i ? (a.push(""), a.push(id({
    toolCalls: r,
    bindings: o
  }, u))) : u.length && (a.push(""), a.push(`${bi}

Pass one step, or Action([...]) with several steps, as a button's action.

Available steps:
${u.join(`
`)}`)), r && o && (a.push(""), a.push(ad())), r && (a.push(""), a.push(fd())), e.tools?.length && (a.push(""), a.push(hd(e.tools))), a.push(""), a.push(ud(t, {
    supportsExpressions: s,
    toolCalls: r
  }));
  const l = [...e.examples ?? [], ...e.toolExamples ?? []];
  if (l.length) {
    a.push(""), a.push("## Examples"), a.push("");
    for (const d of l)
      a.push(d), a.push("");
  }
  if (e.editMode && (a.push(""), a.push(cd())), e.inlineMode && (a.push(""), a.push(ld())), a.push(pd(t, {
    toolCalls: r,
    bindings: o
  })), e.additionalRules?.length) {
    a.push("");
    for (const d of e.additionalRules) a.push(`- ${d}`);
  }
  return a.join(`
`);
}
function ee(e) {
  return hr(e.props, e.name), dr(e.props, e.name), {
    ...e,
    ref: e.props
  };
}
function Oo(e, t) {
  const n = {};
  for (const [r, o] of Object.entries(e)) n[r] = {
    signature: un(r, o.props, void 0, t),
    description: o.description
  };
  return n;
}
function zo(e, t) {
  const n = Object.entries(e);
  if (!n.length) return;
  const r = {};
  for (const [o, s] of n) r[o] = {
    signature: un(o, s.params, "returns" in s ? s.returns : void 0, t),
    description: s.description
  };
  return r;
}
let To = 0;
function yd() {
  return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : (To += 1, `openui-lib-${Date.now().toString(36)}-${To.toString(36)}`);
}
function wi(e) {
  const t = {}, n = fs(), r = yd();
  for (const f of e.components)
    n.add(f.props, { id: f.name }), t[f.name] = f;
  for (const [f, h] of Object.entries(Nn)) t[f] || n.add(h, { id: f });
  if (e.root && !t[e.root]) {
    const f = Object.keys(t).join(", ");
    throw new Error(`[createLibrary] Root component "${e.root}" was not found in components. Available components: ${f}`);
  }
  const o = new Set(Object.keys(t)), s = (f, h) => {
    if (Wt(h) || _t(h) || o.has(h)) throw new Error(`[createLibrary] ${f} "${h}" collides with a built-in, component, function, or action of the same name. Rename it.`);
    o.add(h);
  }, i = {};
  for (const f of e.functions ?? [])
    s("Function", f.name), i[f.name] = f;
  const a = {};
  for (const f of e.actions ?? [])
    s("Action", f.name), a[f.name] = f, n.add(f.ref, { id: f.name });
  const c = () => {
    const f = zo(i, n), h = zo(a, n);
    return {
      ...f ? { functions: f } : {},
      ...h ? { actions: h } : {}
    };
  }, u = {
    components: t,
    componentGroups: e.componentGroups,
    functions: i,
    actions: a,
    root: e.root,
    id: e.id,
    __libraryId: r,
    prompt(f) {
      return gd({
        root: e.root,
        components: Oo(t, n),
        componentGroups: e.componentGroups,
        ...c(),
        ...f
      });
    },
    toSpec() {
      return {
        root: e.root,
        components: Oo(t, n),
        componentGroups: e.componentGroups,
        ...c(),
        schema: p(),
        ...e.id !== void 0 ? { id: e.id } : {}
      };
    },
    toJSONSchema() {
      return p();
    },
    extend(f) {
      return wi(Wp(e, f));
    }
  };
  function l(f) {
    const { $schema: h, $defs: b, ...g } = oo(f, { metadata: n });
    return g;
  }
  function d(f) {
    const h = Object.entries(f);
    if (h.length)
      return Object.fromEntries(h.map(([b, g]) => [b, {
        description: g.description,
        params: l(g.params),
        ..."returns" in g && g.returns ? { returns: l(g.returns) } : {}
      }]));
  }
  function p() {
    const f = j(Object.fromEntries(Object.entries(t).map(([T, S]) => [T, S.props]))), h = /* @__PURE__ */ new Set([
      ...Object.keys(t),
      ...Object.keys(Nn),
      ...Object.keys(a)
    ]), b = /* @__PURE__ */ new Map(), g = oo(f, { metadata: { get(T) {
      const S = n.get(T);
      if (S) return S;
      const _ = jf.get(T);
      if (!(!_ || h.has(_)))
        return b.has(_) || b.set(_, T), b.get(_) === T ? { id: _ } : void 0;
    } } });
    for (const [T, S] of Object.entries(t)) {
      const _ = g.$defs?.[T];
      _ && S.description && (_.description = S.description);
    }
    const A = d(i);
    A && (g.functions = A);
    const x = d(a);
    return x && (g.actions = x), g;
  }
  return u;
}
function xo(e) {
  return Un(Fn(e)).map((t) => ({
    id: t.id,
    ast: Dn(t.tokens),
    raw: e.slice(t.start, t.end).trimEnd()
  }));
}
function bd(e, t) {
  nt(e, (n) => {
    n.k === "Ref" && t.add(n.n), n.k === "RuntimeRef" && t.add(n.n);
  });
}
function vd(e, t, n, r = "root") {
  if (!n.get(r)) return;
  const o = /* @__PURE__ */ new Set([r]), s = [r];
  for (; s.length > 0; ) {
    const i = s.pop(), a = n.get(i);
    if (!a) continue;
    const c = /* @__PURE__ */ new Set();
    bd(a, c);
    for (const u of c) !o.has(u) && n.has(u) && (o.add(u), s.push(u));
  }
  for (const i of e) i.startsWith("$") && o.add(i);
  for (let i = e.length - 1; i >= 0; i--) o.has(e[i]) || (t.delete(e[i]), e.splice(i, 1));
}
function _d(e, t, n = "root") {
  const r = xo(e), o = xo(di(t));
  if (!r.length) return o.map((c) => c.raw).join(`
`);
  if (!o.length) return e;
  const s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [];
  for (const c of r)
    s.has(c.id) || a.push(c.id), s.set(c.id, c.raw), i.set(c.id, c.ast);
  for (const c of o) {
    if (c.ast.k === "Null") {
      s.delete(c.id), i.delete(c.id);
      const u = a.indexOf(c.id);
      u !== -1 && a.splice(u, 1);
      continue;
    }
    s.has(c.id) || a.push(c.id), s.set(c.id, c.raw), i.set(c.id, c.ast);
  }
  return vd(a, s, i, n), a.filter((c) => s.has(c)).map((c) => s.get(c)).join(`
`);
}
function wd(e, t, n, r, o, s) {
  if (Mn(t) && n && r) {
    const { target: i, expr: a } = t;
    return {
      name: e,
      value: n.get(i),
      setValue: (c) => {
        const l = P(a, {
          ...r,
          extraScope: { $value: c }
        });
        n.set(i, l);
      },
      isReactive: !0
    };
  }
  return {
    name: e,
    value: o(e) ?? t,
    setValue: (i) => s(e, i),
    isReactive: !1
  };
}
const $d = /([\\`*_{}[\]()#+\-.!|>~<])/g;
function Wn(e) {
  return e.replace($d, "\\$1");
}
function tn(e) {
  return e == null ? "" : Array.isArray(e) ? e.map(tn).join(", ") : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function Sd(e) {
  if (!e.length) return "";
  const t = (s) => Wn(tn(s)).replace(/\n/g, " ") || " ", n = Math.max(0, ...e.map((s) => s.data.length)), r = e.map((s) => s.data.length > 0 && s.data.every((i) => typeof i == "number")), o = [
    `| ${e.map((s) => t(s.label)).join(" | ")} |`,
    `| ${r.map((s) => s ? "---:" : "---").join(" | ")} |`
  ];
  for (let s = 0; s < n; s++)
    o.push(`| ${e.map((i) => t(i.data[s])).join(" | ")} |`);
  return o.join(`
`);
}
const kd = /* @__PURE__ */ new Set(["Button", "Tag", "Input", "Select", "SelectItem"]), En = (e) => {
  const t = e.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}, R = (e) => e == null ? "" : String(e), On = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t;
class Ad {
  constructor(t, n = () => {
  }) {
    this.root = t, this.invalidate = n, this.slots = /* @__PURE__ */ new Map(), this.next = /* @__PURE__ */ new Map(), this.stats = { elements: 0, created: 0, reused: 0, configured: 0 }, this.heroDrawn = !1, this.fields = /* @__PURE__ */ new Map(), this.errors = /* @__PURE__ */ new Map(), this.unknown = [];
  }
  render(t, n) {
    this.env = n, this.next = /* @__PURE__ */ new Map(), this.fields = /* @__PURE__ */ new Map(), this.unknown = [], this.heroDrawn = !1, this.stats = { elements: 0, created: 0, reused: 0, configured: 0 };
    const r = t ? this.children([t], "", "card", void 0) : [];
    return n.pending && n.view?.isStreaming && r.push(this.skeleton()), ct(this.root, r), this.slots = this.next, { ...this.stats, elements: this.next.size };
  }
  /** The element drawn for a statement, for tests and the interaction runner. */
  find(t) {
    for (const n of this.slots.values()) if (n.node?.statementId === t) return n.el;
    return null;
  }
  // ── Slots ──
  slot(t, n, r) {
    const o = this.slots.get(t);
    let s;
    return o && o.kind === n ? (s = o, this.stats.reused++) : (s = { kind: n, ...r() }, this.stats.created++), this.next.set(t, s), s;
  }
  /** A child key that stays the same across frames, unique within this frame. */
  key(t, n, r) {
    const o = G(n) ? n.componentId ?? `${n.typeName}${r}` : `#${r}`;
    let s = `${t}/${o}`;
    for (let i = 2; this.next.has(s); i++) s = `${t}/${o}~${i}`;
    return s;
  }
  // ── Layout ──
  /** Children of a container. In card mode, neighbouring controls share one ha-card. */
  children(t, n, r, o) {
    const s = t.flat(1 / 0).filter((l) => l != null && l !== !1 && l !== ""), i = [];
    let a = null, c = [];
    const u = () => {
      a && ct(a.body, c), a = null, c = [];
    };
    return s.forEach((l, d) => {
      const p = this.key(n, l, d);
      if (r === "card" && G(l) && kd.has(l.typeName)) {
        a || (a = this.slot(`${p}:group`, "group", () => {
          const f = document.createElement("ha-card");
          f.className = "oui-group";
          const h = Q("oui-controls");
          return f.append(h), { el: f, body: h };
        }), i.push(a.el)), c.push(this.node(l, p, "inline", o));
        return;
      }
      u(), i.push(this.node(l, p, r, o));
    }), u(), i;
  }
  node(t, n, r, o) {
    if (!G(t)) return this.text(n, tn(t), "body", r);
    const s = t.props;
    switch (t.typeName) {
      case "Stack":
        return this.container(n, t, s.direction === "row" ? "row" : "column", r, o, s.children);
      case "Card":
        return this.titled(n, t, r, o);
      case "Form":
        return this.form(n, t, r);
      case "Text":
        return this.text(n, R(s.text), s.variant === "heading" ? "heading" : "body", r, t);
      case "Table":
        return this.table(n, t, Co(s.columns), r);
      case "Col":
        return this.table(n, t, Co([t]), r);
      case "Metric":
        return this.metric(n, t, r);
      case "Button":
        return this.button(n, t, o);
      case "Tag":
      case "SelectItem":
        return this.tag(n, t);
      case "Input":
        return this.input(n, t, o);
      case "Select":
        return this.select(n, t, o);
      case "Entity":
        return this.ready(R(s.entity_id), t) ? this.tile(n, t, R(s.entity_id)) : this.placeholder(n);
      case "History": {
        const i = (Array.isArray(s.entity_ids) ? s.entity_ids : []).map(R).filter((a) => this.ready(a, t));
        return i.length ? this.card(n, t, { type: "history-graph", entities: i, hours_to_show: On(s.hours, 24) }) : this.placeholder(n);
      }
      case "Gauge":
        return this.ready(R(s.entity_id), t) ? this.card(n, t, { type: "gauge", entity: R(s.entity_id), min: On(s.min, 0), max: On(s.max, 100), needle: !0 }) : this.placeholder(n);
      default:
        return this.unknown.push(t.typeName), this.card(n, t, { type: "markdown", content: `Unknown component **${Wn(t.typeName)}**` });
    }
  }
  container(t, n, r, o, s, i) {
    const a = this.slot(t, `stack:${o}`, () => {
      const u = Q("");
      return { el: u, body: u };
    });
    a.node = n;
    const c = `oui-stack-${r} ${o}`;
    return a.el.className !== c && (a.el.className = c), ct(a.body, this.children(Array.isArray(i) ? i : [], t, o, s)), a.el;
  }
  /** Card(title, children): a native heading card over its children, like a dashboard section. */
  titled(t, n, r, o) {
    const s = this.slot(t, `titled:${r}`, () => {
      const c = Q(`oui-titled ${r}`), u = Q(`oui-stack-column ${r}`);
      return c.append(u), { el: c, body: u };
    });
    s.node = n;
    const i = this.card(`${t}:heading`, null, { type: "heading", heading: R(n.props.title), heading_style: "title" }), a = this.children(Array.isArray(n.props.children) ? n.props.children : [], t, r, o);
    return ct(s.body, [i, ...a]), s.el;
  }
  /** Form: an ha-card holding its fields. Fields inside write to this form's state. */
  form(t, n, r) {
    const o = this.slot(t, `form:${r}`, () => {
      const i = r === "card" ? document.createElement("ha-card") : Q("");
      i.className = `oui-form ${r}`, i.setAttribute("role", "form");
      const a = Q("oui-stack-column inline");
      return i.append(a), { el: i, body: a };
    });
    o.node = n;
    const s = R(n.props.name);
    return o.el.setAttribute("aria-label", En(s)), ct(o.body, this.children(Array.isArray(n.props.children) ? n.props.children : [], t, "inline", s)), o.el;
  }
  // ── Native cards ──
  card(t, n, r) {
    const o = JSON.stringify(r), s = `card:${String(r.type)}`, i = this.slot(t, s, () => ({ el: this.createCard(r), sig: o }));
    if (n && (i.node = n), i.sig !== o) {
      i.sig = o, this.stats.configured++;
      let a = i.el.localName !== "hui-error-card";
      try {
        a && i.el.setConfig?.(r);
      } catch {
        a = !1;
      }
      if (!a) {
        const c = this.createCard(r);
        i.el.replaceWith(c), i.el = c;
      }
    }
    return i.el.hass = this.env.hass, i.el;
  }
  /** A tile marked data-active while its entity is on, so a theme can light up active tiles. */
  tile(t, n, r) {
    const o = this.card(t, n, zd(r, !this.env.compact)), s = this.env.hass?.states?.[r]?.state;
    return o.toggleAttribute("data-active", Od(s)), o;
  }
  createCard(t) {
    const n = this.env.helpers.createCardElement(t);
    return n.classList.add("oui-card"), n.hass = this.env.hass, n.addEventListener("ll-rebuild", (r) => {
      r.stopPropagation();
      const o = [...this.slots.values()].find((i) => i.el === n);
      if (!o?.sig) return;
      const s = this.createCard(JSON.parse(o.sig));
      n.replaceWith(s), o.el = s;
    }), n;
  }
  /**
   * An entity id is drawn once it is complete: a well-formed id that exists, or any id once its
   * statement has finished (then the native card shows its own "entity not found" warning).
   */
  ready(t, n) {
    return /^[a-z_]+\.[a-z0-9_]+$/.test(t) ? !!this.env.hass?.states?.[t] || !n.partial : !1;
  }
  /** Where a card will land once its entity id has streamed in. */
  placeholder(t) {
    return this.slot(t, "placeholder", () => ({ el: Q("oui-skeleton small") })).el;
  }
  text(t, n, r, o, s) {
    if (o === "card")
      return n.trim() ? r === "heading" ? this.card(t, s ?? null, { type: "heading", heading: n, heading_style: "subtitle" }) : this.card(t, s ?? null, { type: "markdown", content: Wn(n), ...this.env.compact ? { text_only: !0 } : {} }) : this.placeholder(t);
    const i = this.slot(t, `text:${r}`, () => ({ el: Q(`oui-text ${r}`) }));
    return s && (i.node = s), i.el.textContent !== n && (i.el.textContent = n), i.el;
  }
  table(t, n, r, o) {
    if (o === "card") return this.card(t, n, { type: "markdown", content: Sd(r) || " " });
    const s = this.slot(t, "table", () => ({ el: document.createElement("table") }));
    s.node = n;
    const i = JSON.stringify(r);
    if (s.sig !== i) {
      s.sig = i, s.el.className = "oui-table";
      const a = Math.max(0, ...r.map((l) => l.data.length)), c = `<tr>${r.map((l) => `<th>${jo(l.label)}</th>`).join("")}</tr>`, u = Array.from({ length: a }, (l, d) => `<tr>${r.map((p) => `<td>${jo(tn(p.data[d]))}</td>`).join("")}</tr>`).join("");
      s.el.innerHTML = `<thead>${c}</thead><tbody>${u}</tbody>`;
    }
    return s.el;
  }
  /** Metric: a themed element styled like HA's entity card (big value, secondary label). */
  metric(t, n, r) {
    const o = this.slot(t, `metric:${r}`, () => {
      const c = r === "card" ? document.createElement("ha-card") : Q("");
      return c.className = `oui-metric ${r}`, c.append(Q("label"), Q("value")), { el: c };
    });
    o.node = n, o.el.classList.toggle("hero", !!this.env.compact && !this.heroDrawn), this.heroDrawn = !0;
    const [s, i] = Array.from(o.el.children), a = xd(n.props.value);
    return s.textContent !== R(n.props.label) && (s.textContent = R(n.props.label)), i.textContent !== a && (i.textContent = a), o.el;
  }
  // ── Controls (HA elements when the frontend has them, themed fallbacks otherwise) ──
  button(t, n, r) {
    const o = this.slot(t, "button", () => {
      const u = Q("oui-button"), l = Ct("ha-button", "button");
      return l.addEventListener("click", () => {
        this.press(o, "action");
      }), u.append(l), { el: u };
    });
    o.node = n, o.formName = r;
    const s = n.props, i = o.el.firstElementChild;
    i.textContent !== R(s.label) && (i.textContent = R(s.label));
    const a = s.variant === "secondary";
    i.setAttribute("appearance", a ? this.env.compact ? "filled" : "outlined" : "accent"), a && this.env.compact ? i.setAttribute("variant", "neutral") : i.removeAttribute("variant"), i.toggleAttribute("data-secondary", a), i.dataset.statement = n.statementId ?? "", i.disabled = !!this.env.view?.isStreaming;
    let c = o.el.children[1];
    return s.share && !c ? (c = Ct("ha-button", "button"), c.setAttribute("appearance", "plain"), c.addEventListener("click", () => {
      this.press(o, "share");
    }), o.el.append(c)) : !s.share && c && (c.remove(), c = void 0), c && (c.textContent = Td(s.share), c.disabled = i.disabled), o.el;
  }
  async press(t, n) {
    const r = this.env.view, o = t.node;
    if (!r || !o || r.isStreaming) return;
    const s = t.formName;
    if (n === "action" && s !== void 0 && !this.validateForm(s)) return;
    const i = t.el.firstElementChild;
    i.loading = !0;
    try {
      await r.triggerAction(R(o.props.label), s, o.props[n]);
    } finally {
      i.loading = !1;
    }
  }
  tag(t, n) {
    const r = this.slot(t, "tag", () => ({ el: document.createElement("span") }));
    r.node = n;
    const o = n.props, s = n.typeName === "SelectItem" ? R(o.label) : R(o.text);
    return r.el.className = `oui-tag ${n.typeName === "Tag" && R(o.color) || "gray"}`, r.el.textContent !== s && (r.el.textContent = s), r.el;
  }
  field(t, n) {
    const r = this.env.view, o = t.props;
    return wd(
      R(o.name),
      o.value,
      r.store,
      r.evaluationContext,
      (s) => r.getFieldValue(n, s),
      (s, i) => r.setFieldValue(n, void 0, s, i)
    );
  }
  /** A person typed or picked: bound `$variables` take the plain value, form fields record their type. */
  write(t, n, r) {
    const o = this.env.view;
    if (!o || !t.node) return;
    const s = this.field(t.node, t.formName);
    s.isReactive ? s.setValue(r) : o.setFieldValue(t.formName, n, R(t.node.props.name), r), this.errors.get(t.formName ?? "")?.delete(R(t.node.props.name)) && this.invalidate();
  }
  input(t, n, r) {
    const o = this.slot(t, "input", () => {
      const c = Q("oui-field"), u = Ct("ha-input", "input");
      return u.addEventListener("input", () => this.write(o, "input", u.value ?? "")), c.append(u, Q("oui-error")), { el: c };
    });
    o.node = n, o.formName = r;
    const s = n.props, i = o.el.firstElementChild;
    i.dataset.statement = n.statementId ?? "";
    const a = this.env.view ? R(this.field(n, r).value) : R(s.value);
    return i.value !== a && (i.value = a), It(i, "label", En(R(s.name))), It(i, "placeholder", R(s.placeholder) || null), i.disabled = !!this.env.view?.isStreaming, this.register(r, n, () => this.env.view ? this.field(n, r).value : s.value), this.showError(o, r, R(s.name)), o.el;
  }
  select(t, n, r) {
    const o = this.slot(t, "select", () => {
      const l = Q("oui-field"), d = Ct("ha-select", "select"), p = (f) => this.write(o, "select", f);
      return d.addEventListener("selected", (f) => p(R(f.detail?.value))), d.addEventListener("change", () => d.tagName === "SELECT" && p(d.value)), l.append(d, Q("oui-error")), { el: l };
    });
    o.node = n, o.formName = r;
    const s = n.props, i = o.el.firstElementChild;
    i.dataset.statement = n.statementId ?? "";
    const a = (Array.isArray(s.items) ? s.items : []).filter(G).map((l) => ({ value: R(l.props.value), label: R(l.props.label) || R(l.props.value) })), c = JSON.stringify(a);
    o.sig !== c && (o.sig = c, i.tagName === "SELECT" ? i.replaceChildren(Io("", ""), ...a.map((l) => Io(l.label, l.value))) : i.options = a);
    const u = this.env.view ? R(this.field(n, r).value) : R(s.value);
    return i.value !== u && (i.value = u), It(i, "label", En(R(s.name))), i.disabled = !!this.env.view?.isStreaming, this.register(r, n, () => this.env.view ? this.field(n, r).value : s.value), this.showError(o, r, R(s.name)), o.el;
  }
  // ── Validation (spec section 5.4): a form submits only when every field passes ──
  register(t, n, r) {
    if (t === void 0) return;
    const o = this.fields.get(t) ?? [];
    o.push({ name: R(n.props.name), rules: n.props.rules, value: r }), this.fields.set(t, o);
  }
  validateForm(t) {
    const n = /* @__PURE__ */ new Map();
    for (const r of this.fields.get(t) ?? []) {
      if (!r.rules || typeof r.rules != "object") continue;
      const o = Vp(r.value(), Jp(r.rules));
      o && n.set(r.name, o);
    }
    return this.errors.set(t, n), this.invalidate(), n.size === 0;
  }
  showError(t, n, r) {
    const o = this.errors.get(n ?? "")?.get(r) ?? "", s = t.el.firstElementChild, i = t.el.lastElementChild;
    s.toggleAttribute("invalid", !!o), It(s, "hint", o || null), i.textContent !== o && (i.textContent = o);
  }
  skeleton() {
    return this.slot("__skeleton", "skeleton", () => {
      const n = Q("oui-skeleton");
      return n.setAttribute("aria-hidden", "true"), { el: n };
    }).el;
  }
}
const Ed = ["off", "closed", "locked", "idle", "standby", "paused", "unavailable", "unknown", "not_home"];
function Od(e) {
  return e !== void 0 && !Ed.includes(e);
}
function zd(e, t = !0) {
  const n = e.split(".")[0], r = {
    light: "light-brightness",
    climate: "target-temperature",
    cover: "cover-open-close",
    fan: "fan-speed"
  }, o = { type: "tile", entity: e };
  return t && r[n] && (o.features = [{ type: r[n] }], o.features_position = "bottom"), o;
}
function Co(e) {
  return (Array.isArray(e) ? e : []).filter(G).map((t) => ({
    label: R(t.props.label),
    data: Array.isArray(t.props.data) ? t.props.data : []
  }));
}
function Td(e) {
  const t = e?.steps?.[0];
  return t?.type === "open_url" ? "Open" : t?.name === "CopyToClipboard" ? "Copy" : "Share";
}
function xd(e) {
  return typeof e != "number" || !Number.isFinite(e) ? R(e) : e.toLocaleString(void 0, { maximumFractionDigits: Math.abs(e) < 10 ? 2 : 1 });
}
function Q(e) {
  const t = document.createElement("div");
  return e && (t.className = e), t;
}
function Ct(e, t) {
  const n = document.createElement(customElements.get(e) ? e : t);
  return n.classList.add(`oui-${t}`), t === "button" && n.setAttribute("type", "button"), n;
}
function Io(e, t) {
  const n = document.createElement("option");
  return n.value = t, n.textContent = e, n;
}
function It(e, t, n) {
  n === null ? e.removeAttribute(t) : e.getAttribute(t) !== n && e.setAttribute(t, n);
}
function jo(e) {
  return e.replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]);
}
function ct(e, t) {
  for (t.forEach((n, r) => {
    const o = e.children[r];
    o !== n && e.insertBefore(n, o ?? null);
  }); e.children.length > t.length; ) e.lastElementChild.remove();
}
const Cd = Fo`
  .oui-screen,
  .oui-stack-column {
    display: flex;
    flex-direction: column;
    gap: var(--vertical-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row {
    display: flex;
    flex-direction: row;
    gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row.card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  .oui-stack-row.inline {
    flex-wrap: wrap;
    align-items: center;
  }
  .oui-stack-column.inline {
    gap: 12px;
  }
  .oui-titled {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* A tile whose entity is on can take its own card colours from the theme (both optional). */
  .oui-screen {
    --oui-card-background: var(--ha-card-background, var(--card-background-color, #fff));
    --oui-text: var(--primary-text-color);
    --oui-text-2: var(--secondary-text-color);
  }
  .oui-card[data-active] {
    --ha-card-background: var(--openui-active-tile-background, var(--oui-card-background));
    --primary-text-color: var(--openui-active-tile-text-color, var(--oui-text));
    --secondary-text-color: var(--openui-active-tile-secondary-text-color, var(--oui-text-2));
  }

  /* Compact tiles flow in a grid of four, like a phone's home app; anything else takes a full row. */
  .oui-compact .oui-stack-column,
  .oui-compact.oui-screen {
    flex-direction: row;
    flex-wrap: wrap;
    column-gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
  }
  .oui-compact .oui-stack-column > *,
  .oui-compact.oui-screen > * {
    flex: 1 1 100%;
  }
  .oui-compact .oui-stack-column > hui-tile-card,
  .oui-compact.oui-screen > hui-tile-card,
  .oui-compact .oui-stack-row.card > hui-tile-card {
    flex: 0 1 calc((100% - 3 * var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px))) / 4);
  }

  /* Compact: the screen's answer, a large number with its label beside it, no card around it. */
  .oui-compact .oui-metric.hero {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 14px;
    padding: 4px 4px 2px;
  }
  .oui-compact .oui-metric.hero .value {
    order: -1;
    font-size: 64px;
    font-weight: var(--ha-font-weight-bold, 700);
    letter-spacing: -0.03em;
    line-height: 1.05;
    text-decoration: underline;
    text-decoration-color: var(--primary-color);
    text-decoration-thickness: 6px;
    text-underline-offset: 10px;
  }
  .oui-compact .oui-metric.hero .label {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
  }
  /* Compact: a row of only buttons sits on the page, not in a card. */
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button))) {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
  }
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button))) .oui-controls {
    padding: 4px 0;
  }

  /* New cards fade in once, where they land. Nothing above them moves. */
  .oui-screen > *,
  .oui-stack-column > *,
  .oui-stack-row > *,
  .oui-controls > * {
    animation: oui-in var(--ha-animation-duration-normal, 250ms) ease-out;
  }
  @keyframes oui-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
    }
  }

  .oui-group .oui-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
  }
  .oui-form.card {
    padding: 16px;
  }
  .oui-form .oui-field {
    width: 100%;
  }

  .oui-metric.card {
    padding: 12px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .oui-metric.inline {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .oui-metric .label {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.4;
  }
  .oui-metric .value {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-4xl, 28px);
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }
  .oui-metric.inline .value {
    font-size: var(--ha-font-size-2xl, 22px);
  }

  .oui-text {
    color: var(--primary-text-color);
    line-height: 1.5;
    font-size: var(--ha-font-size-m, 14px);
    white-space: pre-wrap;
  }
  .oui-text.heading {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .oui-tag {
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 10px;
    border-radius: 12px;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #9e9e9e) 22%, transparent);
  }
  .oui-tag.green {
      background: var(--success-color);
    }
    .oui-tag.red {
      background: var(--error-color);
    }
  }
  .oui-tag.green {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }
  .oui-tag.red {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
  }

  @container style(--openui-header: large) {
    .oui-tag,
    .oui-tag.green,
    .oui-tag.red {
      color: #fff;
    }
    .oui-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }
  .oui-table th {
    text-align: start;
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-table th,
  .oui-table td {
    padding: 6px 8px;
    border-bottom: 1px solid var(--divider-color);
  }

  .oui-button {
    display: inline-flex;
    gap: 4px;
  }
  .oui-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  /* Fields share a row; in a column they keep their own height. */
  .oui-stack-row > .oui-field,
  .oui-controls > .oui-field {
    flex: 1 1 200px;
  }
  .oui-field > ha-input,
  .oui-field > ha-select {
    width: 100%;
  }
  .oui-error {
    color: var(--error-color);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-error:empty,
  .oui-field > ha-input + .oui-error,
  .oui-field > ha-select + .oui-error {
    display: none;
  }

  /* Themed fallbacks, used only when the frontend has not defined its own element. */
  button.oui-button {
    font: inherit;
    font-weight: var(--ha-font-weight-medium, 500);
    height: 40px;
    padding: 0 16px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  button.oui-button[data-secondary],
  button.oui-button[appearance="plain"] {
    background: transparent;
    color: var(--primary-color);
    box-shadow: inset 0 0 0 1px var(--divider-color);
  }
  button.oui-button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  input.oui-input,
  select.oui-select {
    font: inherit;
    height: 48px;
    padding: 0 12px;
    border: none;
    border-bottom: 1px solid var(--secondary-text-color);
    border-radius: 4px 4px 0 0;
    background: var(--input-fill-color, var(--secondary-background-color));
    color: var(--primary-text-color);
  }
  input.oui-input[invalid],
  select.oui-select[invalid] {
    border-bottom-color: var(--error-color);
  }

  .oui-skeleton {
    height: 72px;
    border-radius: var(--ha-card-border-radius, 12px);
    background: linear-gradient(
      90deg,
      var(--card-background-color, #fff) 0%,
      var(--secondary-background-color, #eee) 50%,
      var(--card-background-color, #fff) 100%
    );
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
    opacity: 0.7;
  }
  .oui-skeleton.small {
    height: 56px;
  }
  @keyframes oui-shimmer {
    from {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }
`;
function Id({ bundleBlocked: e, queryManager: t, evaluationContext: n, store: r, actions: o, getFormPayload: s, onAction: i, getParseResult: a }) {
  return async (c, u, l) => {
    if (e) return;
    const d = i();
    if (l && !("steps" in l)) {
      const f = s(u), h = l.type || "continue_conversation";
      if (o && Object.prototype.hasOwnProperty.call(o, h)) return;
      const b = { ...l.params || {} };
      l.url && (b.url = l.url), l.context && (b.context = l.context), d?.({
        type: h,
        params: b,
        humanFriendlyMessage: c,
        formState: f,
        formName: u
      });
      return;
    }
    const p = l;
    if (p?.steps) {
      for (const f of p.steps) switch (f.type) {
        case ge.Run:
          if (f.refType === "mutation") {
            const h = a()?.mutationStatements?.find((g) => g.statementId === f.statementId), b = h?.argsAST ? P(h.argsAST, n) : {};
            if (!await t.fireMutation(f.statementId, b)) return;
          } else t.invalidate([f.statementId]);
          break;
        case ge.ToAssistant:
          d?.({
            type: "continue_conversation",
            params: f.context !== void 0 ? { context: f.context } : {},
            humanFriendlyMessage: f.message,
            formState: s(u),
            formName: u
          });
          break;
        case ge.OpenUrl:
          d?.({
            type: "open_url",
            params: { url: f.url },
            humanFriendlyMessage: "",
            formState: s(u),
            formName: u
          });
          break;
        case "custom_action":
          d?.({
            type: f.name,
            params: f.params,
            humanFriendlyMessage: "",
            formState: s(u),
            formName: u
          });
          break;
        case ge.Set: {
          if (!f.valueAST) {
            console.warn(`[openui] Set action for ${f.target} has no valueAST — skipping`);
            break;
          }
          const h = P(f.valueAST, n);
          r.set(f.target, h);
          break;
        }
        case ge.Reset: {
          const h = a()?.stateDeclarations ?? {};
          for (const b of f.targets) r.set(b, h[b] ?? null, { pristine: !0 });
          break;
        }
      }
      return;
    }
    d?.({
      type: "continue_conversation",
      params: {},
      humanFriendlyMessage: c,
      formState: s(u),
      formName: u
    });
  };
}
function jd({ component: e, error: t }) {
  return {
    source: "runtime",
    code: "render-error",
    component: e,
    message: `Component ${e} render failed: ${t instanceof Error ? t.message : String(t)}`
  };
}
const Rd = "https://www.openui.com/docs/openui-lang/reliability";
function Nd(e) {
  const t = e.map((n) => `  - ${n.source}/${n.code}: ${n.message}`);
  return [
    `[openui] Rendered with ${e.length} error${e.length === 1 ? "" : "s"}:`,
    ...t,
    `See ${Rd} for how to fix and prevent these errors.`
  ].join(`
`);
}
function Pd() {
  let e = "";
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  return {
    report(o, s) {
      if (o.isStreaming) {
        e !== "" && (e = "", s?.([]));
        return;
      }
      const i = [], { parseError: a, result: c, library: u, response: l } = o;
      a && i.push(a), l && !c?.meta.statementCount && !a && i.push({
        source: "parser",
        code: "parse-failed",
        message: "Response could not be parsed as valid openui-lang",
        hint: `The entire response must be valid openui-lang code starting with root = ${u.root ?? "Root"}(...)`
      }), c?.meta.errors.length && i.push(...Mp(c.meta.errors, u.toJSONSchema(), Object.keys(u.components))), i.push(...o.runtimeErrors);
      for (const [p, f] of t) (o.settled || !r.has(p)) && i.push(f);
      o.settled && r.clear(), i.push(...o.queryErrors ?? []);
      const d = JSON.stringify(i);
      d !== e && (e = d, s ? s(i) : i.length > 0 && console.error(Nd(i)));
    },
    setRenderError(o, s, i) {
      if (!s)
        return n.delete(o), r.delete(o), t.delete(o);
      if (i)
        return n.add(o), r.delete(o), t.delete(o);
      n.delete(o) && r.add(o);
      const a = jd(s);
      return t.get(o)?.message === a.message ? !1 : (t.set(o, a), !0);
    },
    clearRenderErrors() {
      t.clear(), n.clear(), r.clear();
    }
  };
}
function Md(e, t) {
  return Object.fromEntries(Object.entries(e.functions ?? {}).flatMap(([n, r]) => {
    const o = t?.[n]?.fn;
    return o ? [[n, {
      ...r,
      fn: o
    }]] : [];
  }));
}
function $i(e, t) {
  if (!e || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function ae() {
  let e = null, t;
  return (n, r) => ($i(e, n) || (t = r(), e = n), t);
}
function Oe() {
  let e = null;
  return (t, n) => {
    $i(e, t) || (e = t, n());
  };
}
const Zd = "]]>openui:scripts", Dd = /^\]\]>openui:content(?:\?.*)?\r?$(\n?)/m, Fd = /^\]\]>openui:scripts(?=\?|\r?$)/gm;
function Ro(e) {
  if (!e.includes("]]>")) return -1;
  let t = "", n = !1;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    if (t)
      n ? n = !1 : o === "\\" ? n = !0 : o === t && (t = "");
    else if (o === "#" || o === "/" && e[r + 1] === "/") {
      const s = e.indexOf(`
`, r);
      if (s < 0) return -1;
      r = s;
    } else if (o === '"' || o === "'") t = o;
    else if (e.startsWith("]]>", r)) return r;
  }
  return -1;
}
function Ud(e, t) {
  try {
    const { count: n } = JSON.parse(e), r = JSON.parse(t);
    if (!Array.isArray(r) || !Number.isSafeInteger(n) || n !== r.length) return null;
    const o = /* @__PURE__ */ new Set();
    for (const s of r) {
      if (!s || typeof s.name != "string" || !s.name || typeof s.code != "string" || o.has(s.name)) return null;
      o.add(s.name);
    }
    return {
      names: o,
      revision: JSON.stringify(r.map((s) => ({
        name: s.name,
        code: s.code
      })).sort((s, i) => s.name.localeCompare(i.name)))
    };
  } catch {
    return null;
  }
}
function Ld(e, t) {
  const n = e ?? "", r = Dd.exec(n), o = !!r && (!t || r[1] === `
`), { content: s, end: i } = Hf(n.replace(Fd, "$& "), { streaming: t });
  let a = s, c = !1, u = null;
  const l = Ro(a);
  if (l >= 0 && a.startsWith(Zd, l)) {
    c = !0;
    const p = a.indexOf(`
`, l);
    let f = a.length;
    if (p >= 0) {
      const g = Ro(a.slice(p + 1));
      g >= 0 && (f = p + 1 + g), u = Ud(a.slice(l + 17, p), a.slice(p + 1, f));
    }
    const h = l > 0 ? a.slice(0, l).replace(/\r?\n$/, "") : "", b = a.slice(f);
    a = b ? `${h}
${b}` : h;
  }
  if (!o && !c && !i) return {
    program: a,
    scripts: /* @__PURE__ */ new Set(),
    complete: !0,
    isBundle: !1,
    error: void 0
  };
  const d = c && !u ? "Invalid scripts bundle" : void 0;
  return {
    program: a,
    scripts: u?.names ?? /* @__PURE__ */ new Set(),
    complete: !d && (i || !t || !o),
    isBundle: !0,
    error: t ? void 0 : d,
    ...u?.names.size ? { scriptRevision: u.revision } : {}
  };
}
function Hn(e) {
  return e && typeof e == "object" && !Array.isArray(e) && "value" in e ? e.value : e;
}
function qd(e, t) {
  return {
    getFieldValue(n, r) {
      if (!n) return Hn(e.get(r));
      const o = e.get(n);
      if (!(!o || typeof o != "object" || Array.isArray(o)))
        return Hn(o[r]);
    },
    setFieldValue(n, r, o, s, i = !0) {
      const a = {
        value: s,
        componentType: r
      };
      if (!n) e.set(o, a);
      else {
        const c = e.get(n), u = c && typeof c == "object" && !Array.isArray(c) ? c : {};
        e.set(n, {
          ...u,
          [o]: a
        });
      }
      i && t()?.(e.getSnapshot());
    },
    getFormPayload(n) {
      if (n) {
        const r = e.get(n);
        if (r && typeof r == "object" && !Array.isArray(r)) return { [n]: r };
      }
      return e.getSnapshot();
    }
  };
}
function Bd(e, t) {
  return ({ formName: n, componentType: r, name: o, existingValue: s, defaultValue: i, shouldTriggerSaveCallback: a = !1 }) => {
    !e && s === void 0 && i !== void 0 && t(n, r, o, i, a);
  };
}
function Vd() {
  let e = !1, t = /* @__PURE__ */ Symbol(), n = null;
  return {
    initialize(r, o, s) {
      if (!o && !s) return;
      const i = `${JSON.stringify(o)}::${JSON.stringify(s)}`;
      if (t === i) return;
      t = i, e = !0;
      const a = {};
      if (s) for (const [c, u] of Object.entries(s)) c.startsWith("$") ? a[c] = u : r.set(c, u);
      r.initialize(o ?? {}, a), e = !1;
    },
    listen(r, o) {
      return n = r.getSnapshot(), r.subscribe(() => {
        const s = r.getSnapshot();
        e || s === n || (n = null, o()?.(s));
      });
    }
  };
}
function Jd(e) {
  return { async callTool(t, n) {
    const r = e();
    if (r == null) throw new Error("[openui] toolProvider is null");
    if (typeof r.callTool == "function") return Dp(await r.callTool({
      name: t,
      arguments: n
    }));
    const o = r, s = o[t];
    if (!s) throw new Jn(t, Object.keys(o));
    return s(n);
  } };
}
function Wd(e, t, n) {
  let r = t.error ? {
    source: "parser",
    code: "parse-failed",
    message: t.error
  } : null;
  if (!t.program) return {
    result: null,
    parseError: r
  };
  try {
    return {
      result: e.set(t.program, !n),
      parseError: r
    };
  } catch (o) {
    return r = {
      source: "parser",
      code: "parse-exception",
      message: `Parser crashed: ${o instanceof Error ? o.message : String(o)}`,
      hint: "The response may contain syntax the parser cannot handle"
    }, {
      result: null,
      parseError: r
    };
  }
}
const No = (e) => e.__openui_errors.filter((t) => t.source === "query");
function Hd(e) {
  const { library: t } = e, n = () => e.callbacks?.() ?? {}, r = () => n().onStateUpdate, o = t.toJSONSchema(), s = Np(o, t.root), i = Md(o, t.functions), a = qp(), c = qd(a, r), u = Jd(() => e.toolProvider?.()), l = Vd(), d = Pd();
  let p = {
    revision: null,
    names: /* @__PURE__ */ new Set()
  }, f = [], h = null, b = null, g = null;
  const A = {
    bundle: ae(),
    parsed: ae(),
    queryManager: ae(),
    context: ae(),
    scriptDeps: ae(),
    trigger: ae(),
    applyDefault: ae(),
    view: ae(),
    evaluated: ae(),
    queryErrors: ae(),
    tree: ae(),
    out: ae()
  };
  function x(v) {
    const { result: $ } = v;
    if (!$?.root && !$?.rootExpression) return {
      root: $?.root ?? null,
      result: $,
      runtimeErrors: f
    };
    const z = [], N = {
      ctx: v.view.evaluationContext,
      library: t,
      store: a,
      errors: z
    };
    try {
      const D = Zp($, N);
      return f = z, {
        root: D,
        result: {
          ...$,
          root: D
        },
        runtimeErrors: f
      };
    } catch (D) {
      const fe = D instanceof Error ? D.message : String(D);
      return z.push({
        source: "runtime",
        code: "runtime-error",
        message: `Prop evaluation failed: ${fe}`
      }), f = z, {
        root: $.root,
        result: $,
        runtimeErrors: f
      };
    }
  }
  let T = null;
  function S(v) {
    const { queryManager: $, evaluationContext: z } = v.view, N = $.getSnapshot();
    T = {
      store: a.getSnapshot(),
      queries: N
    };
    const D = A.evaluated([
      v.result,
      z,
      a.getSnapshot(),
      N
    ], () => x(v)), fe = N.__openui_loading.length > 0 || v.inputStreaming && v.bundleBlocked && (v.result?.queryStatements.length ?? 0) > 0, st = A.queryErrors([N], () => No(N));
    return {
      evaluated: D,
      tree: A.tree([
        D,
        fe,
        st
      ], () => ({
        root: D.root,
        isQueryLoading: fe,
        queryErrors: st
      })),
      snapshot: N
    };
  }
  function _(v, $) {
    const z = A.bundle([v, $], () => Ld(v, $)), N = $ || !z.complete || !!z.error, D = z.isBundle && N;
    N || (p = {
      revision: "scriptRevision" in z ? z.scriptRevision ?? null : null,
      names: z.scripts
    });
    const fe = p, st = A.parsed([
      z.program,
      z.error,
      $
    ], () => Wd(s, z, $)), Ar = e.toolProvider?.() != null ? u : null, Ze = A.queryManager([Ar], () => Lp(Ar)), mn = A.context([Ze], () => ({
      getState: (De) => Hn(a.get(De)),
      resolveRef: (De) => {
        const kt = Ze.getMutationResult(De);
        return kt || Ze.getResult(De);
      },
      functions: i,
      actions: o.actions
    })), Oi = A.scriptDeps([fe.revision, fe.names], () => {
      const { revision: De, names: kt } = fe;
      return (Ii) => kt.has(Ii) ? { __openuiScriptRevision: De } : void 0;
    }), zi = A.trigger([
      D,
      Ze,
      mn
    ], () => Id({
      bundleBlocked: D,
      queryManager: Ze,
      evaluationContext: mn,
      store: a,
      actions: o.actions,
      getFormPayload: c.getFormPayload,
      onAction: () => n().onAction,
      getParseResult: () => h?.result ?? null
    })), Ti = A.applyDefault([N], () => Bd(N, c.setFieldValue)), Er = {
      isStreaming: N,
      store: a,
      queryManager: Ze,
      evaluationContext: mn,
      triggerAction: zi,
      getFieldValue: c.getFieldValue,
      setFieldValue: c.setFieldValue,
      applyDefault: Ti
    }, Or = {
      view: A.view(Object.values(Er), () => Er),
      program: z.program,
      result: st.result,
      parseError: st.parseError,
      inputStreaming: $,
      bundleBlocked: D,
      scriptDeps: Oi,
      initialState: e.initialState?.()
    }, { evaluated: xi, tree: zr, snapshot: Ci } = S(Or), gn = {
      ...Or,
      evaluated: xi,
      querySnapshot: Ci
    };
    return h = gn, b = A.out([zr, ...Object.values(gn)], () => ({
      view: gn.view,
      tree: zr
    })), b;
  }
  let C = !1;
  const q = /* @__PURE__ */ new Set(), de = () => {
    for (const v of [...q]) v();
  };
  let le = null, ot = null, Ne = null;
  const he = {
    initState: Oe(),
    syncQueries: Oe(),
    syncMutations: Oe(),
    errors: Oe(),
    parseResult: Oe()
  };
  function pn(v) {
    if (le?.queryManager === v) return;
    le?.release(), v.activate();
    const $ = v.subscribe(de);
    le = {
      queryManager: v,
      release: () => {
        $(), v.dispose();
      }
    };
  }
  const $t = (v) => n().onParseResult?.(v.result);
  function St() {
    const v = h;
    if (!(!C || !v))
      try {
        dn(v);
      } finally {
        C && !Ne && (Ne = l.listen(a, r));
      }
  }
  function dn(v) {
    const { view: $, result: z } = v;
    pn($.queryManager), he.initState([z?.stateDeclarations, v.initialState], () => l.initialize(a, z?.stateDeclarations, v.initialState)), he.syncQueries([
      $.isStreaming,
      z?.queryStatements,
      $.queryManager,
      $.evaluationContext,
      v.scriptDeps,
      a.getSnapshot()
    ], () => {
      $.isStreaming || $.queryManager.evaluateStatements(z?.queryStatements ?? [], $.evaluationContext, { extraDeps: v.scriptDeps });
    }), he.syncMutations([
      $.isStreaming,
      z?.mutationStatements,
      $.evaluationContext,
      $.queryManager
    ], () => {
      if ($.isStreaming) return;
      const N = (z?.mutationStatements ?? []).map((D) => ({
        statementId: D.statementId,
        toolName: D.toolAST ? P(D.toolAST, $.evaluationContext) : ""
      }));
      $.queryManager.registerMutations(N);
    }), Me = v, g = b, he.errors([
      v.inputStreaming,
      v.program,
      z,
      v.evaluated.result,
      v.querySnapshot
    ], () => Pe(v)), O && (O = !1, Pe(v)), he.parseResult([z], () => $t(v));
  }
  function hn(v) {
    const $ = v.querySnapshot, z = v.view.queryManager.getSnapshot();
    return z === $ ? !1 : (v.result?.queryStatements ?? []).some(({ statementId: N }) => !(N in $) && N in z);
  }
  function Pe(v) {
    d.report({
      response: v.program,
      isStreaming: v.inputStreaming,
      result: v.result,
      library: t,
      parseError: v.parseError,
      runtimeErrors: v.evaluated.runtimeErrors,
      queryErrors: v.querySnapshot.__openui_errors,
      settled: !hn(v)
    }, n().onError);
  }
  let Me = null, w = !1, O = !1;
  function y() {
    !C || w || (w = !0, queueMicrotask(() => {
      w = !1, !(!C || !Me) && (b !== g ? O = !0 : Pe(Me));
    }));
  }
  function k() {
    C || (C = !0, ot = a.subscribe(de), h && T && (T.store !== a.getSnapshot() || T.queries !== h.view.queryManager.getSnapshot()) && de(), St());
  }
  function W() {
    C && (C = !1, le?.release(), le = null, he.syncQueries = Oe(), he.syncMutations = Oe(), Ne?.(), Ne = null, ot?.(), ot = null, Me = null, g = null, O = !1, d.clearRenderErrors());
  }
  return {
    render: _,
    mount: k,
    commit: St,
    unmount: W,
    subscribe(v) {
      return q.add(v), () => {
        q.delete(v);
      };
    },
    retry() {
      if (!h || h.bundleBlocked) return;
      const { queryManager: v } = h.view;
      v.invalidate(No(v.getSnapshot()).map(($) => $.statementId));
    },
    getParseResult: () => h?.result ?? null,
    setRenderError(v, $) {
      d.setRenderError(v, $, !!h?.inputStreaming) && y();
    },
    reportOnServer() {
      h && ($t(h), Pe(h));
    }
  };
}
const rt = Xe(ye()), te = null, Kd = ne({
  name: "Upper",
  description: "The text in upper case",
  params: j({ text: M() }),
  returns: M(),
  fn: ({ text: e }) => String(e ?? "").toUpperCase()
}), Si = Ue({
  name: "CopyToClipboard",
  description: "Copies text to the clipboard",
  params: j({ text: M() })
}), Qd = ee({
  name: "Stack",
  description: "Lays out children in a column or a row",
  props: j({ children: rt, direction: je(["row", "column"]).optional() }),
  component: te
}), Gd = ee({
  name: "Card",
  description: "A titled container",
  props: j({ title: M(), children: rt.optional() }),
  component: te
}), Yd = ee({
  name: "Text",
  description: "A run of text",
  props: j({ text: M(), variant: je(["body", "heading"]).optional() }),
  component: te
}), Xd = ee({
  name: "Tag",
  description: "A small colored label",
  props: j({ text: M(), color: je(["gray", "green", "red"]).optional() }),
  component: te
}), eh = ee({
  name: "Metric",
  description: "A labeled number",
  props: j({ label: M(), value: ie() }),
  component: te
}), th = ee({
  name: "Button",
  description: "A clickable button",
  props: j({
    label: M(),
    action: Lf().optional(),
    variant: je(["primary", "secondary"]).optional(),
    share: cn([Si.ref, gt.OpenUrl.ref]).optional()
  }),
  component: te
}), nh = ee({
  name: "Form",
  description: "Groups its inputs under a form name",
  props: j({ name: M(), children: rt }),
  component: te
}), rh = ee({
  name: "Input",
  description: "A text field",
  props: j({
    name: M(),
    placeholder: M().optional(),
    value: Ls(M().optional()),
    rules: uf({}).optional()
  }),
  component: te
}), oh = ee({
  name: "Select",
  description: "A dropdown",
  props: j({ name: M(), items: rt, value: Ls(M().optional()) }),
  component: te
}), sh = ee({
  name: "SelectItem",
  description: "One option of a Select",
  props: j({ value: M(), label: M() }),
  component: te
}), ih = ee({
  name: "Table",
  description: "A table built from columns",
  props: j({ columns: rt }),
  component: te
}), ah = ee({
  name: "Col",
  description: "One table column: a header and its cell values",
  props: j({ label: M(), data: rt.optional() }),
  component: te
}), ch = ee({
  name: "Entity",
  description: "A Home Assistant entity as a tile card: name, state, and a tap to toggle or open it",
  props: j({ entity_id: M() }),
  component: te
}), uh = ee({
  name: "History",
  description: "A history graph of one or more entities over the last hours (default 24)",
  props: j({ entity_ids: Xe(M()), hours: ie().optional() }),
  component: te
}), lh = ee({
  name: "Gauge",
  description: "A gauge card for one numeric entity, between min and max (default 0 and 100)",
  props: j({ entity_id: M(), min: ie().optional(), max: ie().optional() }),
  component: te
}), fh = [Qd, Gd, Yd, Xd, eh, th, nh, rh, oh, sh, ih, ah], ph = [ch, uh, lh], dh = wi({
  components: [...fh, ...ph],
  componentGroups: [
    { name: "Layout", components: ["Stack", "Card", "Form"] },
    { name: "Content", components: ["Text", "Tag", "Metric", "Table", "Col"] },
    { name: "Controls", components: ["Button", "Input", "Select", "SelectItem"] },
    {
      name: "Home Assistant",
      components: ["Entity", "History", "Gauge"],
      notes: [
        "Use these for real entities: they render Home Assistant's own tile, history-graph and gauge cards and update live.",
        "Only use entity ids from the context you were given."
      ]
    }
  ],
  functions: [Kd],
  actions: [Si],
  root: "Stack",
  id: "openui-home-assistant"
});
class zn {
  constructor(t = {}) {
    this.mounted = !1, this.disposed = !1, this.errors = [], this.runtime = Hd({
      library: t.library ?? dh,
      toolProvider: () => t.tools?.() ?? null,
      initialState: () => t.initialState?.(),
      callbacks: () => ({
        onAction: t.onAction,
        onError: (n) => {
          this.errors = n, t.onError?.(n);
        }
      })
    }), this.stop = this.runtime.subscribe(() => {
      this.disposed || t.onChange?.();
    });
  }
  /** Render the response so far. `streaming` false ends the stream: queries run, the tail finalizes. */
  frame(t, n) {
    this.runtime.render(t, n), this.mounted ? this.runtime.commit() : (this.mounted = !0, this.runtime.mount());
    const { view: r, tree: o } = this.runtime.render(t, n);
    return { view: r, root: o.root, result: this.runtime.getParseResult() };
  }
  /** Query statements reading the given tools, so a state change can refetch only those. */
  queriesUsing(t, n) {
    return (this.runtime.getParseResult()?.queryStatements ?? []).filter((o) => o.toolAST && t.has(String(P(o.toolAST, n.evaluationContext)))).map((o) => o.statementId);
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.stop(), this.runtime.unmount());
  }
}
const fn = ["light", "switch", "climate", "cover", "fan", "scene", "script", "media_player", "input_*"], hh = /* @__PURE__ */ new Set(["get_states", "get_entity", "get_areas"]);
function ki(e, t) {
  return t.some((n) => n.endsWith("*") ? e.startsWith(n.slice(0, -1)) : e === n);
}
function Ai(e, t) {
  const n = e.entities?.[t];
  return n ? n.area_id ?? (n.device_id ? e.devices?.[n.device_id]?.area_id ?? null : null) : null;
}
function Kn(e, t) {
  const n = Ai(e, t.entity_id);
  return {
    entity_id: t.entity_id,
    name: String(t.attributes.friendly_name ?? t.entity_id),
    state: t.state,
    domain: t.entity_id.split(".")[0],
    area: n ? e.areas?.[n]?.name ?? n : "",
    unit: String(t.attributes.unit_of_measurement ?? "")
  };
}
const Po = (e) => (Array.isArray(e) ? e : typeof e == "string" ? [e] : []).map(String).filter(Boolean);
function Mo(e, t = {}) {
  const n = () => {
    const r = e();
    if (!r) throw new Error("Home Assistant is not connected yet.");
    return r;
  };
  return {
    async get_states(r) {
      const o = n(), s = Po(r.domain ?? r.domains).flatMap((u) => u.split(",")).map((u) => u.trim()).filter(Boolean), i = r.area ? String(r.area).toLowerCase() : "", a = r.state != null && r.state !== "" ? String(r.state) : "", c = Object.values(o.states).filter((u) => !s.length || s.includes(u.entity_id.split(".")[0])).filter((u) => !a || u.state === a).filter((u) => !o.entities?.[u.entity_id]?.hidden).map((u) => Kn(o, u)).filter((u) => i ? (Ai(o, u.entity_id) ?? "").toLowerCase() === i || u.area.toLowerCase() === i : !0).sort((u, l) => u.entity_id.localeCompare(l.entity_id));
      return { rows: c, count: c.length };
    },
    async get_entity(r) {
      const o = n(), s = o.states[String(r.entity_id ?? "")];
      if (!s) throw new Error(`Unknown entity ${String(r.entity_id)}.`);
      return { ...Kn(o, s), attributes: s.attributes };
    },
    async get_areas() {
      return { rows: Object.values(n().areas ?? {}).map((o) => ({ area_id: o.area_id, name: o.name })).sort((o, s) => o.name.localeCompare(s.name)) };
    },
    async get_history(r) {
      const o = n(), s = Po(r.entity_ids ?? r.entity_id), i = Math.min(Math.max(Number(r.hours) || 24, 1), 744), a = ["5minute", "hour", "day", "week", "month"].includes(String(r.period)) ? String(r.period) : "hour", c = /* @__PURE__ */ new Date(), u = new Date(c.getTime() - i * 36e5), l = mh[a], d = await o.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(u.getTime() - l).toISOString(),
        end_time: c.toISOString(),
        statistic_ids: s,
        period: a,
        types: ["mean", "min", "max", "sum"]
      }) ?? {}, p = {};
      for (const [g, A] of Object.entries(d)) p[g] = gh(A ?? []).filter((x) => Qn(x.start) + l > u.getTime());
      const f = s.filter((g) => !p?.[g]?.length);
      if (f.length) {
        const g = await o.callWS({
          type: "history/history_during_period",
          start_time: u.toISOString(),
          end_time: c.toISOString(),
          entity_ids: f,
          minimal_response: !0,
          no_attributes: !0
        });
        for (const A of f) p[A] = yh(g?.[A] ?? []);
      }
      const h = [], b = [];
      for (const g of s) {
        const A = p?.[g] ?? [], x = o.states[g], T = A.map((_) => _.mean).filter((_) => typeof _ == "number"), S = A.map((_) => _.max ?? _.mean).filter((_) => typeof _ == "number");
        for (const _ of A)
          h.push({ entity_id: g, start: new Date(_.start).toISOString(), day: bh(new Date(_.start)), mean: _.mean ?? null, min: _.min ?? null, max: _.max ?? null, change: _.change == null ? null : lt(_.change) });
        b.push({
          entity_id: g,
          name: String(x?.attributes.friendly_name ?? g),
          change: lt(A.reduce((_, C) => _ + (C.change ?? 0), 0)),
          mean: T.length ? lt(T.reduce((_, C) => _ + C, 0) / T.length) : null,
          max: S.length ? lt(Math.max(...S)) : null,
          unit: String(x?.attributes.unit_of_measurement ?? "")
        });
      }
      return { rows: h, totals: b };
    },
    async call_service(r) {
      const o = String(r.domain ?? ""), s = String(r.service ?? ""), i = t.allowedDomains ?? fn;
      if (!ki(o, i))
        throw new Error(`This card may not call ${o}.${s}. Allowed domains: ${i.join(", ")}.`);
      const a = r.data && typeof r.data == "object" ? r.data : {};
      try {
        await n().callService(o, s, a);
      } catch (c) {
        const u = c?.message ?? String(c);
        throw t.onServiceCall?.({ domain: o, service: s, data: a, error: u }), new Error(`${o}.${s} failed: ${u}`);
      }
      return t.onServiceCall?.({ domain: o, service: s, data: a }), { ok: !0 };
    }
  };
}
const mh = { "5minute": 3e5, hour: 36e5, day: 864e5, week: 7 * 864e5, month: 31 * 864e5 }, Qn = (e) => typeof e == "number" ? e : Date.parse(e);
function gh(e) {
  const t = [...e].sort((n, r) => Qn(n.start) - Qn(r.start));
  return t.map((n, r) => {
    const o = t[r - 1]?.sum;
    return { ...n, change: typeof n.sum == "number" && typeof o == "number" ? n.sum - o : null };
  });
}
function yh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const { s: n, lu: r } of e) {
    const o = Number(n);
    if (n === "" || !Number.isFinite(o)) continue;
    const s = Math.floor(r / 3600) * 36e5;
    t.set(s, [...t.get(s) ?? [], o]);
  }
  return [...t].sort(([n], [r]) => n - r).map(([n, r]) => ({
    start: n,
    mean: lt(r.reduce((o, s) => o + s, 0) / r.length),
    min: Math.min(...r),
    max: Math.max(...r),
    change: null
  }));
}
function bh(e) {
  const t = (r) => String(r).padStart(2, "0"), n = e.toLocaleDateString("en", { weekday: "short" });
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())} ${n}`;
}
const lt = (e) => Math.round(e * 100) / 100, vh = ["sensor", "binary_sensor", "weather", "person", "sun"], _h = ["update.", "device_tracker.", "event.", "button.", "image.", "tts.", "stt.", "conversation.", "zone."];
function wh(e, t, n = 12e3) {
  const r = Object.values(e.areas ?? {}).map((u) => `${u.area_id}=${u.name}`), o = (u) => ki(u, t) ? 0 : vh.includes(u) ? 1 : 2, s = Object.values(e.states).filter((u) => !_h.some((l) => u.entity_id.startsWith(l))).filter((u) => !e.entities?.[u.entity_id]?.hidden).map((u) => Kn(e, u)).sort((u, l) => o(u.domain) - o(l.domain) || u.entity_id.localeCompare(l.entity_id)), i = [
    `areas: ${r.join(", ") || "none"}`,
    `services this card may call: domains ${t.join(", ")}`,
    "entities (entity_id | name | state | area):"
  ];
  let a = i.join(`
`).length, c = 0;
  for (const u of s) {
    const l = `${u.entity_id} | ${u.name} | ${u.state}${u.unit ? ` ${u.unit}` : ""} | ${u.area}`;
    if (a + l.length + 1 > n) {
      c++;
      continue;
    }
    i.push(l), a += l.length + 1;
  }
  return c && i.push(`(${c} more entities not listed; get_states returns them)`), i.join(`
`);
}
const $h = "evening", Sh = "Evening mode", kh = "set up evening mode for the living room", Ah = "qwen3-next-80b-instruct", Eh = [[645, "```"], [0, "op"], [0, "enu"], [1, "i"], [6, `
`], [5, "root"], [6, " ="], [3, " Stack"], [6, "(["], [6, "answer"], [5, ","], [4, " note"], [7, ","], [4, " lights"], [5, ","], [5, " climate"], [4, ","], [5, " curtains"], [5, ","], [5, " fan"], [5, ","], [7, " actions"], [5, `])

`], [3, "answer"], [5, " ="], [9, " Metric"], [2, '("'], [5, "lights"], [4, " on"], [6, " in"], [4, " the"], [5, " living"], [7, " room"], [4, '",'], [5, " @"], [8, "Count"], [2, "(@"], [6, "Filter"], [11, "(l"], [3, "iving"], [0, "Room"], [4, "Lights"], [8, ".rows"], [1, ","], [5, ' "'], [5, "state"], [5, '",'], [8, ' "=='], [2, '",'], [6, ' "'], [5, "on"], [5, `")))
`], [7, "note"], [3, " ="], [5, " Text"], [5, '("'], [5, "Dim"], [7, " the"], [3, " lights"], [9, " to"], [1, " a"], [6, " warm"], [7, " "], [2, "3"], [5, "0"], [6, "%"], [11, " and"], [2, " close"], [2, " the"], [7, " curtains"], [3, " for"], [6, " a"], [8, " cozy"], [1, " evening"], [10, `.")

`], [0, "living"], [5, "Room"], [11, "Lights"], [0, " ="], [4, " Query"], [4, '("'], [8, "get"], [5, "_states"], [2, '",'], [6, " {"], [5, " domain"], [3, ":"], [5, ' ["'], [5, "light"], [7, '",'], [3, ' "'], [4, "switch"], [6, '"],'], [5, " area"], [5, ":"], [5, ' "'], [5, "living"], [15, "_room"], [0, '"'], [2, " },"], [3, " {"], [5, " rows"], [5, ":"], [5, " []"], [6, ` })
`], [4, "lights"], [6, " ="], [5, " Stack"], [5, "(@"], [6, "Each"], [4, "(l"], [4, "iving"], [9, "Room"], [1, "Lights"], [5, ".rows"], [5, ","], [6, ' "'], [5, "l"], [5, '",'], [4, " Entity"], [5, "(l"], [5, ".entity"], [7, "_id"], [2, ")),"], [5, ' "'], [6, "row"], [6, `")

`], [4, "climate"], [6, " ="], [4, " Entity"], [6, '("'], [5, "climate"], [6, ".h"], [4, "vac"], [5, `")

`], [5, "cur"], [17, "t"], [1, "ains"], [0, " ="], [3, " Stack"], [5, "(@"], [5, "Each"], [6, "(@"], [4, "Filter"], [5, "(l"], [6, "iving"], [5, "Room"], [5, "C"], [4, "urt"], [4, "ains"], [6, ".rows"], [4, ","], [5, ' "'], [8, "entity"], [6, "_id"], [3, '",'], [6, ' "=='], [4, '",'], [4, ' "'], [5, "cover"], [7, ".l"], [3, "iving"], [6, "_room"], [5, "_window"], [6, '"),'], [7, ' "'], [4, "c"], [4, '",'], [13, " Entity"], [0, "(c"], [3, ".entity"], [4, "_id"], [5, ")),"], [8, ' "'], [2, "row"], [7, `")
`], [6, "living"], [3, "Room"], [7, "C"], [3, "urt"], [7, "ains"], [7, " ="], [1, " Query"], [7, '("'], [3, "get"], [4, "_states"], [8, '",'], [2, " {"], [7, " domain"], [4, ":"], [5, ' "'], [7, "cover"], [3, '",'], [13, " area"], [0, ":"], [2, ' "'], [5, "living"], [6, "_room"], [7, '"'], [3, " },"], [4, " {"], [7, " rows"], [6, ":"], [6, " []"], [4, ` })

`], [2, "fan"], [10, " ="], [0, " Entity"], [7, '("'], [4, "fan"], [4, ".l"], [8, "iving"], [3, "_room"], [6, "_f"], [5, "an"], [4, `")

`], [4, "actions"], [7, " ="], [3, " Stack"], [5, `([
`], [5, " "], [4, " Button"], [5, '("'], [10, "Dim"], [4, " lights"], [2, " to"], [5, " "], [6, "3"], [5, "0"], [5, '%",'], [5, " @"], [4, "Run"], [10, "(dim"], [7, "Lights"], [4, "),"], [0, ' "'], [6, "primary"], [4, `"),
`], [6, " "], [5, " Button"], [6, '("'], [4, "Close"], [5, " curtains"], [4, '",'], [5, " @"], [4, "Run"], [14, "(close"], [0, "C"], [1, "urt"], [6, "ains"], [6, "),"], [3, ' "'], [5, "secondary"], [5, `"),
`], [6, " "], [10, " Button"], [4, '("'], [2, "Turn"], [2, " off"], [6, " fan"], [8, '",'], [2, " @"], [4, "Run"], [5, "(off"], [7, "Fan"], [5, "),"], [5, ' "'], [4, "secondary"], [5, `")
`], [4, "],"], [10, ' "'], [1, "row"], [5, `")

`], [5, "dim"], [6, "Lights"], [4, " ="], [6, " Mutation"], [7, '("'], [2, "call"], [5, "_service"], [8, '",'], [2, " {"], [5, " domain"], [5, ":"], [5, ' "'], [4, "light"], [8, '",'], [4, " service"], [8, ":"], [4, ' "'], [4, "turn"], [2, "_on"], [6, '",'], [5, " data"], [4, ":"], [6, " {"], [5, " entity"], [6, "_id"], [5, ":"], [4, " @"], [8, "Filter"], [3, "(l"], [5, "iving"], [4, "Room"], [6, "Lights"], [5, ".rows"], [4, ","], [6, ' "'], [4, "state"], [5, '",'], [7, ' "=='], [2, '",'], [5, ' "'], [5, "on"], [5, '").'], [5, "entity"], [5, "_id"], [6, ","], [4, " brightness"], [4, "_pct"], [6, ":"], [5, " "], [5, "3"], [5, "0"], [6, ","], [4, " color"], [5, "_temp"], [8, "_kel"], [3, "vin"], [4, ":"], [6, " "], [5, "2"], [5, "7"], [5, "0"], [5, "0"], [5, " }"], [5, ` })
`], [7, "close"], [10, "C"], [0, "urt"], [2, "ains"], [6, " ="], [4, " Mutation"], [6, '("'], [5, "call"], [5, "_service"], [5, '",'], [6, " {"], [4, " domain"], [5, ":"], [4, ' "'], [11, "cover"], [0, '",'], [6, " service"], [6, ":"], [6, ' "'], [2, "close"], [5, "_cover"], [6, '",'], [5, " data"], [10, ":"], [1, " {"], [4, " entity"], [5, "_id"], [6, ":"], [5, ' ["'], [4, "cover"], [12, ".l"], [1, "iving"], [2, "_room"], [7, "_window"], [7, '"]'], [1, " }"], [7, ` })
`], [11, "off"], [0, "Fan"], [3, " ="], [8, " Mutation"], [2, '("'], [15, "call"], [0, "_service"], [1, '",'], [4, " {"], [5, " domain"], [6, ":"], [5, ' "'], [4, "fan"], [5, '",'], [4, " service"], [5, ":"], [7, ' "'], [4, "turn"], [5, "_off"], [4, '",'], [7, " data"], [3, ":"], [5, " {"], [5, " entity"], [5, "_id"], [6, ":"], [5, ' ["'], [5, "fan"], [6, ".l"], [5, "iving"], [7, "_room"], [3, "_f"], [6, "an"], [4, '"]'], [6, " }"], [11, ` })
`], [3, "```"]], Oh = {
  id: $h,
  title: Sh,
  prompt: kh,
  source: Ah,
  chunks: Eh
}, zh = "whats-on", Th = "What's on", xh = "what lights and switches are on right now? let me turn them off", Ch = "qwen3-next-80b-instruct", Ih = [[540, "```"], [6, "op"], [0, "enu"], [0, "i"], [0, `
`], [2, "root"], [3, " ="], [11, " Stack"], [0, "(["], [6, "answer"], [2, ","], [10, " note"], [1, ","], [4, " devices"], [10, ","], [4, " actions"], [3, `])
`], [3, "all"], [7, " ="], [9, " Query"], [0, '("'], [4, "get"], [6, "_states"], [5, '",'], [7, " {"], [3, " domain"], [6, ":"], [4, ' ["'], [7, "light"], [3, '",'], [6, ' "'], [5, "switch"], [5, '"]'], [4, " },"], [6, " {"], [5, " rows"], [5, ":"], [12, " []"], [0, ` })
`], [8, "on"], [3, " ="], [6, " @"], [2, "Filter"], [3, "(all"], [5, ".rows"], [6, ","], [5, ' "'], [5, "state"], [4, '",'], [6, ' "=='], [3, '",'], [5, ' "'], [8, "on"], [5, `")
`], [4, "answer"], [5, " ="], [6, " Metric"], [11, '("'], [0, "lights"], [2, " and"], [7, " switches"], [4, " on"], [7, '",'], [4, " @"], [4, "Count"], [6, "(on"], [4, `))
`], [7, "note"], [4, " ="], [5, " Text"], [5, "(@"], [7, "Count"], [2, "(on"], [5, ")"], [5, " >"], [9, " "], [5, "0"], [3, " ?"], [9, ' "'], [1, "Turn"], [7, " them"], [3, " off"], [8, " to"], [3, " save"], [4, " energy"], [17, '."'], [0, " :"], [0, ' "'], [3, "All"], [6, " lights"], [5, " and"], [4, " switches"], [5, " are"], [5, " off"], [5, `.")
`], [9, "devices"], [1, " ="], [5, " Stack"], [8, "(@"], [2, "Each"], [6, "(on"], [11, ","], [0, ' "'], [4, "d"], [5, '",'], [11, " Entity"], [0, "(d"], [4, ".entity"], [15, "_id"], [0, ")),"], [0, ' "'], [9, "column"], [1, `")
`], [6, "actions"], [5, " ="], [9, " Stack"], [1, "(["], [5, "Button"], [6, '("'], [4, "Turn"], [5, " all"], [4, " off"], [5, '",'], [4, " Action"], [5, "(["], [6, "@"], [6, "Run"], [5, "(l"], [7, "ights"], [2, "Off"], [6, "),"], [5, " @"], [6, "Run"], [15, "(s"], [0, "witch"], [3, "es"], [0, "Off"], [7, ")]"], [7, "),"], [2, ' "'], [4, "primary"], [10, '"),'], [0, " Button"], [5, '("'], [5, "Refresh"], [8, '",'], [2, " Action"], [5, "(["], [5, "@"], [5, "Run"], [6, "(all"], [4, ")]"], [6, "),"], [4, ' "'], [6, "secondary"], [6, '")'], [5, "],"], [4, ' "'], [5, "row"], [5, `")
`], [5, "lights"], [5, "Off"], [5, " ="], [5, " Mutation"], [5, '("'], [7, "call"], [4, "_service"], [4, '",'], [5, " {"], [5, " domain"], [5, ":"], [6, ' "'], [4, "light"], [5, '",'], [5, " service"], [7, ":"], [5, ' "'], [4, "turn"], [5, "_off"], [5, '",'], [5, " data"], [5, ":"], [5, " {"], [5, " entity"], [5, "_id"], [7, ":"], [3, " @"], [7, "Filter"], [3, "(on"], [7, ","], [4, ' "'], [5, "domain"], [5, '",'], [5, ' "=='], [6, '",'], [7, ' "'], [3, "light"], [6, '").'], [4, "entity"], [8, "_id"], [3, " }"], [5, ` })
`], [5, "switch"], [5, "es"], [5, "Off"], [7, " ="], [3, " Mutation"], [5, '("'], [6, "call"], [6, "_service"], [7, '",'], [3, " {"], [4, " domain"], [5, ":"], [5, ' "'], [7, "switch"], [3, '",'], [5, " service"], [5, ":"], [6, ' "'], [4, "turn"], [7, "_off"], [3, '",'], [4, " data"], [5, ":"], [5, " {"], [5, " entity"], [6, "_id"], [9, ":"], [3, " @"], [1, "Filter"], [5, "(on"], [8, ","], [6, ' "'], [3, "domain"], [3, '",'], [5, ' "=='], [9, '",'], [2, ' "'], [6, "switch"], [5, '").'], [5, "entity"], [7, "_id"], [3, " }"], [5, ` })
`], [6, "```"]], jh = {
  id: zh,
  title: Th,
  prompt: xh,
  source: Ch,
  chunks: Ih
}, Rh = "energy", Nh = "Energy this week", Ph = "how much energy did we use this week? show the total, graph it and give me a table of kWh per day", Mh = "qwen3-next-80b-instruct", Zh = [[383, "```"], [0, "op"], [0, "enu"], [3, "i"], [1, `
`], [2, "root"], [6, " ="], [7, " Stack"], [4, "(["], [4, "answer"], [8, ","], [5, " graph"], [2, ","], [5, " table"], [5, ","], [7, " refresh"], [2, "Btn"], [6, `])

`], [5, "energy"], [6, "Total"], [5, " ="], [4, " Query"], [6, '("'], [5, "get"], [4, "_history"], [8, '",'], [2, " {"], [6, " entity"], [5, "_ids"], [4, ":"], [7, ' ["'], [4, "sensor"], [3, ".home"], [5, "_energy"], [7, "_meter"], [2, '"],'], [6, " hours"], [6, ":"], [5, " "], [4, "1"], [6, "6"], [4, "8"], [4, ","], [5, " period"], [5, ":"], [6, ' "'], [4, "day"], [5, '"'], [5, " },"], [6, " {"], [4, " rows"], [6, ":"], [6, " [],"], [5, " totals"], [4, ":"], [4, " []"], [5, ` })
`], [6, "answer"], [4, " ="], [6, " Metric"], [7, '("'], [3, "energy"], [5, " used"], [6, " this"], [4, " week"], [6, '",'], [4, " @"], [6, "Round"], [6, "(@"], [4, "Sum"], [9, "("], [1, "energy"], [7, "Total"], [2, ".t"], [6, "ot"], [11, "als"], [1, ".change"], [4, "),"], [5, " "], [5, "2"], [4, ")"], [5, " +"], [5, ' "'], [7, " kWh"], [4, `")
`], [5, "graph"], [6, " ="], [7, " History"], [2, '(["'], [5, "sensor"], [5, ".home"], [6, "_energy"], [3, "_meter"], [6, '"],'], [6, " "], [6, "1"], [11, "6"], [17, "8"], [1, `)
`], [0, "table"], [1, " ="], [91, " Table"], [33, `([
`], [0, " "], [0, " Col"], [0, '("'], [0, "Day"], [0, '",'], [0, " @"], [0, "Each"], [0, "("], [0, "energy"], [0, "Total"], [0, ".rows"], [0, ","], [0, ' "'], [0, "r"], [0, '",'], [0, " r"], [0, ".day"], [0, `)),
`], [0, " "], [0, " Col"], [0, '("'], [8, "k"], [24, "Wh"], [0, '",'], [6, " @"], [2, "Each"], [0, "("], [0, "energy"], [0, "Total"], [1, ".rows"], [0, ","], [1, ' "'], [0, "r"], [7, '",'], [3, " @"], [8, "Round"], [2, "(r"], [6, ".change"], [4, ","], [5, " "], [7, "2"], [4, `)))
`], [4, `])
`], [4, "refresh"], [7, "Btn"], [3, " ="], [6, " Button"], [5, '("'], [5, "Refresh"], [6, '",'], [7, " Action"], [3, "(["], [5, "@"], [4, "Run"], [5, "("], [7, "energy"], [5, "Total"], [4, ")]"], [5, "),"], [5, ' "'], [8, "secondary"], [4, `")
`], [14, "```"]], Dh = {
  id: Rh,
  title: Nh,
  prompt: Ph,
  source: Mh,
  chunks: Zh
}, Fh = "tour", Uh = "Spec tour", Lh = "spec tour: a form to plan a scene with a required name (at least 3 characters) and a room select bound to $room; list the lights in that room with @Each and @Filter as Entity cards; a count metric; a Reset button for the form and a Refresh button that reruns the query", qh = "qwen3-next-80b-instruct", Bh = [[1114, "```"], [4, "op"], [0, "enu"], [1, "i"], [9, `
`], [0, "root"], [11, " ="], [8, " Stack"], [2, "(["], [1, "header"], [2, ","], [10, " form"], [1, ","], [6, " summary"], [4, ","], [5, " lights"], [6, "List"], [5, ","], [6, " buttons"], [18, "],"], [15, ' "'], [2, "column"], [3, `")

`], [2, "header"], [3, " ="], [2, " Card"], [5, '("'], [0, "Plan"], [5, " a"], [3, " Scene"], [3, '",'], [8, " ["], [0, "Text"], [3, '("'], [5, "Choose"], [8, " a"], [5, " room"], [4, " and"], [12, " name"], [1, " your"], [2, " scene"], [8, '.")'], [4, `])

`], [4, "$"], [6, "room"], [4, " ="], [4, ' "'], [5, "living"], [7, "_room"], [4, `"
`], [2, "$name"], [5, " ="], [6, ` ""

`], [5, "form"], [5, " ="], [6, " Form"], [4, '("'], [5, "scene"], [8, '",'], [4, ` [
`], [6, " "], [4, " Input"], [5, '("'], [5, "name"], [6, '",'], [10, ' "'], [0, "Scene"], [3, " name"], [6, " ("], [5, "min"], [6, " "], [2, "3"], [5, " chars"], [6, ')",'], [7, " $"], [5, "name"], [5, ","], [3, " {"], [5, "required"], [6, ":"], [5, " true"], [4, ","], [6, " minLength"], [7, ":"], [4, " "], [5, "3"], [3, `}),
`], [5, " "], [6, " Select"], [6, '("'], [5, "room"], [5, '",'], [5, ` [
`], [5, "   "], [6, " Select"], [9, "Item"], [0, '("'], [5, "living"], [7, "_room"], [6, '",'], [6, ' "'], [2, "Living"], [6, " Room"], [7, `"),
`], [5, "   "], [6, " Select"], [2, "Item"], [5, '("'], [5, "k"], [6, "itchen"], [4, '",'], [4, ' "'], [7, "Kitchen"], [4, `"),
`], [6, "   "], [4, " Select"], [6, "Item"], [5, '("'], [6, "bed"], [5, "room"], [5, '",'], [4, ' "'], [6, "Bed"], [4, "room"], [6, `")
`], [10, " "], [6, " ],"], [4, " $"], [1, "room"], [5, `)
`], [4, `])

`], [4, "lights"], [6, " ="], [4, " Query"], [6, '("'], [5, "get"], [4, "_states"], [5, '",'], [8, " {"], [10, " domain"], [1, ":"], [8, ' "'], [0, "light"], [9, '",'], [1, " area"], [5, ":"], [2, " $"], [4, "room"], [5, " },"], [5, " {"], [5, " rows"], [5, ":"], [8, " [],"], [3, " count"], [5, ":"], [8, " "], [6, "0"], [2, ` })
`], [4, "filtered"], [6, "Lights"], [6, " ="], [5, " @"], [6, "Filter"], [3, "(l"], [6, "ights"], [8, ".rows"], [1, ","], [6, ' "'], [5, "state"], [5, '",'], [5, ' "=='], [6, '",'], [169, ' "'], [167, "on"], [0, `")
`], [3, "light"], [6, "Count"], [6, " ="], [6, " @"], [5, "Count"], [6, "(filtered"], [7, "Lights"], [6, `)

`], [6, "summary"], [6, " ="], [6, " Stack"], [7, "(["], [7, "Metric"], [5, '("'], [7, "Lights"], [14, " on"], [4, " in"], [7, " room"], [2, '",'], [4, " light"], [6, "Count"], [4, ")],"], [6, ' "'], [6, "row"], [6, `")

`], [6, "lights"], [6, "List"], [16, " ="], [0, " @"], [2, "Each"], [6, "(filtered"], [7, "Lights"], [6, ","], [6, ' "'], [6, "l"], [6, '",'], [7, " Entity"], [5, "(l"], [8, ".entity"], [7, "_id"], [7, `))

`], [5, "reset"], [6, "Btn"], [6, " ="], [6, " Button"], [15, '("'], [6, "Reset"], [0, " Form"], [2, '",'], [7, " @"], [15, "Reset"], [0, "($"], [3, "name"], [8, ","], [4, " $"], [6, "room"], [16, "),"], [1, ' "'], [6, "secondary"], [0, `")
`], [6, "refresh"], [6, "Btn"], [6, " ="], [6, " Button"], [6, '("'], [6, "Refresh"], [4, '",'], [6, " Action"], [5, "(["], [5, "@"], [8, "Run"], [4, "(l"], [5, "ights"], [6, ")]"], [4, "),"], [6, ' "'], [5, "secondary"], [7, `")

`], [5, "buttons"], [6, " ="], [4, " Stack"], [6, "(["], [4, "reset"], [7, "Btn"], [4, ","], [8, " refresh"], [6, "Btn"], [5, "],"], [7, ' "'], [5, "row"], [4, `")
`], [4, "```"]], Vh = {
  id: Fh,
  title: Uh,
  prompt: Lh,
  source: qh,
  chunks: Bh
}, kr = [Oh, jh, Dh, Vh], Jh = (e) => kr.find((t) => t.id === e);
async function Wh(e, t, n = {}) {
  const r = n.sleep ?? ((s) => new Promise((i) => setTimeout(i, s))), o = n.speed ?? 1;
  for (const [s, i] of e.chunks) {
    if (s > 0 && await r(s / o), n.cancelled?.()) return !1;
    t(i);
  }
  return !0;
}
function Hh(e, t, n) {
  let r, o = !1;
  return {
    done: new Promise((i, a) => {
      if (!e.connection) return a(new Error("Not connected to Home Assistant."));
      const c = (u) => {
        u(), r?.();
      };
      e.connection.subscribeMessage(
        (u) => {
          const l = u;
          l.type === "chunk" ? n(l.text) : l.type === "done" ? c(() => i(l.model ?? "model")) : l.type === "error" && c(() => a(new Error(l.message)));
        },
        { type: "openui/generate", ...t }
      ).then((u) => {
        r = u, o && u();
      }, a);
    }),
    cancel: () => {
      o = !0, r?.();
    }
  };
}
function Kh(e = location.pathname) {
  const t = e.split("/").filter(Boolean)[0];
  return !t || t === "lovelace" ? null : t;
}
function Gn(e, t, n) {
  if (Array.isArray(e)) {
    for (let r = 0; r < e.length; r++) {
      if (JSON.stringify(e[r]) === JSON.stringify(t))
        return e[r] = n, !0;
      if (Gn(e[r], t, n)) return !0;
    }
    return !1;
  }
  return e && typeof e == "object" ? Object.values(e).some((r) => Gn(r, t, n)) : !1;
}
async function Qh(e, t, n, r) {
  const o = Kh(r), s = await e.callWS({ type: "lovelace/config", url_path: o }), { demo: i, ...a } = t, c = { ...a, program: n };
  if (!Gn(s, t, c))
    throw new Error("Could not find this card in the dashboard config (is the dashboard in YAML mode?).");
  return await e.callWS({ type: "lovelace/config/save", url_path: o, config: s }), c;
}
const Gh = 59, Yh = 0, Xh = {
  passed: Gh,
  failed: Yh
}, em = { passed: 55, failed: 0 }, tm = { passed: 12, failed: 0 }, Zo = {
  rendered: em,
  level2: tm
}, nm = 500;
class rm extends Ve {
  constructor() {
    super(...arguments), this._busy = !1, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this._source = "", this._editing = !1, this._live = null, this.response = "", this.streaming = !1, this.program = "", this.frameHandle = 0, this.run = 0, this.demoId = "", this.lastStream = null, this.tools = Mo(() => this._hass, {
      allowedDomains: void 0,
      onServiceCall: (t) => this.onServiceCall(t)
    });
  }
  static {
    this.properties = {
      _config: { state: !0 },
      _busy: { state: !0 },
      _status: { state: !0 },
      _stats: { state: !0 },
      _source: { state: !0 },
      _editing: { state: !0 },
      _live: { state: !0 }
    };
  }
  static getConfigElement() {
    return document.createElement("openui-card-editor");
  }
  static getStubConfig() {
    return { demo: "evening" };
  }
  setConfig(t) {
    if (!t) throw new Error("Invalid configuration");
    const n = this._config;
    this._config = t, !(n && n.program === t.program && n.demo === t.demo) && this.helpers && this.start();
  }
  set hass(t) {
    const n = !this._hass;
    this._hass = t, !n && (this.refreshLive(), this.schedule());
  }
  get hass() {
    return this._hass;
  }
  getCardSize() {
    return Math.max(3, Math.ceil((this.renderRoot?.querySelector(".oui-screen")?.clientHeight ?? 150) / 50));
  }
  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }
  connectedCallback() {
    super.connectedCallback(), this.boot();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.cancel?.(), cancelAnimationFrame(this.frameHandle), clearTimeout(this.liveTimer), this.session?.dispose(), this.session = void 0;
  }
  async boot() {
    const t = window.loadCardHelpers;
    if (this.helpers ??= t ? await t() : void 0, !this.helpers) {
      this._status = "This card needs Home Assistant's card helpers.";
      return;
    }
    await this.updateComplete, this.isConnected && !this.session && this.start();
  }
  /** A fresh session for this card's config: the kept program, a demo, or an empty screen. */
  start() {
    this.cancel?.(), this.session?.dispose();
    const t = this.renderRoot.querySelector(".oui-screen");
    if (!t || !this.helpers) return;
    this.renderer = new Ad(t, () => this.schedule()), this.session = new zn({
      tools: () => this.tools,
      onAction: (r) => this.onAction(r),
      onChange: () => this.schedule()
    }), this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.program = this._config.program ?? "", this.response = this.program, this.streaming = !1, this._source = this.program, this._editing = !1, this._status = "", this.draw();
    const n = Jh(this._config.demo);
    !this.program && n && this.playDemo(n);
  }
  get allowedDomains() {
    return this._config?.allowed_domains?.length ? this._config.allowed_domains : fn;
  }
  willUpdate(t) {
    t.has("_config") && (this.tools = Mo(() => this._hass, {
      allowedDomains: this.allowedDomains,
      onServiceCall: (n) => this.onServiceCall(n)
    }));
  }
  /** At most one frame per animation frame, however fast chunks or state changes arrive. */
  schedule() {
    if (this.frameHandle) return;
    const t = () => {
      cancelAnimationFrame(this.frameHandle), clearTimeout(n), this.frameHandle = 0, this.draw();
    }, n = setTimeout(t, 100);
    this.frameHandle = requestAnimationFrame(t);
  }
  draw() {
    if (!this.session || !this.renderer || !this.helpers) return;
    const t = performance.now(), n = this.session.frame(this.response, this.streaming), r = this.renderer.render(n.root, {
      helpers: this.helpers,
      hass: this._hass,
      view: n.view,
      pending: n.result?.meta.unresolved.length ?? 0,
      compact: this._config?.compact
    }), o = performance.now() - t, s = this._stats.frames + 1;
    this._stats = {
      statements: n.result?.meta.statementCount ?? 0,
      reused: this._stats.reused + r.reused,
      ms: this._stats.ms + (o - this._stats.ms) / s,
      frames: s
    }, (this._config?.show_source || this.streaming) && (this._source = this.response);
  }
  /** State changed somewhere: refetch the queries that read `hass.states`, at most twice a second. */
  refreshLive() {
    this.liveTimer || this.streaming || !this.session || (this.liveTimer = setTimeout(() => {
      this.liveTimer = void 0;
      const t = this.session?.runtime.render(this.response, !1).view;
      if (!t || !this.session) return;
      const n = this.session.queriesUsing(hh, t);
      n.length && t.queryManager.invalidate(n);
    }, nm));
  }
  // ── Streams ──
  begin() {
    return this.cancel?.(), this.demoId = "", this.run += 1, this._busy = !0, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.run;
  }
  async playDemo(t) {
    const n = this.begin();
    this.demoId = t.id, this.session?.dispose(), this.session = new zn({ tools: () => this.tools, onAction: (s) => this.onAction(s), onChange: () => this.schedule() }), this.program = "", this.response = "", this.streaming = !0;
    let r = !1;
    this.cancel = () => r = !0, await Wh(t, (s) => {
      this.response += s, this.schedule();
    }, { cancelled: () => r || n !== this.run }) && this.finish(this.response);
  }
  /** Ask the model. With a program on screen this is an edit: the reply is a patch. */
  async ask(t) {
    if (!t.trim() || !this._hass) return;
    const n = this.program;
    await this.stream({ prompt: t, context: wh(this._hass, this.allowedDomains), program: n || void 0 }, n);
  }
  async stream(t, n, r = !1) {
    const o = this.begin();
    n || (this.session?.dispose(), this.session = new zn({ tools: () => this.tools, onAction: (l) => this.onAction(l), onChange: () => this.schedule() }));
    let s = "";
    const i = [];
    let a = performance.now();
    this.streaming = !0, this.response = n, this.schedule();
    try {
      const l = Hh(this._hass, t, (p) => {
        if (o !== this.run) return;
        const f = performance.now();
        i.push([Math.round(f - a), p]), a = f, s += p, this.response = n ? `${n}
${s}` : s, this.schedule();
      });
      this.cancel = l.cancel;
      const d = await l.done;
      if (o !== this.run) return;
      this._live = !0, this.lastStream = { id: "live", title: t.prompt, prompt: t.prompt, source: d, chunks: i };
    } catch (l) {
      if (o !== this.run) return;
      const d = l instanceof Error ? l.message : String(l);
      /No model configured/i.test(d) && (this._live = !1), this.streaming = !1, this.response = n, this._busy = !1, this._status = d, this.schedule();
      return;
    }
    const c = n ? _d(n, s) : s, u = this.finish(c);
    u.length && !r && (this._status = `Fixing ${u.length} error${u.length > 1 ? "s" : ""}…`, await this.stream(
      { ...t, program: c, errors: u.map(({ code: l, statementId: d, message: p, hint: f }) => ({ code: l, statementId: d, message: p, hint: f })) },
      c,
      !0
    ));
  }
  /** The stream ended: settle the program and return the errors a model should fix. */
  finish(t) {
    return this.streaming = !1, this.program = t, this.response = t, this._busy = !1, this._source = t, this.cancel = void 0, this.draw(), this.draw(), (this.session?.errors ?? []).filter((n) => n.severity !== "warning" && n.source !== "query");
  }
  // ── Actions, toasts, Keep ──
  onAction(t) {
    if (t.type === "open_url")
      window.open(String(t.params?.url ?? ""), "_blank", "noopener");
    else if (t.type === "CopyToClipboard")
      navigator.clipboard?.writeText(String(t.params?.text ?? "")), this.toast("Copied to the clipboard");
    else if (t.type === "continue_conversation") {
      const n = t.params?.context, r = n === void 0 ? t.humanFriendlyMessage : `${t.humanFriendlyMessage}
(context: ${JSON.stringify(n)})`;
      this._live === !1 ? this.toast(`Asked: "${t.humanFriendlyMessage}". Connect a model to answer follow-ups.`) : this.ask(r);
    }
  }
  onServiceCall({ domain: t, service: n, data: r, error: o }) {
    const s = r.entity_id ? ` → ${[r.entity_id].flat().join(", ")}` : "";
    this.toast(o ? `${t}.${n} failed: ${o}` : `Called ${t}.${n}${s}`);
  }
  toast(t) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: t }, bubbles: !0, composed: !0 }));
  }
  async keep() {
    if (!(!this._hass || !this.program)) {
      if (this._hass.user?.is_admin === !1) {
        navigator.clipboard?.writeText(this.program), this._status = "Keep saves the dashboard, which needs an admin user. The program was copied to the clipboard.";
        return;
      }
      try {
        const t = await Qh(this._hass, this._config, this.program);
        this._config = t, this._editing = !1, this.toast("Kept. This card now renders its saved program, with no model call.");
      } catch (t) {
        navigator.clipboard?.writeText(this.program), this._status = `${t instanceof Error ? t.message : String(t)} The program was copied to the clipboard.`;
      }
    }
  }
  // ── Chrome ──
  submit(t) {
    t.preventDefault(), t.stopPropagation();
    const n = this.renderRoot.querySelector(".prompt-input"), r = n?.value ?? "";
    n && (n.value = ""), this.ask(r);
  }
  render() {
    const t = !!this._config?.program && this.program === this._config.program, n = !t || this._editing, r = this._stats;
    return ce`
      ${n ? this.renderPrompt() : U}
      <div class="oui-screen ${this._config?.compact ? "oui-compact" : ""}"></div>
      <div class="footer">
        <span class="counter" title="Statements parsed · card elements reused across frames · average ms per frame">
          ${t ? "Saved program · no model call · " : ""}${r.statements} statements · ${r.reused} reused · ${r.ms.toFixed(1)} ms/frame
        </span>
        <span class="spacer"></span>
        ${this._config?.show_source || this._source ? ce`<details class="source">
              <summary>OpenUI Lang</summary>
              <pre>${this._source}</pre>
            </details>` : U}
        ${t && !this._editing ? ce`<ha-button appearance="plain" size="s" @click=${() => this._editing = !0}>Edit</ha-button>` : ce`<ha-button size="s" ?disabled=${this._busy || !this.program || t} @click=${() => this.keep()}>Keep</ha-button>`}
      </div>
      ${this.demoId === "tour" && this.program && !this._busy ? this.renderConformance() : U}
    `;
  }
  renderPrompt() {
    return ce`
      <ha-card class="prompt">
        <div class="head">
          <span class="title">${this._config?.title ?? "OpenUI"}</span>
          ${this._live === !0 ? ce`<span class="badge live">Live model</span>` : U}
          ${this._live === !1 ? ce`<span class="badge">Replay only</span>` : U}
        </div>
        <div class="ask">
          <input
            class="prompt-input"
            @keydown=${(t) => {
      t.stopPropagation(), t.key === "Enter" && !t.isComposing && this.submit(t);
    }}
            placeholder=${this.program ? "Change this screen… e.g. add the kitchen lights" : "Ask for a screen… e.g. set up evening mode for the living room"}
            ?disabled=${this._busy}
            aria-label="Ask OpenUI"
          />
          <ha-button ?loading=${this._busy} @click=${this.submit}>${this.program ? "Change" : "Ask"}</ha-button>
        </div>
        <div class="demos">
          <span class="hint">Replay:</span>
          ${kr.map(
      (t) => ce`<button class="chip" ?disabled=${this._busy} @click=${() => this.playDemo(t)}>${t.title}</button>`
    )}
        </div>
        ${this._status ? ce`<div class="status">${this._status}</div>` : U}
      </ha-card>
    `;
  }
  renderConformance() {
    const t = (n) => `${n.passed}/${n.passed + n.failed}`;
    return ce`<div class="conformance">
      OpenUI 1.0 conformance, stamped by npm run conformance: level 1 ${t(Xh)} · renderer ${t(Zo.rendered)} ·
      level 2 interactions ${t(Zo.level2)}
    </div>`;
  }
  static {
    this.styles = [
      Cd,
      Fo`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--vertical-stack-card-gap, 8px);
      }
      .prompt {
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .title {
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-normal, 400);
        color: var(--primary-text-color);
        flex: 1;
      }
      .badge {
        font-size: var(--ha-font-size-s, 12px);
        padding: 2px 8px;
        border-radius: 10px;
        color: var(--secondary-text-color);
        background: var(--secondary-background-color);
      }
      .badge.live {
        color: var(--success-color);
        background: color-mix(in srgb, var(--success-color, #43a047) 15%, transparent);
      }
      @container style(--openui-header: large) {
        .badge.live {
          color: #fff;
          background: color-mix(in srgb, var(--success-color) 70%, transparent);
        }
      }
      .ask {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .prompt-input {
        flex: 1;
        min-width: 0;
        font: inherit;
        font-size: var(--ha-font-size-m, 14px);
        height: 40px;
        padding: 0 16px;
        border-radius: 20px;
        border: 1px solid var(--divider-color);
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        outline: none;
      }
      .prompt-input::placeholder {
        color: var(--secondary-text-color);
      }
      .prompt-input:focus {
        border-color: var(--primary-color);
      }
      .demos {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .hint {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      .chip {
        font: inherit;
        font-size: var(--ha-font-size-s, 12px);
        height: 28px;
        padding: 0 12px;
        border-radius: 14px;
        border: 1px solid var(--divider-color);
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
      }
      .chip:hover:not(:disabled) {
        background: var(--secondary-background-color);
      }
      .chip:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .status {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 0 4px;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      .counter {
        font-variant-numeric: tabular-nums;
      }
      .spacer {
        flex: 1;
      }
      .source {
        width: 100%;
        order: 10;
      }
      .source summary {
        cursor: pointer;
      }
      .source pre {
        margin: 6px 0 0;
        padding: 10px 12px;
        max-height: 320px;
        overflow: auto;
        border-radius: 8px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font-size: 12px;
        white-space: pre-wrap;
        word-break: break-word;
      }
      /* A theme that sets openui-header: large gets the prompt as a page header, not a boxed card:
         section-style title, an iOS-like search field, glass pill chips (Chromium style queries;
         elsewhere the boxed card stays). */
      @container style(--openui-header: large) {
        .prompt {
          --ha-card-background: transparent;
          --ha-card-backdrop-filter: none;
          --ha-card-box-shadow: none;
          --ha-card-border-width: 0;
          padding: 4px 0 0;
          gap: 12px;
        }
        .title {
          font-size: var(--ha-heading-card-title-font-size, 22px);
          font-weight: var(--ha-heading-card-title-font-weight, 700);
          color: var(--ha-heading-card-title-color, var(--primary-text-color));
        }
        .prompt-input {
          height: 44px;
          border: none;
          border-radius: 12px;
          padding: 0 16px;
          font-size: var(--ha-font-size-l, 16px);
        }
        .ask ha-button {
          --ha-button-height: 44px;
        }
        .hint {
          display: none;
        }
        .chip {
          height: 34px;
          padding: 0 16px;
          border: none;
          border-radius: 17px;
          font-size: var(--ha-font-size-m, 14px);
          font-weight: var(--ha-font-weight-medium, 500);
          background: var(--secondary-background-color);
          backdrop-filter: var(--ha-card-backdrop-filter, none);
        }
      }
      .conformance {
        padding: 0 4px;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
    `
    ];
  }
}
const om = [.../* @__PURE__ */ new Set([...fn, "lock", "vacuum", "button", "number", "select", "automation", "notify"])], sm = [
  { name: "title", selector: { text: {} } },
  {
    name: "demo",
    selector: { select: { mode: "dropdown", options: [{ value: "", label: "None" }, ...kr.map((e) => ({ value: e.id, label: e.title }))] } }
  },
  {
    name: "allowed_domains",
    selector: { select: { multiple: !0, custom_value: !0, options: om.map((e) => ({ value: e, label: e })) } }
  },
  { name: "show_source", selector: { boolean: {} } }
], im = {
  title: "Title",
  demo: "Replay demo on load",
  allowed_domains: "Service domains this card may call",
  show_source: "Show the OpenUI Lang source"
};
class am extends Ve {
  static {
    this.properties = { hass: { attribute: !1 }, _config: { state: !0 } };
  }
  setConfig(t) {
    this._config = t;
  }
  render() {
    if (!this._config) return ce``;
    const t = { allowed_domains: fn, demo: "", ...this._config };
    return ce`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${sm}
      .computeLabel=${(n) => im[n.name] ?? n.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
  changed(t) {
    const n = { ...t.detail.value };
    n.demo || delete n.demo, n.title || delete n.title, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: n }, bubbles: !0, composed: !0 }));
  }
}
customElements.get("openui-card") || customElements.define("openui-card", rm);
customElements.get("openui-card-editor") || customElements.define("openui-card-editor", am);
const Ei = window;
Ei.customCards ??= [];
Ei.customCards.push({
  type: "openui-card",
  name: "OpenUI",
  description: "Ask for a screen in plain words. It streams in as native Home Assistant cards, and Keep saves it.",
  preview: !0,
  documentationURL: "https://github.com/yigitcankzl/openui-home-assistant"
});
