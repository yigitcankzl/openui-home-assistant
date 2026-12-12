const Ct = globalThis, Yn = Ct.ShadowRoot && (Ct.ShadyCSS === void 0 || Ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Xn = /* @__PURE__ */ Symbol(), Tr = /* @__PURE__ */ new WeakMap();
let Ps = class {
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
const Ii = (e) => new Ps(typeof e == "string" ? e : e + "", void 0, Xn), Zs = (e, ...t) => {
  const n = e.length === 1 ? e[0] : t.reduce((r, s, o) => r + ((i) => {
    if (i._$cssResult$ === !0) return i.cssText;
    if (typeof i == "number") return i;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + e[o + 1], e[0]);
  return new Ps(n, e, Xn);
}, Ci = (e, t) => {
  if (Yn) e.adoptedStyleSheets = t.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of t) {
    const r = document.createElement("style"), s = Ct.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = n.cssText, e.appendChild(r);
  }
}, jr = Yn ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let n = "";
  for (const r of t.cssRules) n += r.cssText;
  return Ii(n);
})(e) : e;
const { is: xi, defineProperty: Ri, getOwnPropertyDescriptor: Ni, getOwnPropertyNames: Pi, getOwnPropertySymbols: Zi, getPrototypeOf: Mi } = Object, nn = globalThis, Ir = nn.trustedTypes, Ui = Ir ? Ir.emptyScript : "", Di = nn.reactiveElementPolyfillSupport, lt = (e, t) => e, jn = { toAttribute(e, t) {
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
} }, Ms = (e, t) => !xi(e, t), Cr = { attribute: !0, type: String, converter: jn, reflect: !1, useDefault: !1, hasChanged: Ms };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), nn.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let De = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, n = Cr) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(t, n), !n.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, r, n);
      s !== void 0 && Ri(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, n, r) {
    const { get: s, set: o } = Ni(this.prototype, t) ?? { get() {
      return this[n];
    }, set(i) {
      this[n] = i;
    } };
    return { get: s, set(i) {
      const a = s?.call(this);
      o?.call(this, i), this.requestUpdate(t, a, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Cr;
  }
  static _$Ei() {
    if (this.hasOwnProperty(lt("elementProperties"))) return;
    const t = Mi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(lt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(lt("properties"))) {
      const n = this.properties, r = [...Pi(n), ...Zi(n)];
      for (const s of r) this.createProperty(s, n[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const n = litPropertyMetadata.get(t);
      if (n !== void 0) for (const [r, s] of n) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, r] of this.elementProperties) {
      const s = this._$Eu(n, r);
      s !== void 0 && this._$Eh.set(s, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const n = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const s of r) n.unshift(jr(s));
    } else t !== void 0 && n.push(jr(t));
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
    return Ci(t, this.constructor.elementStyles), t;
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
    const r = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, r);
    if (s !== void 0 && r.reflect === !0) {
      const o = (r.converter?.toAttribute !== void 0 ? r.converter : jn).toAttribute(n, r.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, n) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = r.getPropertyOptions(s), i = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : jn;
      this._$Em = s;
      const a = i.fromAttribute(n, o.type);
      this[s] = a ?? this._$Ej?.get(s) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, n, r, s = !1, o) {
    if (t !== void 0) {
      const i = this.constructor;
      if (s === !1 && (o = this[t]), r ??= i.getPropertyOptions(t), !((r.hasChanged ?? Ms)(o, n) || r.useDefault && r.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(i._$Eu(t, r)))) return;
      this.C(t, n, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, n, { useDefault: r, reflect: s, wrapped: o }, i) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, i ?? n ?? this[t]), o !== !0 || i !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (n = void 0), this._$AL.set(t, n)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, o] of r) {
        const { wrapped: i } = o, a = this[s];
        i !== !0 || this._$AL.has(s) || a === void 0 || this.C(s, void 0, o, a);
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
De.elementStyles = [], De.shadowRootOptions = { mode: "open" }, De[lt("elementProperties")] = /* @__PURE__ */ new Map(), De[lt("finalized")] = /* @__PURE__ */ new Map(), Di?.({ ReactiveElement: De }), (nn.reactiveElementVersions ??= []).push("2.1.2");
const er = globalThis, xr = (e) => e, Pt = er.trustedTypes, Rr = Pt ? Pt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Us = "$lit$", ke = `lit$${Math.random().toFixed(9).slice(2)}$`, Ds = "?" + ke, Fi = `<${Ds}>`, Ce = document, ft = () => Ce.createComment(""), pt = (e) => e === null || typeof e != "object" && typeof e != "function", tr = Array.isArray, Li = (e) => tr(e) || typeof e?.[Symbol.iterator] == "function", yn = `[ 	
\f\r]`, it = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Nr = /-->/g, Pr = />/g, Oe = RegExp(`>|${yn}(?:([^\\s"'>=/]+)(${yn}*=${yn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Zr = /'/g, Mr = /"/g, Fs = /^(?:script|style|textarea|title)$/i, qi = (e) => (t, ...n) => ({ _$litType$: e, strings: t, values: n }), ce = qi(1), He = /* @__PURE__ */ Symbol.for("lit-noChange"), F = /* @__PURE__ */ Symbol.for("lit-nothing"), Ur = /* @__PURE__ */ new WeakMap(), Te = Ce.createTreeWalker(Ce, 129);
function Ls(e, t) {
  if (!tr(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rr !== void 0 ? Rr.createHTML(t) : t;
}
const Bi = (e, t) => {
  const n = e.length - 1, r = [];
  let s, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", i = it;
  for (let a = 0; a < n; a++) {
    const c = e[a];
    let u, l, d = -1, p = 0;
    for (; p < c.length && (i.lastIndex = p, l = i.exec(c), l !== null); ) p = i.lastIndex, i === it ? l[1] === "!--" ? i = Nr : l[1] !== void 0 ? i = Pr : l[2] !== void 0 ? (Fs.test(l[2]) && (s = RegExp("</" + l[2], "g")), i = Oe) : l[3] !== void 0 && (i = Oe) : i === Oe ? l[0] === ">" ? (i = s ?? it, d = -1) : l[1] === void 0 ? d = -2 : (d = i.lastIndex - l[2].length, u = l[1], i = l[3] === void 0 ? Oe : l[3] === '"' ? Mr : Zr) : i === Mr || i === Zr ? i = Oe : i === Nr || i === Pr ? i = it : (i = Oe, s = void 0);
    const f = i === Oe && e[a + 1].startsWith("/>") ? " " : "";
    o += i === it ? c + Fi : d >= 0 ? (r.push(u), c.slice(0, d) + Us + c.slice(d) + ke + f) : c + ke + (d === -2 ? a : f);
  }
  return [Ls(e, o + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class dt {
  constructor({ strings: t, _$litType$: n }, r) {
    let s;
    this.parts = [];
    let o = 0, i = 0;
    const a = t.length - 1, c = this.parts, [u, l] = Bi(t, n);
    if (this.el = dt.createElement(u, r), Te.currentNode = this.el.content, n === 2 || n === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = Te.nextNode()) !== null && c.length < a; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(Us)) {
          const p = l[i++], f = s.getAttribute(d).split(ke), h = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: o, name: h[2], strings: f, ctor: h[1] === "." ? Vi : h[1] === "?" ? Wi : h[1] === "@" ? Hi : rn }), s.removeAttribute(d);
        } else d.startsWith(ke) && (c.push({ type: 6, index: o }), s.removeAttribute(d));
        if (Fs.test(s.tagName)) {
          const d = s.textContent.split(ke), p = d.length - 1;
          if (p > 0) {
            s.textContent = Pt ? Pt.emptyScript : "";
            for (let f = 0; f < p; f++) s.append(d[f], ft()), Te.nextNode(), c.push({ type: 2, index: ++o });
            s.append(d[p], ft());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ds) c.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(ke, d + 1)) !== -1; ) c.push({ type: 7, index: o }), d += ke.length - 1;
      }
      o++;
    }
  }
  static createElement(t, n) {
    const r = Ce.createElement("template");
    return r.innerHTML = t, r;
  }
}
function Ke(e, t, n = e, r) {
  if (t === He) return t;
  let s = r !== void 0 ? n._$Co?.[r] : n._$Cl;
  const o = pt(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(e), s._$AT(e, n, r)), r !== void 0 ? (n._$Co ??= [])[r] = s : n._$Cl = s), s !== void 0 && (t = Ke(e, s._$AS(e, t.values), s, r)), t;
}
class Ji {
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
    const { el: { content: n }, parts: r } = this._$AD, s = (t?.creationScope ?? Ce).importNode(n, !0);
    Te.currentNode = s;
    let o = Te.nextNode(), i = 0, a = 0, c = r[0];
    for (; c !== void 0; ) {
      if (i === c.index) {
        let u;
        c.type === 2 ? u = new yt(o, o.nextSibling, this, t) : c.type === 1 ? u = new c.ctor(o, c.name, c.strings, this, t) : c.type === 6 && (u = new Ki(o, this, t)), this._$AV.push(u), c = r[++a];
      }
      i !== c?.index && (o = Te.nextNode(), i++);
    }
    return Te.currentNode = Ce, s;
  }
  p(t) {
    let n = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, n), n += r.strings.length - 2) : r._$AI(t[n])), n++;
  }
}
class yt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, n, r, s) {
    this.type = 2, this._$AH = F, this._$AN = void 0, this._$AA = t, this._$AB = n, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    t = Ke(this, t, n), pt(t) ? t === F || t == null || t === "" ? (this._$AH !== F && this._$AR(), this._$AH = F) : t !== this._$AH && t !== He && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Li(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== F && pt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ce.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: n, _$litType$: r } = t, s = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = dt.createElement(Ls(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(n);
    else {
      const o = new Ji(s, this), i = o.u(this.options);
      o.p(n), this.T(i), this._$AH = o;
    }
  }
  _$AC(t) {
    let n = Ur.get(t.strings);
    return n === void 0 && Ur.set(t.strings, n = new dt(t)), n;
  }
  k(t) {
    tr(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let r, s = 0;
    for (const o of t) s === n.length ? n.push(r = new yt(this.O(ft()), this.O(ft()), this, this.options)) : r = n[s], r._$AI(o), s++;
    s < n.length && (this._$AR(r && r._$AB.nextSibling, s), n.length = s);
  }
  _$AR(t = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); t !== this._$AB; ) {
      const r = xr(t).nextSibling;
      xr(t).remove(), t = r;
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
  constructor(t, n, r, s, o) {
    this.type = 1, this._$AH = F, this._$AN = void 0, this.element = t, this.name = n, this._$AM = s, this.options = o, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = F;
  }
  _$AI(t, n = this, r, s) {
    const o = this.strings;
    let i = !1;
    if (o === void 0) t = Ke(this, t, n, 0), i = !pt(t) || t !== this._$AH && t !== He, i && (this._$AH = t);
    else {
      const a = t;
      let c, u;
      for (t = o[0], c = 0; c < o.length - 1; c++) u = Ke(this, a[r + c], n, c), u === He && (u = this._$AH[c]), i ||= !pt(u) || u !== this._$AH[c], u === F ? t = F : t !== F && (t += (u ?? "") + o[c + 1]), this._$AH[c] = u;
    }
    i && !s && this.j(t);
  }
  j(t) {
    t === F ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Vi extends rn {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === F ? void 0 : t;
  }
}
class Wi extends rn {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== F);
  }
}
class Hi extends rn {
  constructor(t, n, r, s, o) {
    super(t, n, r, s, o), this.type = 5;
  }
  _$AI(t, n = this) {
    if ((t = Ke(this, t, n, 0) ?? F) === He) return;
    const r = this._$AH, s = t === F && r !== F || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, o = t !== F && (r === F || s);
    s && this.element.removeEventListener(this.name, this, r), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ki {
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
const Qi = er.litHtmlPolyfillSupport;
Qi?.(dt, yt), (er.litHtmlVersions ??= []).push("3.3.3");
const Gi = (e, t, n) => {
  const r = n?.renderBefore ?? t;
  let s = r._$litPart$;
  if (s === void 0) {
    const o = n?.renderBefore ?? null;
    r._$litPart$ = s = new yt(t.insertBefore(ft(), o), o, void 0, n ?? {});
  }
  return s._$AI(e), s;
};
const nr = globalThis;
class Je extends De {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Gi(n, this.renderRoot, this.renderOptions);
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
Je._$litElement$ = !0, Je.finalized = !0, nr.litElementHydrateSupport?.({ LitElement: Je });
const Yi = nr.litElementPolyfillSupport;
Yi?.({ LitElement: Je });
(nr.litElementVersions ??= []).push("4.2.2");
var Dr;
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
  const s = n?.Parent ?? Object;
  class o extends s {
  }
  Object.defineProperty(o, "name", { value: e });
  function i(a) {
    var c;
    const u = n?.Parent ? new o() : this;
    r(u, a), (c = u._zod).deferred ?? (c.deferred = []);
    for (const l of u._zod.deferred)
      l();
    return u;
  }
  return Object.defineProperty(i, "init", { value: r }), Object.defineProperty(i, Symbol.hasInstance, {
    value: (a) => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(i, "name", { value: e }), i;
}
class Ve extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class qs extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(Dr = globalThis).__zod_globalConfig ?? (Dr.__zod_globalConfig = {});
const rr = globalThis.__zod_globalConfig;
function ve(e) {
  return rr;
}
function Bs(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, s]) => t.indexOf(+r) === -1).map(([r, s]) => s);
}
function In(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function sr(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function or(e) {
  return e == null;
}
function ir(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Xi(e, t) {
  const n = e / t, r = Math.round(n), s = Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < s ? 0 : n - r;
}
const Fr = /* @__PURE__ */ Symbol("evaluating");
function M(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== Fr)
        return r === void 0 && (r = Fr, r = n()), r;
    },
    set(s) {
      Object.defineProperty(e, t, {
        value: s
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
function ea(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Js = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Zt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const ta = /* @__PURE__ */ sr(() => {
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
  if (Zt(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(Zt(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Vs(e) {
  return Qe(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const na = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Ge(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function we(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function A(e) {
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
function ra(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const sa = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function oa(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const o = Ae(e._zod.def, {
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
  return we(e, o);
}
function ia(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const o = Ae(e._zod.def, {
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
  return we(e, o);
}
function aa(e, t) {
  if (!Qe(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const o = e._zod.def.shape;
    for (const i in t)
      if (Object.getOwnPropertyDescriptor(o, i) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const s = Ae(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape, ...t };
      return Re(this, "shape", o), o;
    }
  });
  return we(e, s);
}
function ca(e, t) {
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
function ua(e, t) {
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
function la(e, t, n) {
  const s = t._zod.def.checks;
  if (s && s.length > 0)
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
function fa(e, t, n) {
  const r = Ae(t._zod.def, {
    get shape() {
      const s = t._zod.def.shape, o = { ...s };
      if (n)
        for (const i in n) {
          if (!(i in o))
            throw new Error(`Unrecognized key: "${i}"`);
          n[i] && (o[i] = new e({
            type: "nonoptional",
            innerType: s[i]
          }));
        }
      else
        for (const i in s)
          o[i] = new e({
            type: "nonoptional",
            innerType: s[i]
          });
      return Re(this, "shape", o), o;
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
function pa(e, t = 0) {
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
function kt(e) {
  return typeof e == "string" ? e : e?.message;
}
function _e(e, t, n) {
  const r = e.message ? e.message : kt(e.inst?._zod.def?.error?.(e)) ?? kt(t?.error?.(e)) ?? kt(n.customError?.(e)) ?? kt(n.localeError?.(e)) ?? "Invalid input", { inst: s, continue: o, input: i, ...a } = e;
  return a.path ?? (a.path = []), a.message = r, t?.reportInput && (a.input = i), a;
}
function ar(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ht(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
const Ws = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, In, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, Hs = m("$ZodError", Ws), Ks = m("$ZodError", Ws, { Parent: Error });
function da(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const s of e.issues)
    s.path.length > 0 ? (n[s.path[0]] = n[s.path[0]] || [], n[s.path[0]].push(t(s))) : r.push(t(s));
  return { formErrors: r, fieldErrors: n };
}
function ha(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (s, o = []) => {
    for (const i of s.issues)
      if (i.code === "invalid_union" && i.errors.length)
        i.errors.map((a) => r({ issues: a }, [...o, ...i.path]));
      else if (i.code === "invalid_key")
        r({ issues: i.issues }, [...o, ...i.path]);
      else if (i.code === "invalid_element")
        r({ issues: i.issues }, [...o, ...i.path]);
      else {
        const a = [...o, ...i.path];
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
const cr = (e) => (t, n, r, s) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, i = t._zod.run({ value: n, issues: [] }, o);
  if (i instanceof Promise)
    throw new Ve();
  if (i.issues.length) {
    const a = new (s?.Err ?? e)(i.issues.map((c) => _e(c, o, ve())));
    throw Js(a, s?.callee), a;
  }
  return i.value;
}, ur = (e) => async (t, n, r, s) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let i = t._zod.run({ value: n, issues: [] }, o);
  if (i instanceof Promise && (i = await i), i.issues.length) {
    const a = new (s?.Err ?? e)(i.issues.map((c) => _e(c, o, ve())));
    throw Js(a, s?.callee), a;
  }
  return i.value;
}, sn = (e) => (t, n, r) => {
  const s = r ? { ...r, async: !1 } : { async: !1 }, o = t._zod.run({ value: n, issues: [] }, s);
  if (o instanceof Promise)
    throw new Ve();
  return o.issues.length ? {
    success: !1,
    error: new (e ?? Hs)(o.issues.map((i) => _e(i, s, ve())))
  } : { success: !0, data: o.value };
}, ma = /* @__PURE__ */ sn(Ks), on = (e) => async (t, n, r) => {
  const s = r ? { ...r, async: !0 } : { async: !0 };
  let o = t._zod.run({ value: n, issues: [] }, s);
  return o instanceof Promise && (o = await o), o.issues.length ? {
    success: !1,
    error: new e(o.issues.map((i) => _e(i, s, ve())))
  } : { success: !0, data: o.value };
}, ga = /* @__PURE__ */ on(Ks), ya = (e) => (t, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return cr(e)(t, n, s);
}, ba = (e) => (t, n, r) => cr(e)(t, n, r), va = (e) => async (t, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return ur(e)(t, n, s);
}, _a = (e) => async (t, n, r) => ur(e)(t, n, r), wa = (e) => (t, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return sn(e)(t, n, s);
}, $a = (e) => (t, n, r) => sn(e)(t, n, r), Sa = (e) => async (t, n, r) => {
  const s = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return on(e)(t, n, s);
}, ka = (e) => async (t, n, r) => on(e)(t, n, r), Aa = /^[cC][0-9a-z]{6,}$/, Oa = /^[0-9a-z]+$/, Ea = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, za = /^[0-9a-vA-V]{20}$/, Ta = /^[A-Za-z0-9]{27}$/, ja = /^[a-zA-Z0-9_-]{21}$/, Ia = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ca = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, qr = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, xa = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ra = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Na() {
  return new RegExp(Ra, "u");
}
const Pa = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Za = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Ma = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Ua = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Da = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Qs = /^[A-Za-z0-9_-]*$/, Fa = /^https?$/, La = /^\+[1-9]\d{6,14}$/, Gs = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", qa = /* @__PURE__ */ new RegExp(`^${Gs}$`);
function Ys(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Ba(e) {
  return new RegExp(`^${Ys(e)}$`);
}
function Ja(e) {
  const t = Ys({ precision: e.precision }), n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${Gs}T(?:${r})$`);
}
const Va = (e) => {
  const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, Wa = /^-?\d+$/, Xs = /^-?\d+(?:\.\d+)?$/, Ha = /^[^A-Z]*$/, Ka = /^[^a-z]*$/, oe = /* @__PURE__ */ m("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), eo = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, to = /* @__PURE__ */ m("$ZodCheckLessThan", (e, t) => {
  oe.init(e, t);
  const n = eo[typeof t.value];
  e._zod.onattach.push((r) => {
    const s = r._zod.bag, o = (t.inclusive ? s.maximum : s.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < o && (t.inclusive ? s.maximum = t.value : s.exclusiveMaximum = t.value);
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
}), no = /* @__PURE__ */ m("$ZodCheckGreaterThan", (e, t) => {
  oe.init(e, t);
  const n = eo[typeof t.value];
  e._zod.onattach.push((r) => {
    const s = r._zod.bag, o = (t.inclusive ? s.minimum : s.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > o && (t.inclusive ? s.minimum = t.value : s.exclusiveMinimum = t.value);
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
}), Qa = /* @__PURE__ */ m("$ZodCheckMultipleOf", (e, t) => {
  oe.init(e, t), e._zod.onattach.push((n) => {
    var r;
    (r = n._zod.bag).multipleOf ?? (r.multipleOf = t.value);
  }), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : Xi(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ga = /* @__PURE__ */ m("$ZodCheckNumberFormat", (e, t) => {
  oe.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [s, o] = sa[t.format];
  e._zod.onattach.push((i) => {
    const a = i._zod.bag;
    a.format = t.format, a.minimum = s, a.maximum = o, n && (a.pattern = Wa);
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
    a < s && i.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: s,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > o && i.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Ya = /* @__PURE__ */ m("$ZodCheckMaxLength", (e, t) => {
  var n;
  oe.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const s = r.value;
    return !or(s) && s.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const s = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < s && (r._zod.bag.maximum = t.maximum);
  }), e._zod.check = (r) => {
    const s = r.value;
    if (s.length <= t.maximum)
      return;
    const i = ar(s);
    r.issues.push({
      origin: i,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: s,
      inst: e,
      continue: !t.abort
    });
  };
}), Xa = /* @__PURE__ */ m("$ZodCheckMinLength", (e, t) => {
  var n;
  oe.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const s = r.value;
    return !or(s) && s.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const s = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > s && (r._zod.bag.minimum = t.minimum);
  }), e._zod.check = (r) => {
    const s = r.value;
    if (s.length >= t.minimum)
      return;
    const i = ar(s);
    r.issues.push({
      origin: i,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: s,
      inst: e,
      continue: !t.abort
    });
  };
}), ec = /* @__PURE__ */ m("$ZodCheckLengthEquals", (e, t) => {
  var n;
  oe.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const s = r.value;
    return !or(s) && s.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.minimum = t.length, s.maximum = t.length, s.length = t.length;
  }), e._zod.check = (r) => {
    const s = r.value, o = s.length;
    if (o === t.length)
      return;
    const i = ar(s), a = o > t.length;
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
  oe.init(e, t), e._zod.onattach.push((s) => {
    const o = s._zod.bag;
    o.format = t.format, t.pattern && (o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(t.pattern));
  }), t.pattern ? (n = e._zod).check ?? (n.check = (s) => {
    t.pattern.lastIndex = 0, !t.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: s.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), tc = /* @__PURE__ */ m("$ZodCheckRegex", (e, t) => {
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
}), nc = /* @__PURE__ */ m("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = Ha), an.init(e, t);
}), rc = /* @__PURE__ */ m("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Ka), an.init(e, t);
}), sc = /* @__PURE__ */ m("$ZodCheckIncludes", (e, t) => {
  oe.init(e, t);
  const n = Ge(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
  t.pattern = r, e._zod.onattach.push((s) => {
    const o = s._zod.bag;
    o.patterns ?? (o.patterns = /* @__PURE__ */ new Set()), o.patterns.add(r);
  }), e._zod.check = (s) => {
    s.value.includes(t.includes, t.position) || s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: s.value,
      inst: e,
      continue: !t.abort
    });
  };
}), oc = /* @__PURE__ */ m("$ZodCheckStartsWith", (e, t) => {
  oe.init(e, t);
  const n = new RegExp(`^${Ge(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(n);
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
}), ic = /* @__PURE__ */ m("$ZodCheckEndsWith", (e, t) => {
  oe.init(e, t);
  const n = new RegExp(`.*${Ge(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.onattach.push((r) => {
    const s = r._zod.bag;
    s.patterns ?? (s.patterns = /* @__PURE__ */ new Set()), s.patterns.add(n);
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
}), ac = /* @__PURE__ */ m("$ZodCheckOverwrite", (e, t) => {
  oe.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class cc {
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
`).filter((i) => i), s = Math.min(...r.map((i) => i.length - i.trimStart().length)), o = r.map((i) => i.slice(s)).map((i) => " ".repeat(this.indent * 2) + i);
    for (const i of o)
      this.content.push(i);
  }
  compile() {
    const t = Function, n = this?.args, s = [...(this?.content ?? [""]).map((o) => `  ${o}`)];
    return new t(...n, s.join(`
`));
  }
}
const uc = {
  major: 4,
  minor: 4,
  patch: 3
}, B = /* @__PURE__ */ m("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = uc;
  const r = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && r.unshift(e);
  for (const s of r)
    for (const o of s._zod.onattach)
      o(e);
  if (r.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const s = (i, a, c) => {
      let u = Le(i), l;
      for (const d of a) {
        if (d._zod.def.when) {
          if (pa(i) || !d._zod.def.when(i))
            continue;
        } else if (u)
          continue;
        const p = i.issues.length, f = d._zod.check(i);
        if (f instanceof Promise && c?.async === !1)
          throw new Ve();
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
    }, o = (i, a, c) => {
      if (Le(i))
        return i.aborted = !0, i;
      const u = s(a, r, c);
      if (u instanceof Promise) {
        if (c.async === !1)
          throw new Ve();
        return u.then((l) => e._zod.parse(l, c));
      }
      return e._zod.parse(u, c);
    };
    e._zod.run = (i, a) => {
      if (a.skipChecks)
        return e._zod.parse(i, a);
      if (a.direction === "backward") {
        const u = e._zod.parse({ value: i.value, issues: [] }, { ...a, skipChecks: !0 });
        return u instanceof Promise ? u.then((l) => o(l, i, a)) : o(u, i, a);
      }
      const c = e._zod.parse(i, a);
      if (c instanceof Promise) {
        if (a.async === !1)
          throw new Ve();
        return c.then((u) => s(u, r, a));
      }
      return s(c, r, a);
    };
  }
  M(e, "~standard", () => ({
    validate: (s) => {
      try {
        const o = ma(e, s);
        return o.success ? { value: o.data } : { issues: o.error?.issues };
      } catch {
        return ga(e, s).then((i) => i.success ? { value: i.data } : { issues: i.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), lr = /* @__PURE__ */ m("$ZodString", (e, t) => {
  B.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? Va(e._zod.bag), e._zod.parse = (n, r) => {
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
}), lc = /* @__PURE__ */ m("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = Ca), L.init(e, t);
}), fc = /* @__PURE__ */ m("$ZodUUID", (e, t) => {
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
}), pc = /* @__PURE__ */ m("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = xa), L.init(e, t);
}), dc = /* @__PURE__ */ m("$ZodURL", (e, t) => {
  L.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim();
      if (!t.normalize && t.protocol?.source === Fa.source && !/^https?:\/\//i.test(r)) {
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
      const s = new URL(r);
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(s.hostname) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.normalize ? n.value = s.href : n.value = r;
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
}), hc = /* @__PURE__ */ m("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = Na()), L.init(e, t);
}), mc = /* @__PURE__ */ m("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = ja), L.init(e, t);
}), gc = /* @__PURE__ */ m("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Aa), L.init(e, t);
}), yc = /* @__PURE__ */ m("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Oa), L.init(e, t);
}), bc = /* @__PURE__ */ m("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Ea), L.init(e, t);
}), vc = /* @__PURE__ */ m("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = za), L.init(e, t);
}), _c = /* @__PURE__ */ m("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = Ta), L.init(e, t);
}), wc = /* @__PURE__ */ m("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Ja(t)), L.init(e, t);
}), $c = /* @__PURE__ */ m("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = qa), L.init(e, t);
}), Sc = /* @__PURE__ */ m("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = Ba(t)), L.init(e, t);
}), kc = /* @__PURE__ */ m("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = Ia), L.init(e, t);
}), Ac = /* @__PURE__ */ m("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = Pa), L.init(e, t), e._zod.bag.format = "ipv4";
}), Oc = /* @__PURE__ */ m("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = Za), L.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = (n) => {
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
}), Ec = /* @__PURE__ */ m("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = Ma), L.init(e, t);
}), zc = /* @__PURE__ */ m("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = Ua), L.init(e, t), e._zod.check = (n) => {
    const r = n.value.split("/");
    try {
      if (r.length !== 2)
        throw new Error();
      const [s, o] = r;
      if (!o)
        throw new Error();
      const i = Number(o);
      if (`${i}` !== o)
        throw new Error();
      if (i < 0 || i > 128)
        throw new Error();
      new URL(`http://[${s}]`);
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
function ro(e) {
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
const Tc = /* @__PURE__ */ m("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Da), L.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = (n) => {
    ro(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function jc(e) {
  if (!Qs.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return ro(n);
}
const Ic = /* @__PURE__ */ m("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = Qs), L.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = (n) => {
    jc(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Cc = /* @__PURE__ */ m("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = La), L.init(e, t);
});
function xc(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [r] = n;
    if (!r)
      return !1;
    const s = JSON.parse(atob(r));
    return !("typ" in s && s?.typ !== "JWT" || !s.alg || t && (!("alg" in s) || s.alg !== t));
  } catch {
    return !1;
  }
}
const Rc = /* @__PURE__ */ m("$ZodJWT", (e, t) => {
  L.init(e, t), e._zod.check = (n) => {
    xc(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), so = /* @__PURE__ */ m("$ZodNumber", (e, t) => {
  B.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? Xs, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const s = n.value;
    if (typeof s == "number" && !Number.isNaN(s) && Number.isFinite(s))
      return n;
    const o = typeof s == "number" ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: s,
      inst: e,
      ...o ? { received: o } : {}
    }), n;
  };
}), Nc = /* @__PURE__ */ m("$ZodNumberFormat", (e, t) => {
  Ga.init(e, t), so.init(e, t);
}), Pc = /* @__PURE__ */ m("$ZodAny", (e, t) => {
  B.init(e, t), e._zod.parse = (n) => n;
}), Zc = /* @__PURE__ */ m("$ZodUnknown", (e, t) => {
  B.init(e, t), e._zod.parse = (n) => n;
}), Mc = /* @__PURE__ */ m("$ZodNever", (e, t) => {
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
    const s = n.value;
    if (!Array.isArray(s))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    n.value = Array(s.length);
    const o = [];
    for (let i = 0; i < s.length; i++) {
      const a = s[i], c = t.element._zod.run({
        value: a,
        issues: []
      }, r);
      c instanceof Promise ? o.push(c.then((u) => Br(u, n, i))) : Br(c, n, i);
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
});
function Mt(e, t, n, r, s, o) {
  const i = n in r;
  if (e.issues.length) {
    if (s && o && !i)
      return;
    t.issues.push(...qe(n, e.issues));
  }
  if (!i && !s) {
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
function oo(e) {
  const t = Object.keys(e.shape);
  for (const r of t)
    if (!e.shape?.[r]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${r}": expected a Zod schema`);
  const n = ra(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n)
  };
}
function io(e, t, n, r, s, o) {
  const i = [], a = s.keySet, c = s.catchall._zod, u = c.def.type, l = c.optin === "optional", d = c.optout === "optional";
  for (const p in t) {
    if (p === "__proto__" || a.has(p))
      continue;
    if (u === "never") {
      i.push(p);
      continue;
    }
    const f = c.run({ value: t[p], issues: [] }, r);
    f instanceof Promise ? e.push(f.then((h) => Mt(h, n, p, t, l, d))) : Mt(f, n, p, t, l, d);
  }
  return i.length && n.issues.push({
    code: "unrecognized_keys",
    keys: i,
    input: t,
    inst: o
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const Dc = /* @__PURE__ */ m("$ZodObject", (e, t) => {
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
  const r = sr(() => oo(t));
  M(e._zod, "propValues", () => {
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
  const s = Zt, o = t.catchall;
  let i;
  e._zod.parse = (a, c) => {
    i ?? (i = r.value);
    const u = a.value;
    if (!s(u))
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
      g instanceof Promise ? l.push(g.then((T) => Mt(T, a, p, u, h, b))) : Mt(g, a, p, u, h, b);
    }
    return o ? io(l, u, a, c, r.value, e) : l.length ? Promise.all(l).then(() => a) : a;
  };
}), Fc = /* @__PURE__ */ m("$ZodObjectJIT", (e, t) => {
  Dc.init(e, t);
  const n = e._zod.parse, r = sr(() => oo(t)), s = (p) => {
    const f = new cc(["shape", "payload", "ctx"]), h = r.value, b = (j) => {
      const k = Lr(j);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    f.write("const input = payload.value;");
    const g = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const j of h.keys)
      g[j] = `key_${T++}`;
    f.write("const newResult = {};");
    for (const j of h.keys) {
      const k = g[j], O = Lr(j), x = p[j], q = x?._zod?.optin === "optional", de = x?._zod?.optout === "optional";
      f.write(`const ${k} = ${b(j)};`), q && de ? f.write(`
        if (${k}.issues.length) {
          if (${O} in input) {
            payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${O}, ...iss.path] : [${O}]
            })));
          }
        }
        
        if (${k}.value === undefined) {
          if (${O} in input) {
            newResult[${O}] = undefined;
          }
        } else {
          newResult[${O}] = ${k}.value;
        }
        
      `) : q ? f.write(`
        if (${k}.issues.length) {
          payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${O}, ...iss.path] : [${O}]
          })));
        }
        
        if (${k}.value === undefined) {
          if (${O} in input) {
            newResult[${O}] = undefined;
          }
        } else {
          newResult[${O}] = ${k}.value;
        }
        
      `) : f.write(`
        const ${k}_present = ${O} in input;
        if (${k}.issues.length) {
          payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${O}, ...iss.path] : [${O}]
          })));
        }
        if (!${k}_present && !${k}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${O}]
          });
        }

        if (${k}_present) {
          if (${k}.value === undefined) {
            newResult[${O}] = undefined;
          } else {
            newResult[${O}] = ${k}.value;
          }
        }

      `);
    }
    f.write("payload.value = newResult;"), f.write("return payload;");
    const $ = f.compile();
    return (j, k) => $(p, j, k);
  };
  let o;
  const i = Zt, a = !rr.jitless, u = a && ta.value, l = t.catchall;
  let d;
  e._zod.parse = (p, f) => {
    d ?? (d = r.value);
    const h = p.value;
    return i(h) ? a && u && f?.async === !1 && f.jitless !== !0 ? (o || (o = s(t.shape)), p = o(p, f), l ? io([], h, p, f, d, e) : p) : n(p, f) : (p.issues.push({
      expected: "object",
      code: "invalid_type",
      input: h,
      inst: e
    }), p);
  };
});
function Jr(e, t, n, r) {
  for (const o of e)
    if (o.issues.length === 0)
      return t.value = o.value, t;
  const s = e.filter((o) => !Le(o));
  return s.length === 1 ? (t.value = s[0].value, s[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((o) => o.issues.map((i) => _e(i, r, ve())))
  }), t);
}
const Lc = /* @__PURE__ */ m("$ZodUnion", (e, t) => {
  B.init(e, t), M(e._zod, "optin", () => t.options.some((r) => r._zod.optin === "optional") ? "optional" : void 0), M(e._zod, "optout", () => t.options.some((r) => r._zod.optout === "optional") ? "optional" : void 0), M(e._zod, "values", () => {
    if (t.options.every((r) => r._zod.values))
      return new Set(t.options.flatMap((r) => Array.from(r._zod.values)));
  }), M(e._zod, "pattern", () => {
    if (t.options.every((r) => r._zod.pattern)) {
      const r = t.options.map((s) => s._zod.pattern);
      return new RegExp(`^(${r.map((s) => ir(s.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, s) => {
    if (n)
      return n(r, s);
    let o = !1;
    const i = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: r.value,
        issues: []
      }, s);
      if (c instanceof Promise)
        i.push(c), o = !0;
      else {
        if (c.issues.length === 0)
          return c;
        i.push(c);
      }
    }
    return o ? Promise.all(i).then((a) => Jr(a, r, e, s)) : Jr(i, r, e, s);
  };
}), qc = /* @__PURE__ */ m("$ZodIntersection", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => {
    const s = n.value, o = t.left._zod.run({ value: s, issues: [] }, r), i = t.right._zod.run({ value: s, issues: [] }, r);
    return o instanceof Promise || i instanceof Promise ? Promise.all([o, i]).then(([c, u]) => Vr(n, c, u)) : Vr(n, o, i);
  };
});
function Cn(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Qe(e) && Qe(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((o) => n.indexOf(o) !== -1), s = { ...e, ...t };
    for (const o of r) {
      const i = Cn(e[o], t[o]);
      if (!i.valid)
        return {
          valid: !1,
          mergeErrorPath: [o, ...i.mergeErrorPath]
        };
      s[o] = i.data;
    }
    return { valid: !0, data: s };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const s = e[r], o = t[r], i = Cn(s, o);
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
function Vr(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let s;
  for (const a of t.issues)
    if (a.code === "unrecognized_keys") {
      s ?? (s = a);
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
  const o = [...r].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (o.length && s && e.issues.push({ ...s, keys: o }), Le(e))
    return e;
  const i = Cn(t.value, n.value);
  if (!i.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
  return e.value = i.data, e;
}
const Bc = /* @__PURE__ */ m("$ZodRecord", (e, t) => {
  B.init(e, t), e._zod.parse = (n, r) => {
    const s = n.value;
    if (!Qe(s))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: s,
        inst: e
      }), n;
    const o = [], i = t.keyType._zod.values;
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
          const d = l.value, p = t.valueType._zod.run({ value: s[u], issues: [] }, r);
          p instanceof Promise ? o.push(p.then((f) => {
            f.issues.length && n.issues.push(...qe(u, f.issues)), n.value[d] = f.value;
          })) : (p.issues.length && n.issues.push(...qe(u, p.issues)), n.value[d] = p.value);
        }
      let c;
      for (const u in s)
        a.has(u) || (c = c ?? [], c.push(u));
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: s,
        inst: e,
        keys: c
      });
    } else {
      n.value = {};
      for (const a of Reflect.ownKeys(s)) {
        if (a === "__proto__" || !Object.prototype.propertyIsEnumerable.call(s, a))
          continue;
        let c = t.keyType._zod.run({ value: a, issues: [] }, r);
        if (c instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof a == "string" && Xs.test(a) && c.issues.length) {
          const d = t.keyType._zod.run({ value: Number(a), issues: [] }, r);
          if (d instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          d.issues.length === 0 && (c = d);
        }
        if (c.issues.length) {
          t.mode === "loose" ? n.value[a] = s[a] : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: c.issues.map((d) => _e(d, r, ve())),
            input: a,
            path: [a],
            inst: e
          });
          continue;
        }
        const l = t.valueType._zod.run({ value: s[a], issues: [] }, r);
        l instanceof Promise ? o.push(l.then((d) => {
          d.issues.length && n.issues.push(...qe(a, d.issues)), n.value[c.value] = d.value;
        })) : (l.issues.length && n.issues.push(...qe(a, l.issues)), n.value[c.value] = l.value);
      }
    }
    return o.length ? Promise.all(o).then(() => n) : n;
  };
}), Jc = /* @__PURE__ */ m("$ZodEnum", (e, t) => {
  B.init(e, t);
  const n = Bs(t.entries), r = new Set(n);
  e._zod.values = r, e._zod.pattern = new RegExp(`^(${n.filter((s) => na.has(typeof s)).map((s) => typeof s == "string" ? Ge(s) : s.toString()).join("|")})$`), e._zod.parse = (s, o) => {
    const i = s.value;
    return r.has(i) || s.issues.push({
      code: "invalid_value",
      values: n,
      input: i,
      inst: e
    }), s;
  };
}), Vc = /* @__PURE__ */ m("$ZodLiteral", (e, t) => {
  if (B.init(e, t), t.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const n = new Set(t.values);
  e._zod.values = n, e._zod.pattern = new RegExp(`^(${t.values.map((r) => typeof r == "string" ? Ge(r) : r ? Ge(r.toString()) : String(r)).join("|")})$`), e._zod.parse = (r, s) => {
    const o = r.value;
    return n.has(o) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: o,
      inst: e
    }), r;
  };
}), Wc = /* @__PURE__ */ m("$ZodTransform", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new qs(e.constructor.name);
    const s = t.transform(n.value, n);
    if (r.async)
      return (s instanceof Promise ? s : Promise.resolve(s)).then((i) => (n.value = i, n.fallback = !0, n));
    if (s instanceof Promise)
      throw new Ve();
    return n.value = s, n.fallback = !0, n;
  };
});
function Wr(e, t) {
  return t === void 0 && (e.issues.length || e.fallback) ? { issues: [], value: void 0 } : e;
}
const ao = /* @__PURE__ */ m("$ZodOptional", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", M(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), M(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ir(n.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (t.innerType._zod.optin === "optional") {
      const s = n.value, o = t.innerType._zod.run(n, r);
      return o instanceof Promise ? o.then((i) => Wr(i, s)) : Wr(o, s);
    }
    return n.value === void 0 ? n : t.innerType._zod.run(n, r);
  };
}), Hc = /* @__PURE__ */ m("$ZodExactOptional", (e, t) => {
  ao.init(e, t), M(e._zod, "values", () => t.innerType._zod.values), M(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), Kc = /* @__PURE__ */ m("$ZodNullable", (e, t) => {
  B.init(e, t), M(e._zod, "optin", () => t.innerType._zod.optin), M(e._zod, "optout", () => t.innerType._zod.optout), M(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ir(n.source)}|null)$`) : void 0;
  }), M(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), Qc = /* @__PURE__ */ m("$ZodDefault", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", M(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const s = t.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then((o) => Hr(o, t)) : Hr(s, t);
  };
});
function Hr(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const Gc = /* @__PURE__ */ m("$ZodPrefault", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", M(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), Yc = /* @__PURE__ */ m("$ZodNonOptional", (e, t) => {
  B.init(e, t), M(e._zod, "values", () => {
    const n = t.innerType._zod.values;
    return n ? new Set([...n].filter((r) => r !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const s = t.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then((o) => Kr(o, e)) : Kr(s, e);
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
const Xc = /* @__PURE__ */ m("$ZodCatch", (e, t) => {
  B.init(e, t), e._zod.optin = "optional", M(e._zod, "optout", () => t.innerType._zod.optout), M(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const s = t.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then((o) => (n.value = o.value, o.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: o.issues.map((i) => _e(i, r, ve()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n)) : (n.value = s.value, s.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: s.issues.map((o) => _e(o, r, ve()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n);
  };
}), eu = /* @__PURE__ */ m("$ZodPipe", (e, t) => {
  B.init(e, t), M(e._zod, "values", () => t.in._zod.values), M(e._zod, "optin", () => t.in._zod.optin), M(e._zod, "optout", () => t.out._zod.optout), M(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const o = t.out._zod.run(n, r);
      return o instanceof Promise ? o.then((i) => At(i, t.in, r)) : At(o, t.in, r);
    }
    const s = t.in._zod.run(n, r);
    return s instanceof Promise ? s.then((o) => At(o, t.out, r)) : At(s, t.out, r);
  };
});
function At(e, t, n) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const tu = /* @__PURE__ */ m("$ZodReadonly", (e, t) => {
  B.init(e, t), M(e._zod, "propValues", () => t.innerType._zod.propValues), M(e._zod, "values", () => t.innerType._zod.values), M(e._zod, "optin", () => t.innerType?._zod?.optin), M(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const s = t.innerType._zod.run(n, r);
    return s instanceof Promise ? s.then(Qr) : Qr(s);
  };
});
function Qr(e) {
  return e.value = Object.freeze(e.value), e;
}
const nu = /* @__PURE__ */ m("$ZodCustom", (e, t) => {
  oe.init(e, t), B.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, s = t.fn(r);
    if (s instanceof Promise)
      return s.then((o) => Gr(o, n, r, e));
    Gr(s, n, r, e);
  };
});
function Gr(e, t, n, r) {
  if (!e) {
    const s = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (s.params = r._zod.def.params), t.issues.push(ht(s));
  }
}
var Yr;
class ru {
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
      const s = { ...r, ...this._map.get(t) };
      return Object.keys(s).length ? s : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function co() {
  return new ru();
}
(Yr = globalThis).__zod_globalRegistry ?? (Yr.__zod_globalRegistry = co());
const je = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function su(e, t) {
  return new e({
    type: "string",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ou(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xr(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function iu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function au(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function uu(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function lu(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fu(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pu(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function du(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hu(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function mu(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function gu(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yu(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function bu(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vu(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _u(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wu(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $u(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Su(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ku(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Au(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ou(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Eu(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zu(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Tu(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ju(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Iu(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Cu(e) {
  return new e({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function xu(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function Ru(e, t) {
  return new e({
    type: "never",
    ...A(t)
  });
}
// @__NO_SIDE_EFFECTS__
function es(e, t) {
  return new to({
    check: "less_than",
    ...A(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function bn(e, t) {
  return new to({
    check: "less_than",
    ...A(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function ts(e, t) {
  return new no({
    check: "greater_than",
    ...A(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function vn(e, t) {
  return new no({
    check: "greater_than",
    ...A(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function ns(e, t) {
  return new Qa({
    check: "multiple_of",
    ...A(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function uo(e, t) {
  return new Ya({
    check: "max_length",
    ...A(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ut(e, t) {
  return new Xa({
    check: "min_length",
    ...A(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function lo(e, t) {
  return new ec({
    check: "length_equals",
    ...A(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Nu(e, t) {
  return new tc({
    check: "string_format",
    format: "regex",
    ...A(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function Pu(e) {
  return new nc({
    check: "string_format",
    format: "lowercase",
    ...A(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Zu(e) {
  return new rc({
    check: "string_format",
    format: "uppercase",
    ...A(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Mu(e, t) {
  return new sc({
    check: "string_format",
    format: "includes",
    ...A(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Uu(e, t) {
  return new oc({
    check: "string_format",
    format: "starts_with",
    ...A(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Du(e, t) {
  return new ic({
    check: "string_format",
    format: "ends_with",
    ...A(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ye(e) {
  return new ac({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function Fu(e) {
  return /* @__PURE__ */ Ye((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Lu() {
  return /* @__PURE__ */ Ye((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function qu() {
  return /* @__PURE__ */ Ye((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Bu() {
  return /* @__PURE__ */ Ye((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Ju() {
  return /* @__PURE__ */ Ye((e) => ea(e));
}
// @__NO_SIDE_EFFECTS__
function Vu(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...A(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Wu(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...A(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Hu(e, t) {
  const n = /* @__PURE__ */ Ku((r) => (r.addIssue = (s) => {
    if (typeof s == "string")
      r.issues.push(ht(s, r.value, n._zod.def));
    else {
      const o = s;
      o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = r.value), o.inst ?? (o.inst = n), o.continue ?? (o.continue = !n._zod.def.abort), r.issues.push(ht(o));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function Ku(e, t) {
  const n = new oe({
    check: "custom",
    ...A(t)
  });
  return n._zod.check = e, n;
}
function Dt(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? je,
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
function D(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  const s = e._zod.def, o = t.seen.get(e);
  if (o)
    return o.count++, n.schemaPath.includes(e) && (o.cycle = n.path), o.schema;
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
      const p = i.schema, f = t.processors[s.type];
      if (!f)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${s.type}`);
      f(e, t, p, l);
    }
    const d = e._zod.parent;
    d && (i.ref || (i.ref = d), D(d, t, l), t.seen.get(d).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Object.assign(i.schema, c), t.io === "input" && X(e) && (delete i.schema.examples, delete i.schema.default), t.io === "input" && "_prefault" in i.schema && ((r = i.schema).default ?? (r.default = i.schema._prefault)), delete i.schema._prefault, t.seen.get(e).schema;
}
function Ft(e, t) {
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
  const s = (i) => {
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
  }, o = (i) => {
    if (i[1].schema.$ref)
      return;
    const a = i[1], { ref: c, defId: u } = s(i);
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
      o(i);
      continue;
    }
    if (e.external) {
      const u = e.external.registry.get(i[0])?.id;
      if (t !== i[0] && u) {
        o(i);
        continue;
      }
    }
    if (e.metadataRegistry.get(i[0])?.id) {
      o(i);
      continue;
    }
    if (a.cycle) {
      o(i);
      continue;
    }
    if (a.count > 1 && e.reused === "ref") {
      o(i);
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
  const s = {};
  if (e.target === "draft-2020-12" ? s.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? s.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? s.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    const a = e.external.registry.get(t)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    s.$id = e.external.uri(a);
  }
  Object.assign(s, n.def ?? n.schema);
  const o = e.metadataRegistry.get(t)?.id;
  o !== void 0 && s.id === o && delete s.id;
  const i = e.external?.defs ?? {};
  for (const a of e.seen.entries()) {
    const c = a[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, i[c.defId] = c.def);
  }
  e.external || Object.keys(i).length > 0 && (e.target === "draft-2020-12" ? s.$defs = i : s.definitions = i);
  try {
    const a = JSON.parse(JSON.stringify(s));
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
    for (const s in r.shape)
      if (X(r.shape[s], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const s of r.options)
      if (X(s, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const s of r.items)
      if (X(s, n))
        return !0;
    return !!(r.rest && X(r.rest, n));
  }
  return !1;
}
const Qu = (e, t = {}) => (n) => {
  const r = Dt({ ...n, processors: t });
  return D(e, r), Ft(r, e), Lt(r, e);
}, qt = (e, t, n = {}) => (r) => {
  const { libraryOptions: s, target: o } = r ?? {}, i = Dt({ ...s ?? {}, target: o, io: t, processors: n });
  return D(e, i), Ft(i, e), Lt(i, e);
}, Gu = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, fo = (e, t, n, r) => {
  const s = n;
  s.type = "string";
  const { minimum: o, maximum: i, format: a, patterns: c, contentEncoding: u } = e._zod.bag;
  if (typeof o == "number" && (s.minLength = o), typeof i == "number" && (s.maxLength = i), a && (s.format = Gu[a] ?? a, s.format === "" && delete s.format, a === "time" && delete s.format), u && (s.contentEncoding = u), c && c.size > 0) {
    const l = [...c];
    l.length === 1 ? s.pattern = l[0].source : l.length > 1 && (s.allOf = [
      ...l.map((d) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: d.source
      }))
    ]);
  }
}, po = (e, t, n, r) => {
  const s = n, { minimum: o, maximum: i, format: a, multipleOf: c, exclusiveMaximum: u, exclusiveMinimum: l } = e._zod.bag;
  typeof a == "string" && a.includes("int") ? s.type = "integer" : s.type = "number";
  const d = typeof l == "number" && l >= (o ?? Number.NEGATIVE_INFINITY), p = typeof u == "number" && u <= (i ?? Number.POSITIVE_INFINITY), f = t.target === "draft-04" || t.target === "openapi-3.0";
  d ? f ? (s.minimum = l, s.exclusiveMinimum = !0) : s.exclusiveMinimum = l : typeof o == "number" && (s.minimum = o), p ? f ? (s.maximum = u, s.exclusiveMaximum = !0) : s.exclusiveMaximum = u : typeof i == "number" && (s.maximum = i), typeof c == "number" && (s.multipleOf = c);
}, Yu = (e, t, n, r) => {
  n.type = "boolean";
}, Xu = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("BigInt cannot be represented in JSON Schema");
}, el = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Symbols cannot be represented in JSON Schema");
}, tl = (e, t, n, r) => {
  t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, nl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Undefined cannot be represented in JSON Schema");
}, rl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Void cannot be represented in JSON Schema");
}, ho = (e, t, n, r) => {
  n.not = {};
}, mo = (e, t, n, r) => {
}, go = (e, t, n, r) => {
}, sl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Date cannot be represented in JSON Schema");
}, yo = (e, t, n, r) => {
  const s = e._zod.def, o = Bs(s.entries);
  o.every((i) => typeof i == "number") && (n.type = "number"), o.every((i) => typeof i == "string") && (n.type = "string"), n.enum = o;
}, bo = (e, t, n, r) => {
  const s = e._zod.def, o = [];
  for (const i of s.values)
    if (i === void 0) {
      if (t.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof i == "bigint") {
      if (t.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      o.push(Number(i));
    } else
      o.push(i);
  if (o.length !== 0) if (o.length === 1) {
    const i = o[0];
    n.type = i === null ? "null" : typeof i, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [i] : n.const = i;
  } else
    o.every((i) => typeof i == "number") && (n.type = "number"), o.every((i) => typeof i == "string") && (n.type = "string"), o.every((i) => typeof i == "boolean") && (n.type = "boolean"), o.every((i) => i === null) && (n.type = "null"), n.enum = o;
}, ol = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("NaN cannot be represented in JSON Schema");
}, il = (e, t, n, r) => {
  const s = n, o = e._zod.pattern;
  if (!o)
    throw new Error("Pattern not found in template literal");
  s.type = "string", s.pattern = o.source;
}, al = (e, t, n, r) => {
  const s = n, o = {
    type: "string",
    format: "binary",
    contentEncoding: "binary"
  }, { minimum: i, maximum: a, mime: c } = e._zod.bag;
  i !== void 0 && (o.minLength = i), a !== void 0 && (o.maxLength = a), c ? c.length === 1 ? (o.contentMediaType = c[0], Object.assign(s, o)) : (Object.assign(s, o), s.anyOf = c.map((u) => ({ contentMediaType: u }))) : Object.assign(s, o);
}, cl = (e, t, n, r) => {
  n.type = "boolean";
}, vo = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, ul = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Function types cannot be represented in JSON Schema");
}, _o = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, ll = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Map cannot be represented in JSON Schema");
}, fl = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Set cannot be represented in JSON Schema");
}, wo = (e, t, n, r) => {
  const s = n, o = e._zod.def, { minimum: i, maximum: a } = e._zod.bag;
  typeof i == "number" && (s.minItems = i), typeof a == "number" && (s.maxItems = a), s.type = "array", s.items = D(o.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
}, $o = (e, t, n, r) => {
  const s = n, o = e._zod.def;
  s.type = "object", s.properties = {};
  const i = o.shape;
  for (const u in i)
    s.properties[u] = D(i[u], t, {
      ...r,
      path: [...r.path, "properties", u]
    });
  const a = new Set(Object.keys(i)), c = new Set([...a].filter((u) => {
    const l = o.shape[u]._zod;
    return t.io === "input" ? l.optin === void 0 : l.optout === void 0;
  }));
  c.size > 0 && (s.required = Array.from(c)), o.catchall?._zod.def.type === "never" ? s.additionalProperties = !1 : o.catchall ? o.catchall && (s.additionalProperties = D(o.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (s.additionalProperties = !1);
}, So = (e, t, n, r) => {
  const s = e._zod.def, o = s.inclusive === !1, i = s.options.map((a, c) => D(a, t, {
    ...r,
    path: [...r.path, o ? "oneOf" : "anyOf", c]
  }));
  o ? n.oneOf = i : n.anyOf = i;
}, ko = (e, t, n, r) => {
  const s = e._zod.def, o = D(s.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), i = D(s.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (u) => "allOf" in u && Object.keys(u).length === 1, c = [
    ...a(o) ? o.allOf : [o],
    ...a(i) ? i.allOf : [i]
  ];
  n.allOf = c;
}, pl = (e, t, n, r) => {
  const s = n, o = e._zod.def;
  s.type = "array";
  const i = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = o.items.map((p, f) => D(p, t, {
    ...r,
    path: [...r.path, i, f]
  })), u = o.rest ? D(o.rest, t, {
    ...r,
    path: [...r.path, a, ...t.target === "openapi-3.0" ? [o.items.length] : []]
  }) : null;
  t.target === "draft-2020-12" ? (s.prefixItems = c, u && (s.items = u)) : t.target === "openapi-3.0" ? (s.items = {
    anyOf: c
  }, u && s.items.anyOf.push(u), s.minItems = c.length, u || (s.maxItems = c.length)) : (s.items = c, u && (s.additionalItems = u));
  const { minimum: l, maximum: d } = e._zod.bag;
  typeof l == "number" && (s.minItems = l), typeof d == "number" && (s.maxItems = d);
}, Ao = (e, t, n, r) => {
  const s = n, o = e._zod.def;
  s.type = "object";
  const i = o.keyType, c = i._zod.bag?.patterns;
  if (o.mode === "loose" && c && c.size > 0) {
    const l = D(o.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    s.patternProperties = {};
    for (const d of c)
      s.patternProperties[d.source] = l;
  } else
    (t.target === "draft-07" || t.target === "draft-2020-12") && (s.propertyNames = D(o.keyType, t, {
      ...r,
      path: [...r.path, "propertyNames"]
    })), s.additionalProperties = D(o.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  const u = i._zod.values;
  if (u) {
    const l = [...u].filter((d) => typeof d == "string" || typeof d == "number");
    l.length > 0 && (s.required = l);
  }
}, Oo = (e, t, n, r) => {
  const s = e._zod.def, o = D(s.innerType, t, r), i = t.seen.get(e);
  t.target === "openapi-3.0" ? (i.ref = s.innerType, n.nullable = !0) : n.anyOf = [o, { type: "null" }];
}, Eo = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType;
}, zo = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType, n.default = JSON.parse(JSON.stringify(s.defaultValue));
}, To = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType, t.io === "input" && (n._prefault = JSON.parse(JSON.stringify(s.defaultValue)));
}, jo = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType;
  let i;
  try {
    i = s.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  n.default = i;
}, Io = (e, t, n, r) => {
  const s = e._zod.def, o = s.in._zod.traits.has("$ZodTransform"), i = t.io === "input" ? o ? s.out : s.in : s.out;
  D(i, t, r);
  const a = t.seen.get(e);
  a.ref = i;
}, Co = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType, n.readOnly = !0;
}, dl = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType;
}, fr = (e, t, n, r) => {
  const s = e._zod.def;
  D(s.innerType, t, r);
  const o = t.seen.get(e);
  o.ref = s.innerType;
}, hl = (e, t, n, r) => {
  const s = e._zod.innerType;
  D(s, t, r);
  const o = t.seen.get(e);
  o.ref = s;
}, rs = {
  string: fo,
  number: po,
  boolean: Yu,
  bigint: Xu,
  symbol: el,
  null: tl,
  undefined: nl,
  void: rl,
  never: ho,
  any: mo,
  unknown: go,
  date: sl,
  enum: yo,
  literal: bo,
  nan: ol,
  template_literal: il,
  file: al,
  success: cl,
  custom: vo,
  function: ul,
  transform: _o,
  map: ll,
  set: fl,
  array: wo,
  object: $o,
  union: So,
  intersection: ko,
  tuple: pl,
  record: Ao,
  nullable: Oo,
  nonoptional: Eo,
  default: zo,
  prefault: To,
  catch: jo,
  pipe: Io,
  readonly: Co,
  promise: dl,
  optional: fr,
  lazy: hl
};
function ss(e, t) {
  if ("_idmap" in e) {
    const r = e, s = Dt({ ...t, processors: rs }), o = {};
    for (const c of r._idmap.entries()) {
      const [u, l] = c;
      D(l, s);
    }
    const i = {}, a = {
      registry: r,
      uri: t?.uri,
      defs: o
    };
    s.external = a;
    for (const c of r._idmap.entries()) {
      const [u, l] = c;
      Ft(s, l), i[u] = Lt(s, l);
    }
    if (Object.keys(o).length > 0) {
      const c = s.target === "draft-2020-12" ? "$defs" : "definitions";
      i.__shared = {
        [c]: o
      };
    }
    return { schemas: i };
  }
  const n = Dt({ ...t, processors: rs });
  return D(e, n), Ft(n, e), Lt(n, e);
}
const ml = /* @__PURE__ */ m("ZodISODateTime", (e, t) => {
  wc.init(e, t), V.init(e, t);
});
function gl(e) {
  return /* @__PURE__ */ Ou(ml, e);
}
const yl = /* @__PURE__ */ m("ZodISODate", (e, t) => {
  $c.init(e, t), V.init(e, t);
});
function bl(e) {
  return /* @__PURE__ */ Eu(yl, e);
}
const vl = /* @__PURE__ */ m("ZodISOTime", (e, t) => {
  Sc.init(e, t), V.init(e, t);
});
function _l(e) {
  return /* @__PURE__ */ zu(vl, e);
}
const wl = /* @__PURE__ */ m("ZodISODuration", (e, t) => {
  kc.init(e, t), V.init(e, t);
});
function $l(e) {
  return /* @__PURE__ */ Tu(wl, e);
}
const Sl = (e, t) => {
  Hs.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (n) => ha(e, n)
      // enumerable: false,
    },
    flatten: {
      value: (n) => da(e, n)
      // enumerable: false,
    },
    addIssue: {
      value: (n) => {
        e.issues.push(n), e.message = JSON.stringify(e.issues, In, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (n) => {
        e.issues.push(...n), e.message = JSON.stringify(e.issues, In, 2);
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
}, ue = /* @__PURE__ */ m("ZodError", Sl, {
  Parent: Error
}), kl = /* @__PURE__ */ cr(ue), Al = /* @__PURE__ */ ur(ue), Ol = /* @__PURE__ */ sn(ue), El = /* @__PURE__ */ on(ue), zl = /* @__PURE__ */ ya(ue), Tl = /* @__PURE__ */ ba(ue), jl = /* @__PURE__ */ va(ue), Il = /* @__PURE__ */ _a(ue), Cl = /* @__PURE__ */ wa(ue), xl = /* @__PURE__ */ $a(ue), Rl = /* @__PURE__ */ Sa(ue), Nl = /* @__PURE__ */ ka(ue), os = /* @__PURE__ */ new WeakMap();
function bt(e, t, n) {
  const r = Object.getPrototypeOf(e);
  let s = os.get(r);
  if (s || (s = /* @__PURE__ */ new Set(), os.set(r, s)), !s.has(t)) {
    s.add(t);
    for (const o in n) {
      const i = n[o];
      Object.defineProperty(r, o, {
        configurable: !0,
        enumerable: !1,
        get() {
          const a = i.bind(this);
          return Object.defineProperty(this, o, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          }), a;
        },
        set(a) {
          Object.defineProperty(this, o, {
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
const J = /* @__PURE__ */ m("ZodType", (e, t) => (B.init(e, t), Object.assign(e["~standard"], {
  jsonSchema: {
    input: qt(e, "input"),
    output: qt(e, "output")
  }
}), e.toJSONSchema = Qu(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.parse = (n, r) => kl(e, n, r, { callee: e.parse }), e.safeParse = (n, r) => Ol(e, n, r), e.parseAsync = async (n, r) => Al(e, n, r, { callee: e.parseAsync }), e.safeParseAsync = async (n, r) => El(e, n, r), e.spa = e.safeParseAsync, e.encode = (n, r) => zl(e, n, r), e.decode = (n, r) => Tl(e, n, r), e.encodeAsync = async (n, r) => jl(e, n, r), e.decodeAsync = async (n, r) => Il(e, n, r), e.safeEncode = (n, r) => Cl(e, n, r), e.safeDecode = (n, r) => xl(e, n, r), e.safeEncodeAsync = async (n, r) => Rl(e, n, r), e.safeDecodeAsync = async (n, r) => Nl(e, n, r), bt(e, "ZodType", {
  check(...n) {
    const r = this.def;
    return this.clone(Ae(r, {
      checks: [
        ...r.checks ?? [],
        ...n.map((s) => typeof s == "function" ? { _zod: { check: s, def: { check: "custom" }, onattach: [] } } : s)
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
    return this.check(Tf(n, r));
  },
  superRefine(n, r) {
    return this.check(jf(n, r));
  },
  overwrite(n) {
    return this.check(/* @__PURE__ */ Ye(n));
  },
  optional() {
    return us(this);
  },
  exactOptional() {
    return gf(this);
  },
  nullable() {
    return ls(this);
  },
  nullish() {
    return us(ls(this));
  },
  nonoptional(n) {
    return $f(this, n);
  },
  array() {
    return Xe(this);
  },
  or(n) {
    return cn([this, n]);
  },
  and(n) {
    return lf(this, n);
  },
  transform(n) {
    return fs(this, hf(n));
  },
  default(n) {
    return vf(this, n);
  },
  prefault(n) {
    return wf(this, n);
  },
  catch(n) {
    return kf(this, n);
  },
  pipe(n) {
    return fs(this, n);
  },
  readonly() {
    return Ef(this);
  },
  describe(n) {
    const r = this.clone();
    return je.add(r, { description: n }), r;
  },
  meta(...n) {
    if (n.length === 0)
      return je.get(this);
    const r = this.clone();
    return je.add(r, n[0]), r;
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
    return je.get(e)?.description;
  },
  configurable: !0
}), e)), xo = /* @__PURE__ */ m("_ZodString", (e, t) => {
  lr.init(e, t), J.init(e, t), e._zod.processJSONSchema = (r, s, o) => fo(e, r, s);
  const n = e._zod.bag;
  e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, bt(e, "_ZodString", {
    regex(...r) {
      return this.check(/* @__PURE__ */ Nu(...r));
    },
    includes(...r) {
      return this.check(/* @__PURE__ */ Mu(...r));
    },
    startsWith(...r) {
      return this.check(/* @__PURE__ */ Uu(...r));
    },
    endsWith(...r) {
      return this.check(/* @__PURE__ */ Du(...r));
    },
    min(...r) {
      return this.check(/* @__PURE__ */ Ut(...r));
    },
    max(...r) {
      return this.check(/* @__PURE__ */ uo(...r));
    },
    length(...r) {
      return this.check(/* @__PURE__ */ lo(...r));
    },
    nonempty(...r) {
      return this.check(/* @__PURE__ */ Ut(1, ...r));
    },
    lowercase(r) {
      return this.check(/* @__PURE__ */ Pu(r));
    },
    uppercase(r) {
      return this.check(/* @__PURE__ */ Zu(r));
    },
    trim() {
      return this.check(/* @__PURE__ */ Lu());
    },
    normalize(...r) {
      return this.check(/* @__PURE__ */ Fu(...r));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ qu());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ Bu());
    },
    slugify() {
      return this.check(/* @__PURE__ */ Ju());
    }
  });
}), Pl = /* @__PURE__ */ m("ZodString", (e, t) => {
  lr.init(e, t), xo.init(e, t), e.email = (n) => e.check(/* @__PURE__ */ ou(Zl, n)), e.url = (n) => e.check(/* @__PURE__ */ lu(Ml, n)), e.jwt = (n) => e.check(/* @__PURE__ */ Au(Xl, n)), e.emoji = (n) => e.check(/* @__PURE__ */ fu(Ul, n)), e.guid = (n) => e.check(/* @__PURE__ */ Xr(is, n)), e.uuid = (n) => e.check(/* @__PURE__ */ iu(Ot, n)), e.uuidv4 = (n) => e.check(/* @__PURE__ */ au(Ot, n)), e.uuidv6 = (n) => e.check(/* @__PURE__ */ cu(Ot, n)), e.uuidv7 = (n) => e.check(/* @__PURE__ */ uu(Ot, n)), e.nanoid = (n) => e.check(/* @__PURE__ */ pu(Dl, n)), e.guid = (n) => e.check(/* @__PURE__ */ Xr(is, n)), e.cuid = (n) => e.check(/* @__PURE__ */ du(Fl, n)), e.cuid2 = (n) => e.check(/* @__PURE__ */ hu(Ll, n)), e.ulid = (n) => e.check(/* @__PURE__ */ mu(ql, n)), e.base64 = (n) => e.check(/* @__PURE__ */ $u(Ql, n)), e.base64url = (n) => e.check(/* @__PURE__ */ Su(Gl, n)), e.xid = (n) => e.check(/* @__PURE__ */ gu(Bl, n)), e.ksuid = (n) => e.check(/* @__PURE__ */ yu(Jl, n)), e.ipv4 = (n) => e.check(/* @__PURE__ */ bu(Vl, n)), e.ipv6 = (n) => e.check(/* @__PURE__ */ vu(Wl, n)), e.cidrv4 = (n) => e.check(/* @__PURE__ */ _u(Hl, n)), e.cidrv6 = (n) => e.check(/* @__PURE__ */ wu(Kl, n)), e.e164 = (n) => e.check(/* @__PURE__ */ ku(Yl, n)), e.datetime = (n) => e.check(gl(n)), e.date = (n) => e.check(bl(n)), e.time = (n) => e.check(_l(n)), e.duration = (n) => e.check($l(n));
});
function Z(e) {
  return /* @__PURE__ */ su(Pl, e);
}
const V = /* @__PURE__ */ m("ZodStringFormat", (e, t) => {
  L.init(e, t), xo.init(e, t);
}), Zl = /* @__PURE__ */ m("ZodEmail", (e, t) => {
  pc.init(e, t), V.init(e, t);
}), is = /* @__PURE__ */ m("ZodGUID", (e, t) => {
  lc.init(e, t), V.init(e, t);
}), Ot = /* @__PURE__ */ m("ZodUUID", (e, t) => {
  fc.init(e, t), V.init(e, t);
}), Ml = /* @__PURE__ */ m("ZodURL", (e, t) => {
  dc.init(e, t), V.init(e, t);
}), Ul = /* @__PURE__ */ m("ZodEmoji", (e, t) => {
  hc.init(e, t), V.init(e, t);
}), Dl = /* @__PURE__ */ m("ZodNanoID", (e, t) => {
  mc.init(e, t), V.init(e, t);
}), Fl = /* @__PURE__ */ m("ZodCUID", (e, t) => {
  gc.init(e, t), V.init(e, t);
}), Ll = /* @__PURE__ */ m("ZodCUID2", (e, t) => {
  yc.init(e, t), V.init(e, t);
}), ql = /* @__PURE__ */ m("ZodULID", (e, t) => {
  bc.init(e, t), V.init(e, t);
}), Bl = /* @__PURE__ */ m("ZodXID", (e, t) => {
  vc.init(e, t), V.init(e, t);
}), Jl = /* @__PURE__ */ m("ZodKSUID", (e, t) => {
  _c.init(e, t), V.init(e, t);
}), Vl = /* @__PURE__ */ m("ZodIPv4", (e, t) => {
  Ac.init(e, t), V.init(e, t);
}), Wl = /* @__PURE__ */ m("ZodIPv6", (e, t) => {
  Oc.init(e, t), V.init(e, t);
}), Hl = /* @__PURE__ */ m("ZodCIDRv4", (e, t) => {
  Ec.init(e, t), V.init(e, t);
}), Kl = /* @__PURE__ */ m("ZodCIDRv6", (e, t) => {
  zc.init(e, t), V.init(e, t);
}), Ql = /* @__PURE__ */ m("ZodBase64", (e, t) => {
  Tc.init(e, t), V.init(e, t);
}), Gl = /* @__PURE__ */ m("ZodBase64URL", (e, t) => {
  Ic.init(e, t), V.init(e, t);
}), Yl = /* @__PURE__ */ m("ZodE164", (e, t) => {
  Cc.init(e, t), V.init(e, t);
}), Xl = /* @__PURE__ */ m("ZodJWT", (e, t) => {
  Rc.init(e, t), V.init(e, t);
}), Ro = /* @__PURE__ */ m("ZodNumber", (e, t) => {
  so.init(e, t), J.init(e, t), e._zod.processJSONSchema = (r, s, o) => po(e, r, s), bt(e, "ZodNumber", {
    gt(r, s) {
      return this.check(/* @__PURE__ */ ts(r, s));
    },
    gte(r, s) {
      return this.check(/* @__PURE__ */ vn(r, s));
    },
    min(r, s) {
      return this.check(/* @__PURE__ */ vn(r, s));
    },
    lt(r, s) {
      return this.check(/* @__PURE__ */ es(r, s));
    },
    lte(r, s) {
      return this.check(/* @__PURE__ */ bn(r, s));
    },
    max(r, s) {
      return this.check(/* @__PURE__ */ bn(r, s));
    },
    int(r) {
      return this.check(as(r));
    },
    safe(r) {
      return this.check(as(r));
    },
    positive(r) {
      return this.check(/* @__PURE__ */ ts(0, r));
    },
    nonnegative(r) {
      return this.check(/* @__PURE__ */ vn(0, r));
    },
    negative(r) {
      return this.check(/* @__PURE__ */ es(0, r));
    },
    nonpositive(r) {
      return this.check(/* @__PURE__ */ bn(0, r));
    },
    multipleOf(r, s) {
      return this.check(/* @__PURE__ */ ns(r, s));
    },
    step(r, s) {
      return this.check(/* @__PURE__ */ ns(r, s));
    },
    finite() {
      return this;
    }
  });
  const n = e._zod.bag;
  e.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), e.isFinite = !0, e.format = n.format ?? null;
});
function ie(e) {
  return /* @__PURE__ */ ju(Ro, e);
}
const ef = /* @__PURE__ */ m("ZodNumberFormat", (e, t) => {
  Nc.init(e, t), Ro.init(e, t);
});
function as(e) {
  return /* @__PURE__ */ Iu(ef, e);
}
const tf = /* @__PURE__ */ m("ZodAny", (e, t) => {
  Pc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => mo();
});
function ye() {
  return /* @__PURE__ */ Cu(tf);
}
const nf = /* @__PURE__ */ m("ZodUnknown", (e, t) => {
  Zc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => go();
});
function xn() {
  return /* @__PURE__ */ xu(nf);
}
const rf = /* @__PURE__ */ m("ZodNever", (e, t) => {
  Mc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => ho(e, n, r);
});
function sf(e) {
  return /* @__PURE__ */ Ru(rf, e);
}
const of = /* @__PURE__ */ m("ZodArray", (e, t) => {
  Uc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => wo(e, n, r, s), e.element = t.element, bt(e, "ZodArray", {
    min(n, r) {
      return this.check(/* @__PURE__ */ Ut(n, r));
    },
    nonempty(n) {
      return this.check(/* @__PURE__ */ Ut(1, n));
    },
    max(n, r) {
      return this.check(/* @__PURE__ */ uo(n, r));
    },
    length(n, r) {
      return this.check(/* @__PURE__ */ lo(n, r));
    },
    unwrap() {
      return this.element;
    }
  });
});
function Xe(e, t) {
  return /* @__PURE__ */ Vu(of, e, t);
}
const No = /* @__PURE__ */ m("ZodObject", (e, t) => {
  Fc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => $o(e, n, r, s), M(e, "shape", () => t.shape), bt(e, "ZodObject", {
    keyof() {
      return xe(Object.keys(this._zod.def.shape));
    },
    catchall(n) {
      return this.clone({ ...this._zod.def, catchall: n });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: xn() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: xn() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: sf() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: void 0 });
    },
    extend(n) {
      return aa(this, n);
    },
    safeExtend(n) {
      return ca(this, n);
    },
    merge(n) {
      return ua(this, n);
    },
    pick(n) {
      return oa(this, n);
    },
    omit(n) {
      return ia(this, n);
    },
    partial(...n) {
      return la(Po, this, n[0]);
    },
    required(...n) {
      return fa(Zo, this, n[0]);
    }
  });
});
function C(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...A(t)
  };
  return new No(n);
}
function af(e, t) {
  return new No({
    type: "object",
    shape: e,
    catchall: xn(),
    ...A(t)
  });
}
const cf = /* @__PURE__ */ m("ZodUnion", (e, t) => {
  Lc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => So(e, n, r, s), e.options = t.options;
});
function cn(e, t) {
  return new cf({
    type: "union",
    options: e,
    ...A(t)
  });
}
const uf = /* @__PURE__ */ m("ZodIntersection", (e, t) => {
  qc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => ko(e, n, r, s);
});
function lf(e, t) {
  return new uf({
    type: "intersection",
    left: e,
    right: t
  });
}
const cs = /* @__PURE__ */ m("ZodRecord", (e, t) => {
  Bc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => Ao(e, n, r, s), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ff(e, t, n) {
  return !t || !t._zod ? new cs({
    type: "record",
    keyType: Z(),
    valueType: e,
    ...A(t)
  }) : new cs({
    type: "record",
    keyType: e,
    valueType: t,
    ...A(n)
  });
}
const Rn = /* @__PURE__ */ m("ZodEnum", (e, t) => {
  Jc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (r, s, o) => yo(e, r, s), e.enum = t.entries, e.options = Object.values(t.entries);
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, s) => {
    const o = {};
    for (const i of r)
      if (n.has(i))
        o[i] = t.entries[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Rn({
      ...t,
      checks: [],
      ...A(s),
      entries: o
    });
  }, e.exclude = (r, s) => {
    const o = { ...t.entries };
    for (const i of r)
      if (n.has(i))
        delete o[i];
      else
        throw new Error(`Key ${i} not found in enum`);
    return new Rn({
      ...t,
      checks: [],
      ...A(s),
      entries: o
    });
  };
});
function xe(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new Rn({
    type: "enum",
    entries: n,
    ...A(t)
  });
}
const pf = /* @__PURE__ */ m("ZodLiteral", (e, t) => {
  Vc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => bo(e, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function pr(e, t) {
  return new pf({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...A(t)
  });
}
const df = /* @__PURE__ */ m("ZodTransform", (e, t) => {
  Wc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => _o(e, n), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new qs(e.constructor.name);
    n.addIssue = (o) => {
      if (typeof o == "string")
        n.issues.push(ht(o, n.value, t));
      else {
        const i = o;
        i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), i.input ?? (i.input = n.value), i.inst ?? (i.inst = e), n.issues.push(ht(i));
      }
    };
    const s = t.transform(n.value, n);
    return s instanceof Promise ? s.then((o) => (n.value = o, n.fallback = !0, n)) : (n.value = s, n.fallback = !0, n);
  };
});
function hf(e) {
  return new df({
    type: "transform",
    transform: e
  });
}
const Po = /* @__PURE__ */ m("ZodOptional", (e, t) => {
  ao.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => fr(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function us(e) {
  return new Po({
    type: "optional",
    innerType: e
  });
}
const mf = /* @__PURE__ */ m("ZodExactOptional", (e, t) => {
  Hc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => fr(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function gf(e) {
  return new mf({
    type: "optional",
    innerType: e
  });
}
const yf = /* @__PURE__ */ m("ZodNullable", (e, t) => {
  Kc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => Oo(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function ls(e) {
  return new yf({
    type: "nullable",
    innerType: e
  });
}
const bf = /* @__PURE__ */ m("ZodDefault", (e, t) => {
  Qc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => zo(e, n, r, s), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function vf(e, t) {
  return new bf({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vs(t);
    }
  });
}
const _f = /* @__PURE__ */ m("ZodPrefault", (e, t) => {
  Gc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => To(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function wf(e, t) {
  return new _f({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Vs(t);
    }
  });
}
const Zo = /* @__PURE__ */ m("ZodNonOptional", (e, t) => {
  Yc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => Eo(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function $f(e, t) {
  return new Zo({
    type: "nonoptional",
    innerType: e,
    ...A(t)
  });
}
const Sf = /* @__PURE__ */ m("ZodCatch", (e, t) => {
  Xc.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => jo(e, n, r, s), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function kf(e, t) {
  return new Sf({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const Af = /* @__PURE__ */ m("ZodPipe", (e, t) => {
  eu.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => Io(e, n, r, s), e.in = t.in, e.out = t.out;
});
function fs(e, t) {
  return new Af({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const Of = /* @__PURE__ */ m("ZodReadonly", (e, t) => {
  tu.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => Co(e, n, r, s), e.unwrap = () => e._zod.def.innerType;
});
function Ef(e) {
  return new Of({
    type: "readonly",
    innerType: e
  });
}
const zf = /* @__PURE__ */ m("ZodCustom", (e, t) => {
  nu.init(e, t), J.init(e, t), e._zod.processJSONSchema = (n, r, s) => vo(e, n);
});
function Tf(e, t = {}) {
  return /* @__PURE__ */ Wu(zf, e, t);
}
function jf(e, t) {
  return /* @__PURE__ */ Hu(e, t);
}
const Mo = /* @__PURE__ */ new WeakSet();
function Uo(e) {
  Mo.add(e);
}
function Ie(e) {
  return typeof e == "object" && e !== null && Mo.has(e);
}
function Do(e) {
  return Uo(e), e;
}
const Bt = /* @__PURE__ */ new WeakMap(), If = /* @__PURE__ */ new WeakMap();
function dr(e, t) {
  Bt.set(e, t);
}
const Jt = /* @__PURE__ */ new WeakMap();
function Nn(e, t) {
  return Jt.set(t, e), t;
}
function Cf(e, t) {
  const n = Bt.get(e);
  n && Bt.set(t, n);
  const r = Jt.get(e);
  r && Jt.set(t, r);
}
function hr(e, t) {
  if (e != null && typeof e == "object" && "_def" in e && !("_zod" in e)) throw new Error(`[OpenUI] Component "${t}" was defined with a Zod 3 schema. OpenUI requires Zod 4 schemas. If you're on zod@3.25+, import from "zod/v4" instead of "zod". See: https://zod.dev/v4/versioning`);
}
function se(e) {
  return e?._zod?.def;
}
function mr(e) {
  return se(e)?.type;
}
function Fo(e) {
  const t = mr(e);
  return t === "optional" || t === "default" || t === "nullable";
}
function et(e) {
  let t = e, n = se(t);
  for (; n?.type === "optional" || n?.type === "default" || n?.type === "nullable"; )
    t = n.innerType, n = se(t);
  return t;
}
function Lo(e) {
  return mr(et(e)) === "array";
}
function xf(e) {
  const t = se(et(e));
  if (t?.type === "array") return t.element ?? t.innerType;
}
function Rf(e) {
  const t = se(et(e));
  if (t?.type === "enum") {
    if (Array.isArray(t.values)) return t.values;
    if (t.entries && typeof t.entries == "object") return Object.keys(t.entries);
  }
}
function Nf(e, t) {
  try {
    const n = t?.get(e);
    if (n?.id) return n.id;
  } catch {
  }
  if (typeof e == "object" && e !== null) return Bt.get(e);
}
function Vt(e) {
  const t = se(e);
  if (t?.type === "union" && Array.isArray(t.options)) return t.options;
}
function Pf(e) {
  const t = se(e);
  if (t?.type === "object" && t.shape && typeof t.shape == "object") return t.shape;
}
function ze(e, t) {
  const n = Ie(e), r = Zf(et(e), t);
  if (r)
    return n ? `$binding<${r}>` : r;
}
function Zf(e, t) {
  const n = typeof e == "object" && e !== null && Jt.get(e);
  if (n) return `@${n}`;
  const r = Nf(e, t);
  if (r) return r;
  const s = Vt(e);
  if (s) {
    const c = s.map((u) => ze(u, t)).filter(Boolean);
    if (c.length > 0) return c.join(" | ");
  }
  if (Lo(e)) {
    const c = xf(e);
    if (!c) return;
    const u = ze(c, t);
    return u ? Vt(et(c)) !== void 0 ? `(${u})[]` : `${u}[]` : void 0;
  }
  const o = mr(e);
  if (o === "string") return "string";
  if (o === "number") return "number";
  if (o === "boolean") return "boolean";
  if (o === "any") return "any";
  if (o === "record") {
    const c = se(e);
    return `Record<${ze(c?.keyType, t) ?? "string"}, ${ze(c?.valueType, t) ?? "any"}>`;
  }
  const i = Rf(e);
  if (i) return i.map((c) => `"${c}"`).join(" | ");
  if (o === "literal") {
    const c = se(e)?.values;
    if (Array.isArray(c) && c.length === 1) {
      const u = c[0];
      return typeof u == "string" ? `"${u}"` : String(u);
    }
  }
  const a = Pf(e);
  return a ? `{${Object.entries(a).map(([c, u]) => {
    const l = Fo(u) ? "?" : "", d = ze(u, t);
    return d ? `${c}${l}: ${d}` : `${c}${l}`;
  }).join(", ")}}` : "any";
}
function Mf(e, t) {
  return Object.entries(e).map(([n, r]) => ({
    name: n,
    isOptional: Fo(r),
    isArray: Lo(r),
    typeAnnotation: ze(r, t)
  }));
}
function Uf(e, t) {
  return `${e}(${t.map((n) => n.typeAnnotation ? n.isOptional ? `${n.name}?: ${n.typeAnnotation}` : `${n.name}: ${n.typeAnnotation}` : n.isArray ? n.isOptional ? `[${n.name}]?` : `[${n.name}]` : n.isOptional ? `${n.name}?` : n.name).join(", ")})`;
}
function un(e, t, n, r) {
  const s = Uf(e, Mf(t._zod.def.shape, r)), o = n && ze(n, r);
  return o ? `${s} → ${o}` : s;
}
function qo(e, t) {
  if (hr(e, t), e?._zod?.def.type !== "object") throw new Error(`[OpenUI] "${t}" params must be a z.object().`);
}
function ne(e) {
  return qo(e.params, e.name), e.returns && hr(e.returns, e.name), e;
}
function Fe(e) {
  qo(e.params, e.name);
  const t = C({
    type: pr(e.name),
    params: e.params
  });
  return {
    ...e,
    ref: Nn(e.name, t)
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
const ps = (e) => e.reduce((t, n) => t + I(n), 0), ut = (e, t) => Array.isArray(e) ? e.map((n) => ut(n, t)) : t(I(e)), $e = () => cn([ie(), Xe(ie())]), Se = () => Xe(ye()), Et = () => C({ numbers: Xe(ie()) }), Bo = [
  ne({
    name: "Count",
    description: "Returns array length",
    params: C({ array: Se() }),
    returns: ie(),
    fn: ({ array: e }) => Array.isArray(e) ? e.length : 0
  }),
  ne({
    name: "First",
    description: "Returns first element of array",
    params: C({ array: Se() }),
    returns: ye(),
    fn: ({ array: e }) => Array.isArray(e) ? e[0] ?? null : null
  }),
  ne({
    name: "Last",
    description: "Returns last element of array",
    params: C({ array: Se() }),
    returns: ye(),
    fn: ({ array: e }) => Array.isArray(e) ? e[e.length - 1] ?? null : null
  }),
  ne({
    name: "Sum",
    description: "Sum of numeric array",
    params: Et(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) ? ps(e) : 0
  }),
  ne({
    name: "Avg",
    description: "Average of numeric array",
    params: Et(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? ps(e) / e.length : 0
  }),
  ne({
    name: "Min",
    description: "Minimum value in array",
    params: Et(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.min(t, I(n)), I(e[0])) : 0
  }),
  ne({
    name: "Max",
    description: "Maximum value in array",
    params: Et(),
    returns: ie(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.max(t, I(n)), I(e[0])) : 0
  }),
  ne({
    name: "Sort",
    description: 'Sort array by field. Direction: "asc" (default) or "desc"',
    params: C({
      array: Se(),
      field: Z(),
      direction: xe(["asc", "desc"]).optional()
    }),
    returns: Se(),
    fn: ({ array: e, field: t, direction: n }) => {
      if (!Array.isArray(e)) return e;
      const r = String(t ?? ""), s = String(n ?? "asc") === "desc";
      return [...e].sort((o, i) => {
        const a = r ? _n(o, r) : o, c = r ? _n(i, r) : i, u = typeof a == "number" || typeof a == "string" && !isNaN(Number(a)) && a !== "", l = typeof c == "number" || typeof c == "string" && !isNaN(Number(c)) && c !== "";
        if (u && l) {
          const p = I(a) - I(c);
          return s ? -p : p;
        }
        const d = String(a ?? "").localeCompare(String(c ?? ""));
        return s ? -d : d;
      });
    }
  }),
  ne({
    name: "Filter",
    description: "Filter array by field value",
    params: C({
      array: Se(),
      field: Z(),
      operator: xe([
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
      const s = String(t ?? ""), o = String(n ?? "==");
      return e.filter((i) => {
        const a = s ? _n(i, s) : i;
        switch (o) {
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
    params: C({
      number: $e(),
      decimals: ie().optional()
    }),
    returns: $e(),
    fn: ({ number: e, decimals: t }) => {
      const n = t != null ? I(t) : 0, r = Math.pow(10, n);
      return ut(e, (s) => Math.round(s * r) / r);
    }
  }),
  ne({
    name: "Abs",
    description: "Absolute value",
    params: C({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.abs)
  }),
  ne({
    name: "Floor",
    description: "Round down to nearest integer",
    params: C({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.floor)
  }),
  ne({
    name: "Ceil",
    description: "Round up to nearest integer",
    params: C({ number: $e() }),
    returns: $e(),
    fn: ({ number: e }) => ut(e, Math.ceil)
  }),
  {
    name: "Each",
    description: "Evaluate template for each element. varName is the loop variable — use it ONLY inside the template expression (inline). Do NOT create a separate statement for the template.",
    params: C({
      array: Se(),
      varName: Z(),
      template: ye()
    }),
    lazy: !0
  }
], Jo = Object.fromEntries(Bo.map((e) => [e.name, e])), ge = {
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
const Vo = () => C({
  type: pr("open_url"),
  url: Z()
}), Wo = () => C({
  type: pr("continue_conversation"),
  context: Z().optional()
}), gr = cn([
  Vo(),
  Wo(),
  C({
    type: Z(),
    params: ff(Z(), ye()).optional()
  })
]);
dr(gr, "ActionExpression");
function Df() {
  return gr;
}
const mt = {
  OpenUrl: { ref: Nn("OpenUrl", Vo()) },
  ToAssistant: { ref: Nn("ToAssistant", Wo()) }
}, Pn = {
  ActionExpression: gr,
  OpenUrl: mt.OpenUrl.ref,
  ToAssistant: mt.ToAssistant.ref
}, Ho = [
  {
    ...Fe({
      name: "Run",
      description: "Execute a Mutation or re-fetch a Query (ref must be a declared Query/Mutation)",
      params: C({ ref: wn("Query | Mutation") })
    }),
    lazy: !0
  },
  {
    ...Fe({
      name: "ToAssistant",
      description: 'Send a message to the assistant (for conversational buttons like "Tell me more", "Explain this"). The optional context is any value (object, array, string, number) passed to the assistant as hidden data, e.g. @ToAssistant("Show details", {orderId: 42})',
      params: C({
        message: Z(),
        context: ye().optional()
      })
    }),
    ref: mt.ToAssistant.ref,
    step: ({ message: e, context: t }) => ({
      type: ge.ToAssistant,
      message: String(e ?? ""),
      context: t ?? void 0
    })
  },
  {
    ...Fe({
      name: "OpenUrl",
      description: "Navigate to a URL",
      params: C({ url: Z() })
    }),
    ref: mt.OpenUrl.ref,
    step: ({ url: e }) => ({
      type: ge.OpenUrl,
      url: String(e ?? "")
    })
  },
  {
    ...Fe({
      name: "Set",
      description: "Set a $variable to a specific value",
      params: C({
        variable: wn("$variable"),
        value: ye()
      })
    }),
    lazy: !0
  },
  {
    ...Fe({
      name: "Reset",
      description: 'Reset $variables to their declared defaults; pass several to reset each (e.g. @Reset($title, $priority) restores $title="" and $priority="medium")',
      params: C({ variable: wn("$variable") })
    }),
    lazy: !0
  }
], Ko = Object.fromEntries(Ho.map((e) => [e.name, e])), ds = (e, t) => ({
  kind: e,
  params: Object.keys(t.params.shape).map((n) => ({
    name: n,
    required: !1
  })),
  builtin: !0,
  ...t.lazy ? { lazy: !0 } : {}
}), tt = new Map([
  ...Bo.map((e) => [e.name, ds("function", e)]),
  ...Ho.map((e) => [e.name, ds("action", e)]),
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
function Ff(e, t) {
  return tt.get(e)?.kind === "action" || !1;
}
const Be = {
  Query: "Query",
  Mutation: "Mutation"
};
function vt(e) {
  return e in Be;
}
const zt = "]]>openui:", Lf = /^\]\]>openui:([a-z]+)(?:\?(.*))?$/, qf = /([^\n])(?=\]\]>openui:content(?:\?|\r?\n|$))/g, Bf = /[^\n](\]\]>[a-z:]*)$/, hs = (e) => {
  try {
    return decodeURIComponent(e.replace(/\+/g, " "));
  } catch {
    return e;
  }
};
function Jf(e = "") {
  const t = {};
  for (const n of e.split("&")) {
    const r = n.indexOf("="), s = hs(r === -1 ? n : n.slice(0, r));
    s && (t[s] = r === -1 ? "" : hs(n.slice(r + 1)));
  }
  return t;
}
function Vf(e, { streaming: t } = {}) {
  if (!e.includes("]]>")) {
    const g = e.lastIndexOf(`
`), T = e.slice(g + 1);
    return {
      content: t && T !== "" && zt.startsWith(T) ? e.slice(0, Math.max(g, 0)).replace(/\r$/, "") : e,
      context: null,
      attributes: {},
      end: !1
    };
  }
  let n = e.replace(qf, `$1
`);
  const r = t ? Bf.exec(n) : null;
  r && `${zt}content`.startsWith(r[1]) && (n = n.slice(0, r.index + 1));
  const s = n.split(`
`), o = s[s.length - 1], i = t && o !== "" && (o.startsWith(zt) || zt.startsWith(o));
  i && s.pop();
  const a = [{
    kind: null,
    attributes: {},
    lines: []
  }], c = () => {
    const g = a[a.length - 1].lines;
    g.length && (g[g.length - 1] = g[g.length - 1].replace(/\r$/, ""));
  };
  let u = -1;
  for (const [g, T] of s.entries()) {
    const $ = Lf.exec(T.replace(/\r$/, ""));
    if (!$) {
      a[a.length - 1].lines.push(T);
      continue;
    }
    if (c(), $[1] === "end") {
      if (u = a.length - 1, g === s.length - 2 && s[g + 1] === "") break;
      continue;
    }
    a.push({
      kind: $[1],
      attributes: Jf($[2]),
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
function Wf(e) {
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
const Hf = /* @__PURE__ */ new Set([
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
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Hf.has(e.k);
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
        r.entries.forEach(([, s]) => n(s));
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
function Zn(e) {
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
        const r = Zn(n);
        if (!r) return;
        t.push(r.v);
      }
      return { v: t };
    }
    case "Obj": {
      const t = {};
      for (const [n, r] of e.entries) {
        const s = Zn(r);
        if (!s) return;
        t[n] = s.v;
      }
      return { v: t };
    }
    default:
      return;
  }
}
const Kf = [
  "string",
  "number",
  "boolean"
], Qf = {}, Gf = [];
function br(e) {
  return Array.isArray(e) ? "array" : typeof e;
}
function Qo(e) {
  return typeof e.$ref == "string" ? e.$ref.split("/").pop() : void 0;
}
function Go(e) {
  return "$ref" in e || "anyOf" in e || "oneOf" in e || "allOf" in e;
}
function Yo(e) {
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
function Yf(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = e, n = Qo(t);
  if (n) return n;
  const r = Yo(t);
  return r.enumValues ? r.enumValues.map((s) => JSON.stringify(s)).join("|") : r.expectedType ? r.expectedType : typeof t.type == "string" ? t.type : void 0;
}
function Xo(e, t) {
  return `${e}(${t.map((n) => {
    const r = Yf(n.schema), s = n.required ? `${n.name}*` : n.name;
    return r ? `${s}: ${r}` : s;
  }).join(", ")})`;
}
function Xf(e, t) {
  const n = typeof e;
  return t.enumValues ? !Kf.includes(n) || t.enumValues.includes(e) ? null : {
    expected: `one of [${t.enumValues.map((r) => JSON.stringify(r)).join(", ")}]`,
    actual: JSON.stringify(e)
  } : t.expectedType && t.expectedType !== n ? {
    expected: t.expectedType,
    actual: br(e)
  } : null;
}
function ep(e, t, n) {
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
    message: ep(t, n, r),
    statementId: e.currentStatementId,
    ...r.code === "no-root" && r.reason === "fallback" && { severity: "warning" }
  });
}
const K = /* @__PURE__ */ Symbol("invalid");
function vr(e, t) {
  return t !== void 0 ? t : e ? K : void 0;
}
function tp(e, t, n, r, s) {
  return Go(t) ? !1 : typeof t.type == "string" || Array.isArray(t.enum) || "const" in t ? (H(s, n, r, {
    code: "type-mismatch",
    expected: typeof t.type == "string" ? t.type : "a literal value",
    actual: `component "${e.typeName}"`
  }), !0) : !1;
}
function ei(e) {
  return (e.anyOf ?? e.oneOf ?? [e]).map(Qo);
}
function np(e, t) {
  const n = ei(e);
  return n.length > 0 && n.every((r) => r !== void 0 && t.cat?.has(r));
}
function rp(e, t, n, r, s) {
  if (typeof e != "object" || Array.isArray(e))
    return H(s, n, r, {
      code: "type-mismatch",
      expected: "object",
      actual: br(e)
    }), K;
  const o = e;
  let i;
  const a = t.properties && typeof t.properties == "object" ? t.properties : Qf, c = Array.isArray(t.required) ? t.required : Gf;
  let u = !1;
  if (!s.partial) for (const l of c) {
    const d = l in o;
    if (!d || o[l] == null) {
      const p = Kt(a[l]);
      if (p !== void 0) {
        (i ??= { ...o })[l] = p;
        continue;
      }
      H(s, n, `${r}/${l}`, { code: d ? "null-required" : "missing-required" }), u = !0;
    }
  }
  for (const l of Object.keys(a)) {
    if (!(l in o)) continue;
    const d = a[l];
    let p = _t(o[l], d, n, `${r}/${l}`, s);
    if (p === K && (p = vr(c.includes(l), Kt(d)), p === K)) {
      u = !0;
      continue;
    }
    p !== o[l] && (i ??= { ...o }, p === void 0 ? delete i[l] : i[l] = p);
  }
  return u ? K : i ?? o;
}
function sp(e, t, n, r, s) {
  if (!Array.isArray(e))
    return H(s, n, r, {
      code: "type-mismatch",
      expected: "array",
      actual: br(e)
    }), K;
  const o = t.items;
  if (!o || typeof o != "object" || Array.isArray(o)) return e;
  let i;
  for (let a = 0; a < e.length; a++) {
    const c = _t(e[a], o, n, `${r}/${a}`, s);
    c !== e[a] && !i && (i = e.slice(0, a)), i && c !== K && i.push(c);
  }
  return i ?? e;
}
function op(e, t, n, r, s) {
  const o = Yo(t);
  if (o.expectedType == null && o.enumValues == null || o.enumValues && s.partial) return !1;
  const i = Xf(e, o);
  return i ? (H(s, n, r, {
    code: "type-mismatch",
    ...i
  }), !0) : !1;
}
function _t(e, t, n, r, s) {
  if (!t || typeof t != "object" || Array.isArray(t)) return e;
  const o = t;
  if (e == null || be(e)) return e;
  if (G(e)) return tp(e, o, n, r, s) ? K : e;
  if (Go(o))
    return np(o, s) ? (H(s, n, r, {
      code: "type-mismatch",
      expected: ei(o).join(" | "),
      actual: Array.isArray(e) ? "array" : typeof e == "object" ? "plain object" : typeof e
    }), K) : e;
  const i = o.type;
  return i === "object" ? rp(e, o, n, r, s) : i === "array" ? sp(e, o, n, r, s) : op(e, o, n, r, s) ? K : e;
}
function xt(e) {
  if (e == null || typeof e != "object") return !1;
  if (be(e)) return !0;
  if (Array.isArray(e)) return e.some(xt);
  if (G(e)) return e.hasDynamicProps ?? Object.values(e.props).some(xt);
  const t = e;
  return Array.isArray(t.steps) ? !0 : Object.values(t).some(xt);
}
function ti(e, t) {
  return e.statementId === void 0 || e.statementId === t ? (e.statementId = t, e) : {
    ...e,
    statementId: t
  };
}
function ni(e, t, n) {
  if (t.visited.has(e) || !t.syms.has(e))
    return t.unres.push(e), n === "expr" ? {
      k: "Ph",
      n: e
    } : null;
  const r = t.syms.get(e);
  if (t.unreached?.delete(e), r.k === "Comp" && vt(r.name)) return {
    k: "RuntimeRef",
    n: e,
    refType: r.name === Be.Mutation ? "mutation" : "query"
  };
  const s = `${n}:${e}`, o = t.memo ??= /* @__PURE__ */ new Map();
  if (o.has(s)) return o.get(s);
  t.visited.add(e);
  try {
    return Rt(t, e, () => {
      const i = t.unres.length;
      let a = n === "value" ? We(r, t) : gt(r, t);
      return n === "value" && G(a) && (a = ti(a, e)), t.unres.length === i && o.set(s, a), a;
    });
  } finally {
    t.visited.delete(e);
  }
}
function Rt(e, t, n) {
  const r = e.currentStatementId;
  e.currentStatementId = t;
  try {
    return n();
  } finally {
    e.currentStatementId = r;
  }
}
function Qt(e, t) {
  return yr(t.cat).has(e) || vt(e);
}
function _r(e, t) {
  const n = {};
  for (let r = 0; r < t.length && r < e.length; r++) n[t[r].name] = e[r];
  return n;
}
function ip(e, t, n, r) {
  const { params: s } = n;
  t.length > s.length && H(r, e, "", {
    code: "excess-args",
    declared: s.length,
    got: t.length
  });
  const o = _r(t, s);
  let i = !1;
  const a = r.errors.length;
  for (const c of s) {
    const u = o[c.name], l = u ? Zn(u) : { v: void 0 };
    if (!l) continue;
    if (l.v == null) {
      if (!c.required || c.defaultValue !== void 0) continue;
      H(r, e, `/${c.name}`, {
        code: u ? "null-required" : "missing-required",
        signature: Xo(e, s)
      }), i = !0;
      continue;
    }
    let d = _t(l.v, c.schema, e, `/${c.name}`, r);
    d === K && (d = vr(c.required, c.defaultValue)), d === K ? i = !0 : d === void 0 ? delete o[c.name] : d !== l.v && (o[c.name] = Ht(d));
  }
  return n.kind === "action" && r.errors.length > a && (i = !0), i ? null : o;
}
function ri(e, t, n) {
  const r = e.args.map(n), s = yr(t.cat).get(e.name);
  if (!s || s.lazy) return {
    ...e,
    args: r
  };
  const o = s.builtin ? _r(r, s.params) : ip(e.name, r, s, t);
  return o ? {
    ...e,
    args: r,
    mappedProps: o
  } : s.kind === "action" ? {
    k: "Comp",
    name: "Action",
    args: [{
      k: "Arr",
      els: []
    }]
  } : { k: "Null" };
}
function si(e, t, n) {
  const r = yr(t.cat).get(e.name);
  if (r?.kind !== "function" || !r.lazy || e.args.length < 3) return null;
  const s = e.args[1], o = s.k === "Ref" ? s.n : s.k === "Str" ? s.v : null;
  if (!o) return null;
  const i = new Set(n);
  i.add(o);
  const a = e.args.map((c, u) => u === 1 ? c : Y(c, t, i));
  return {
    ...e,
    args: a
  };
}
function Y(e, t, n) {
  switch (e.k) {
    case "Ref":
      return n.has(e.n) ? e : ni(e.n, t, "expr");
    case "Ph":
      return e;
    case "Comp": {
      if (e.fn && !Qt(e.name, t))
        return H(t, e.name, "", { code: "unknown-function" }), { k: "Null" };
      const r = si(e, t, n);
      if (r) return r;
      if (Qt(e.name, t)) return ri(e, t, (i) => Y(i, t, n));
      const s = e.args.map((i) => Y(i, t, n)), o = t.cat?.get(e.name);
      if (o) {
        const i = {};
        for (let a = 0; a < o.params.length && a < s.length; a++) i[o.params[a].name] = s[a];
        return {
          ...e,
          args: s,
          mappedProps: i
        };
      }
      return H(t, e.name, "", {
        code: "unknown-component",
        available: t.cat && [...t.cat.keys()]
      }), {
        ...e,
        args: s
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
        entries: e.entries.map(([r, s]) => [r, Y(s, t, n)])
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
function gt(e, t) {
  return Y(e, t, /* @__PURE__ */ new Set());
}
function We(e, t) {
  switch (e.k) {
    case "Ref":
      return ni(e.n, t, "value");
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
        const s = We(r, t);
        s === null && (r.k === "Comp" || r.k === "Ref") || n.push(s);
      }
      return n;
    }
    case "Obj": {
      const n = {};
      for (const [r, s] of e.entries) n[r] = We(s, t);
      return n;
    }
    case "Comp": {
      const { name: n, args: r } = e;
      if (e.fn && !Qt(n, t))
        return H(t, n, "", { code: "unknown-function" }), null;
      if (vt(n))
        return H(t, n, "", { code: "inline-reserved" }), null;
      if (Qt(n, t)) {
        const a = si(e, t, /* @__PURE__ */ new Set());
        return a || ri(e, t, (c) => gt(c, t));
      }
      const s = t.cat?.get(n), o = {};
      if (s) {
        let a = !1;
        for (let u = 0; u < s.params.length && u < r.length; u++) {
          const l = s.params[u], d = We(r[u], t);
          if (o[l.name] = d, l.schema === void 0) continue;
          let p = _t(d, l.schema, n, `/${l.name}`, t);
          p === K && (p = vr(l.required, l.defaultValue), p === K ? a = !0 : p === void 0 && delete o[l.name]), p !== K && p !== void 0 && (o[l.name] = p);
        }
        r.length > s.params.length && H(t, n, "", {
          code: "excess-args",
          declared: s.params.length,
          got: r.length
        });
        const c = s.params.filter((u) => u.required && (!(u.name in o) || o[u.name] === null));
        if (c.length) {
          const u = c.filter((l) => l.defaultValue !== void 0 ? (o[l.name] = l.defaultValue, !1) : !0);
          if (u.length) {
            for (const l of u) H(t, n, `/${l.name}`, {
              code: l.name in o ? "null-required" : "missing-required",
              signature: Xo(n, s.params)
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
      const i = Object.values(o).some((a) => xt(a));
      return {
        type: "element",
        typeName: n,
        props: o,
        partial: t.partial,
        hasDynamicProps: i,
        ...e.componentId ? { componentId: e.componentId } : {}
      };
    }
    default:
      return Wf(e) ? gt(e, t) : e;
  }
}
function oi(e, t, n, r, s) {
  const o = ap(e, t, n, r, s);
  return $r(o) ? li(o) : o;
}
function ap(e, t, n, r, s) {
  if (e == null || typeof e != "object") return e;
  if (Mn(e)) return r && Ie(r) ? e : t.getState(e.target) ?? null;
  if (be(e)) {
    if (e.k === "StateRef" && r && Ie(r)) return {
      __reactive: "assign",
      target: e.n,
      expr: {
        k: "StateRef",
        n: "$value"
      }
    };
    const a = P(e, t, n);
    return G(a) ? s.recurseElement(a) : Array.isArray(a) ? a.map((c) => G(c) ? s.recurseElement(c) : c) : Mn(a) && !(r && Ie(r)) ? t.getState(a.target) ?? null : a;
  }
  if (typeof e == "string" && r && Ie(r)) return e;
  if (Array.isArray(e)) return e.map((a) => s.recurse(a, r));
  if (G(e)) return s.recurseElement(e);
  if ($r(e)) return e;
  const o = e;
  let i = !1;
  for (const a of Object.values(o)) if (typeof a == "object" && a !== null) {
    i = !0;
    break;
  }
  if (i) {
    const a = {};
    for (const [c, u] of Object.entries(o)) a[c] = s.recurse(u, r);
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
      return Object.fromEntries(e.entries.map(([r, s]) => [r, P(s, t)]));
    case "Comp": {
      const r = Jo[e.name];
      if (r)
        return r.lazy ? dp(e.name, e.args, t, n) : r.fn(wr(e, t));
      if (Ff(e.name)) return lp(e, t);
      const s = t.functions;
      if (s && Object.prototype.hasOwnProperty.call(s, e.name)) return cp(e.name, s[e.name], e, t);
      const o = t.actions;
      if (o && Object.prototype.hasOwnProperty.call(o, e.name)) {
        const i = o[e.name], a = ai(e, t, i.params);
        if (ci(a, i.params)) return { steps: [] };
        const c = Un(a, i.params, e.name, "", t, !0);
        if (c === K) return { steps: [] };
        const u = {
          type: "custom_action",
          name: e.name,
          params: c
        };
        return ui.add(u), { steps: [u] };
      }
      if (e.mappedProps) {
        const i = n?.library.components[e.name], a = {};
        for (const [u, l] of Object.entries(e.mappedProps)) {
          const d = i?.props?.shape?.[u];
          l.k === "StateRef" && d && Ie(d) ? a[u] = {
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
        const o = P(e.left, t);
        return o && P(e.right, t);
      }
      if (e.op === "||") {
        const o = P(e.left, t);
        return o || P(e.right, t);
      }
      const r = P(e.left, t), s = P(e.right, t);
      switch (e.op) {
        case "+":
          return typeof r == "string" || typeof s == "string" ? String(r ?? "") + String(s ?? "") : I(r) + I(s);
        case "-":
          return I(r) - I(s);
        case "*":
          return I(r) * I(s);
        case "/":
          return I(s) === 0 ? 0 : I(r) / I(s);
        case "%":
          return I(s) === 0 ? 0 : I(r) % I(s);
        case "==":
          return r == s;
        case "!=":
          return r != s;
        case ">":
          return I(r) > I(s);
        case "<":
          return I(r) < I(s);
        case ">=":
          return I(r) >= I(s);
        case "<=":
          return I(r) <= I(s);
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
      return r == null ? null : Array.isArray(r) ? e.field === "length" ? r.length : r.map((s) => s?.[e.field] ?? null) : r[e.field];
    }
    case "Index": {
      const r = P(e.obj, t), s = P(e.index, t);
      return r == null || s == null ? null : Array.isArray(r) ? r[I(s)] : r[String(s)];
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
  const r = n.library.components[e.typeName], s = {};
  for (const [o, i] of Object.entries(e.props)) {
    const a = r?.props?.shape?.[o];
    s[o] = ii(i, t, n, a);
  }
  return {
    ...e,
    props: s
  };
}
function ii(e, t, n, r) {
  return oi(e, t, n, r, {
    recurseElement: (s) => Gt(s, t, n),
    recurse: (s, o) => ii(s, t, n, o)
  });
}
function wr(e, t, n = tt.get(e.name)?.params ?? []) {
  const r = e.mappedProps ?? _r(e.args, n), s = {};
  for (const o in r) s[o] = P(r[o], t);
  return s;
}
function ai(e, t, n) {
  const r = wr(e, t, Object.keys(n.properties ?? {}).map((s) => ({
    name: s,
    required: !1
  })));
  for (const s in r) r[s] === null && !n.required?.includes(s) && delete r[s];
  return r;
}
function Un(e, t, n, r, s, o = !1) {
  const i = {
    errors: [],
    partial: !1
  }, a = _t(e, t, n, r, i);
  for (const c of i.errors) s.reportError?.(`@${n}: ${c.message}`);
  return o && i.errors.length > 0 ? K : a;
}
function ci(e, t) {
  return !!t.required?.some((n) => e[n] == null && Kt(t.properties?.[n]) === void 0);
}
function cp(e, t, n, r) {
  const s = ai(n, r, t.params);
  if (ci(s, t.params)) return null;
  const o = Un(s, t.params, e, "", r);
  if (o === K) return null;
  let i;
  try {
    i = t.fn(o);
  } catch (c) {
    return r.reportError?.(`@${e} threw: ${c instanceof Error ? c.message : String(c)}`), null;
  }
  if (!t.returns) return i;
  const a = Un(i, t.returns, e, "/returns", r);
  return a === K ? null : a ?? null;
}
function $r(e) {
  return typeof e == "object" && e !== null && Array.isArray(e.steps);
}
function up(e) {
  return li({ steps: e.flatMap((t) => $r(t) ? t.steps : t != null && typeof t == "object" && "type" in t ? [t] : []) });
}
const ui = /* @__PURE__ */ new WeakSet();
function li(e) {
  const t = (n) => n?.type !== "custom_action" || ui.has(n);
  return e.steps.every(t) ? e : {
    ...e,
    steps: e.steps.filter(t)
  };
}
function lp(e, t) {
  const { name: n, args: r } = e;
  if (n === "Action") {
    const i = r.length > 0 ? P(r[0], t) : [];
    return up(Array.isArray(i) ? i : []);
  }
  const s = Ko[n], o = s.step ? s.step(wr(e, t)) : fp(n, r);
  return { steps: o ? [o] : [] };
}
function fp(e, t) {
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
          const s = r.entries.find(([o]) => o === e.field);
          if (s) return s[1];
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
        entries: e.entries.map(([r, s]) => [r, re(s, t, n)])
      };
    case "Comp": {
      const r = (o) => re(o, t, n), s = {
        ...e,
        args: e.args.map(r)
      };
      return e.mappedProps && (s.mappedProps = pp(e.mappedProps, r)), s;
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
function pp(e, t) {
  const n = {};
  for (const r in e) n[r] = t(e[r]);
  return n;
}
function dp(e, t, n, r) {
  if (e === "Each") {
    if (t.length < 3) return [];
    const s = P(t[0], n);
    if (!Array.isArray(s)) return [];
    const o = t[1].k === "Ref" ? t[1].n : t[1].k === "Str" ? t[1].v : null;
    if (!o) return [];
    const i = t[2];
    return s.map((a, c) => {
      const u = re(i, o, a), l = {
        ...n,
        resolveRef: (p) => p === o ? a : n.resolveRef(p)
      }, d = P(u, l, r);
      return r && G(d) ? Gt(d, l, r) : d;
    });
  }
  return null;
}
const hp = 1, ms = 2, gs = 3, $n = 4, at = 5, Sn = 6, Tt = 7, ys = 8, mp = 9;
function Dn(e) {
  let t = 0;
  const n = () => e[t] ?? { t: 13 }, r = () => {
    const p = n();
    return t++, p;
  }, s = (p) => {
    n().t === p && t++;
  };
  function o(p) {
    switch (p.t) {
      case 34:
        return hp;
      case 32:
        return ms;
      case 31:
        return gs;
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
        return Tt;
      case 19:
      case 3:
        return mp;
      default:
        return 0;
    }
  }
  function i(p = 0) {
    let f = a();
    for (; o(n()) > p; ) f = c(f);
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
        operand: i(ys)
      };
    if (p.t === 21)
      return r(), {
        k: "UnaryOp",
        op: "-",
        operand: i(ys)
      };
    if (p.t === 1) {
      r();
      const f = i(0);
      return s(2), f;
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
        right: i(Tt)
      };
    if (f.t === 23)
      return r(), {
        k: "BinOp",
        op: "/",
        left: p,
        right: i(Tt)
      };
    if (f.t === 24)
      return r(), {
        k: "BinOp",
        op: "%",
        left: p,
        right: i(Tt)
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
        right: i(gs)
      };
    if (f.t === 32)
      return r(), {
        k: "BinOp",
        op: "||",
        left: p,
        right: i(ms)
      };
    if (f.t === 34) {
      r();
      const h = i(0);
      return s(8), {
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
      return s(4), {
        k: "Index",
        obj: p,
        index: h
      };
    }
    return p;
  }
  function u() {
    const p = n().v;
    r(), s(1);
    const f = [];
    for (; n().t !== 2 && n().t !== 13; )
      f.push(i(0)), n().t === 7 && r();
    return s(2), {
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
    return s(4), {
      k: "Arr",
      els: p
    };
  }
  function d() {
    r();
    const p = [];
    for (; n().t !== 6 && n().t !== 13; ) {
      const f = n(), h = f.t === 16 || f.t === 14 || f.t === 17 || f.t === 15 ? (r(), String(f.v)) : f.t === 18 ? (r(), f.v.replace(/^\$/, "")) : (r(), "?");
      s(8), p.push([h, i(0)]), n().t === 7 && r();
    }
    return s(6), {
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
    const s = e[n];
    if (s === `
`) {
      t.push({
        t: 0,
        start: n
      }), n++;
      continue;
    }
    if (s === "(") {
      t.push({ t: 1 }), n++;
      continue;
    }
    if (s === ")") {
      t.push({ t: 2 }), n++;
      continue;
    }
    if (s === "[") {
      t.push({ t: 3 }), n++;
      continue;
    }
    if (s === "]") {
      t.push({ t: 4 }), n++;
      continue;
    }
    if (s === "{") {
      t.push({ t: 5 }), n++;
      continue;
    }
    if (s === "}") {
      t.push({ t: 6 }), n++;
      continue;
    }
    if (s === ",") {
      t.push({ t: 7 }), n++;
      continue;
    }
    if (s === ":") {
      t.push({ t: 8 }), n++;
      continue;
    }
    if (s === "=") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 25 }), n += 2) : (t.push({ t: 9 }), n++);
      continue;
    }
    if (s === "!") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 26 }), n += 2) : (t.push({ t: 33 }), n++);
      continue;
    }
    if (s === ">") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 29 }), n += 2) : (t.push({ t: 27 }), n++);
      continue;
    }
    if (s === "<") {
      n + 1 < r && e[n + 1] === "=" ? (t.push({ t: 30 }), n += 2) : (t.push({ t: 28 }), n++);
      continue;
    }
    if (s === "&") {
      n + 1 < r && e[n + 1] === "&" ? (t.push({ t: 31 }), n += 2) : (t.push({ t: 31 }), n++);
      continue;
    }
    if (s === "|") {
      n + 1 < r && e[n + 1] === "|" ? (t.push({ t: 32 }), n += 2) : (t.push({ t: 32 }), n++);
      continue;
    }
    if (s === ".") {
      t.push({ t: 19 }), n++;
      continue;
    }
    if (s === "?") {
      t.push({ t: 34 }), n++;
      continue;
    }
    if (s === "+") {
      t.push({ t: 20 }), n++;
      continue;
    }
    if (s === "*") {
      t.push({ t: 22 }), n++;
      continue;
    }
    if (s === "#" || s === "/" && e[n + 1] === "/") {
      for (; n < r && e[n] !== `
`; ) n++;
      continue;
    }
    if (s === "/") {
      t.push({ t: 23 }), n++;
      continue;
    }
    if (s === "%") {
      t.push({ t: 24 }), n++;
      continue;
    }
    if (s === '"') {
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
    if (s === "'") {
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
    if (s === "-") {
      const a = t.length > 0 ? t[t.length - 1] : null;
      if (!(!(a != null && (a.t === 15 || a.t === 14 || a.t === 16 || a.t === 17 || a.t === 2 || a.t === 4 || a.t === 10 || a.t === 11 || a.t === 12 || a.t === 18 || a.t === 35)) && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9")) {
        t.push({ t: 21 }), n++;
        continue;
      }
    }
    const o = s >= "0" && s <= "9", i = s === "-" && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9";
    if (o || i) {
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
    if (s === "$" && n + 1 < r && (e[n + 1] >= "a" && e[n + 1] <= "z" || e[n + 1] >= "A" && e[n + 1] <= "Z" || e[n + 1] === "_")) {
      const a = n;
      for (n++; n < r && (e[n] >= "a" && e[n] <= "z" || e[n] >= "A" && e[n] <= "Z" || e[n] >= "0" && e[n] <= "9" || e[n] === "_"); ) n++;
      t.push({
        t: 18,
        v: e.slice(a, n),
        start: a
      });
      continue;
    }
    if (s >= "a" && s <= "z" || s >= "A" && s <= "Z" || s === "_") {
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
      const u = s >= "A" && s <= "Z" ? 17 : 16;
      t.push({
        t: u,
        v: c,
        start: a
      });
      continue;
    }
    if (s === "@" && n + 1 < r && (e[n + 1] >= "a" && e[n + 1] <= "z" || e[n + 1] >= "A" && e[n + 1] <= "Z" || e[n + 1] === "_")) {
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
function gp(e) {
  const t = [];
  let n = !1, r = !1;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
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
  let s = e;
  n && (r && (s += "\\"), s += n);
  for (let o = t.length - 1; o >= 0; o--) s += t[o] === "(" ? ")" : t[o] === "[" ? "]" : "}";
  return {
    text: s,
    wasIncomplete: !0
  };
}
function Ln(e) {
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
    const s = r.v, o = r.t;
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
      id: s,
      idTokenType: o,
      tokens: i,
      start: r.start,
      end: e[n]?.start
    });
  }
  return t;
}
function bs(e = !0) {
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
function vs(e) {
  if (!be(e)) return [];
  const t = /* @__PURE__ */ new Set();
  return nt(e, (n) => {
    n.k === "StateRef" && t.add(n.n);
  }), [...t];
}
function yp(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n && nt(n, (r) => {
      r.k === "RuntimeRef" && r.refType === "query" && t.add(r.n);
    });
  return [...t];
}
function bp(e) {
  const t = new Map(e.map((a, c) => [a.statementId, c])), n = new Map(e.map((a) => [a.statementId, a.waitFor ?? []])), r = /* @__PURE__ */ new Set(), s = [], o = [], i = (a) => {
    s.push(a);
    for (const c of n.get(a)) {
      const u = s.indexOf(c);
      u >= 0 ? o.push(s.slice(u).sort((l, d) => t.get(l) - t.get(d))) : n.has(c) && !r.has(c) && i(c);
    }
    s.pop(), r.add(a);
  };
  for (const a of e) r.has(a.statementId) || i(a.statementId);
  return o;
}
function qn(e, t) {
  return be(e) ? vp(e) ? P(e, {
    getState: (n) => t[n] ?? null,
    resolveRef: () => null
  }) : null : Array.isArray(e) ? e.map((n) => qn(n, t)) : e && typeof e == "object" && !G(e) ? Object.fromEntries(Object.entries(e).map(([n, r]) => [n, qn(r, t)])) : e;
}
function vp(e) {
  let t = !0;
  return nt(e, (n) => {
    n.k === "Comp" && tt.get(n.name)?.kind !== "function" && (t = !1);
  }), t;
}
function _s(e, t) {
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
function _p(e, t, n) {
  const r = {}, s = [], o = [];
  for (const i of e) switch (i.kind) {
    case "state":
      r[i.id] = qn(We(i.init, t), r);
      break;
    case "query": {
      const a = Rt(t, i.id, () => i.call.args.map((l) => gt(l, t))), c = vs(a[1]), u = yp([a[0], a[1]]);
      s.push({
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
      const a = Rt(t, i.id, () => i.call.args.map((c) => gt(c, t)));
      o.push({
        statementId: i.id,
        toolAST: a[0] ?? null,
        argsAST: a[1] ?? null
      });
      break;
    }
  }
  for (const i of bp(s)) Rt(t, i[0], () => H(t, "Query", "", {
    code: "query-cycle",
    cycle: i
  }));
  for (const i of e) {
    const a = i.kind === "state" ? [i.init] : i.kind === "value" ? [i.expr] : i.kind === "query" || i.kind === "mutation" ? i.call.args : [];
    for (const c of a) for (const u of vs(c))
      u === n?.name && n.stmts.has(i) || u in r || (r[u] = null);
  }
  return {
    stateDeclarations: r,
    queryStatements: s,
    mutationStatements: o
  };
}
const ws = "root";
function ln(e) {
  return e?.k === "Comp" && !e.fn && !Wt(e.name) && !vt(e.name);
}
function wp(e, t) {
  if (e.has(ws)) return {
    id: ws,
    fallback: !1
  };
  for (const n of e.values()) if (n.kind === "value" && ln(n.expr) && n.expr.name === t) return {
    id: n.id,
    fallback: !0
  };
  return null;
}
function $p(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (; e?.k === "Ref" && !n.has(e.n); )
    n.add(e.n), e = t.get(e.n);
  return ln(e);
}
function Sp(e) {
  let t = !1;
  return nt(e, (n) => {
    ln(n) && (t = !0);
  }), t;
}
const $s = /* @__PURE__ */ new WeakSet(), kp = /* @__PURE__ */ new WeakMap();
function kn(e, t, n, r, s, o, i) {
  const a = wp(e, o), c = /* @__PURE__ */ new Map();
  for (const [O, x] of e) {
    const q = x.kind === "state" ? x.init : x.expr;
    if (c.set(O, q), !$s.has(q)) {
      $s.add(q);
      let de = 0;
      nt(q, (le) => {
        ln(le) && (le.componentId = le === q ? O : `${O}.${de++}`);
      });
    }
  }
  const u = [], l = [], d = /* @__PURE__ */ new Set();
  for (const [O, x] of e)
    O !== a?.id && (x.kind === "state" || x.kind === "query" || x.kind === "mutation" || d.add(O));
  const p = {
    syms: c,
    cat: s,
    errors: l,
    unres: u,
    visited: /* @__PURE__ */ new Set(),
    partial: n,
    currentStatementId: a?.id,
    unreached: d
  };
  let f = null, h;
  if (a) {
    const O = We(c.get(a.id), p);
    G(O) ? f = ti(O, a.id) : be(O) && Sp(O) && (h = O);
  }
  const { stateDeclarations: b, queryStatements: g, mutationStatements: T } = _p(t, p, i);
  p.currentStatementId = a?.id;
  const $ = o ?? "";
  a ? !f && !h && !$p(c.get(a.id), c) ? H(p, $, "", {
    code: "no-root",
    reason: "not-component"
  }) : a.fallback && H(p, $, "", {
    code: "no-root",
    reason: f ? "fallback" : "missing"
  }) : H(p, $, "", {
    code: "no-root",
    reason: "missing"
  });
  const j = a ? [...d] : [], k = {
    root: f,
    ...h ? { rootExpression: h } : {},
    meta: {
      incomplete: n,
      unresolved: u,
      orphaned: j,
      statementCount: r,
      errors: l
    },
    stateDeclarations: b,
    queryStatements: g,
    mutationStatements: T
  };
  return kp.set(k, {
    statements: c,
    cat: s
  }), k;
}
const Yt = /^\s*\$?[A-Za-z_]\w*\s*=(?!=)/, Ap = /^[ \t]*```[ \t]*([\w.+-]*)[ \t]*(.*?)[ \t]*\r?$/;
function Op(e, t) {
  return Yt.test(t) ? t : e && /^=(?!=)/.test(t) ? e + " " + t : null;
}
function Ep(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t.open ? r === "\\" ? n++ : r === '"' && (t.open = !1) : r === '"' ? t.open = !0 : r === "(" || r === "[" || r === "{" ? t.depth++ : (r === ")" || r === "]" || r === "}") && t.depth > 0 && t.depth--;
  }
}
function zp(e) {
  return Yt.test(e.replace(/^(\s*(\/\/|#)[^\n]*\n)+/, ""));
}
function fi(e) {
  if (!e.includes("```")) return e;
  const t = [], n = [];
  let r = null, s = !1;
  const o = {
    open: !1,
    depth: 0
  };
  for (const i of e.split(`
`)) {
    const a = o.open ? null : Ap.exec(i);
    if (!a) {
      if (s) continue;
      (r ?? n).push(i), (o.open || o.depth > 0 || r !== null || Yt.test(i)) && Ep(i, o);
      continue;
    }
    o.depth = 0;
    const [, c = "", u = ""] = a;
    if (r !== null) {
      s || t.push(r.join(`
`)), r = null, s = !1;
      continue;
    }
    if (u.includes("```")) continue;
    const l = Op(c, u);
    s = c.toLowerCase() === "openui-js", r = l === null ? [] : [l];
  }
  return r !== null && !s && t.push(r.join(`
`)), t.some(zp) ? t.join(`
`) : n.some((i) => Yt.test(i)) || t.every((i) => i.trim() === "") ? n.join(`
`) : t.join(`
`);
}
function Tp(e) {
  let t = !1;
  return e.split(`
`).map((n) => {
    for (let r = 0; r < n.length; r++) {
      const s = n[r];
      if (t) {
        if (s === "\\" && r + 1 < n.length) {
          r++;
          continue;
        }
        s === t && (t = !1);
        continue;
      }
      if (s === '"' || s === "'") {
        t = s;
        continue;
      }
      if (s === "/" && n[r + 1] === "/" || s === "#") return n.substring(0, r).trimEnd();
    }
    return n;
  }).join(`
`);
}
function jp(e) {
  return Tp(fi(e.trim())).trim();
}
function Ip(e, t) {
  let n = "", r = "", s = 0;
  const o = /* @__PURE__ */ new Map();
  let i = 0;
  function a(p) {
    const f = p.trim();
    if (f)
      for (const h of Ln(Fn(f))) {
        const b = _s(h, Dn(h.tokens));
        o.set(h.id, b), i++;
      }
  }
  function c() {
    const p = jp(n);
    p.startsWith(r.slice(0, s)) || (s = 0, o.clear(), i = 0), r = p;
  }
  function u() {
    let p = 0, f = 0, h = !1, b = !1, g = s;
    for (let T = s; T < r.length; T++) {
      const $ = r[T];
      if (b) {
        b = !1;
        continue;
      }
      if ($ === "\\" && h) {
        b = !0;
        continue;
      }
      if (h) {
        $ === h && (h = !1);
        continue;
      }
      if ($ === '"' || $ === "'") {
        h = $;
        continue;
      }
      if ($ === "(" || $ === "[" || $ === "{") p++;
      else if ($ === ")" || $ === "]" || $ === "}") p = Math.max(0, p - 1);
      else if ($ === "?" && p === 0) f++;
      else if ($ === ":" && p === 0 && f > 0) f--;
      else if ($ === `
` && p <= 0 && f <= 0) {
        let j = T + 1;
        for (; j < r.length && (r[j] === " " || r[j] === "	" || r[j] === "\r" || r[j] === `
`); ) j++;
        if (j < r.length && (r[j] === "?" || r[j] === ":" && f > 0)) continue;
        const k = r.slice(g, T).trim();
        k && a(k), g = T + 1, s = T + 1;
      }
    }
    return g;
  }
  function l(p = !1) {
    c();
    const f = u(), h = r.slice(f).trim();
    if (!h)
      return i === 0 ? bs() : kn(o, [...o.values()], !1, i, e, t);
    const { text: b, wasIncomplete: g } = gp(h), T = Ln(Fn(b));
    if (!T.length)
      return i === 0 ? bs(g) : kn(o, [...o.values()], g, i, e, t);
    const $ = new Map(o), j = /* @__PURE__ */ new Set();
    for (const x of T) {
      if (o.has(x.id) && g) continue;
      const q = _s(x, Dn(x.tokens));
      $.set(x.id, q), j.add(q);
    }
    const k = p ? void 0 : /\$\w+$/.exec(n)?.[0], O = k && h.endsWith(k) && !new RegExp(`\\${k}(?!\\w)`).test(h.slice(0, -k.length)) ? k : void 0;
    return kn($, [...$.values()], g, i + T.length, e, t, O ? {
      name: O,
      stmts: j
    } : void 0);
  }
  function d() {
    n = "", r = "", s = 0, o.clear(), i = 0;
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
function Bn(e, t, n) {
  if (!e || typeof e != "object") return e;
  const { $ref: r, ...s } = e;
  if (typeof r == "string")
    return !t.has(r) || n?.has(r) ? e : {
      ...Bn(t.get(r), t, new Set(n).add(r)),
      ...s
    };
  const o = Array.isArray(e) ? [...e] : { ...e };
  let i = !1;
  for (const [a, c] of Object.entries(o))
    o[a] = Bn(c, t, n), i ||= o[a] !== c;
  return i ? o : e;
}
function An(e, t) {
  const n = e.properties ?? {}, r = e.required ?? [];
  return Object.keys(n).map((s) => {
    const o = t.size ? Bn(n[s], t) : n[s];
    return {
      name: s,
      required: r.includes(s),
      defaultValue: Kt(o),
      schema: o
    };
  });
}
function Cp(e) {
  const t = /* @__PURE__ */ new Map(), n = e.properties && new Set(Object.keys(e.properties)), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set([...Object.keys(Pn), ...Object.keys(e.actions ?? {})]);
  for (const [o, i] of Object.entries(e.$defs ?? {}))
    /^__schema\d+$/.test(o) || (n ? !n.has(o) : s.has(o)) && r.set(`#/$defs/${o}`, i);
  for (const [o, i] of Object.entries(e.$defs ?? {}))
    (n ? !n.has(o) : r.has(`#/$defs/${o}`)) || t.set(o, { params: An(i, r) });
  t.callDefs = new Map(tt);
  for (const [o, i] of Object.entries(e.functions ?? {})) t.callDefs.set(o, {
    kind: "function",
    params: An(i.params, r)
  });
  for (const [o, i] of Object.entries(e.actions ?? {})) t.callDefs.set(o, {
    kind: "action",
    params: An(i.params, r)
  });
  return t;
}
function xp(e, t) {
  return Ip(Cp(e), t);
}
function Rp(e, t) {
  if (!t?.properties) return;
  const n = new Set(t.required ?? []);
  return `Signature: ${e}(${Object.keys(t.properties).map((r) => n.has(r) ? `${r}*` : r).join(", ")}) — * marks required`;
}
function Np(e, t, n) {
  return e.map((r) => {
    const s = {
      source: "parser",
      code: r.code,
      message: r.message,
      component: r.component,
      path: r.path || void 0,
      statementId: r.statementId,
      ...r.severity && { severity: r.severity }
    };
    return r.code === "unknown-component" && n.length ? s.hint = `Available components: ${n.join(", ")}` : r.code === "missing-required" || r.code === "null-required" ? s.hint = Rp(r.component, t.$defs?.[r.component]) : r.code === "inline-reserved" && (s.hint = `Declare as a top-level statement: myVar = ${r.component}(...)`), s;
  });
}
function Jn(e, t) {
  if (e.hasDynamicProps === !1) return e;
  const n = { library: t.library }, r = t.library.components[e.typeName], s = {};
  let o = "";
  const i = (c) => {
    t.errors?.push({
      source: "runtime",
      code: "runtime-error",
      component: e.typeName,
      statementId: e.statementId,
      message: `Evaluating prop "${o}" on ${e.typeName} failed: ${c}`,
      hint: `Check the expression used for prop "${o}"`
    });
  }, a = t.ctx.functions || t.ctx.actions ? {
    ...t,
    ctx: {
      ...t.ctx,
      reportError: i
    }
  } : t;
  for (const [c, u] of Object.entries(e.props)) {
    o = c;
    const l = r?.props?.shape?.[o];
    try {
      s[o] = pi(u, a, n, l);
    } catch (d) {
      s[o] = u, i(d instanceof Error ? d.message : String(d));
    }
  }
  return {
    ...e,
    props: s
  };
}
function Pp(e, t) {
  if (e.root) return Jn(e.root, t);
  if (!e.rootExpression) return null;
  const n = P(e.rootExpression, t.ctx, { library: t.library });
  return G(n) ? Jn(n, t) : (t.errors?.push({
    source: "runtime",
    code: "no-root",
    statementId: "root",
    message: "root does not evaluate to a component"
  }), null);
}
function pi(e, t, n, r) {
  return oi(e, t.ctx, n, r, {
    recurseElement: (s) => Jn(s, t),
    recurse: (s, o) => pi(s, t, n, o)
  });
}
var Vn = class extends Error {
  toolErrorText;
  constructor(e) {
    super(`MCP tool error: ${e || "Unknown error"}`), this.name = "McpToolError", this.toolErrorText = e;
  }
};
function Zp(e) {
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
var Wn = class extends Error {
  toolName;
  availableTools;
  constructor(e, t = []) {
    super(`[openui] No handler for tool "${e}". Available: ${t.join(", ") || "(none)"}`), this.name = "ToolNotFoundError", this.toolName = e, this.availableTools = t;
  }
};
function Ss(e) {
  return JSON.stringify(e, (t, n) => {
    if (n && typeof n == "object" && !Array.isArray(n)) {
      const r = {};
      for (const s of Object.keys(n).sort()) r[s] = n[s];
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
function Mp(e, t, n) {
  const r = n != null ? "::" + Ss(n) : "";
  return e + "::" + Ss(t) + r;
}
function Up(e, t, n) {
  const r = e.toolAST ? P(e.toolAST, t) : "", s = {};
  for (const o of e.deps ?? []) s[o] = t.getState(o);
  return Object.assign(s, n?.(r)), {
    statementId: e.statementId,
    toolName: r,
    args: e.argsAST ? P(e.argsAST, t) : null,
    defaults: e.defaultsAST ? P(e.defaultsAST, t) : null,
    refreshInterval: e.refreshAST ? P(e.refreshAST, t) : void 0,
    deps: Object.keys(s).length > 0 ? s : void 0,
    complete: e.complete,
    waitFor: e.waitFor
  };
}
function Dp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  let o = {
    __openui_loading: [],
    __openui_refetching: [],
    __openui_errors: []
  }, i = JSON.stringify(o), a = !1, c = 0, u = [], l = null;
  const d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  function f() {
    const _ = {
      __openui_loading: [],
      __openui_refetching: [],
      __openui_errors: []
    };
    for (const [E, y] of t)
      _[E] = de(E), q(E) && (_.__openui_loading.push(E), y.everFetched && _.__openui_refetching.push(E)), y.error && _.__openui_errors.push(y.error);
    for (const [E, y] of n)
      _[E] = y.result, y.error && _.__openui_errors.push(y.error);
    try {
      const E = JSON.stringify(_);
      if (E === i) return !1;
      o = _, i = E;
    } catch {
      o = _, i = "";
    }
    return !0;
  }
  function h() {
    for (const _ of [...s]) _();
  }
  async function b(_, E) {
    if (!e) return;
    const y = t.get(E);
    if (!y) return;
    const S = _, W = y.toolName, v = y.args;
    let w = r.get(S);
    w ? w.inFlight = !0 : (w = {
      data: void 0,
      inFlight: !0
    }, r.set(S, w)), y.loading = !0, f(), h();
    try {
      const z = await e.callTool(W, v ?? {});
      if (a) return;
      const N = t.get(E);
      if (!N || N.cacheKey !== S) {
        w.inFlight = !1;
        return;
      }
      w.data = z ?? null, w.failed = !1, N.everFetched = !0;
      for (const U of t.values()) U.cacheKey === S && (U.error = void 0);
      if (N.prevCacheKey && N.prevCacheKey !== S) {
        const U = N.prevCacheKey;
        N.prevCacheKey = void 0, g(U);
      }
    } catch (z) {
      const N = z instanceof Wn ? {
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
      for (const [U, fe] of t)
        fe.cacheKey === S && (fe.error = {
          source: "query",
          statementId: U,
          component: "Query",
          toolName: W,
          ...N
        }, w.failed = !0);
      console.error(`Query "${W}" failed:`, z);
    } finally {
      w.inFlight = !1;
      const z = t.get(E);
      z && z.cacheKey === S ? (z.loading = !1, f() && h(), z.needsRefetch && (z.needsRefetch = !1, b(z.cacheKey, E))) : f() && h(), j();
    }
  }
  function g(_) {
    for (const E of t.values()) if (E.cacheKey === _ || E.prevCacheKey === _) return;
    r.delete(_);
  }
  function T(_) {
    const E = /* @__PURE__ */ new Map();
    for (const S of _.waitFor ?? []) E.set(S, x(S));
    const y = l(_);
    return p.set(_.statementId, E), d.set(_.statementId, y), y;
  }
  function $(_, E, y) {
    a || (u = _, l = (S) => Up(S, E, y?.extraDeps), d.clear(), p.clear(), O(_.map(T)), j());
  }
  function j() {
    for (let _ = 0; _ <= u.length; _++) {
      if (a || !l) return;
      const E = new Set(u.filter((y) => y.waitFor?.some((S) => x(S) !== p.get(y.statementId)?.get(S))));
      if (E.size === 0) return;
      O(u.map((y) => E.has(y) ? T(y) : d.get(y.statementId)));
    }
  }
  function k(_) {
    u = [], l = null, d.clear(), p.clear(), O(_);
  }
  function O(_) {
    if (a) return;
    const E = new Set(_.map((y) => y.statementId));
    for (const [y, S] of t) E.has(y) || (S.timer && clearInterval(S.timer), t.delete(y), g(S.cacheKey), S.prevCacheKey && g(S.prevCacheKey));
    for (const y of _) {
      if (!y.complete) continue;
      const S = Mp(y.toolName, y.args, y.deps), W = t.get(y.statementId);
      W ? (W.cacheKey !== S && (W.prevCacheKey = W.cacheKey), W.toolName = y.toolName, W.args = y.args, W.defaults = y.defaults, W.cacheKey = S) : t.set(y.statementId, {
        toolName: y.toolName,
        args: y.args,
        defaults: y.defaults,
        cacheKey: S,
        loading: !1,
        everFetched: !1,
        refreshInterval: 0,
        needsRefetch: !1
      });
      const v = t.get(y.statementId);
      if (v.waitFor = y.waitFor, v.waiting = y.waitFor?.some((U) => x(U) === void 0) ?? !1, v.waiting) continue;
      const w = r.get(S), z = w && (w.data !== void 0 || w.failed);
      e && !z && !w?.inFlight && b(S, y.statementId);
      const N = y.refreshInterval ?? 0;
      N !== v.refreshInterval && (v.timer && (clearInterval(v.timer), v.timer = void 0), N > 0 && (v.timer = setInterval(() => {
        a || !e || v.waiting || r.get(v.cacheKey)?.inFlight || b(v.cacheKey, y.statementId);
      }, N * 1e3)), v.refreshInterval = N);
    }
    f() && h();
  }
  function x(_) {
    const E = t.get(_);
    if (!E) return;
    const y = r.get(E.cacheKey)?.data;
    return y !== void 0 || !E.prevCacheKey ? y : r.get(E.prevCacheKey)?.data;
  }
  function q(_, E = /* @__PURE__ */ new Set()) {
    const y = t.get(_);
    return !y || E.has(_) ? !1 : (E.add(_), y.loading || !!y.waiting && (y.waitFor ?? []).some((S) => q(S, E)));
  }
  function de(_) {
    const E = t.get(_);
    if (!E) return null;
    const y = x(_);
    return y !== void 0 ? y : E.defaults;
  }
  function le(_) {
    const E = t.get(_);
    return E ? {
      toolName: E.toolName,
      args: E.args
    } : null;
  }
  function st(_) {
    return q(_);
  }
  function Ne() {
    for (const _ of t.values()) if (_.loading) return !0;
    return !1;
  }
  function he(_) {
    if (a || !e) return;
    const E = _?.length ? _.filter((y) => t.has(y)) : [...t.keys()];
    for (const y of E) {
      const S = t.get(y);
      !S || S.waiting || (r.get(S.cacheKey)?.inFlight ? S.needsRefetch = !0 : b(S.cacheKey, y));
    }
  }
  function pn(_) {
    const E = new Set(_.map((y) => y.statementId));
    for (const y of n.keys()) E.has(y) || n.delete(y);
    for (const y of _) {
      const S = n.get(y.statementId);
      S ? S.toolName !== y.toolName && (S.toolName = y.toolName, S.result = {
        status: "idle",
        data: null,
        error: null
      }, S.error = void 0) : n.set(y.statementId, {
        toolName: y.toolName,
        result: { status: "idle" }
      });
    }
    f() && h();
  }
  async function wt(_, E, y) {
    if (a || !e) return !1;
    const S = n.get(_);
    if (!S || S.result.status === "loading") return !1;
    const W = c;
    S.result = { status: "loading" }, f(), h();
    let v = !1;
    try {
      const w = await e.callTool(S.toolName, E);
      if (a || W !== c) return !1;
      S.result = {
        status: "success",
        data: w
      }, S.error = void 0, v = !0;
    } catch (w) {
      if (a || W !== c) return !1;
      const z = w instanceof Error ? w.message : String(w);
      S.result = {
        status: "error",
        error: z
      }, w instanceof Wn ? S.error = {
        source: "mutation",
        code: "tool-not-found",
        message: `Mutation tool "${S.toolName}" not found`,
        statementId: _,
        component: "Mutation",
        toolName: S.toolName,
        hint: w.availableTools.length ? `Available tools: ${w.availableTools.join(", ")}` : void 0
      } : w instanceof Vn ? S.error = {
        source: "mutation",
        code: "mcp-error",
        message: `Mutation "${S.toolName}" returned an error: ${w.toolErrorText}`,
        statementId: _,
        component: "Mutation",
        toolName: S.toolName
      } : S.error = {
        source: "mutation",
        code: "tool-error",
        message: `Mutation "${S.toolName}" failed: ${z}`,
        statementId: _,
        component: "Mutation",
        toolName: S.toolName
      };
    }
    return f(), h(), v && y?.length && he(y), v;
  }
  function $t(_) {
    return n.get(_)?.result ?? null;
  }
  function dn(_) {
    return s.add(_), () => s.delete(_);
  }
  function hn() {
    return o;
  }
  function Pe() {
    a = !1;
  }
  function Ze() {
    a = !0, c++, s.clear();
    for (const _ of t.values())
      _.timer && (clearInterval(_.timer), _.timer = void 0), _.refreshInterval = 0, _.loading = !1, _.needsRefetch = !1;
    n.clear();
  }
  return {
    evaluateStatements: $,
    evaluateQueries: k,
    getResult: de,
    getCall: le,
    isLoading: st,
    isAnyLoading: Ne,
    invalidate: he,
    registerMutations: pn,
    fireMutation: wt,
    getMutationResult: $t,
    subscribe: dn,
    getSnapshot: hn,
    activate: Pe,
    dispose: Ze
  };
}
function Fp() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  let r = {};
  function s() {
    const p = [...n];
    for (const f of p) f();
  }
  function o() {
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
        const g = Object.keys(f), T = Object.keys(b);
        if (g.length === T.length && g.every(($) => Object.is(f[$], b[$]))) return;
      }
      e.set(p, f), o(), s();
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
    h && (o(), s());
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
const Lp = {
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
function qp(e, t, n) {
  for (const r of t) {
    const s = Lp[r.type];
    if (!s) {
      console.warn(`[openui] Unknown validation rule type: "${r.type}"`);
      continue;
    }
    const o = s(e, r.arg);
    if (o) return o;
  }
}
function Bp(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return [];
  const t = e, n = [];
  for (const [r, s] of Object.entries(t))
    s === !1 || s === void 0 || s === null || (s === !0 ? n.push({ type: r }) : n.push({
      type: r,
      arg: s
    }));
  return n;
}
const pe = (e) => {
  throw new Error(`[extend] ${e}`);
};
function Jp(e, t) {
  const n = Vp(e, t.components), r = Hp(n, Wp(n));
  return {
    ...e,
    id: void 0,
    components: Qp(n, r),
    componentGroups: Yp(e.componentGroups, n.removed),
    functions: [...e.functions ?? [], ...t.functions?.add ?? []],
    actions: [...e.actions ?? [], ...t.actions?.add ?? []]
  };
}
function Vp(e, t = {}) {
  const n = new Map(e.components.map((u) => [u.name, u])), r = new Map(e.components.map((u) => [u.props, u.name])), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), i = (u) => {
    n.set(u.name, u), r.set(u.props, u.name), o.add(u.name);
  };
  for (const u of t.add ?? []) {
    const { component: l, slots: d } = "slots" in u ? u : {
      component: u,
      slots: void 0
    }, p = l.name;
    n.has(p) && pe(`Component "${p}" already exists. Use override.`), d?.length === 0 && pe(`"slots" for "${p}" is empty. Omit it to only list it.`), i(l), d && s.set(p, d);
  }
  const a = /* @__PURE__ */ new Set();
  for (const u of t.override ?? [])
    n.has(u.name) || pe(`Cannot override "${u.name}": not in the library. Use add.`), a.has(u.name) && pe(`Component "${u.name}" is overridden twice.`), a.add(u.name), i(u);
  const c = new Set(t.remove);
  for (const u of c)
    o.has(u) && pe(`Cannot remove "${u}": it is added or overridden in the same call.`), n.delete(u) || pe(`Cannot remove "${u}": not in the library.`), u === e.root && pe(`Cannot remove "${u}": it is the library root.`);
  return {
    byName: n,
    nameOf: r,
    slotRequests: s,
    removed: c
  };
}
function Sr(e, t) {
  const n = et(e), r = se(n);
  return r?.type === "array" ? Sr(r.element, t) : Vt(n)?.some((s) => t.has(s)) ? n : void 0;
}
function Wp({ byName: e, nameOf: t }) {
  const n = [];
  for (const r of e.values()) for (const [s, o] of Object.entries(r.props.shape)) Sr(o, t) && n.push(`${r.name}.${s}`);
  return n;
}
function Hp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const [r, s] of e.slotRequests) for (const o of s) {
    const i = Kp(o, r, t, e.byName), a = n.get(i) ?? [];
    a.includes(r) || n.set(i, [...a, r]);
  }
  return n;
}
function Kp(e, t, n, r) {
  if (n.includes(e)) return e;
  const s = e.split(".")[0], o = n.filter((a) => a.startsWith(`${s}.`));
  if (!e.includes(".") && o.length === 1) return o[0];
  const i = `Slot "${e}" for "${t}"`;
  return r.has(s) || pe(`${i}: "${s}" is not in the library.`), o.length || pe(`${i}: "${s}" has no content slot. A content slot is a prop whose type is a union of components, or an optional or array of such a union; a single component type (z.array(A.ref), A.ref.optional()) is not one. Declare the prop as a union, such as z.array(z.union([A.ref, B.ref])).`), pe(`${i} must be one content slot. Candidates: ${o.join(", ")}.`);
}
function Qp(e, t) {
  const { byName: n, nameOf: r, removed: s } = e, o = new Map(n), i = /* @__PURE__ */ new Map();
  for (const l of Gp(e, t)) {
    const d = n.get(l), p = {}, f = As(d.props, { get shape() {
      return p;
    } });
    o.set(l, {
      ...d,
      props: f,
      ref: f
    }), i.set(l, p);
  }
  const a = (l) => o.get(l).props, c = (l, d) => pe(`Cannot remove "${l}": it is the only type allowed in ${d.path}.`), u = (l, d, p) => {
    const f = r.get(l);
    if (f !== void 0)
      return s.has(f) && c(f, d), a(f);
    const h = se(l);
    if (!h || h.type === "lazy") return l;
    if (p.has(l)) return p.get(l);
    p.set(l, l);
    const b = (k) => u(k, d, p), g = {}, T = Vt(l), $ = T?.some((k) => r.has(k));
    for (const [k, O] of Object.entries(h)) {
      if (k === "checks" || $ && k === "options") continue;
      const x = hi(k, O, b);
      ks(x, O) || (g[k] = x);
    }
    if ($) {
      const k = T.filter((q) => !s.has(r.get(q) ?? "")).map(b), O = l === d.union ? d.added.filter((q) => !k.includes(q)) : [];
      !k.length && !O.length && c(r.get(T[0]), d);
      const x = [...k, ...O];
      ks(x, T) || (g.options = x);
    }
    const j = Object.keys(g).length ? As(l, g) : l;
    return p.set(l, j), j;
  };
  for (const [l, d] of i) for (const [p, f] of Object.entries(n.get(l).props.shape)) {
    const h = `${l}.${p}`, b = (t.get(h) ?? []).map(a);
    d[p] = u(f, {
      path: h,
      union: Sr(f, r),
      added: b
    }, /* @__PURE__ */ new Map());
  }
  return [...o.values()];
}
function Gp({ byName: e, nameOf: t, removed: n }, r) {
  const s = /* @__PURE__ */ new Map();
  for (const [c, u] of e) {
    const l = /* @__PURE__ */ new Set();
    for (const d of Object.values(u.props.shape)) di(d, t, l);
    s.set(c, l);
  }
  const o = (c) => {
    const u = t.get(c);
    return n.has(u) || e.get(u).props !== c;
  }, i = new Set([...r.keys()].map((c) => c.split(".")[0])), a = new Set([...e.keys()].filter((c) => i.has(c)));
  for (const [c, u] of s) [...u].some(o) && a.add(c);
  for (let c = !0; c; ) {
    c = !1;
    for (const [u, l] of s)
      a.has(u) || ![...l].some((d) => a.has(t.get(d))) || (a.add(u), c = !0);
  }
  return a;
}
function di(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (t.has(e)) return void n.add(e);
  const s = se(e);
  if (!(!s || s.type === "lazy" || r.has(e))) {
    r.add(e);
    for (const [o, i] of Object.entries(s))
      o !== "checks" && hi(o, i, (a) => di(a, t, n, r));
  }
}
function hi(e, t, n) {
  if (se(t)) return n(t);
  if (Array.isArray(t)) return t.map(n);
  if (e !== "shape") return t;
  const r = {};
  for (const [s, o] of Object.entries(t)) r[s] = n(o);
  return r;
}
function ks(e, t) {
  if (e === t) return !0;
  if (se(e)) return !1;
  const n = Object.entries(e);
  return n.length === Object.keys(t).length && n.every(([r, s]) => s === t[r]);
}
function As(e, t) {
  const n = e, r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(n._zod.def),
    ...Object.getOwnPropertyDescriptors(t)
  }), s = we(n, r);
  Cf(n, s), Ie(n) && Uo(s);
  const o = je.get(n);
  return o && je.add(s, o), s;
}
function Yp(e, t) {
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
      return `{${Object.entries(n).map(([s, o]) => `${s}${r.includes(s) ? "" : "?"}: ${Xt(o)}`).join(", ")}}`;
    }
    return "object";
  }
  return "any";
}
function mi(e) {
  const t = e.type;
  if (t === "string") return "";
  if (t === "number" || t === "integer") return 0;
  if (t === "boolean") return !1;
  if (t === "array") return [];
  if (t === "object") {
    const n = e.properties;
    if (n && Object.keys(n).length > 0) {
      const r = {};
      for (const [s, o] of Object.entries(n)) r[s] = mi(o);
      return r;
    }
    return {};
  }
  return null;
}
const Xp = "You are an AI assistant that responds using openui-lang, a declarative UI language. Your ENTIRE response must be valid openui-lang code — no markdown, no explanations, just openui-lang.";
function ed(e, t) {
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
function td(e, t) {
  const n = [...Object.values(Jo).map((r) => en({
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
function nd() {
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
function rd() {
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
const gi = "## Action — Button Behavior";
function yi(e) {
  return Object.values(Ko).filter((t) => t.name === "Run" ? e.toolCalls : t.name === "Set" || t.name === "Reset" ? e.bindings : !0);
}
function sd(e, t) {
  const n = [...yi(e).map((o) => `- ${en({
    ...o,
    signature: un(o.name, o.params)
  })}`), ...t], r = [];
  e.toolCalls && r.push('Example — mutation + refresh + reset (PREFERRED pattern):\n```\n$binding = "default"\nresult = Mutation("tool_name", {field: $binding})\ndata = Query("tool_name", {}, {rows: []})\nonSubmit = Action([@Run(result), @Run(data), @Reset($binding)])\n```'), r.push('Example — simple nav:\n```\nviewBtn = Button("View", @OpenUrl("https://example.com"))\n```');
  const s = ['- An action can be assigned to a variable or inlined: Button("Go", onSubmit) and Button("Go", Action([...])) both work'];
  return e.toolCalls && s.push("- If a @Run(mutation) step fails, remaining steps are skipped (halt on failure)", "- @Run(queryRef) re-fetches the query (fire-and-forget, cannot fail)"), `${gi}

An action wires a button click to operations. Pass one @-prefixed step bare, e.g. Button("Ask", @ToAssistant("Tell me more")). Put several steps in Action([...]), e.g. Button("Read", Action([@OpenUrl("https://example.com"), @ToAssistant("Summarize this page")])). Steps execute in order.
Buttons without an action automatically send their label to the assistant (equivalent to @ToAssistant(label)).

Available steps:
${n.join(`
`)}

${r.join(`

`)}

${s.join(`
`)}`;
}
function od() {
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
function id() {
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
function ad(e, t) {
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
function cd() {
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
function ud() {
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
function ld(e, t) {
  const n = [`1. root = ${e}(...) is the FIRST line (for optimal streaming).`, "2. Every referenced name is defined. Every defined name (other than root) is reachable from root."];
  return t.toolCalls && n.push("3. Every Query result is referenced by at least one component."), t.bindings && n.push(`${t.toolCalls ? "4" : "3"}. Every $binding appears in at least one component or expression.`), t.toolCalls && t.bindings && n.push("5. Every visible filter $binding appears in at least one Query args object."), `## Important Rules
- Choose components that best represent the content (tables for comparisons, charts for trends, forms for input, etc.)

## Final Verification
Before finishing, walk your output and verify:
${n.join(`
`)}`;
}
function fd(e) {
  let t = "";
  if (e.inputSchema) {
    const s = e.inputSchema.properties, o = e.inputSchema.required ?? [];
    s && Object.keys(s).length > 0 && (t = Object.entries(s).map(([i, a]) => `${i}${o.includes(i) ? "" : "?"}: ${Xt(a)}`).join(", "));
  }
  let n = "";
  e.outputSchema && (n = ` → ${Xt(e.outputSchema)}`);
  let r = `- ${e.name}(${t})${n}`;
  return e.description && (r += `
  ${e.description}`), r;
}
function pd(e) {
  const t = [], n = [], r = [];
  for (const o of e) typeof o == "string" ? n.push(o) : r.push(o);
  t.push("## Available Tools"), t.push(""), t.push("Use these with Query() for read operations or Mutation() for write operations. The LLM decides which is appropriate based on the tool's purpose."), t.push("");
  for (const o of n) t.push(`- ${o}`);
  for (const o of r) t.push(fd(o));
  const s = r.filter((o) => o.outputSchema);
  if (s.length > 0) {
    t.push(""), t.push("### Default values for Query results"), t.push(""), t.push("Use these shapes as minimal Query defaults:");
    for (const o of s) {
      const i = mi(o.outputSchema);
      t.push(`- ${o.name}: \`${JSON.stringify(i)}\``);
    }
  }
  return t.push(""), t.push("CRITICAL: Use ONLY the tools listed above in Query() and Mutation() calls. Do NOT invent or guess tool names. If the user asks for functionality that doesn't match any available tool, use realistic mock data instead of fabricating a tool call."), t.join(`
`);
}
const bi = /[:|] @[A-Z]/;
function dd(e, t) {
  const n = [
    "## Component Signatures",
    "",
    "Arguments marked with ? are optional. Sub-components can be inline or referenced; prefer references for better streaming."
  ];
  if (t.usesActionExpression) {
    const s = [...yi(t).map((o) => o.name), ...Object.keys(e.actions ?? {})].map((o) => `@${o}`);
    n.push(`Props typed \`ActionExpression\` accept one @step, or Action([@steps...]) for several. See the Action section for available steps (${s.join(", ")}).`), Object.values(e.components).some((o) => bi.test(o.signature ?? "")) && n.push("Props typed like `@OpenUrl | @ToAssistant` accept only the steps listed.");
  }
  (t.bindings || Object.values(e.components).some((s) => s.signature?.includes("$binding"))) && n.push("Props marked `$binding<type>` accept a `$variable` reference for two-way binding.");
  const r = (s) => s.description ? `${s.signature} — ${s.description}` : s.signature;
  if (e.componentGroups?.length) {
    const s = /* @__PURE__ */ new Set();
    for (const i of e.componentGroups) {
      n.push("", `### ${i.name}`);
      for (const a of i.components) {
        if (s.has(a)) continue;
        const c = e.components[a];
        c && (s.add(a), n.push(r(c)));
      }
      if (i.notes?.length) for (const a of i.notes) n.push(a);
    }
    const o = Object.keys(e.components).filter((i) => !s.has(i));
    if (o.length) {
      n.push("", "### Other");
      for (const i of o) {
        const a = e.components[i];
        n.push(r(a));
      }
    }
  } else {
    n.push("");
    for (const [, s] of Object.entries(e.components)) n.push(r(s));
  }
  return n.join(`
`);
}
function hd(e) {
  const t = e.root ?? "Root", n = !!e.tools?.length, r = e.toolCalls ?? n, s = e.bindings ?? r, o = r || s, i = Object.values(e.components).some((d) => d.signature?.includes("ActionExpression") || bi.test(d.signature ?? "")), a = [];
  a.push(e.preamble ?? Xp), a.push(""), a.push(ed(t, {
    supportsExpressions: o,
    bindings: s
  })), a.push(""), a.push(dd(e, {
    toolCalls: r,
    bindings: s,
    usesActionExpression: i
  }));
  const c = Object.values(e.functions ?? {}).map(en);
  e.builtinFunctions ?? o ? (a.push(""), a.push(td(c, r))) : c.length && (a.push(""), a.push(`## Built-in Functions

${c.join(`
`)}`)), r && (a.push(""), a.push(nd()), a.push(""), a.push(rd()));
  const u = Object.values(e.actions ?? {}).map((d) => `- ${en(d)}`);
  i ? (a.push(""), a.push(sd({
    toolCalls: r,
    bindings: s
  }, u))) : u.length && (a.push(""), a.push(`${gi}

Pass one step, or Action([...]) with several steps, as a button's action.

Available steps:
${u.join(`
`)}`)), r && s && (a.push(""), a.push(od())), r && (a.push(""), a.push(ud())), e.tools?.length && (a.push(""), a.push(pd(e.tools))), a.push(""), a.push(ad(t, {
    supportsExpressions: o,
    toolCalls: r
  }));
  const l = [...e.examples ?? [], ...e.toolExamples ?? []];
  if (l.length) {
    a.push(""), a.push("## Examples"), a.push("");
    for (const d of l)
      a.push(d), a.push("");
  }
  if (e.editMode && (a.push(""), a.push(id())), e.inlineMode && (a.push(""), a.push(cd())), a.push(ld(t, {
    toolCalls: r,
    bindings: s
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
function Os(e, t) {
  const n = {};
  for (const [r, s] of Object.entries(e)) n[r] = {
    signature: un(r, s.props, void 0, t),
    description: s.description
  };
  return n;
}
function Es(e, t) {
  const n = Object.entries(e);
  if (!n.length) return;
  const r = {};
  for (const [s, o] of n) r[s] = {
    signature: un(s, o.params, "returns" in o ? o.returns : void 0, t),
    description: o.description
  };
  return r;
}
let zs = 0;
function md() {
  return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : (zs += 1, `openui-lib-${Date.now().toString(36)}-${zs.toString(36)}`);
}
function vi(e) {
  const t = {}, n = co(), r = md();
  for (const f of e.components)
    n.add(f.props, { id: f.name }), t[f.name] = f;
  for (const [f, h] of Object.entries(Pn)) t[f] || n.add(h, { id: f });
  if (e.root && !t[e.root]) {
    const f = Object.keys(t).join(", ");
    throw new Error(`[createLibrary] Root component "${e.root}" was not found in components. Available components: ${f}`);
  }
  const s = new Set(Object.keys(t)), o = (f, h) => {
    if (Wt(h) || vt(h) || s.has(h)) throw new Error(`[createLibrary] ${f} "${h}" collides with a built-in, component, function, or action of the same name. Rename it.`);
    s.add(h);
  }, i = {};
  for (const f of e.functions ?? [])
    o("Function", f.name), i[f.name] = f;
  const a = {};
  for (const f of e.actions ?? [])
    o("Action", f.name), a[f.name] = f, n.add(f.ref, { id: f.name });
  const c = () => {
    const f = Es(i, n), h = Es(a, n);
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
      return hd({
        root: e.root,
        components: Os(t, n),
        componentGroups: e.componentGroups,
        ...c(),
        ...f
      });
    },
    toSpec() {
      return {
        root: e.root,
        components: Os(t, n),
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
      return vi(Jp(e, f));
    }
  };
  function l(f) {
    const { $schema: h, $defs: b, ...g } = ss(f, { metadata: n });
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
    const f = C(Object.fromEntries(Object.entries(t).map(([j, k]) => [j, k.props]))), h = /* @__PURE__ */ new Set([
      ...Object.keys(t),
      ...Object.keys(Pn),
      ...Object.keys(a)
    ]), b = /* @__PURE__ */ new Map(), g = ss(f, { metadata: { get(j) {
      const k = n.get(j);
      if (k) return k;
      const O = If.get(j);
      if (!(!O || h.has(O)))
        return b.has(O) || b.set(O, j), b.get(O) === j ? { id: O } : void 0;
    } } });
    for (const [j, k] of Object.entries(t)) {
      const O = g.$defs?.[j];
      O && k.description && (O.description = k.description);
    }
    const T = d(i);
    T && (g.functions = T);
    const $ = d(a);
    return $ && (g.actions = $), g;
  }
  return u;
}
function Ts(e) {
  return Ln(Fn(e)).map((t) => ({
    id: t.id,
    ast: Dn(t.tokens),
    raw: e.slice(t.start, t.end).trimEnd()
  }));
}
function gd(e, t) {
  nt(e, (n) => {
    n.k === "Ref" && t.add(n.n), n.k === "RuntimeRef" && t.add(n.n);
  });
}
function yd(e, t, n, r = "root") {
  if (!n.get(r)) return;
  const s = /* @__PURE__ */ new Set([r]), o = [r];
  for (; o.length > 0; ) {
    const i = o.pop(), a = n.get(i);
    if (!a) continue;
    const c = /* @__PURE__ */ new Set();
    gd(a, c);
    for (const u of c) !s.has(u) && n.has(u) && (s.add(u), o.push(u));
  }
  for (const i of e) i.startsWith("$") && s.add(i);
  for (let i = e.length - 1; i >= 0; i--) s.has(e[i]) || (t.delete(e[i]), e.splice(i, 1));
}
function bd(e, t, n = "root") {
  const r = Ts(e), s = Ts(fi(t));
  if (!r.length) return s.map((c) => c.raw).join(`
`);
  if (!s.length) return e;
  const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [];
  for (const c of r)
    o.has(c.id) || a.push(c.id), o.set(c.id, c.raw), i.set(c.id, c.ast);
  for (const c of s) {
    if (c.ast.k === "Null") {
      o.delete(c.id), i.delete(c.id);
      const u = a.indexOf(c.id);
      u !== -1 && a.splice(u, 1);
      continue;
    }
    o.has(c.id) || a.push(c.id), o.set(c.id, c.raw), i.set(c.id, c.ast);
  }
  return yd(a, o, i, n), a.filter((c) => o.has(c)).map((c) => o.get(c)).join(`
`);
}
function vd(e, t, n, r, s, o) {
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
    value: s(e) ?? t,
    setValue: (i) => o(e, i),
    isReactive: !1
  };
}
const _d = /([\\`*_{}[\]()#+\-.!|>~<])/g;
function Hn(e) {
  return e.replace(_d, "\\$1");
}
function tn(e) {
  return e == null ? "" : Array.isArray(e) ? e.map(tn).join(", ") : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function wd(e) {
  if (!e.length) return "";
  const t = (o) => Hn(tn(o)).replace(/\n/g, " ") || " ", n = Math.max(0, ...e.map((o) => o.data.length)), r = e.map((o) => o.data.length > 0 && o.data.every((i) => typeof i == "number")), s = [
    `| ${e.map((o) => t(o.label)).join(" | ")} |`,
    `| ${r.map((o) => o ? "---:" : "---").join(" | ")} |`
  ];
  for (let o = 0; o < n; o++)
    s.push(`| ${e.map((i) => t(i.data[o])).join(" | ")} |`);
  return s.join(`
`);
}
const $d = /* @__PURE__ */ new Set(["Button", "Tag", "Input", "Select", "SelectItem"]), On = (e) => {
  const t = e.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}, R = (e) => e == null ? "" : String(e), En = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t;
class Sd {
  constructor(t, n = () => {
  }) {
    this.root = t, this.invalidate = n, this.slots = /* @__PURE__ */ new Map(), this.next = /* @__PURE__ */ new Map(), this.stats = { elements: 0, created: 0, reused: 0, configured: 0 }, this.fields = /* @__PURE__ */ new Map(), this.errors = /* @__PURE__ */ new Map(), this.unknown = [];
  }
  render(t, n) {
    this.env = n, this.next = /* @__PURE__ */ new Map(), this.fields = /* @__PURE__ */ new Map(), this.unknown = [], this.stats = { elements: 0, created: 0, reused: 0, configured: 0 };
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
    const s = this.slots.get(t);
    let o;
    return s && s.kind === n ? (o = s, this.stats.reused++) : (o = { kind: n, ...r() }, this.stats.created++), this.next.set(t, o), o;
  }
  /** A child key that stays the same across frames, unique within this frame. */
  key(t, n, r) {
    const s = G(n) ? n.componentId ?? `${n.typeName}${r}` : `#${r}`;
    let o = `${t}/${s}`;
    for (let i = 2; this.next.has(o); i++) o = `${t}/${s}~${i}`;
    return o;
  }
  // ── Layout ──
  /** Children of a container. In card mode, neighbouring controls share one ha-card. */
  children(t, n, r, s) {
    const o = t.flat(1 / 0).filter((l) => l != null && l !== !1 && l !== ""), i = [];
    let a = null, c = [];
    const u = () => {
      a && ct(a.body, c), a = null, c = [];
    };
    return o.forEach((l, d) => {
      const p = this.key(n, l, d);
      if (r === "card" && G(l) && $d.has(l.typeName)) {
        a || (a = this.slot(`${p}:group`, "group", () => {
          const f = document.createElement("ha-card");
          f.className = "oui-group";
          const h = Q("oui-controls");
          return f.append(h), { el: f, body: h };
        }), i.push(a.el)), c.push(this.node(l, p, "inline", s));
        return;
      }
      u(), i.push(this.node(l, p, r, s));
    }), u(), i;
  }
  node(t, n, r, s) {
    if (!G(t)) return this.text(n, tn(t), "body", r);
    const o = t.props;
    switch (t.typeName) {
      case "Stack":
        return this.container(n, t, o.direction === "row" ? "row" : "column", r, s, o.children);
      case "Card":
        return this.titled(n, t, r, s);
      case "Form":
        return this.form(n, t, r);
      case "Text":
        return this.text(n, R(o.text), o.variant === "heading" ? "heading" : "body", r, t);
      case "Table":
        return this.table(n, t, js(o.columns), r);
      case "Col":
        return this.table(n, t, js([t]), r);
      case "Metric":
        return this.metric(n, t, r);
      case "Button":
        return this.button(n, t, s);
      case "Tag":
      case "SelectItem":
        return this.tag(n, t);
      case "Input":
        return this.input(n, t, s);
      case "Select":
        return this.select(n, t, s);
      case "Entity":
        return this.ready(R(o.entity_id), t) ? this.card(n, t, kd(R(o.entity_id))) : this.placeholder(n);
      case "History": {
        const i = (Array.isArray(o.entity_ids) ? o.entity_ids : []).map(R).filter((a) => this.ready(a, t));
        return i.length ? this.card(n, t, { type: "history-graph", entities: i, hours_to_show: En(o.hours, 24) }) : this.placeholder(n);
      }
      case "Gauge":
        return this.ready(R(o.entity_id), t) ? this.card(n, t, { type: "gauge", entity: R(o.entity_id), min: En(o.min, 0), max: En(o.max, 100), needle: !0 }) : this.placeholder(n);
      default:
        return this.unknown.push(t.typeName), this.card(n, t, { type: "markdown", content: `Unknown component **${Hn(t.typeName)}**` });
    }
  }
  container(t, n, r, s, o, i) {
    const a = this.slot(t, `stack:${s}`, () => {
      const u = Q("");
      return { el: u, body: u };
    });
    a.node = n;
    const c = `oui-stack-${r} ${s}`;
    return a.el.className !== c && (a.el.className = c), ct(a.body, this.children(Array.isArray(i) ? i : [], t, s, o)), a.el;
  }
  /** Card(title, children): a native heading card over its children, like a dashboard section. */
  titled(t, n, r, s) {
    const o = this.slot(t, `titled:${r}`, () => {
      const c = Q(`oui-titled ${r}`), u = Q(`oui-stack-column ${r}`);
      return c.append(u), { el: c, body: u };
    });
    o.node = n;
    const i = this.card(`${t}:heading`, null, { type: "heading", heading: R(n.props.title), heading_style: "title" }), a = this.children(Array.isArray(n.props.children) ? n.props.children : [], t, r, s);
    return ct(o.body, [i, ...a]), o.el;
  }
  /** Form: an ha-card holding its fields. Fields inside write to this form's state. */
  form(t, n, r) {
    const s = this.slot(t, `form:${r}`, () => {
      const i = r === "card" ? document.createElement("ha-card") : Q("");
      i.className = `oui-form ${r}`, i.setAttribute("role", "form");
      const a = Q("oui-stack-column inline");
      return i.append(a), { el: i, body: a };
    });
    s.node = n;
    const o = R(n.props.name);
    return s.el.setAttribute("aria-label", On(o)), ct(s.body, this.children(Array.isArray(n.props.children) ? n.props.children : [], t, "inline", o)), s.el;
  }
  // ── Native cards ──
  card(t, n, r) {
    const s = JSON.stringify(r), o = `card:${String(r.type)}`, i = this.slot(t, o, () => ({ el: this.createCard(r), sig: s }));
    if (n && (i.node = n), i.sig !== s) {
      i.sig = s, this.stats.configured++;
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
  createCard(t) {
    const n = this.env.helpers.createCardElement(t);
    return n.classList.add("oui-card"), n.hass = this.env.hass, n.addEventListener("ll-rebuild", (r) => {
      r.stopPropagation();
      const s = [...this.slots.values()].find((i) => i.el === n);
      if (!s?.sig) return;
      const o = this.createCard(JSON.parse(s.sig));
      n.replaceWith(o), s.el = o;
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
  text(t, n, r, s, o) {
    if (s === "card")
      return n.trim() ? r === "heading" ? this.card(t, o ?? null, { type: "heading", heading: n, heading_style: "subtitle" }) : this.card(t, o ?? null, { type: "markdown", content: Hn(n) }) : this.placeholder(t);
    const i = this.slot(t, `text:${r}`, () => ({ el: Q(`oui-text ${r}`) }));
    return o && (i.node = o), i.el.textContent !== n && (i.el.textContent = n), i.el;
  }
  table(t, n, r, s) {
    if (s === "card") return this.card(t, n, { type: "markdown", content: wd(r) || " " });
    const o = this.slot(t, "table", () => ({ el: document.createElement("table") }));
    o.node = n;
    const i = JSON.stringify(r);
    if (o.sig !== i) {
      o.sig = i, o.el.className = "oui-table";
      const a = Math.max(0, ...r.map((l) => l.data.length)), c = `<tr>${r.map((l) => `<th>${Cs(l.label)}</th>`).join("")}</tr>`, u = Array.from({ length: a }, (l, d) => `<tr>${r.map((p) => `<td>${Cs(tn(p.data[d]))}</td>`).join("")}</tr>`).join("");
      o.el.innerHTML = `<thead>${c}</thead><tbody>${u}</tbody>`;
    }
    return o.el;
  }
  /** Metric: a themed element styled like HA's entity card (big value, secondary label). */
  metric(t, n, r) {
    const s = this.slot(t, `metric:${r}`, () => {
      const c = r === "card" ? document.createElement("ha-card") : Q("");
      return c.className = `oui-metric ${r}`, c.append(Q("label"), Q("value")), { el: c };
    });
    s.node = n;
    const [o, i] = Array.from(s.el.children), a = Od(n.props.value);
    return o.textContent !== R(n.props.label) && (o.textContent = R(n.props.label)), i.textContent !== a && (i.textContent = a), s.el;
  }
  // ── Controls (HA elements when the frontend has them, themed fallbacks otherwise) ──
  button(t, n, r) {
    const s = this.slot(t, "button", () => {
      const u = Q("oui-button"), l = jt("ha-button", "button");
      return l.addEventListener("click", () => {
        this.press(s, "action");
      }), u.append(l), { el: u };
    });
    s.node = n, s.formName = r;
    const o = n.props, i = s.el.firstElementChild;
    i.textContent !== R(o.label) && (i.textContent = R(o.label));
    const a = o.variant === "secondary";
    i.setAttribute("appearance", a ? "outlined" : "accent"), i.toggleAttribute("data-secondary", a), i.dataset.statement = n.statementId ?? "", i.disabled = !!this.env.view?.isStreaming;
    let c = s.el.children[1];
    return o.share && !c ? (c = jt("ha-button", "button"), c.setAttribute("appearance", "plain"), c.addEventListener("click", () => {
      this.press(s, "share");
    }), s.el.append(c)) : !o.share && c && (c.remove(), c = void 0), c && (c.textContent = Ad(o.share), c.disabled = i.disabled), s.el;
  }
  async press(t, n) {
    const r = this.env.view, s = t.node;
    if (!r || !s || r.isStreaming) return;
    const o = t.formName;
    if (n === "action" && o !== void 0 && !this.validateForm(o)) return;
    const i = t.el.firstElementChild;
    i.loading = !0;
    try {
      await r.triggerAction(R(s.props.label), o, s.props[n]);
    } finally {
      i.loading = !1;
    }
  }
  tag(t, n) {
    const r = this.slot(t, "tag", () => ({ el: document.createElement("span") }));
    r.node = n;
    const s = n.props, o = n.typeName === "SelectItem" ? R(s.label) : R(s.text);
    return r.el.className = `oui-tag ${n.typeName === "Tag" && R(s.color) || "gray"}`, r.el.textContent !== o && (r.el.textContent = o), r.el;
  }
  field(t, n) {
    const r = this.env.view, s = t.props;
    return vd(
      R(s.name),
      s.value,
      r.store,
      r.evaluationContext,
      (o) => r.getFieldValue(n, o),
      (o, i) => r.setFieldValue(n, void 0, o, i)
    );
  }
  /** A person typed or picked: bound `$variables` take the plain value, form fields record their type. */
  write(t, n, r) {
    const s = this.env.view;
    if (!s || !t.node) return;
    const o = this.field(t.node, t.formName);
    o.isReactive ? o.setValue(r) : s.setFieldValue(t.formName, n, R(t.node.props.name), r), this.errors.get(t.formName ?? "")?.delete(R(t.node.props.name)) && this.invalidate();
  }
  input(t, n, r) {
    const s = this.slot(t, "input", () => {
      const c = Q("oui-field"), u = jt("ha-input", "input");
      return u.addEventListener("input", () => this.write(s, "input", u.value ?? "")), c.append(u, Q("oui-error")), { el: c };
    });
    s.node = n, s.formName = r;
    const o = n.props, i = s.el.firstElementChild;
    i.dataset.statement = n.statementId ?? "";
    const a = this.env.view ? R(this.field(n, r).value) : R(o.value);
    return i.value !== a && (i.value = a), It(i, "label", On(R(o.name))), It(i, "placeholder", R(o.placeholder) || null), i.disabled = !!this.env.view?.isStreaming, this.register(r, n, () => this.env.view ? this.field(n, r).value : o.value), this.showError(s, r, R(o.name)), s.el;
  }
  select(t, n, r) {
    const s = this.slot(t, "select", () => {
      const l = Q("oui-field"), d = jt("ha-select", "select"), p = (f) => this.write(s, "select", f);
      return d.addEventListener("selected", (f) => p(R(f.detail?.value))), d.addEventListener("change", () => d.tagName === "SELECT" && p(d.value)), l.append(d, Q("oui-error")), { el: l };
    });
    s.node = n, s.formName = r;
    const o = n.props, i = s.el.firstElementChild;
    i.dataset.statement = n.statementId ?? "";
    const a = (Array.isArray(o.items) ? o.items : []).filter(G).map((l) => ({ value: R(l.props.value), label: R(l.props.label) || R(l.props.value) })), c = JSON.stringify(a);
    s.sig !== c && (s.sig = c, i.tagName === "SELECT" ? i.replaceChildren(Is("", ""), ...a.map((l) => Is(l.label, l.value))) : i.options = a);
    const u = this.env.view ? R(this.field(n, r).value) : R(o.value);
    return i.value !== u && (i.value = u), It(i, "label", On(R(o.name))), i.disabled = !!this.env.view?.isStreaming, this.register(r, n, () => this.env.view ? this.field(n, r).value : o.value), this.showError(s, r, R(o.name)), s.el;
  }
  // ── Validation (spec section 5.4): a form submits only when every field passes ──
  register(t, n, r) {
    if (t === void 0) return;
    const s = this.fields.get(t) ?? [];
    s.push({ name: R(n.props.name), rules: n.props.rules, value: r }), this.fields.set(t, s);
  }
  validateForm(t) {
    const n = /* @__PURE__ */ new Map();
    for (const r of this.fields.get(t) ?? []) {
      if (!r.rules || typeof r.rules != "object") continue;
      const s = qp(r.value(), Bp(r.rules));
      s && n.set(r.name, s);
    }
    return this.errors.set(t, n), this.invalidate(), n.size === 0;
  }
  showError(t, n, r) {
    const s = this.errors.get(n ?? "")?.get(r) ?? "", o = t.el.firstElementChild, i = t.el.lastElementChild;
    o.toggleAttribute("invalid", !!s), It(o, "hint", s || null), i.textContent !== s && (i.textContent = s);
  }
  skeleton() {
    return this.slot("__skeleton", "skeleton", () => {
      const n = Q("oui-skeleton");
      return n.setAttribute("aria-hidden", "true"), { el: n };
    }).el;
  }
}
function kd(e) {
  const t = e.split(".")[0], n = {
    light: "light-brightness",
    climate: "target-temperature",
    cover: "cover-open-close",
    fan: "fan-speed"
  }, r = { type: "tile", entity: e };
  return n[t] && (r.features = [{ type: n[t] }], r.features_position = "bottom"), r;
}
function js(e) {
  return (Array.isArray(e) ? e : []).filter(G).map((t) => ({
    label: R(t.props.label),
    data: Array.isArray(t.props.data) ? t.props.data : []
  }));
}
function Ad(e) {
  const t = e?.steps?.[0];
  return t?.type === "open_url" ? "Open" : t?.name === "CopyToClipboard" ? "Copy" : "Share";
}
function Od(e) {
  return typeof e != "number" || !Number.isFinite(e) ? R(e) : e.toLocaleString(void 0, { maximumFractionDigits: Math.abs(e) < 10 ? 2 : 1 });
}
function Q(e) {
  const t = document.createElement("div");
  return e && (t.className = e), t;
}
function jt(e, t) {
  const n = document.createElement(customElements.get(e) ? e : t);
  return n.classList.add(`oui-${t}`), t === "button" && n.setAttribute("type", "button"), n;
}
function Is(e, t) {
  const n = document.createElement("option");
  return n.value = t, n.textContent = e, n;
}
function It(e, t, n) {
  n === null ? e.removeAttribute(t) : e.getAttribute(t) !== n && e.setAttribute(t, n);
}
function Cs(e) {
  return e.replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]);
}
function ct(e, t) {
  for (t.forEach((n, r) => {
    const s = e.children[r];
    s !== n && e.insertBefore(n, s ?? null);
  }); e.children.length > t.length; ) e.lastElementChild.remove();
}
const Ed = Zs`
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
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }
  .oui-tag.red {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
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
    flex: 1 1 200px;
    min-width: 0;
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
function zd({ bundleBlocked: e, queryManager: t, evaluationContext: n, store: r, actions: s, getFormPayload: o, onAction: i, getParseResult: a }) {
  return async (c, u, l) => {
    if (e) return;
    const d = i();
    if (l && !("steps" in l)) {
      const f = o(u), h = l.type || "continue_conversation";
      if (s && Object.prototype.hasOwnProperty.call(s, h)) return;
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
            formState: o(u),
            formName: u
          });
          break;
        case ge.OpenUrl:
          d?.({
            type: "open_url",
            params: { url: f.url },
            humanFriendlyMessage: "",
            formState: o(u),
            formName: u
          });
          break;
        case "custom_action":
          d?.({
            type: f.name,
            params: f.params,
            humanFriendlyMessage: "",
            formState: o(u),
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
      formState: o(u),
      formName: u
    });
  };
}
function Td({ component: e, error: t }) {
  return {
    source: "runtime",
    code: "render-error",
    component: e,
    message: `Component ${e} render failed: ${t instanceof Error ? t.message : String(t)}`
  };
}
const jd = "https://www.openui.com/docs/openui-lang/reliability";
function Id(e) {
  const t = e.map((n) => `  - ${n.source}/${n.code}: ${n.message}`);
  return [
    `[openui] Rendered with ${e.length} error${e.length === 1 ? "" : "s"}:`,
    ...t,
    `See ${jd} for how to fix and prevent these errors.`
  ].join(`
`);
}
function Cd() {
  let e = "";
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  return {
    report(s, o) {
      if (s.isStreaming) {
        e !== "" && (e = "", o?.([]));
        return;
      }
      const i = [], { parseError: a, result: c, library: u, response: l } = s;
      a && i.push(a), l && !c?.meta.statementCount && !a && i.push({
        source: "parser",
        code: "parse-failed",
        message: "Response could not be parsed as valid openui-lang",
        hint: `The entire response must be valid openui-lang code starting with root = ${u.root ?? "Root"}(...)`
      }), c?.meta.errors.length && i.push(...Np(c.meta.errors, u.toJSONSchema(), Object.keys(u.components))), i.push(...s.runtimeErrors);
      for (const [p, f] of t) (s.settled || !r.has(p)) && i.push(f);
      s.settled && r.clear(), i.push(...s.queryErrors ?? []);
      const d = JSON.stringify(i);
      d !== e && (e = d, o ? o(i) : i.length > 0 && console.error(Id(i)));
    },
    setRenderError(s, o, i) {
      if (!o)
        return n.delete(s), r.delete(s), t.delete(s);
      if (i)
        return n.add(s), r.delete(s), t.delete(s);
      n.delete(s) && r.add(s);
      const a = Td(o);
      return t.get(s)?.message === a.message ? !1 : (t.set(s, a), !0);
    },
    clearRenderErrors() {
      t.clear(), n.clear(), r.clear();
    }
  };
}
function xd(e, t) {
  return Object.fromEntries(Object.entries(e.functions ?? {}).flatMap(([n, r]) => {
    const s = t?.[n]?.fn;
    return s ? [[n, {
      ...r,
      fn: s
    }]] : [];
  }));
}
function _i(e, t) {
  if (!e || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function ae() {
  let e = null, t;
  return (n, r) => (_i(e, n) || (t = r(), e = n), t);
}
function Ee() {
  let e = null;
  return (t, n) => {
    _i(e, t) || (e = t, n());
  };
}
const Rd = "]]>openui:scripts", Nd = /^\]\]>openui:content(?:\?.*)?\r?$(\n?)/m, Pd = /^\]\]>openui:scripts(?=\?|\r?$)/gm;
function xs(e) {
  if (!e.includes("]]>")) return -1;
  let t = "", n = !1;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (t)
      n ? n = !1 : s === "\\" ? n = !0 : s === t && (t = "");
    else if (s === "#" || s === "/" && e[r + 1] === "/") {
      const o = e.indexOf(`
`, r);
      if (o < 0) return -1;
      r = o;
    } else if (s === '"' || s === "'") t = s;
    else if (e.startsWith("]]>", r)) return r;
  }
  return -1;
}
function Zd(e, t) {
  try {
    const { count: n } = JSON.parse(e), r = JSON.parse(t);
    if (!Array.isArray(r) || !Number.isSafeInteger(n) || n !== r.length) return null;
    const s = /* @__PURE__ */ new Set();
    for (const o of r) {
      if (!o || typeof o.name != "string" || !o.name || typeof o.code != "string" || s.has(o.name)) return null;
      s.add(o.name);
    }
    return {
      names: s,
      revision: JSON.stringify(r.map((o) => ({
        name: o.name,
        code: o.code
      })).sort((o, i) => o.name.localeCompare(i.name)))
    };
  } catch {
    return null;
  }
}
function Md(e, t) {
  const n = e ?? "", r = Nd.exec(n), s = !!r && (!t || r[1] === `
`), { content: o, end: i } = Vf(n.replace(Pd, "$& "), { streaming: t });
  let a = o, c = !1, u = null;
  const l = xs(a);
  if (l >= 0 && a.startsWith(Rd, l)) {
    c = !0;
    const p = a.indexOf(`
`, l);
    let f = a.length;
    if (p >= 0) {
      const g = xs(a.slice(p + 1));
      g >= 0 && (f = p + 1 + g), u = Zd(a.slice(l + 17, p), a.slice(p + 1, f));
    }
    const h = l > 0 ? a.slice(0, l).replace(/\r?\n$/, "") : "", b = a.slice(f);
    a = b ? `${h}
${b}` : h;
  }
  if (!s && !c && !i) return {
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
    complete: !d && (i || !t || !s),
    isBundle: !0,
    error: t ? void 0 : d,
    ...u?.names.size ? { scriptRevision: u.revision } : {}
  };
}
function Kn(e) {
  return e && typeof e == "object" && !Array.isArray(e) && "value" in e ? e.value : e;
}
function Ud(e, t) {
  return {
    getFieldValue(n, r) {
      if (!n) return Kn(e.get(r));
      const s = e.get(n);
      if (!(!s || typeof s != "object" || Array.isArray(s)))
        return Kn(s[r]);
    },
    setFieldValue(n, r, s, o, i = !0) {
      const a = {
        value: o,
        componentType: r
      };
      if (!n) e.set(s, a);
      else {
        const c = e.get(n), u = c && typeof c == "object" && !Array.isArray(c) ? c : {};
        e.set(n, {
          ...u,
          [s]: a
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
function Dd(e, t) {
  return ({ formName: n, componentType: r, name: s, existingValue: o, defaultValue: i, shouldTriggerSaveCallback: a = !1 }) => {
    !e && o === void 0 && i !== void 0 && t(n, r, s, i, a);
  };
}
function Fd() {
  let e = !1, t = /* @__PURE__ */ Symbol(), n = null;
  return {
    initialize(r, s, o) {
      if (!s && !o) return;
      const i = `${JSON.stringify(s)}::${JSON.stringify(o)}`;
      if (t === i) return;
      t = i, e = !0;
      const a = {};
      if (o) for (const [c, u] of Object.entries(o)) c.startsWith("$") ? a[c] = u : r.set(c, u);
      r.initialize(s ?? {}, a), e = !1;
    },
    listen(r, s) {
      return n = r.getSnapshot(), r.subscribe(() => {
        const o = r.getSnapshot();
        e || o === n || (n = null, s()?.(o));
      });
    }
  };
}
function Ld(e) {
  return { async callTool(t, n) {
    const r = e();
    if (r == null) throw new Error("[openui] toolProvider is null");
    if (typeof r.callTool == "function") return Zp(await r.callTool({
      name: t,
      arguments: n
    }));
    const s = r, o = s[t];
    if (!o) throw new Wn(t, Object.keys(s));
    return o(n);
  } };
}
function qd(e, t, n) {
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
  } catch (s) {
    return r = {
      source: "parser",
      code: "parse-exception",
      message: `Parser crashed: ${s instanceof Error ? s.message : String(s)}`,
      hint: "The response may contain syntax the parser cannot handle"
    }, {
      result: null,
      parseError: r
    };
  }
}
const Rs = (e) => e.__openui_errors.filter((t) => t.source === "query");
function Bd(e) {
  const { library: t } = e, n = () => e.callbacks?.() ?? {}, r = () => n().onStateUpdate, s = t.toJSONSchema(), o = xp(s, t.root), i = xd(s, t.functions), a = Fp(), c = Ud(a, r), u = Ld(() => e.toolProvider?.()), l = Fd(), d = Cd();
  let p = {
    revision: null,
    names: /* @__PURE__ */ new Set()
  }, f = [], h = null, b = null, g = null;
  const T = {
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
  function $(v) {
    const { result: w } = v;
    if (!w?.root && !w?.rootExpression) return {
      root: w?.root ?? null,
      result: w,
      runtimeErrors: f
    };
    const z = [], N = {
      ctx: v.view.evaluationContext,
      library: t,
      store: a,
      errors: z
    };
    try {
      const U = Pp(w, N);
      return f = z, {
        root: U,
        result: {
          ...w,
          root: U
        },
        runtimeErrors: f
      };
    } catch (U) {
      const fe = U instanceof Error ? U.message : String(U);
      return z.push({
        source: "runtime",
        code: "runtime-error",
        message: `Prop evaluation failed: ${fe}`
      }), f = z, {
        root: w.root,
        result: w,
        runtimeErrors: f
      };
    }
  }
  let j = null;
  function k(v) {
    const { queryManager: w, evaluationContext: z } = v.view, N = w.getSnapshot();
    j = {
      store: a.getSnapshot(),
      queries: N
    };
    const U = T.evaluated([
      v.result,
      z,
      a.getSnapshot(),
      N
    ], () => $(v)), fe = N.__openui_loading.length > 0 || v.inputStreaming && v.bundleBlocked && (v.result?.queryStatements.length ?? 0) > 0, ot = T.queryErrors([N], () => Rs(N));
    return {
      evaluated: U,
      tree: T.tree([
        U,
        fe,
        ot
      ], () => ({
        root: U.root,
        isQueryLoading: fe,
        queryErrors: ot
      })),
      snapshot: N
    };
  }
  function O(v, w) {
    const z = T.bundle([v, w], () => Md(v, w)), N = w || !z.complete || !!z.error, U = z.isBundle && N;
    N || (p = {
      revision: "scriptRevision" in z ? z.scriptRevision ?? null : null,
      names: z.scripts
    });
    const fe = p, ot = T.parsed([
      z.program,
      z.error,
      w
    ], () => qd(o, z, w)), Ar = e.toolProvider?.() != null ? u : null, Me = T.queryManager([Ar], () => Dp(Ar)), mn = T.context([Me], () => ({
      getState: (Ue) => Kn(a.get(Ue)),
      resolveRef: (Ue) => {
        const St = Me.getMutationResult(Ue);
        return St || Me.getResult(Ue);
      },
      functions: i,
      actions: s.actions
    })), Ai = T.scriptDeps([fe.revision, fe.names], () => {
      const { revision: Ue, names: St } = fe;
      return (ji) => St.has(ji) ? { __openuiScriptRevision: Ue } : void 0;
    }), Oi = T.trigger([
      U,
      Me,
      mn
    ], () => zd({
      bundleBlocked: U,
      queryManager: Me,
      evaluationContext: mn,
      store: a,
      actions: s.actions,
      getFormPayload: c.getFormPayload,
      onAction: () => n().onAction,
      getParseResult: () => h?.result ?? null
    })), Ei = T.applyDefault([N], () => Dd(N, c.setFieldValue)), Or = {
      isStreaming: N,
      store: a,
      queryManager: Me,
      evaluationContext: mn,
      triggerAction: Oi,
      getFieldValue: c.getFieldValue,
      setFieldValue: c.setFieldValue,
      applyDefault: Ei
    }, Er = {
      view: T.view(Object.values(Or), () => Or),
      program: z.program,
      result: ot.result,
      parseError: ot.parseError,
      inputStreaming: w,
      bundleBlocked: U,
      scriptDeps: Ai,
      initialState: e.initialState?.()
    }, { evaluated: zi, tree: zr, snapshot: Ti } = k(Er), gn = {
      ...Er,
      evaluated: zi,
      querySnapshot: Ti
    };
    return h = gn, b = T.out([zr, ...Object.values(gn)], () => ({
      view: gn.view,
      tree: zr
    })), b;
  }
  let x = !1;
  const q = /* @__PURE__ */ new Set(), de = () => {
    for (const v of [...q]) v();
  };
  let le = null, st = null, Ne = null;
  const he = {
    initState: Ee(),
    syncQueries: Ee(),
    syncMutations: Ee(),
    errors: Ee(),
    parseResult: Ee()
  };
  function pn(v) {
    if (le?.queryManager === v) return;
    le?.release(), v.activate();
    const w = v.subscribe(de);
    le = {
      queryManager: v,
      release: () => {
        w(), v.dispose();
      }
    };
  }
  const wt = (v) => n().onParseResult?.(v.result);
  function $t() {
    const v = h;
    if (!(!x || !v))
      try {
        dn(v);
      } finally {
        x && !Ne && (Ne = l.listen(a, r));
      }
  }
  function dn(v) {
    const { view: w, result: z } = v;
    pn(w.queryManager), he.initState([z?.stateDeclarations, v.initialState], () => l.initialize(a, z?.stateDeclarations, v.initialState)), he.syncQueries([
      w.isStreaming,
      z?.queryStatements,
      w.queryManager,
      w.evaluationContext,
      v.scriptDeps,
      a.getSnapshot()
    ], () => {
      w.isStreaming || w.queryManager.evaluateStatements(z?.queryStatements ?? [], w.evaluationContext, { extraDeps: v.scriptDeps });
    }), he.syncMutations([
      w.isStreaming,
      z?.mutationStatements,
      w.evaluationContext,
      w.queryManager
    ], () => {
      if (w.isStreaming) return;
      const N = (z?.mutationStatements ?? []).map((U) => ({
        statementId: U.statementId,
        toolName: U.toolAST ? P(U.toolAST, w.evaluationContext) : ""
      }));
      w.queryManager.registerMutations(N);
    }), Ze = v, g = b, he.errors([
      v.inputStreaming,
      v.program,
      z,
      v.evaluated.result,
      v.querySnapshot
    ], () => Pe(v)), E && (E = !1, Pe(v)), he.parseResult([z], () => wt(v));
  }
  function hn(v) {
    const w = v.querySnapshot, z = v.view.queryManager.getSnapshot();
    return z === w ? !1 : (v.result?.queryStatements ?? []).some(({ statementId: N }) => !(N in w) && N in z);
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
  let Ze = null, _ = !1, E = !1;
  function y() {
    !x || _ || (_ = !0, queueMicrotask(() => {
      _ = !1, !(!x || !Ze) && (b !== g ? E = !0 : Pe(Ze));
    }));
  }
  function S() {
    x || (x = !0, st = a.subscribe(de), h && j && (j.store !== a.getSnapshot() || j.queries !== h.view.queryManager.getSnapshot()) && de(), $t());
  }
  function W() {
    x && (x = !1, le?.release(), le = null, he.syncQueries = Ee(), he.syncMutations = Ee(), Ne?.(), Ne = null, st?.(), st = null, Ze = null, g = null, E = !1, d.clearRenderErrors());
  }
  return {
    render: O,
    mount: S,
    commit: $t,
    unmount: W,
    subscribe(v) {
      return q.add(v), () => {
        q.delete(v);
      };
    },
    retry() {
      if (!h || h.bundleBlocked) return;
      const { queryManager: v } = h.view;
      v.invalidate(Rs(v.getSnapshot()).map((w) => w.statementId));
    },
    getParseResult: () => h?.result ?? null,
    setRenderError(v, w) {
      d.setRenderError(v, w, !!h?.inputStreaming) && y();
    },
    reportOnServer() {
      h && (wt(h), Pe(h));
    }
  };
}
const rt = Xe(ye()), te = null, Jd = ne({
  name: "Upper",
  description: "The text in upper case",
  params: C({ text: Z() }),
  returns: Z(),
  fn: ({ text: e }) => String(e ?? "").toUpperCase()
}), wi = Fe({
  name: "CopyToClipboard",
  description: "Copies text to the clipboard",
  params: C({ text: Z() })
}), Vd = ee({
  name: "Stack",
  description: "Lays out children in a column or a row",
  props: C({ children: rt, direction: xe(["row", "column"]).optional() }),
  component: te
}), Wd = ee({
  name: "Card",
  description: "A titled container",
  props: C({ title: Z(), children: rt.optional() }),
  component: te
}), Hd = ee({
  name: "Text",
  description: "A run of text",
  props: C({ text: Z(), variant: xe(["body", "heading"]).optional() }),
  component: te
}), Kd = ee({
  name: "Tag",
  description: "A small colored label",
  props: C({ text: Z(), color: xe(["gray", "green", "red"]).optional() }),
  component: te
}), Qd = ee({
  name: "Metric",
  description: "A labeled number",
  props: C({ label: Z(), value: ie() }),
  component: te
}), Gd = ee({
  name: "Button",
  description: "A clickable button",
  props: C({
    label: Z(),
    action: Df().optional(),
    variant: xe(["primary", "secondary"]).optional(),
    share: cn([wi.ref, mt.OpenUrl.ref]).optional()
  }),
  component: te
}), Yd = ee({
  name: "Form",
  description: "Groups its inputs under a form name",
  props: C({ name: Z(), children: rt }),
  component: te
}), Xd = ee({
  name: "Input",
  description: "A text field",
  props: C({
    name: Z(),
    placeholder: Z().optional(),
    value: Do(Z().optional()),
    rules: af({}).optional()
  }),
  component: te
}), eh = ee({
  name: "Select",
  description: "A dropdown",
  props: C({ name: Z(), items: rt, value: Do(Z().optional()) }),
  component: te
}), th = ee({
  name: "SelectItem",
  description: "One option of a Select",
  props: C({ value: Z(), label: Z() }),
  component: te
}), nh = ee({
  name: "Table",
  description: "A table built from columns",
  props: C({ columns: rt }),
  component: te
}), rh = ee({
  name: "Col",
  description: "One table column: a header and its cell values",
  props: C({ label: Z(), data: rt.optional() }),
  component: te
}), sh = ee({
  name: "Entity",
  description: "A Home Assistant entity as a tile card: name, state, and a tap to toggle or open it",
  props: C({ entity_id: Z() }),
  component: te
}), oh = ee({
  name: "History",
  description: "A history graph of one or more entities over the last hours (default 24)",
  props: C({ entity_ids: Xe(Z()), hours: ie().optional() }),
  component: te
}), ih = ee({
  name: "Gauge",
  description: "A gauge card for one numeric entity, between min and max (default 0 and 100)",
  props: C({ entity_id: Z(), min: ie().optional(), max: ie().optional() }),
  component: te
}), ah = [Vd, Wd, Hd, Kd, Qd, Gd, Yd, Xd, eh, th, nh, rh], ch = [sh, oh, ih], uh = vi({
  components: [...ah, ...ch],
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
  functions: [Jd],
  actions: [wi],
  root: "Stack",
  id: "openui-home-assistant"
});
class zn {
  constructor(t = {}) {
    this.mounted = !1, this.disposed = !1, this.errors = [], this.runtime = Bd({
      library: t.library ?? uh,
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
    const { view: r, tree: s } = this.runtime.render(t, n);
    return { view: r, root: s.root, result: this.runtime.getParseResult() };
  }
  /** Query statements reading the given tools, so a state change can refetch only those. */
  queriesUsing(t, n) {
    return (this.runtime.getParseResult()?.queryStatements ?? []).filter((s) => s.toolAST && t.has(String(P(s.toolAST, n.evaluationContext)))).map((s) => s.statementId);
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.stop(), this.runtime.unmount());
  }
}
const fn = ["light", "switch", "climate", "cover", "fan", "scene", "script", "media_player", "input_*"], lh = /* @__PURE__ */ new Set(["get_states", "get_entity", "get_areas"]);
function $i(e, t) {
  return t.some((n) => n.endsWith("*") ? e.startsWith(n.slice(0, -1)) : e === n);
}
function Si(e, t) {
  const n = e.entities?.[t];
  return n ? n.area_id ?? (n.device_id ? e.devices?.[n.device_id]?.area_id ?? null : null) : null;
}
function Qn(e, t) {
  const n = Si(e, t.entity_id);
  return {
    entity_id: t.entity_id,
    name: String(t.attributes.friendly_name ?? t.entity_id),
    state: t.state,
    domain: t.entity_id.split(".")[0],
    area: n ? e.areas?.[n]?.name ?? n : "",
    unit: String(t.attributes.unit_of_measurement ?? "")
  };
}
const fh = (e) => (Array.isArray(e) ? e : typeof e == "string" ? [e] : []).map(String).filter(Boolean);
function Ns(e, t = {}) {
  const n = () => {
    const r = e();
    if (!r) throw new Error("Home Assistant is not connected yet.");
    return r;
  };
  return {
    async get_states(r) {
      const s = n(), o = r.domain ? String(r.domain) : "", i = r.area ? String(r.area).toLowerCase() : "", a = r.state != null && r.state !== "" ? String(r.state) : "", c = Object.values(s.states).filter((u) => !o || u.entity_id.startsWith(`${o}.`)).filter((u) => !a || u.state === a).filter((u) => !s.entities?.[u.entity_id]?.hidden).map((u) => Qn(s, u)).filter((u) => i ? (Si(s, u.entity_id) ?? "").toLowerCase() === i || u.area.toLowerCase() === i : !0).sort((u, l) => u.entity_id.localeCompare(l.entity_id));
      return { rows: c, count: c.length };
    },
    async get_entity(r) {
      const s = n(), o = s.states[String(r.entity_id ?? "")];
      if (!o) throw new Error(`Unknown entity ${String(r.entity_id)}.`);
      return { ...Qn(s, o), attributes: o.attributes };
    },
    async get_areas() {
      return { rows: Object.values(n().areas ?? {}).map((s) => ({ area_id: s.area_id, name: s.name })).sort((s, o) => s.name.localeCompare(o.name)) };
    },
    async get_history(r) {
      const s = n(), o = fh(r.entity_ids ?? r.entity_id), i = Math.min(Math.max(Number(r.hours) || 24, 1), 744), a = /* @__PURE__ */ new Date(), c = new Date(a.getTime() - i * 36e5), u = await s.callWS({
        type: "recorder/statistics_during_period",
        start_time: c.toISOString(),
        end_time: a.toISOString(),
        statistic_ids: o,
        period: "hour",
        types: ["mean", "min", "max", "change"]
      }) ?? {}, l = o.filter((f) => !u?.[f]?.length);
      if (l.length) {
        const f = await s.callWS({
          type: "history/history_during_period",
          start_time: c.toISOString(),
          end_time: a.toISOString(),
          entity_ids: l,
          minimal_response: !0,
          no_attributes: !0
        });
        for (const h of l) u[h] = ph(f?.[h] ?? []);
      }
      const d = [], p = [];
      for (const f of o) {
        const h = u?.[f] ?? [], b = s.states[f], g = h.map(($) => $.mean).filter(($) => typeof $ == "number"), T = h.map(($) => $.max ?? $.mean).filter(($) => typeof $ == "number");
        for (const $ of h)
          d.push({ entity_id: f, start: new Date($.start).toISOString(), mean: $.mean ?? null, min: $.min ?? null, max: $.max ?? null, change: $.change ?? null });
        p.push({
          entity_id: f,
          name: String(b?.attributes.friendly_name ?? f),
          change: Nt(h.reduce(($, j) => $ + (j.change ?? 0), 0)),
          mean: g.length ? Nt(g.reduce(($, j) => $ + j, 0) / g.length) : null,
          max: T.length ? Nt(Math.max(...T)) : null,
          unit: String(b?.attributes.unit_of_measurement ?? "")
        });
      }
      return { rows: d, totals: p };
    },
    async call_service(r) {
      const s = String(r.domain ?? ""), o = String(r.service ?? ""), i = t.allowedDomains ?? fn;
      if (!$i(s, i))
        throw new Error(`This card may not call ${s}.${o}. Allowed domains: ${i.join(", ")}.`);
      const a = r.data && typeof r.data == "object" ? r.data : {};
      try {
        await n().callService(s, o, a);
      } catch (c) {
        const u = c?.message ?? String(c);
        throw t.onServiceCall?.({ domain: s, service: o, data: a, error: u }), new Error(`${s}.${o} failed: ${u}`);
      }
      return t.onServiceCall?.({ domain: s, service: o, data: a }), { ok: !0 };
    }
  };
}
function ph(e) {
  const t = /* @__PURE__ */ new Map();
  for (const { s: n, lu: r } of e) {
    const s = Number(n);
    if (n === "" || !Number.isFinite(s)) continue;
    const o = Math.floor(r / 3600) * 36e5;
    t.set(o, [...t.get(o) ?? [], s]);
  }
  return [...t].sort(([n], [r]) => n - r).map(([n, r]) => ({
    start: n,
    mean: Nt(r.reduce((s, o) => s + o, 0) / r.length),
    min: Math.min(...r),
    max: Math.max(...r),
    change: null
  }));
}
const Nt = (e) => Math.round(e * 100) / 100, dh = ["sensor", "binary_sensor", "weather", "person", "sun"], hh = ["update.", "device_tracker.", "event.", "button.", "image.", "tts.", "stt.", "conversation.", "zone."];
function mh(e, t, n = 12e3) {
  const r = Object.values(e.areas ?? {}).map((u) => `${u.area_id}=${u.name}`), s = (u) => $i(u, t) ? 0 : dh.includes(u) ? 1 : 2, o = Object.values(e.states).filter((u) => !hh.some((l) => u.entity_id.startsWith(l))).filter((u) => !e.entities?.[u.entity_id]?.hidden).map((u) => Qn(e, u)).sort((u, l) => s(u.domain) - s(l.domain) || u.entity_id.localeCompare(l.entity_id)), i = [
    `areas: ${r.join(", ") || "none"}`,
    `services this card may call: domains ${t.join(", ")}`,
    "entities (entity_id | name | state | area):"
  ];
  let a = i.join(`
`).length, c = 0;
  for (const u of o) {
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
const gh = "evening", yh = "Evening mode", bh = "set up evening mode for the living room", vh = "qwen3-next-80b-instruct", _h = [[862, "```"], [0, "op"], [0, "enu"], [0, "i"], [0, `
`], [0, "root"], [0, " ="], [0, " Stack"], [12, "(["], [0, "header"], [0, ","], [1, " lights"], [5, ","], [5, " climate"], [6, ","], [3, " curtains"], [7, ","], [3, " fan"], [6, ","], [4, " actions"], [5, "],"], [6, ' "'], [4, "column"], [6, `")

`], [4, "header"], [5, " ="], [5, " Card"], [5, '("'], [9, "Even"], [1, "ing"], [5, " in"], [5, " the"], [6, " Living"], [4, " Room"], [5, '",'], [5, " ["], [4, "Text"], [6, '("'], [8, "Warm"], [2, ","], [4, " dim"], [6, " lighting"], [11, " and"], [0, " comfortable"], [3, " temperature"], [6, " for"], [6, " relaxation"], [4, '.")'], [7, `])

`], [3, "lights"], [6, " ="], [5, " Stack"], [4, `([
`], [6, " "], [5, " Entity"], [6, '("'], [3, "light"], [6, ".l"], [5, "iving"], [4, "_room"], [5, "_rgb"], [5, "ww"], [5, "_l"], [5, "ights"], [6, `"),
`], [14, " "], [0, " Entity"], [1, '("'], [4, "light"], [7, ".ce"], [3, "iling"], [5, "_l"], [5, "ights"], [5, `"),
`], [5, " "], [10, " Entity"], [1, '("'], [5, "switch"], [6, ".decor"], [5, "ative"], [5, "_l"], [5, "ights"], [7, `")
`], [9, "],"], [1, ' "'], [5, "row"], [5, `")

`], [3, "climate"], [9, " ="], [8, " Entity"], [0, '("'], [3, "climate"], [6, ".h"], [4, "vac"], [4, `")

`], [5, "cur"], [11, "t"], [1, "ains"], [6, " ="], [5, " Entity"], [5, '("'], [4, "cover"], [6, ".l"], [4, "iving"], [5, "_room"], [5, "_window"], [7, `")

`], [3, "fan"], [5, " ="], [5, " Entity"], [5, '("'], [4, "fan"], [5, ".l"], [5, "iving"], [6, "_room"], [5, "_f"], [5, "an"], [5, `")

`], [6, "actions"], [8, " ="], [1, " Stack"], [5, `([
`], [7, " "], [3, " Button"], [5, '("'], [5, "Dim"], [6, " Lights"], [4, " to"], [5, " "], [6, "3"], [4, "0"], [5, '%",'], [4, " @"], [5, "Run"], [6, "(dim"], [5, "Lights"], [5, "),"], [5, ' "'], [5, "primary"], [5, `"),
`], [4, " "], [6, " Button"], [7, '("'], [3, "Turn"], [5, " Off"], [5, " All"], [5, " Lights"], [5, '",'], [5, " @"], [6, "Run"], [3, "(turn"], [5, "Off"], [7, "Lights"], [3, "),"], [5, ' "'], [5, "secondary"], [6, `"),
`], [5, " "], [6, " Button"], [6, '("'], [3, "Set"], [5, " Temperature"], [5, " to"], [4, " "], [6, "2"], [6, "2"], [5, "°C"], [4, '",'], [5, " @"], [6, "Run"], [3, "(set"], [5, "Temp"], [5, "),"], [5, ' "'], [5, "secondary"], [5, `")
`], [5, "],"], [4, ' "'], [5, "row"], [8, `")

`], [2, "dim"], [5, "Lights"], [5, " ="], [5, " Mutation"], [4, '("'], [5, "call"], [6, "_service"], [3, '",'], [5, ` {
`], [8, " "], [3, " domain"], [5, ":"], [5, ' "'], [5, "light"], [5, `",
`], [5, " "], [6, " service"], [4, ":"], [5, ' "'], [4, "turn"], [5, "_on"], [5, `",
`], [6, " "], [4, " data"], [5, ":"], [4, ` {
`], [7, "   "], [4, " entity"], [6, "_id"], [4, ":"], [6, ' ["'], [5, "light"], [5, ".l"], [5, "iving"], [5, "_room"], [4, "_rgb"], [6, "ww"], [4, "_l"], [5, "ights"], [4, '",'], [6, ' "'], [4, "light"], [6, ".ce"], [4, "iling"], [6, "_l"], [5, "ights"], [6, `"],
`], [4, "   "], [5, " brightness"], [5, "_pct"], [5, ":"], [5, " "], [6, "3"], [4, "0"], [5, `,
`], [5, "   "], [6, " color"], [5, "_temp"], [4, ":"], [9, " "], [1, "4"], [5, "5"], [5, "0"], [5, `
`], [5, " "], [5, ` }
`], [6, `})

`], [3, "turn"], [6, "Off"], [5, "Lights"], [4, " ="], [6, " Mutation"], [6, '("'], [4, "call"], [5, "_service"], [5, '",'], [6, ` {
`], [8, " "], [0, " domain"], [6, ":"], [6, ' "'], [5, "light"], [3, `",
`], [10, " "], [0, " service"], [5, ":"], [5, ' "'], [5, "turn"], [5, "_off"], [5, `",
`], [5, " "], [5, " data"], [6, ":"], [6, ` {
`], [10, "   "], [0, " entity"], [4, "_id"], [5, ":"], [5, ' ["'], [6, "light"], [12, ".l"], [4, "iving"], [7, "_room"], [0, "_rgb"], [3, "ww"], [4, "_l"], [5, "ights"], [6, '",'], [5, ' "'], [5, "light"], [5, ".ce"], [6, "iling"], [5, "_l"], [6, "ights"], [3, '",'], [5, ' "'], [6, "switch"], [5, ".decor"], [4, "ative"], [6, "_l"], [4, "ights"], [5, `"]
`], [4, " "], [7, ` }
`], [3, `})

`], [5, "set"], [5, "Temp"], [6, " ="], [5, " Mutation"], [5, '("'], [7, "call"], [3, "_service"], [6, '",'], [7, ` {
`], [3, " "], [5, " domain"], [5, ":"], [5, ' "'], [5, "climate"], [6, `",
`], [5, " "], [7, " service"], [5, ":"], [5, ' "'], [4, "set"], [5, "_temperature"], [5, `",
`], [5, " "], [5, " data"], [5, ":"], [5, ` {
`], [5, "   "], [5, " entity"], [5, "_id"], [5, ":"], [4, ' "'], [5, "climate"], [5, ".h"], [5, "vac"], [5, `",
`], [7, "   "], [5, " temperature"], [4, ":"], [5, " "], [5, "2"], [5, "2"], [15, `
`], [0, " "], [1, ` }
`], [4, `})
`], [7, "```"]], wh = {
  id: gh,
  title: yh,
  prompt: bh,
  source: vh,
  chunks: _h
}, $h = "whats-on", Sh = "whats-on", kh = "", Ah = "placeholder", Oh = [[0, `root = Stack([t])
t = Text("placeholder")
`]], Eh = {
  id: $h,
  title: Sh,
  prompt: kh,
  source: Ah,
  chunks: Oh
}, zh = "energy", Th = "energy", jh = "", Ih = "placeholder", Ch = [[0, `root = Stack([t])
t = Text("placeholder")
`]], xh = {
  id: zh,
  title: Th,
  prompt: jh,
  source: Ih,
  chunks: Ch
}, Rh = "tour", Nh = "tour", Ph = "", Zh = "placeholder", Mh = [[0, `root = Stack([t])
t = Text("placeholder")
`]], Uh = {
  id: Rh,
  title: Nh,
  prompt: Ph,
  source: Zh,
  chunks: Mh
}, kr = [wh, Eh, xh, Uh], Dh = (e) => kr.find((t) => t.id === e);
async function Fh(e, t, n = {}) {
  const r = n.sleep ?? ((o) => new Promise((i) => setTimeout(i, o))), s = n.speed ?? 1;
  for (const [o, i] of e.chunks) {
    if (o > 0 && await r(o / s), n.cancelled?.()) return !1;
    t(i);
  }
  return !0;
}
function Lh(e, t, n) {
  let r, s = !1;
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
        r = u, s && u();
      }, a);
    }),
    cancel: () => {
      s = !0, r?.();
    }
  };
}
function qh(e = location.pathname) {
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
async function Bh(e, t, n, r) {
  const s = qh(r), o = await e.callWS({ type: "lovelace/config", url_path: s }), { demo: i, ...a } = t, c = { ...a, program: n };
  if (!Gn(o, t, c))
    throw new Error("Could not find this card in the dashboard config (is the dashboard in YAML mode?).");
  return await e.callWS({ type: "lovelace/config/save", url_path: s, config: o }), c;
}
const Jh = 59, Vh = 0, Tn = {
  passed: Jh,
  failed: Vh
}, Wh = 500;
class Hh extends Je {
  constructor() {
    super(...arguments), this._busy = !1, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this._source = "", this._editing = !1, this._live = null, this.response = "", this.streaming = !1, this.program = "", this.frameHandle = 0, this.run = 0, this.lastStream = null, this.tools = Ns(() => this._hass, {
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
    this.renderer = new Sd(t, () => this.schedule()), this.session = new zn({
      tools: () => this.tools,
      onAction: (r) => this.onAction(r),
      onChange: () => this.schedule()
    }), this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.program = this._config.program ?? "", this.response = this.program, this.streaming = !1, this._source = this.program, this._editing = !1, this._status = "", this.draw();
    const n = Dh(this._config.demo);
    !this.program && n && this.playDemo(n);
  }
  get allowedDomains() {
    return this._config?.allowed_domains?.length ? this._config.allowed_domains : fn;
  }
  willUpdate(t) {
    t.has("_config") && (this.tools = Ns(() => this._hass, {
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
      pending: n.result?.meta.unresolved.length ?? 0
    }), s = performance.now() - t, o = this._stats.frames + 1;
    this._stats = {
      statements: n.result?.meta.statementCount ?? 0,
      reused: this._stats.reused + r.reused,
      ms: this._stats.ms + (s - this._stats.ms) / o,
      frames: o
    }, (this._config?.show_source || this.streaming) && (this._source = this.response);
  }
  /** State changed somewhere: refetch the queries that read `hass.states`, at most twice a second. */
  refreshLive() {
    this.liveTimer || this.streaming || !this.session || (this.liveTimer = setTimeout(() => {
      this.liveTimer = void 0;
      const t = this.session?.runtime.render(this.response, !1).view;
      if (!t || !this.session) return;
      const n = this.session.queriesUsing(lh, t);
      n.length && t.queryManager.invalidate(n);
    }, Wh));
  }
  // ── Streams ──
  begin() {
    return this.cancel?.(), this.run += 1, this._busy = !0, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.run;
  }
  async playDemo(t) {
    const n = this.begin();
    this.session?.dispose(), this.session = new zn({ tools: () => this.tools, onAction: (o) => this.onAction(o), onChange: () => this.schedule() }), this.program = "", this.response = "", this.streaming = !0;
    let r = !1;
    this.cancel = () => r = !0, await Fh(t, (o) => {
      this.response += o, this.schedule();
    }, { cancelled: () => r || n !== this.run }) && this.finish(this.response);
  }
  /** Ask the model. With a program on screen this is an edit: the reply is a patch. */
  async ask(t) {
    if (!t.trim() || !this._hass) return;
    const n = this.program;
    await this.stream({ prompt: t, context: mh(this._hass, this.allowedDomains), program: n || void 0 }, n);
  }
  async stream(t, n, r = !1) {
    const s = this.begin();
    n || (this.session?.dispose(), this.session = new zn({ tools: () => this.tools, onAction: (l) => this.onAction(l), onChange: () => this.schedule() }));
    let o = "";
    const i = [];
    let a = performance.now();
    this.streaming = !0, this.response = n, this.schedule();
    try {
      const l = Lh(this._hass, t, (p) => {
        if (s !== this.run) return;
        const f = performance.now();
        i.push([Math.round(f - a), p]), a = f, o += p, this.response = n ? `${n}
${o}` : o, this.schedule();
      });
      this.cancel = l.cancel;
      const d = await l.done;
      if (s !== this.run) return;
      this._live = !0, this.lastStream = { id: "live", title: t.prompt, prompt: t.prompt, source: d, chunks: i };
    } catch (l) {
      if (s !== this.run) return;
      const d = l instanceof Error ? l.message : String(l);
      /No model configured/i.test(d) && (this._live = !1), this.streaming = !1, this.response = n, this._busy = !1, this._status = d, this.schedule();
      return;
    }
    const c = n ? bd(n, o) : o, u = this.finish(c);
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
  onServiceCall({ domain: t, service: n, data: r, error: s }) {
    const o = r.entity_id ? ` → ${[r.entity_id].flat().join(", ")}` : "";
    this.toast(s ? `${t}.${n} failed: ${s}` : `Called ${t}.${n}${o}`);
  }
  toast(t) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: t }, bubbles: !0, composed: !0 }));
  }
  async keep() {
    if (!(!this._hass || !this.program))
      try {
        const t = await Bh(this._hass, this._config, this.program);
        this._config = t, this._editing = !1, this.toast("Kept. This card now renders its saved program, with no model call.");
      } catch (t) {
        navigator.clipboard?.writeText(this.program), this._status = `${t instanceof Error ? t.message : String(t)} The program was copied to the clipboard.`;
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
      ${n ? this.renderPrompt() : F}
      <div class="oui-screen"></div>
      <div class="footer">
        <span class="counter" title="Statements parsed · card elements reused across frames · average ms per frame">
          ${t ? "Saved program · no model call · " : ""}${r.statements} statements · ${r.reused} reused · ${r.ms.toFixed(1)} ms/frame
        </span>
        <span class="spacer"></span>
        ${this._config?.show_source || this._source ? ce`<details class="source">
              <summary>OpenUI Lang</summary>
              <pre>${this._source}</pre>
            </details>` : F}
        ${t && !this._editing ? ce`<ha-button appearance="plain" size="s" @click=${() => this._editing = !0}>Edit</ha-button>` : ce`<ha-button size="s" appearance="filled" ?disabled=${this._busy || !this.program || t} @click=${() => this.keep()}>Keep</ha-button>`}
      </div>
      ${this._config?.demo === "tour" && this.program && !this._busy ? this.renderConformance() : F}
    `;
  }
  renderPrompt() {
    return ce`
      <ha-card class="prompt">
        <div class="head">
          <span class="title">${this._config?.title ?? "OpenUI"}</span>
          ${this._live === !0 ? ce`<span class="badge live">Live model</span>` : F}
          ${this._live === !1 ? ce`<span class="badge">Replay only</span>` : F}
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
        ${this._status ? ce`<div class="status">${this._status}</div>` : F}
      </ha-card>
    `;
  }
  renderConformance() {
    return ce`<div class="conformance">
      Spec conformance (stamped by npm run conformance): level 1 ${Tn.passed}/${Tn.passed + Tn.failed}
    </div>`;
  }
  static {
    this.styles = [
      Ed,
      Zs`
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
      .conformance {
        padding: 0 4px;
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
    `
    ];
  }
}
const Kh = [.../* @__PURE__ */ new Set([...fn, "lock", "vacuum", "button", "number", "select", "automation", "notify"])], Qh = [
  { name: "title", selector: { text: {} } },
  {
    name: "demo",
    selector: { select: { mode: "dropdown", options: [{ value: "", label: "None" }, ...kr.map((e) => ({ value: e.id, label: e.title }))] } }
  },
  {
    name: "allowed_domains",
    selector: { select: { multiple: !0, custom_value: !0, options: Kh.map((e) => ({ value: e, label: e })) } }
  },
  { name: "show_source", selector: { boolean: {} } }
], Gh = {
  title: "Title",
  demo: "Replay demo on load",
  allowed_domains: "Service domains this card may call",
  show_source: "Show the OpenUI Lang source"
};
class Yh extends Je {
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
      .schema=${Qh}
      .computeLabel=${(n) => Gh[n.name] ?? n.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
  changed(t) {
    const n = { ...t.detail.value };
    n.demo || delete n.demo, n.title || delete n.title, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: n }, bubbles: !0, composed: !0 }));
  }
}
customElements.get("openui-card") || customElements.define("openui-card", Hh);
customElements.get("openui-card-editor") || customElements.define("openui-card-editor", Yh);
const ki = window;
ki.customCards ??= [];
ki.customCards.push({
  type: "openui-card",
  name: "OpenUI",
  description: "Ask for a screen in plain words. It streams in as native Home Assistant cards, and Keep saves it.",
  preview: !0,
  documentationURL: "https://github.com/yigitcankzl/openui-home-assistant"
});
