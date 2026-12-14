const pr = globalThis, Ho = pr.ShadowRoot && (pr.ShadyCSS === void 0 || pr.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Jo = /* @__PURE__ */ Symbol(), Ni = /* @__PURE__ */ new WeakMap();
let ta = class {
  constructor(t, n, r) {
    if (this._$cssResult$ = !0, r !== Jo) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = n;
  }
  get styleSheet() {
    let t = this.o;
    const n = this.t;
    if (Ho && t === void 0) {
      const r = n !== void 0 && n.length === 1;
      r && (t = Ni.get(n)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && Ni.set(n, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Wl = (e) => new ta(typeof e == "string" ? e : e + "", void 0, Jo), na = (e, ...t) => {
  const n = e.length === 1 ? e[0] : t.reduce((r, o, i) => r + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + e[i + 1], e[0]);
  return new ta(n, e, Jo);
}, Gl = (e, t) => {
  if (Ho) e.adoptedStyleSheets = t.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of t) {
    const r = document.createElement("style"), o = pr.litNonce;
    o !== void 0 && r.setAttribute("nonce", o), r.textContent = n.cssText, e.appendChild(r);
  }
}, Mi = Ho ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let n = "";
  for (const r of t.cssRules) n += r.cssText;
  return Wl(n);
})(e) : e;
const { is: Kl, defineProperty: Ql, getOwnPropertyDescriptor: Yl, getOwnPropertyNames: Xl, getOwnPropertySymbols: eu, getPrototypeOf: tu } = Object, Jr = globalThis, Pi = Jr.trustedTypes, nu = Pi ? Pi.emptyScript : "", ru = Jr.reactiveElementPolyfillSupport, Pn = (e, t) => e, yo = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? nu : null;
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
} }, ra = (e, t) => !Kl(e, t), Li = { attribute: !0, type: String, converter: yo, reflect: !1, useDefault: !1, hasChanged: ra };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Jr.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Bt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, n = Li) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(t, n), !n.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(t, r, n);
      o !== void 0 && Ql(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, n, r) {
    const { get: o, set: i } = Yl(this.prototype, t) ?? { get() {
      return this[n];
    }, set(s) {
      this[n] = s;
    } };
    return { get: o, set(s) {
      const a = o?.call(this);
      i?.call(this, s), this.requestUpdate(t, a, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Li;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Pn("elementProperties"))) return;
    const t = tu(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Pn("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Pn("properties"))) {
      const n = this.properties, r = [...Xl(n), ...eu(n)];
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
      for (const o of r) n.unshift(Mi(o));
    } else t !== void 0 && n.push(Mi(t));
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
    return Gl(t, this.constructor.elementStyles), t;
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
      const i = (r.converter?.toAttribute !== void 0 ? r.converter : yo).toAttribute(n, r.type);
      this._$Em = t, i == null ? this.removeAttribute(o) : this.setAttribute(o, i), this._$Em = null;
    }
  }
  _$AK(t, n) {
    const r = this.constructor, o = r._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const i = r.getPropertyOptions(o), s = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : yo;
      this._$Em = o;
      const a = s.fromAttribute(n, i.type);
      this[o] = a ?? this._$Ej?.get(o) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, n, r, o = !1, i) {
    if (t !== void 0) {
      const s = this.constructor;
      if (o === !1 && (i = this[t]), r ??= s.getPropertyOptions(t), !((r.hasChanged ?? ra)(i, n) || r.useDefault && r.reflect && i === this._$Ej?.get(t) && !this.hasAttribute(s._$Eu(t, r)))) return;
      this.C(t, n, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, n, { useDefault: r, reflect: o, wrapped: i }, s) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, s ?? n ?? this[t]), i !== !0 || s !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (n = void 0), this._$AL.set(t, n)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
        for (const [o, i] of this._$Ep) this[o] = i;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [o, i] of r) {
        const { wrapped: s } = i, a = this[o];
        s !== !0 || this._$AL.has(o) || a === void 0 || this.C(o, void 0, i, a);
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
Bt.elementStyles = [], Bt.shadowRootOptions = { mode: "open" }, Bt[Pn("elementProperties")] = /* @__PURE__ */ new Map(), Bt[Pn("finalized")] = /* @__PURE__ */ new Map(), ru?.({ ReactiveElement: Bt }), (Jr.reactiveElementVersions ??= []).push("2.1.2");
const Wo = globalThis, Di = (e) => e, yr = Wo.trustedTypes, Bi = yr ? yr.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, oa = "$lit$", lt = `lit$${Math.random().toFixed(9).slice(2)}$`, ia = "?" + lt, ou = `<${ia}>`, St = document, Dn = () => St.createComment(""), Bn = (e) => e === null || typeof e != "object" && typeof e != "function", Go = Array.isArray, iu = (e) => Go(e) || typeof e?.[Symbol.iterator] == "function", oo = `[ 	
\f\r]`, On = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ui = /-->/g, Zi = />/g, gt = RegExp(`>|${oo}(?:([^\\s"'>=/]+)(${oo}*=${oo}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Fi = /'/g, qi = /"/g, sa = /^(?:script|style|textarea|title)$/i, su = (e) => (t, ...n) => ({ _$litType$: e, strings: t, values: n }), Oe = su(1), Ht = /* @__PURE__ */ Symbol.for("lit-noChange"), pe = /* @__PURE__ */ Symbol.for("lit-nothing"), Vi = /* @__PURE__ */ new WeakMap(), _t = St.createTreeWalker(St, 129);
function aa(e, t) {
  if (!Go(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bi !== void 0 ? Bi.createHTML(t) : t;
}
const au = (e, t) => {
  const n = e.length - 1, r = [];
  let o, i = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", s = On;
  for (let a = 0; a < n; a++) {
    const c = e[a];
    let l, u, p = -1, d = 0;
    for (; d < c.length && (s.lastIndex = d, u = s.exec(c), u !== null); ) d = s.lastIndex, s === On ? u[1] === "!--" ? s = Ui : u[1] !== void 0 ? s = Zi : u[2] !== void 0 ? (sa.test(u[2]) && (o = RegExp("</" + u[2], "g")), s = gt) : u[3] !== void 0 && (s = gt) : s === gt ? u[0] === ">" ? (s = o ?? On, p = -1) : u[1] === void 0 ? p = -2 : (p = s.lastIndex - u[2].length, l = u[1], s = u[3] === void 0 ? gt : u[3] === '"' ? qi : Fi) : s === qi || s === Fi ? s = gt : s === Ui || s === Zi ? s = On : (s = gt, o = void 0);
    const f = s === gt && e[a + 1].startsWith("/>") ? " " : "";
    i += s === On ? c + ou : p >= 0 ? (r.push(l), c.slice(0, p) + oa + c.slice(p) + lt + f) : c + lt + (p === -2 ? a : f);
  }
  return [aa(e, i + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class Un {
  constructor({ strings: t, _$litType$: n }, r) {
    let o;
    this.parts = [];
    let i = 0, s = 0;
    const a = t.length - 1, c = this.parts, [l, u] = au(t, n);
    if (this.el = Un.createElement(l, r), _t.currentNode = this.el.content, n === 2 || n === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (o = _t.nextNode()) !== null && c.length < a; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const p of o.getAttributeNames()) if (p.endsWith(oa)) {
          const d = u[s++], f = o.getAttribute(p).split(lt), h = /([.?@])?(.*)/.exec(d);
          c.push({ type: 1, index: i, name: h[2], strings: f, ctor: h[1] === "." ? lu : h[1] === "?" ? uu : h[1] === "@" ? pu : Wr }), o.removeAttribute(p);
        } else p.startsWith(lt) && (c.push({ type: 6, index: i }), o.removeAttribute(p));
        if (sa.test(o.tagName)) {
          const p = o.textContent.split(lt), d = p.length - 1;
          if (d > 0) {
            o.textContent = yr ? yr.emptyScript : "";
            for (let f = 0; f < d; f++) o.append(p[f], Dn()), _t.nextNode(), c.push({ type: 2, index: ++i });
            o.append(p[d], Dn());
          }
        }
      } else if (o.nodeType === 8) if (o.data === ia) c.push({ type: 2, index: i });
      else {
        let p = -1;
        for (; (p = o.data.indexOf(lt, p + 1)) !== -1; ) c.push({ type: 7, index: i }), p += lt.length - 1;
      }
      i++;
    }
  }
  static createElement(t, n) {
    const r = St.createElement("template");
    return r.innerHTML = t, r;
  }
}
function Jt(e, t, n = e, r) {
  if (t === Ht) return t;
  let o = r !== void 0 ? n._$Co?.[r] : n._$Cl;
  const i = Bn(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== i && (o?._$AO?.(!1), i === void 0 ? o = void 0 : (o = new i(e), o._$AT(e, n, r)), r !== void 0 ? (n._$Co ??= [])[r] = o : n._$Cl = o), o !== void 0 && (t = Jt(e, o._$AS(e, t.values), o, r)), t;
}
class cu {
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
    const { el: { content: n }, parts: r } = this._$AD, o = (t?.creationScope ?? St).importNode(n, !0);
    _t.currentNode = o;
    let i = _t.nextNode(), s = 0, a = 0, c = r[0];
    for (; c !== void 0; ) {
      if (s === c.index) {
        let l;
        c.type === 2 ? l = new Wn(i, i.nextSibling, this, t) : c.type === 1 ? l = new c.ctor(i, c.name, c.strings, this, t) : c.type === 6 && (l = new du(i, this, t)), this._$AV.push(l), c = r[++a];
      }
      s !== c?.index && (i = _t.nextNode(), s++);
    }
    return _t.currentNode = St, o;
  }
  p(t) {
    let n = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, n), n += r.strings.length - 2) : r._$AI(t[n])), n++;
  }
}
class Wn {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, n, r, o) {
    this.type = 2, this._$AH = pe, this._$AN = void 0, this._$AA = t, this._$AB = n, this._$AM = r, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    t = Jt(this, t, n), Bn(t) ? t === pe || t == null || t === "" ? (this._$AH !== pe && this._$AR(), this._$AH = pe) : t !== this._$AH && t !== Ht && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : iu(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== pe && Bn(this._$AH) ? this._$AA.nextSibling.data = t : this.T(St.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: n, _$litType$: r } = t, o = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = Un.createElement(aa(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === o) this._$AH.p(n);
    else {
      const i = new cu(o, this), s = i.u(this.options);
      i.p(n), this.T(s), this._$AH = i;
    }
  }
  _$AC(t) {
    let n = Vi.get(t.strings);
    return n === void 0 && Vi.set(t.strings, n = new Un(t)), n;
  }
  k(t) {
    Go(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let r, o = 0;
    for (const i of t) o === n.length ? n.push(r = new Wn(this.O(Dn()), this.O(Dn()), this, this.options)) : r = n[o], r._$AI(i), o++;
    o < n.length && (this._$AR(r && r._$AB.nextSibling, o), n.length = o);
  }
  _$AR(t = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); t !== this._$AB; ) {
      const r = Di(t).nextSibling;
      Di(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Wr {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, n, r, o, i) {
    this.type = 1, this._$AH = pe, this._$AN = void 0, this.element = t, this.name = n, this._$AM = o, this.options = i, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = pe;
  }
  _$AI(t, n = this, r, o) {
    const i = this.strings;
    let s = !1;
    if (i === void 0) t = Jt(this, t, n, 0), s = !Bn(t) || t !== this._$AH && t !== Ht, s && (this._$AH = t);
    else {
      const a = t;
      let c, l;
      for (t = i[0], c = 0; c < i.length - 1; c++) l = Jt(this, a[r + c], n, c), l === Ht && (l = this._$AH[c]), s ||= !Bn(l) || l !== this._$AH[c], l === pe ? t = pe : t !== pe && (t += (l ?? "") + i[c + 1]), this._$AH[c] = l;
    }
    s && !o && this.j(t);
  }
  j(t) {
    t === pe ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class lu extends Wr {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === pe ? void 0 : t;
  }
}
class uu extends Wr {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== pe);
  }
}
class pu extends Wr {
  constructor(t, n, r, o, i) {
    super(t, n, r, o, i), this.type = 5;
  }
  _$AI(t, n = this) {
    if ((t = Jt(this, t, n, 0) ?? pe) === Ht) return;
    const r = this._$AH, o = t === pe && r !== pe || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, i = t !== pe && (r === pe || o);
    o && this.element.removeEventListener(this.name, this, r), i && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class du {
  constructor(t, n, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Jt(this, t);
  }
}
const fu = Wo.litHtmlPolyfillSupport;
fu?.(Un, Wn), (Wo.litHtmlVersions ??= []).push("3.3.3");
const hu = (e, t, n) => {
  const r = n?.renderBefore ?? t;
  let o = r._$litPart$;
  if (o === void 0) {
    const i = n?.renderBefore ?? null;
    r._$litPart$ = o = new Wn(t.insertBefore(Dn(), i), i, void 0, n ?? {});
  }
  return o._$AI(e), o;
};
const Ko = globalThis;
class Ft extends Bt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = hu(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Ht;
  }
}
Ft._$litElement$ = !0, Ft.finalized = !0, Ko.litElementHydrateSupport?.({ LitElement: Ft });
const mu = Ko.litElementPolyfillSupport;
mu?.({ LitElement: Ft });
(Ko.litElementVersions ??= []).push("4.2.2");
const gu = [
  ["AGOLA", "AGOLA_GIT_REF"],
  ["ALPIC", "ALPIC_HOST"],
  ["APPCIRCLE", "AC_APPCIRCLE"],
  ["APPVEYOR", "APPVEYOR"],
  ["CODEBUILD", "CODEBUILD_BUILD_ARN"],
  ["AZURE_PIPELINES", "TF_BUILD"],
  ["BAMBOO", "bamboo_planKey"],
  ["BITBUCKET", "BITBUCKET_COMMIT"],
  ["BITRISE", "BITRISE_IO"],
  ["BUDDY", "BUDDY_WORKSPACE_ID"],
  ["BUILDKITE", "BUILDKITE"],
  ["CIRCLE", "CIRCLECI"],
  ["CIRRUS", "CIRRUS_CI"],
  ["CLOUDFLARE_PAGES", "CF_PAGES"],
  ["CLOUDFLARE_WORKERS", "WORKERS_CI"],
  ["CODEFRESH", "CF_BUILD_ID"],
  ["CODEMAGIC", "CM_BUILD_ID"],
  ["CODESHIP", { CI_NAME: "codeship" }],
  ["DRONE", "DRONE"],
  ["DSARI", "DSARI"],
  ["EARTHLY", "EARTHLY_CI"],
  ["EAS", "EAS_BUILD"],
  ["GERRIT", "GERRIT_PROJECT"],
  ["GITEA_ACTIONS", "GITEA_ACTIONS"],
  ["GITHUB_ACTIONS", "GITHUB_ACTIONS"],
  ["GITLAB", "GITLAB_CI"],
  ["GOCD", "GO_PIPELINE_LABEL"],
  ["GOOGLE_CLOUD_BUILD", "BUILDER_OUTPUT"],
  ["HARNESS", "HARNESS_BUILD_ID"],
  ["HEROKU", {
    env: "NODE",
    includes: "/app/.heroku/node/bin/node"
  }],
  ["HUDSON", "HUDSON_URL"],
  ["JENKINS", ["JENKINS_URL", "BUILD_ID"]],
  ["LAYERCI", "LAYERCI"],
  ["MAGNUM", "MAGNUM"],
  ["NETLIFY", "NETLIFY"],
  ["NEVERCODE", "NEVERCODE"],
  ["PROW", "PROW_JOB_ID"],
  ["RELEASEHUB", "RELEASE_BUILD_ID"],
  ["RENDER", "RENDER"],
  ["SAIL", "SAILCI"],
  ["SCREWDRIVER", "SCREWDRIVER"],
  ["SEMAPHORE", "SEMAPHORE"],
  ["SOURCEHUT", { CI_NAME: "sourcehut" }],
  ["STRIDER", "STRIDER"],
  ["TASKCLUSTER", ["TASK_ID", "RUN_ID"]],
  ["TEAMCITY", "TEAMCITY_VERSION"],
  ["TRAVIS", "TRAVIS"],
  ["VELA", "VELA"],
  ["VERCEL", { any: ["NOW_BUILDER", "VERCEL"] }],
  ["APPCENTER", "APPCENTER_BUILD_ID"],
  ["WOODPECKER", { CI: "woodpecker" }],
  ["XCODE_CLOUD", "CI_XCODE_PROJECT"],
  ["XCODE_SERVER", "XCS"]
], bu = [
  "BUILD_ID",
  "BUILD_NUMBER",
  "CI",
  "CI_APP_ID",
  "CI_BUILD_ID",
  "CI_BUILD_NUMBER",
  "CI_NAME",
  "CONTINUOUS_INTEGRATION",
  "RUN_ID"
];
function yu(e, t) {
  return typeof t == "string" ? !!e[t] : "includes" in t && typeof t.env == "string" ? !!e[t.env]?.includes(t.includes) : "any" in t && Array.isArray(t.any) ? t.any.some((n) => !!e[n]) : Object.entries(t).every(([n, r]) => e[n] === r);
}
function vu(e) {
  if (e.CI === "false") return {
    id: null,
    isCI: !1
  };
  let t = null;
  for (const [n, r] of gu) (Array.isArray(r) ? r : [r]).every((o) => yu(e, o)) && (t = n);
  return {
    id: t,
    isCI: t !== null || bu.some((n) => !!e[n])
  };
}
const wu = 2e3, $u = "openui-project-id";
function _u(e) {
  const t = e?.OPENUI_POSTHOG_HOST ?? "https://dgoeivjus9jfp.cloudfront.net";
  return {
    apiKey: e?.OPENUI_POSTHOG_KEY ?? "phc_3OLW53x09ZTVZSV6BEpj5uycj3ooqR6KOemOjx04e3D",
    captureUrl: new URL("/capture/", t).toString()
  };
}
function vo(e) {
  return e === "1" || e?.toLowerCase() === "true";
}
function xu(e) {
  return vo(e?.OPENUI_TELEMETRY_DISABLED) || vo(e?.DO_NOT_TRACK);
}
function ku(e) {
  return vo(e?.OPENUI_RUNTIME_TELEMETRY_ENABLED) && !xu(e);
}
function ca(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const r = new URL(t), o = dr(decodeURIComponent(r.pathname));
    if (r.protocol === "file:") return `file:${o}`;
    if (r.host) return Hi(r.host, o);
  } catch {
  }
  if (/^[A-Za-z]:[\\/]/.test(t)) return dr(t);
  const n = /^(?:[^@/\s]+@)?([^:/\s]+):(.+)$/.exec(t);
  return n ? Hi(n[1], n[2]) : dr(t);
}
function Hi(e, t) {
  const n = e.trim().toLowerCase(), r = dr(t);
  return r ? `${n}/${r}` : n;
}
function dr(e) {
  return e.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "").replace(/\.git$/i, "");
}
var Ji;
function x(e, t, n) {
  function r(a, c) {
    if (a._zod || Object.defineProperty(a, "_zod", {
      value: {
        def: c,
        constr: s,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), a._zod.traits.has(e))
      return;
    a._zod.traits.add(e), t(a, c);
    const l = s.prototype, u = Object.keys(l);
    for (let p = 0; p < u.length; p++) {
      const d = u[p];
      d in a || (a[d] = l[d].bind(a));
    }
  }
  const o = n?.Parent ?? Object;
  class i extends o {
  }
  Object.defineProperty(i, "name", { value: e });
  function s(a) {
    var c;
    const l = n?.Parent ? new i() : this;
    r(l, a), (c = l._zod).deferred ?? (c.deferred = []);
    for (const u of l._zod.deferred)
      u();
    return l;
  }
  return Object.defineProperty(s, "init", { value: r }), Object.defineProperty(s, Symbol.hasInstance, {
    value: (a) => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(s, "name", { value: e }), s;
}
class qt extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class la extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
(Ji = globalThis).__zod_globalConfig ?? (Ji.__zod_globalConfig = {});
const Qo = globalThis.__zod_globalConfig;
function tt(e) {
  return Qo;
}
function ua(e) {
  const t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function wo(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function Yo(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function Xo(e) {
  return e == null;
}
function ei(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Su(e, t) {
  const n = e / t, r = Math.round(n), o = Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
const Wi = /* @__PURE__ */ Symbol("evaluating");
function Y(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== Wi)
        return r === void 0 && (r = Wi, r = n()), r;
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
function Ct(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function dt(...e) {
  const t = {};
  for (const n of e) {
    const r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function Gi(e) {
  return JSON.stringify(e);
}
function Eu(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const pa = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function vr(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const Au = /* @__PURE__ */ Yo(() => {
  if (Qo.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Wt(e) {
  if (vr(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(vr(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function da(e) {
  return Wt(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const Cu = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function Gt(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function ot(e, t, n) {
  const r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function B(e) {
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
function Iu(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const Ou = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function Tu(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = dt(e._zod.def, {
    get shape() {
      const s = {};
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && (s[a] = n.shape[a]);
      }
      return Ct(this, "shape", s), s;
    },
    checks: []
  });
  return ot(e, i);
}
function zu(e, t) {
  const n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = dt(e._zod.def, {
    get shape() {
      const s = { ...e._zod.def.shape };
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && delete s[a];
      }
      return Ct(this, "shape", s), s;
    },
    checks: []
  });
  return ot(e, i);
}
function Ru(e, t) {
  if (!Wt(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const i = e._zod.def.shape;
    for (const s in t)
      if (Object.getOwnPropertyDescriptor(i, s) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const o = dt(e._zod.def, {
    get shape() {
      const i = { ...e._zod.def.shape, ...t };
      return Ct(this, "shape", i), i;
    }
  });
  return ot(e, o);
}
function ju(e, t) {
  if (!Wt(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = dt(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t };
      return Ct(this, "shape", r), r;
    }
  });
  return ot(e, n);
}
function Nu(e, t) {
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = dt(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t._zod.def.shape };
      return Ct(this, "shape", r), r;
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return ot(e, n);
}
function Mu(e, t, n) {
  const o = t._zod.def.checks;
  if (o && o.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const s = dt(t._zod.def, {
    get shape() {
      const a = t._zod.def.shape, c = { ...a };
      if (n)
        for (const l in n) {
          if (!(l in a))
            throw new Error(`Unrecognized key: "${l}"`);
          n[l] && (c[l] = e ? new e({
            type: "optional",
            innerType: a[l]
          }) : a[l]);
        }
      else
        for (const l in a)
          c[l] = e ? new e({
            type: "optional",
            innerType: a[l]
          }) : a[l];
      return Ct(this, "shape", c), c;
    },
    checks: []
  });
  return ot(t, s);
}
function Pu(e, t, n) {
  const r = dt(t._zod.def, {
    get shape() {
      const o = t._zod.def.shape, i = { ...o };
      if (n)
        for (const s in n) {
          if (!(s in i))
            throw new Error(`Unrecognized key: "${s}"`);
          n[s] && (i[s] = new e({
            type: "nonoptional",
            innerType: o[s]
          }));
        }
      else
        for (const s in o)
          i[s] = new e({
            type: "nonoptional",
            innerType: o[s]
          });
      return Ct(this, "shape", i), i;
    }
  });
  return ot(t, r);
}
function Ut(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function Lu(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function Zt(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function nr(e) {
  return typeof e == "string" ? e : e?.message;
}
function nt(e, t, n) {
  const r = e.message ? e.message : nr(e.inst?._zod.def?.error?.(e)) ?? nr(t?.error?.(e)) ?? nr(n.customError?.(e)) ?? nr(n.localeError?.(e)) ?? "Invalid input", { inst: o, continue: i, input: s, ...a } = e;
  return a.path ?? (a.path = []), a.message = r, t?.reportInput && (a.input = s), a;
}
function ti(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Zn(...e) {
  const [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
const fa = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, wo, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, ha = x("$ZodError", fa), ma = x("$ZodError", fa, { Parent: Error });
function Du(e, t = (n) => n.message) {
  const n = {}, r = [];
  for (const o of e.issues)
    o.path.length > 0 ? (n[o.path[0]] = n[o.path[0]] || [], n[o.path[0]].push(t(o))) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function Bu(e, t = (n) => n.message) {
  const n = { _errors: [] }, r = (o, i = []) => {
    for (const s of o.issues)
      if (s.code === "invalid_union" && s.errors.length)
        s.errors.map((a) => r({ issues: a }, [...i, ...s.path]));
      else if (s.code === "invalid_key")
        r({ issues: s.issues }, [...i, ...s.path]);
      else if (s.code === "invalid_element")
        r({ issues: s.issues }, [...i, ...s.path]);
      else {
        const a = [...i, ...s.path];
        if (a.length === 0)
          n._errors.push(t(s));
        else {
          let c = n, l = 0;
          for (; l < a.length; ) {
            const u = a[l];
            l === a.length - 1 ? (c[u] = c[u] || { _errors: [] }, c[u]._errors.push(t(s))) : c[u] = c[u] || { _errors: [] }, c = c[u], l++;
          }
        }
      }
  };
  return r(e), n;
}
const ni = (e) => (t, n, r, o) => {
  const i = r ? { ...r, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, i);
  if (s instanceof Promise)
    throw new qt();
  if (s.issues.length) {
    const a = new (o?.Err ?? e)(s.issues.map((c) => nt(c, i, tt())));
    throw pa(a, o?.callee), a;
  }
  return s.value;
}, ri = (e) => async (t, n, r, o) => {
  const i = r ? { ...r, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, i);
  if (s instanceof Promise && (s = await s), s.issues.length) {
    const a = new (o?.Err ?? e)(s.issues.map((c) => nt(c, i, tt())));
    throw pa(a, o?.callee), a;
  }
  return s.value;
}, Gr = (e) => (t, n, r) => {
  const o = r ? { ...r, async: !1 } : { async: !1 }, i = t._zod.run({ value: n, issues: [] }, o);
  if (i instanceof Promise)
    throw new qt();
  return i.issues.length ? {
    success: !1,
    error: new (e ?? ha)(i.issues.map((s) => nt(s, o, tt())))
  } : { success: !0, data: i.value };
}, Uu = /* @__PURE__ */ Gr(ma), Kr = (e) => async (t, n, r) => {
  const o = r ? { ...r, async: !0 } : { async: !0 };
  let i = t._zod.run({ value: n, issues: [] }, o);
  return i instanceof Promise && (i = await i), i.issues.length ? {
    success: !1,
    error: new e(i.issues.map((s) => nt(s, o, tt())))
  } : { success: !0, data: i.value };
}, Zu = /* @__PURE__ */ Kr(ma), Fu = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return ni(e)(t, n, o);
}, qu = (e) => (t, n, r) => ni(e)(t, n, r), Vu = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return ri(e)(t, n, o);
}, Hu = (e) => async (t, n, r) => ri(e)(t, n, r), Ju = (e) => (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Gr(e)(t, n, o);
}, Wu = (e) => (t, n, r) => Gr(e)(t, n, r), Gu = (e) => async (t, n, r) => {
  const o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Kr(e)(t, n, o);
}, Ku = (e) => async (t, n, r) => Kr(e)(t, n, r), Qu = /^[cC][0-9a-z]{6,}$/, Yu = /^[0-9a-z]+$/, Xu = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, ep = /^[0-9a-vA-V]{20}$/, tp = /^[A-Za-z0-9]{27}$/, np = /^[a-zA-Z0-9_-]{21}$/, rp = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, op = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Ki = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, ip = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, sp = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function ap() {
  return new RegExp(sp, "u");
}
const cp = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, lp = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, up = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, pp = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, dp = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, ga = /^[A-Za-z0-9_-]*$/, fp = /^https?$/, hp = /^\+[1-9]\d{6,14}$/, ba = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", mp = /* @__PURE__ */ new RegExp(`^${ba}$`);
function ya(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function gp(e) {
  return new RegExp(`^${ya(e)}$`);
}
function bp(e) {
  const t = ya({ precision: e.precision }), n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const r = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${ba}T(?:${r})$`);
}
const yp = (e) => {
  const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, vp = /^-?\d+$/, va = /^-?\d+(?:\.\d+)?$/, wp = /^(?:true|false)$/i, $p = /^[^A-Z]*$/, _p = /^[^a-z]*$/, ze = /* @__PURE__ */ x("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), wa = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, $a = /* @__PURE__ */ x("$ZodCheckLessThan", (e, t) => {
  ze.init(e, t);
  const n = wa[typeof t.value];
  e._zod.onattach.push((r) => {
    const o = r._zod.bag, i = (t.inclusive ? o.maximum : o.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    t.value < i && (t.inclusive ? o.maximum = t.value : o.exclusiveMaximum = t.value);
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
}), _a = /* @__PURE__ */ x("$ZodCheckGreaterThan", (e, t) => {
  ze.init(e, t);
  const n = wa[typeof t.value];
  e._zod.onattach.push((r) => {
    const o = r._zod.bag, i = (t.inclusive ? o.minimum : o.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    t.value > i && (t.inclusive ? o.minimum = t.value : o.exclusiveMinimum = t.value);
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
}), xp = /* @__PURE__ */ x("$ZodCheckMultipleOf", (e, t) => {
  ze.init(e, t), e._zod.onattach.push((n) => {
    var r;
    (r = n._zod.bag).multipleOf ?? (r.multipleOf = t.value);
  }), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : Su(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), kp = /* @__PURE__ */ x("$ZodCheckNumberFormat", (e, t) => {
  ze.init(e, t), t.format = t.format || "float64";
  const n = t.format?.includes("int"), r = n ? "int" : "number", [o, i] = Ou[t.format];
  e._zod.onattach.push((s) => {
    const a = s._zod.bag;
    a.format = t.format, a.minimum = o, a.maximum = i, n && (a.pattern = vp);
  }), e._zod.check = (s) => {
    const a = s.value;
    if (n) {
      if (!Number.isInteger(a)) {
        s.issues.push({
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
        a > 0 ? s.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : s.issues.push({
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
    a < o && s.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > i && s.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Sp = /* @__PURE__ */ x("$ZodCheckMaxLength", (e, t) => {
  var n;
  ze.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !Xo(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    t.maximum < o && (r._zod.bag.maximum = t.maximum);
  }), e._zod.check = (r) => {
    const o = r.value;
    if (o.length <= t.maximum)
      return;
    const s = ti(o);
    r.issues.push({
      origin: s,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ep = /* @__PURE__ */ x("$ZodCheckMinLength", (e, t) => {
  var n;
  ze.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !Xo(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    t.minimum > o && (r._zod.bag.minimum = t.minimum);
  }), e._zod.check = (r) => {
    const o = r.value;
    if (o.length >= t.minimum)
      return;
    const s = ti(o);
    r.issues.push({
      origin: s,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ap = /* @__PURE__ */ x("$ZodCheckLengthEquals", (e, t) => {
  var n;
  ze.init(e, t), (n = e._zod.def).when ?? (n.when = (r) => {
    const o = r.value;
    return !Xo(o) && o.length !== void 0;
  }), e._zod.onattach.push((r) => {
    const o = r._zod.bag;
    o.minimum = t.length, o.maximum = t.length, o.length = t.length;
  }), e._zod.check = (r) => {
    const o = r.value, i = o.length;
    if (i === t.length)
      return;
    const s = ti(o), a = i > t.length;
    r.issues.push({
      origin: s,
      ...a ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Qr = /* @__PURE__ */ x("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  ze.init(e, t), e._zod.onattach.push((o) => {
    const i = o._zod.bag;
    i.format = t.format, t.pattern && (i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(t.pattern));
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
}), Cp = /* @__PURE__ */ x("$ZodCheckRegex", (e, t) => {
  Qr.init(e, t), e._zod.check = (n) => {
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
}), Ip = /* @__PURE__ */ x("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = $p), Qr.init(e, t);
}), Op = /* @__PURE__ */ x("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = _p), Qr.init(e, t);
}), Tp = /* @__PURE__ */ x("$ZodCheckIncludes", (e, t) => {
  ze.init(e, t);
  const n = Gt(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
  t.pattern = r, e._zod.onattach.push((o) => {
    const i = o._zod.bag;
    i.patterns ?? (i.patterns = /* @__PURE__ */ new Set()), i.patterns.add(r);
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
}), zp = /* @__PURE__ */ x("$ZodCheckStartsWith", (e, t) => {
  ze.init(e, t);
  const n = new RegExp(`^${Gt(t.prefix)}.*`);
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
}), Rp = /* @__PURE__ */ x("$ZodCheckEndsWith", (e, t) => {
  ze.init(e, t);
  const n = new RegExp(`.*${Gt(t.suffix)}$`);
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
}), jp = /* @__PURE__ */ x("$ZodCheckOverwrite", (e, t) => {
  ze.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class Np {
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
`).filter((s) => s), o = Math.min(...r.map((s) => s.length - s.trimStart().length)), i = r.map((s) => s.slice(o)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of i)
      this.content.push(s);
  }
  compile() {
    const t = Function, n = this?.args, o = [...(this?.content ?? [""]).map((i) => `  ${i}`)];
    return new t(...n, o.join(`
`));
  }
}
const Mp = {
  major: 4,
  minor: 4,
  patch: 3
}, ae = /* @__PURE__ */ x("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Mp;
  const r = [...e._zod.def.checks ?? []];
  e._zod.traits.has("$ZodCheck") && r.unshift(e);
  for (const o of r)
    for (const i of o._zod.onattach)
      i(e);
  if (r.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const o = (s, a, c) => {
      let l = Ut(s), u;
      for (const p of a) {
        if (p._zod.def.when) {
          if (Lu(s) || !p._zod.def.when(s))
            continue;
        } else if (l)
          continue;
        const d = s.issues.length, f = p._zod.check(s);
        if (f instanceof Promise && c?.async === !1)
          throw new qt();
        if (u || f instanceof Promise)
          u = (u ?? Promise.resolve()).then(async () => {
            await f, s.issues.length !== d && (l || (l = Ut(s, d)));
          });
        else {
          if (s.issues.length === d)
            continue;
          l || (l = Ut(s, d));
        }
      }
      return u ? u.then(() => s) : s;
    }, i = (s, a, c) => {
      if (Ut(s))
        return s.aborted = !0, s;
      const l = o(a, r, c);
      if (l instanceof Promise) {
        if (c.async === !1)
          throw new qt();
        return l.then((u) => e._zod.parse(u, c));
      }
      return e._zod.parse(l, c);
    };
    e._zod.run = (s, a) => {
      if (a.skipChecks)
        return e._zod.parse(s, a);
      if (a.direction === "backward") {
        const l = e._zod.parse({ value: s.value, issues: [] }, { ...a, skipChecks: !0 });
        return l instanceof Promise ? l.then((u) => i(u, s, a)) : i(l, s, a);
      }
      const c = e._zod.parse(s, a);
      if (c instanceof Promise) {
        if (a.async === !1)
          throw new qt();
        return c.then((l) => o(l, r, a));
      }
      return o(c, r, a);
    };
  }
  Y(e, "~standard", () => ({
    validate: (o) => {
      try {
        const i = Uu(e, o);
        return i.success ? { value: i.data } : { issues: i.error?.issues };
      } catch {
        return Zu(e, o).then((s) => s.success ? { value: s.data } : { issues: s.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), oi = /* @__PURE__ */ x("$ZodString", (e, t) => {
  ae.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? yp(e._zod.bag), e._zod.parse = (n, r) => {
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
}), ce = /* @__PURE__ */ x("$ZodStringFormat", (e, t) => {
  Qr.init(e, t), oi.init(e, t);
}), Pp = /* @__PURE__ */ x("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = op), ce.init(e, t);
}), Lp = /* @__PURE__ */ x("$ZodUUID", (e, t) => {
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
    t.pattern ?? (t.pattern = Ki(r));
  } else
    t.pattern ?? (t.pattern = Ki());
  ce.init(e, t);
}), Dp = /* @__PURE__ */ x("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = ip), ce.init(e, t);
}), Bp = /* @__PURE__ */ x("$ZodURL", (e, t) => {
  ce.init(e, t), e._zod.check = (n) => {
    try {
      const r = n.value.trim();
      if (!t.normalize && t.protocol?.source === fp.source && !/^https?:\/\//i.test(r)) {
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
}), Up = /* @__PURE__ */ x("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = ap()), ce.init(e, t);
}), Zp = /* @__PURE__ */ x("$ZodNanoID", (e, t) => {
  t.pattern ?? (t.pattern = np), ce.init(e, t);
}), Fp = /* @__PURE__ */ x("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Qu), ce.init(e, t);
}), qp = /* @__PURE__ */ x("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Yu), ce.init(e, t);
}), Vp = /* @__PURE__ */ x("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = Xu), ce.init(e, t);
}), Hp = /* @__PURE__ */ x("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = ep), ce.init(e, t);
}), Jp = /* @__PURE__ */ x("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = tp), ce.init(e, t);
}), Wp = /* @__PURE__ */ x("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = bp(t)), ce.init(e, t);
}), Gp = /* @__PURE__ */ x("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = mp), ce.init(e, t);
}), Kp = /* @__PURE__ */ x("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = gp(t)), ce.init(e, t);
}), Qp = /* @__PURE__ */ x("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = rp), ce.init(e, t);
}), Yp = /* @__PURE__ */ x("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = cp), ce.init(e, t), e._zod.bag.format = "ipv4";
}), Xp = /* @__PURE__ */ x("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = lp), ce.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = (n) => {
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
}), ed = /* @__PURE__ */ x("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = up), ce.init(e, t);
}), td = /* @__PURE__ */ x("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = pp), ce.init(e, t), e._zod.check = (n) => {
    const r = n.value.split("/");
    try {
      if (r.length !== 2)
        throw new Error();
      const [o, i] = r;
      if (!i)
        throw new Error();
      const s = Number(i);
      if (`${s}` !== i)
        throw new Error();
      if (s < 0 || s > 128)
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
function xa(e) {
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
const nd = /* @__PURE__ */ x("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = dp), ce.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = (n) => {
    xa(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function rd(e) {
  if (!ga.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return xa(n);
}
const od = /* @__PURE__ */ x("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = ga), ce.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = (n) => {
    rd(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), id = /* @__PURE__ */ x("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = hp), ce.init(e, t);
});
function sd(e, t = null) {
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
const ad = /* @__PURE__ */ x("$ZodJWT", (e, t) => {
  ce.init(e, t), e._zod.check = (n) => {
    sd(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ka = /* @__PURE__ */ x("$ZodNumber", (e, t) => {
  ae.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? va, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    const o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    const i = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : "Infinity" : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...i ? { received: i } : {}
    }), n;
  };
}), cd = /* @__PURE__ */ x("$ZodNumberFormat", (e, t) => {
  kp.init(e, t), ka.init(e, t);
}), ld = /* @__PURE__ */ x("$ZodBoolean", (e, t) => {
  ae.init(e, t), e._zod.pattern = wp, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const o = n.value;
    return typeof o == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
}), ud = /* @__PURE__ */ x("$ZodAny", (e, t) => {
  ae.init(e, t), e._zod.parse = (n) => n;
}), pd = /* @__PURE__ */ x("$ZodUnknown", (e, t) => {
  ae.init(e, t), e._zod.parse = (n) => n;
}), dd = /* @__PURE__ */ x("$ZodNever", (e, t) => {
  ae.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function Qi(e, t, n) {
  e.issues.length && t.issues.push(...Zt(n, e.issues)), t.value[n] = e.value;
}
const fd = /* @__PURE__ */ x("$ZodArray", (e, t) => {
  ae.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value;
    if (!Array.isArray(o))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    n.value = Array(o.length);
    const i = [];
    for (let s = 0; s < o.length; s++) {
      const a = o[s], c = t.element._zod.run({
        value: a,
        issues: []
      }, r);
      c instanceof Promise ? i.push(c.then((l) => Qi(l, n, s))) : Qi(c, n, s);
    }
    return i.length ? Promise.all(i).then(() => n) : n;
  };
});
function wr(e, t, n, r, o, i) {
  const s = n in r;
  if (e.issues.length) {
    if (o && i && !s)
      return;
    t.issues.push(...Zt(n, e.issues));
  }
  if (!s && !o) {
    e.issues.length || t.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: void 0,
      path: [n]
    });
    return;
  }
  e.value === void 0 ? s && (t.value[n] = void 0) : t.value[n] = e.value;
}
function Sa(e) {
  const t = Object.keys(e.shape);
  for (const r of t)
    if (!e.shape?.[r]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${r}": expected a Zod schema`);
  const n = Iu(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n)
  };
}
function Ea(e, t, n, r, o, i) {
  const s = [], a = o.keySet, c = o.catchall._zod, l = c.def.type, u = c.optin === "optional", p = c.optout === "optional";
  for (const d in t) {
    if (d === "__proto__" || a.has(d))
      continue;
    if (l === "never") {
      s.push(d);
      continue;
    }
    const f = c.run({ value: t[d], issues: [] }, r);
    f instanceof Promise ? e.push(f.then((h) => wr(h, n, d, t, u, p))) : wr(f, n, d, t, u, p);
  }
  return s.length && n.issues.push({
    code: "unrecognized_keys",
    keys: s,
    input: t,
    inst: i
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const hd = /* @__PURE__ */ x("$ZodObject", (e, t) => {
  if (ae.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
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
  const r = Yo(() => Sa(t));
  Y(e._zod, "propValues", () => {
    const a = t.shape, c = {};
    for (const l in a) {
      const u = a[l]._zod;
      if (u.values) {
        c[l] ?? (c[l] = /* @__PURE__ */ new Set());
        for (const p of u.values)
          c[l].add(p);
      }
    }
    return c;
  });
  const o = vr, i = t.catchall;
  let s;
  e._zod.parse = (a, c) => {
    s ?? (s = r.value);
    const l = a.value;
    if (!o(l))
      return a.issues.push({
        expected: "object",
        code: "invalid_type",
        input: l,
        inst: e
      }), a;
    a.value = {};
    const u = [], p = s.shape;
    for (const d of s.keys) {
      const f = p[d], h = f._zod.optin === "optional", y = f._zod.optout === "optional", v = f._zod.run({ value: l[d], issues: [] }, c);
      v instanceof Promise ? u.push(v.then((g) => wr(g, a, d, l, h, y))) : wr(v, a, d, l, h, y);
    }
    return i ? Ea(u, l, a, c, r.value, e) : u.length ? Promise.all(u).then(() => a) : a;
  };
}), md = /* @__PURE__ */ x("$ZodObjectJIT", (e, t) => {
  hd.init(e, t);
  const n = e._zod.parse, r = Yo(() => Sa(t)), o = (d) => {
    const f = new Np(["shape", "payload", "ctx"]), h = r.value, y = ($) => {
      const _ = Gi($);
      return `shape[${_}]._zod.run({ value: input[${_}], issues: [] }, ctx)`;
    };
    f.write("const input = payload.value;");
    const v = /* @__PURE__ */ Object.create(null);
    let g = 0;
    for (const $ of h.keys)
      v[$] = `key_${g++}`;
    f.write("const newResult = {};");
    for (const $ of h.keys) {
      const _ = v[$], S = Gi($), A = d[$], E = A?._zod?.optin === "optional", F = A?._zod?.optout === "optional";
      f.write(`const ${_} = ${y($)};`), E && F ? f.write(`
        if (${_}.issues.length) {
          if (${S} in input) {
            payload.issues = payload.issues.concat(${_}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${S}, ...iss.path] : [${S}]
            })));
          }
        }
        
        if (${_}.value === undefined) {
          if (${S} in input) {
            newResult[${S}] = undefined;
          }
        } else {
          newResult[${S}] = ${_}.value;
        }
        
      `) : E ? f.write(`
        if (${_}.issues.length) {
          payload.issues = payload.issues.concat(${_}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${S}, ...iss.path] : [${S}]
          })));
        }
        
        if (${_}.value === undefined) {
          if (${S} in input) {
            newResult[${S}] = undefined;
          }
        } else {
          newResult[${S}] = ${_}.value;
        }
        
      `) : f.write(`
        const ${_}_present = ${S} in input;
        if (${_}.issues.length) {
          payload.issues = payload.issues.concat(${_}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${S}, ...iss.path] : [${S}]
          })));
        }
        if (!${_}_present && !${_}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${S}]
          });
        }

        if (${_}_present) {
          if (${_}.value === undefined) {
            newResult[${S}] = undefined;
          } else {
            newResult[${S}] = ${_}.value;
          }
        }

      `);
    }
    f.write("payload.value = newResult;"), f.write("return payload;");
    const k = f.compile();
    return ($, _) => k(d, $, _);
  };
  let i;
  const s = vr, a = !Qo.jitless, l = a && Au.value, u = t.catchall;
  let p;
  e._zod.parse = (d, f) => {
    p ?? (p = r.value);
    const h = d.value;
    return s(h) ? a && l && f?.async === !1 && f.jitless !== !0 ? (i || (i = o(t.shape)), d = i(d, f), u ? Ea([], h, d, f, p, e) : d) : n(d, f) : (d.issues.push({
      expected: "object",
      code: "invalid_type",
      input: h,
      inst: e
    }), d);
  };
});
function Yi(e, t, n, r) {
  for (const i of e)
    if (i.issues.length === 0)
      return t.value = i.value, t;
  const o = e.filter((i) => !Ut(i));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((i) => i.issues.map((s) => nt(s, r, tt())))
  }), t);
}
const gd = /* @__PURE__ */ x("$ZodUnion", (e, t) => {
  ae.init(e, t), Y(e._zod, "optin", () => t.options.some((r) => r._zod.optin === "optional") ? "optional" : void 0), Y(e._zod, "optout", () => t.options.some((r) => r._zod.optout === "optional") ? "optional" : void 0), Y(e._zod, "values", () => {
    if (t.options.every((r) => r._zod.values))
      return new Set(t.options.flatMap((r) => Array.from(r._zod.values)));
  }), Y(e._zod, "pattern", () => {
    if (t.options.every((r) => r._zod.pattern)) {
      const r = t.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${r.map((o) => ei(o.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let i = !1;
    const s = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (c instanceof Promise)
        s.push(c), i = !0;
      else {
        if (c.issues.length === 0)
          return c;
        s.push(c);
      }
    }
    return i ? Promise.all(s).then((a) => Yi(a, r, e, o)) : Yi(s, r, e, o);
  };
}), bd = /* @__PURE__ */ x("$ZodIntersection", (e, t) => {
  ae.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value, i = t.left._zod.run({ value: o, issues: [] }, r), s = t.right._zod.run({ value: o, issues: [] }, r);
    return i instanceof Promise || s instanceof Promise ? Promise.all([i, s]).then(([c, l]) => Xi(n, c, l)) : Xi(n, i, s);
  };
});
function $o(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (Wt(e) && Wt(t)) {
    const n = Object.keys(t), r = Object.keys(e).filter((i) => n.indexOf(i) !== -1), o = { ...e, ...t };
    for (const i of r) {
      const s = $o(e[i], t[i]);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...s.mergeErrorPath]
        };
      o[i] = s.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const o = e[r], i = t[r], s = $o(o, i);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...s.mergeErrorPath]
        };
      n.push(s.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Xi(e, t, n) {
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
  const i = [...r].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (i.length && o && e.issues.push({ ...o, keys: i }), Ut(e))
    return e;
  const s = $o(t.value, n.value);
  if (!s.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
  return e.value = s.data, e;
}
const yd = /* @__PURE__ */ x("$ZodRecord", (e, t) => {
  ae.init(e, t), e._zod.parse = (n, r) => {
    const o = n.value;
    if (!Wt(o))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: o,
        inst: e
      }), n;
    const i = [], s = t.keyType._zod.values;
    if (s) {
      n.value = {};
      const a = /* @__PURE__ */ new Set();
      for (const l of s)
        if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
          a.add(typeof l == "number" ? l.toString() : l);
          const u = t.keyType._zod.run({ value: l, issues: [] }, r);
          if (u instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (u.issues.length) {
            n.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: u.issues.map((f) => nt(f, r, tt())),
              input: l,
              path: [l],
              inst: e
            });
            continue;
          }
          const p = u.value, d = t.valueType._zod.run({ value: o[l], issues: [] }, r);
          d instanceof Promise ? i.push(d.then((f) => {
            f.issues.length && n.issues.push(...Zt(l, f.issues)), n.value[p] = f.value;
          })) : (d.issues.length && n.issues.push(...Zt(l, d.issues)), n.value[p] = d.value);
        }
      let c;
      for (const l in o)
        a.has(l) || (c = c ?? [], c.push(l));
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
        if (typeof a == "string" && va.test(a) && c.issues.length) {
          const p = t.keyType._zod.run({ value: Number(a), issues: [] }, r);
          if (p instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          p.issues.length === 0 && (c = p);
        }
        if (c.issues.length) {
          t.mode === "loose" ? n.value[a] = o[a] : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: c.issues.map((p) => nt(p, r, tt())),
            input: a,
            path: [a],
            inst: e
          });
          continue;
        }
        const u = t.valueType._zod.run({ value: o[a], issues: [] }, r);
        u instanceof Promise ? i.push(u.then((p) => {
          p.issues.length && n.issues.push(...Zt(a, p.issues)), n.value[c.value] = p.value;
        })) : (u.issues.length && n.issues.push(...Zt(a, u.issues)), n.value[c.value] = u.value);
      }
    }
    return i.length ? Promise.all(i).then(() => n) : n;
  };
}), vd = /* @__PURE__ */ x("$ZodEnum", (e, t) => {
  ae.init(e, t);
  const n = ua(t.entries), r = new Set(n);
  e._zod.values = r, e._zod.pattern = new RegExp(`^(${n.filter((o) => Cu.has(typeof o)).map((o) => typeof o == "string" ? Gt(o) : o.toString()).join("|")})$`), e._zod.parse = (o, i) => {
    const s = o.value;
    return r.has(s) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: s,
      inst: e
    }), o;
  };
}), wd = /* @__PURE__ */ x("$ZodLiteral", (e, t) => {
  if (ae.init(e, t), t.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const n = new Set(t.values);
  e._zod.values = n, e._zod.pattern = new RegExp(`^(${t.values.map((r) => typeof r == "string" ? Gt(r) : r ? Gt(r.toString()) : String(r)).join("|")})$`), e._zod.parse = (r, o) => {
    const i = r.value;
    return n.has(i) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: i,
      inst: e
    }), r;
  };
}), $d = /* @__PURE__ */ x("$ZodTransform", (e, t) => {
  ae.init(e, t), e._zod.optin = "optional", e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new la(e.constructor.name);
    const o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((s) => (n.value = s, n.fallback = !0, n));
    if (o instanceof Promise)
      throw new qt();
    return n.value = o, n.fallback = !0, n;
  };
});
function es(e, t) {
  return t === void 0 && (e.issues.length || e.fallback) ? { issues: [], value: void 0 } : e;
}
const Aa = /* @__PURE__ */ x("$ZodOptional", (e, t) => {
  ae.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", Y(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), Y(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ei(n.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (t.innerType._zod.optin === "optional") {
      const o = n.value, i = t.innerType._zod.run(n, r);
      return i instanceof Promise ? i.then((s) => es(s, o)) : es(i, o);
    }
    return n.value === void 0 ? n : t.innerType._zod.run(n, r);
  };
}), _d = /* @__PURE__ */ x("$ZodExactOptional", (e, t) => {
  Aa.init(e, t), Y(e._zod, "values", () => t.innerType._zod.values), Y(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), xd = /* @__PURE__ */ x("$ZodNullable", (e, t) => {
  ae.init(e, t), Y(e._zod, "optin", () => t.innerType._zod.optin), Y(e._zod, "optout", () => t.innerType._zod.optout), Y(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${ei(n.source)}|null)$`) : void 0;
  }), Y(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), kd = /* @__PURE__ */ x("$ZodDefault", (e, t) => {
  ae.init(e, t), e._zod.optin = "optional", Y(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => ts(i, t)) : ts(o, t);
  };
});
function ts(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const Sd = /* @__PURE__ */ x("$ZodPrefault", (e, t) => {
  ae.init(e, t), e._zod.optin = "optional", Y(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), Ed = /* @__PURE__ */ x("$ZodNonOptional", (e, t) => {
  ae.init(e, t), Y(e._zod, "values", () => {
    const n = t.innerType._zod.values;
    return n ? new Set([...n].filter((r) => r !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => ns(i, e)) : ns(o, e);
  };
});
function ns(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const Ad = /* @__PURE__ */ x("$ZodCatch", (e, t) => {
  ae.init(e, t), e._zod.optin = "optional", Y(e._zod, "optout", () => t.innerType._zod.optout), Y(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => (n.value = i.value, i.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: i.issues.map((s) => nt(s, r, tt()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n)) : (n.value = o.value, o.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: o.issues.map((i) => nt(i, r, tt()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n);
  };
}), Cd = /* @__PURE__ */ x("$ZodPipe", (e, t) => {
  ae.init(e, t), Y(e._zod, "values", () => t.in._zod.values), Y(e._zod, "optin", () => t.in._zod.optin), Y(e._zod, "optout", () => t.out._zod.optout), Y(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      const i = t.out._zod.run(n, r);
      return i instanceof Promise ? i.then((s) => rr(s, t.in, r)) : rr(i, t.in, r);
    }
    const o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => rr(i, t.out, r)) : rr(o, t.out, r);
  };
});
function rr(e, t, n) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const Id = /* @__PURE__ */ x("$ZodReadonly", (e, t) => {
  ae.init(e, t), Y(e._zod, "propValues", () => t.innerType._zod.propValues), Y(e._zod, "values", () => t.innerType._zod.values), Y(e._zod, "optin", () => t.innerType?._zod?.optin), Y(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    const o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(rs) : rs(o);
  };
});
function rs(e) {
  return e.value = Object.freeze(e.value), e;
}
const Od = /* @__PURE__ */ x("$ZodCustom", (e, t) => {
  ze.init(e, t), ae.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    const r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((i) => os(i, n, r, e));
    os(o, n, r, e);
  };
});
function os(e, t, n, r) {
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
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(Zn(o));
  }
}
var is;
class Td {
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
function Ca() {
  return new Td();
}
(is = globalThis).__zod_globalRegistry ?? (is.__zod_globalRegistry = Ca());
const xt = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function zd(e, t) {
  return new e({
    type: "string",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Rd(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ss(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function jd(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Nd(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Md(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Pd(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ld(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Dd(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Bd(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ud(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Zd(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Fd(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function qd(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Vd(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hd(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Jd(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Wd(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gd(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Kd(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qd(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Yd(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xd(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ef(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tf(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nf(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rf(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function of(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sf(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function af(e, t) {
  return new e({
    type: "boolean",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cf(e) {
  return new e({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function lf(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function uf(e, t) {
  return new e({
    type: "never",
    ...B(t)
  });
}
// @__NO_SIDE_EFFECTS__
function as(e, t) {
  return new $a({
    check: "less_than",
    ...B(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function io(e, t) {
  return new $a({
    check: "less_than",
    ...B(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function cs(e, t) {
  return new _a({
    check: "greater_than",
    ...B(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function so(e, t) {
  return new _a({
    check: "greater_than",
    ...B(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function ls(e, t) {
  return new xp({
    check: "multiple_of",
    ...B(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ia(e, t) {
  return new Sp({
    check: "max_length",
    ...B(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function $r(e, t) {
  return new Ep({
    check: "min_length",
    ...B(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t) {
  return new Ap({
    check: "length_equals",
    ...B(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function pf(e, t) {
  return new Cp({
    check: "string_format",
    format: "regex",
    ...B(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function df(e) {
  return new Ip({
    check: "string_format",
    format: "lowercase",
    ...B(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ff(e) {
  return new Op({
    check: "string_format",
    format: "uppercase",
    ...B(e)
  });
}
// @__NO_SIDE_EFFECTS__
function hf(e, t) {
  return new Tp({
    check: "string_format",
    format: "includes",
    ...B(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function mf(e, t) {
  return new zp({
    check: "string_format",
    format: "starts_with",
    ...B(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function gf(e, t) {
  return new Rp({
    check: "string_format",
    format: "ends_with",
    ...B(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
  return new jp({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function bf(e) {
  return /* @__PURE__ */ Kt((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function yf() {
  return /* @__PURE__ */ Kt((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function vf() {
  return /* @__PURE__ */ Kt((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function wf() {
  return /* @__PURE__ */ Kt((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function $f() {
  return /* @__PURE__ */ Kt((e) => Eu(e));
}
// @__NO_SIDE_EFFECTS__
function _f(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...B(n)
  });
}
// @__NO_SIDE_EFFECTS__
function xf(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...B(n)
  });
}
// @__NO_SIDE_EFFECTS__
function kf(e, t) {
  const n = /* @__PURE__ */ Sf((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(Zn(o, r.value, n._zod.def));
    else {
      const i = o;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), i.input ?? (i.input = r.value), i.inst ?? (i.inst = n), i.continue ?? (i.continue = !n._zod.def.abort), r.issues.push(Zn(i));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function Sf(e, t) {
  const n = new ze({
    check: "custom",
    ...B(t)
  });
  return n._zod.check = e, n;
}
function _r(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? xt,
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
function te(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  const o = e._zod.def, i = t.seen.get(e);
  if (i)
    return i.count++, n.schemaPath.includes(e) && (i.cycle = n.path), i.schema;
  const s = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, s);
  const a = e._zod.toJSONSchema?.();
  if (a)
    s.schema = a;
  else {
    const u = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, s.schema, u);
    else {
      const d = s.schema, f = t.processors[o.type];
      if (!f)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      f(e, t, d, u);
    }
    const p = e._zod.parent;
    p && (s.ref || (s.ref = p), te(p, t, u), t.seen.get(p).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Object.assign(s.schema, c), t.io === "input" && Se(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((r = s.schema).default ?? (r.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function xr(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = /* @__PURE__ */ new Map();
  for (const s of e.seen.entries()) {
    const a = e.metadataRegistry.get(s[0])?.id;
    if (a) {
      const c = r.get(a);
      if (c && c !== s[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, s[0]);
    }
  }
  const o = (s) => {
    const a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const p = e.external.registry.get(s[0])?.id, d = e.external.uri ?? ((h) => h);
      if (p)
        return { ref: d(p) };
      const f = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
      return s[1].defId = f, { defId: f, ref: `${d("__shared")}#/${a}/${f}` };
    }
    if (s[1] === n)
      return { ref: "#" };
    const l = `#/${a}/`, u = s[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: u, ref: l + u };
  }, i = (s) => {
    if (s[1].schema.$ref)
      return;
    const a = s[1], { ref: c, defId: l } = o(s);
    a.def = { ...a.schema }, l && (a.defId = l);
    const u = a.schema;
    for (const p in u)
      delete u[p];
    u.$ref = c;
  };
  if (e.cycles === "throw")
    for (const s of e.seen.entries()) {
      const a = s[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const s of e.seen.entries()) {
    const a = s[1];
    if (t === s[0]) {
      i(s);
      continue;
    }
    if (e.external) {
      const l = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && l) {
        i(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      i(s);
      continue;
    }
    if (a.cycle) {
      i(s);
      continue;
    }
    if (a.count > 1 && e.reused === "ref") {
      i(s);
      continue;
    }
  }
}
function kr(e, t) {
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const r = (a) => {
    const c = e.seen.get(a);
    if (c.ref === null)
      return;
    const l = c.def ?? c.schema, u = { ...l }, p = c.ref;
    if (c.ref = null, p) {
      r(p);
      const f = e.seen.get(p), h = f.schema;
      if (h.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (l.allOf = l.allOf ?? [], l.allOf.push(h)) : Object.assign(l, h), Object.assign(l, u), a._zod.parent === p)
        for (const v in l)
          v === "$ref" || v === "allOf" || v in u || delete l[v];
      if (h.$ref && f.def)
        for (const v in l)
          v === "$ref" || v === "allOf" || v in f.def && JSON.stringify(l[v]) === JSON.stringify(f.def[v]) && delete l[v];
    }
    const d = a._zod.parent;
    if (d && d !== p) {
      r(d);
      const f = e.seen.get(d);
      if (f?.schema.$ref && (l.$ref = f.schema.$ref, f.def))
        for (const h in l)
          h === "$ref" || h === "allOf" || h in f.def && JSON.stringify(l[h]) === JSON.stringify(f.def[h]) && delete l[h];
    }
    e.override({
      zodSchema: a,
      jsonSchema: l,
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
  const i = e.metadataRegistry.get(t)?.id;
  i !== void 0 && o.id === i && delete o.id;
  const s = e.external?.defs ?? {};
  for (const a of e.seen.entries()) {
    const c = a[1];
    c.def && c.defId && (c.def.id === c.defId && delete c.def.id, s[c.defId] = c.def);
  }
  e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? o.$defs = s : o.definitions = s);
  try {
    const a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Sr(t, "input", e.processors),
          output: Sr(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function Se(e, t) {
  const n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return Se(r.element, n);
  if (r.type === "set")
    return Se(r.valueType, n);
  if (r.type === "lazy")
    return Se(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault")
    return Se(r.innerType, n);
  if (r.type === "intersection")
    return Se(r.left, n) || Se(r.right, n);
  if (r.type === "record" || r.type === "map")
    return Se(r.keyType, n) || Se(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : Se(r.in, n) || Se(r.out, n);
  if (r.type === "object") {
    for (const o in r.shape)
      if (Se(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (const o of r.options)
      if (Se(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (const o of r.items)
      if (Se(o, n))
        return !0;
    return !!(r.rest && Se(r.rest, n));
  }
  return !1;
}
const Ef = (e, t = {}) => (n) => {
  const r = _r({ ...n, processors: t });
  return te(e, r), xr(r, e), kr(r, e);
}, Sr = (e, t, n = {}) => (r) => {
  const { libraryOptions: o, target: i } = r ?? {}, s = _r({ ...o ?? {}, target: i, io: t, processors: n });
  return te(e, s), xr(s, e), kr(s, e);
}, Af = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, Ta = (e, t, n, r) => {
  const o = n;
  o.type = "string";
  const { minimum: i, maximum: s, format: a, patterns: c, contentEncoding: l } = e._zod.bag;
  if (typeof i == "number" && (o.minLength = i), typeof s == "number" && (o.maxLength = s), a && (o.format = Af[a] ?? a, o.format === "" && delete o.format, a === "time" && delete o.format), l && (o.contentEncoding = l), c && c.size > 0) {
    const u = [...c];
    u.length === 1 ? o.pattern = u[0].source : u.length > 1 && (o.allOf = [
      ...u.map((p) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: p.source
      }))
    ]);
  }
}, za = (e, t, n, r) => {
  const o = n, { minimum: i, maximum: s, format: a, multipleOf: c, exclusiveMaximum: l, exclusiveMinimum: u } = e._zod.bag;
  typeof a == "string" && a.includes("int") ? o.type = "integer" : o.type = "number";
  const p = typeof u == "number" && u >= (i ?? Number.NEGATIVE_INFINITY), d = typeof l == "number" && l <= (s ?? Number.POSITIVE_INFINITY), f = t.target === "draft-04" || t.target === "openapi-3.0";
  p ? f ? (o.minimum = u, o.exclusiveMinimum = !0) : o.exclusiveMinimum = u : typeof i == "number" && (o.minimum = i), d ? f ? (o.maximum = l, o.exclusiveMaximum = !0) : o.exclusiveMaximum = l : typeof s == "number" && (o.maximum = s), typeof c == "number" && (o.multipleOf = c);
}, Ra = (e, t, n, r) => {
  n.type = "boolean";
}, Cf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("BigInt cannot be represented in JSON Schema");
}, If = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Symbols cannot be represented in JSON Schema");
}, Of = (e, t, n, r) => {
  t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, Tf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Undefined cannot be represented in JSON Schema");
}, zf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Void cannot be represented in JSON Schema");
}, ja = (e, t, n, r) => {
  n.not = {};
}, Na = (e, t, n, r) => {
}, Ma = (e, t, n, r) => {
}, Rf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Date cannot be represented in JSON Schema");
}, Pa = (e, t, n, r) => {
  const o = e._zod.def, i = ua(o.entries);
  i.every((s) => typeof s == "number") && (n.type = "number"), i.every((s) => typeof s == "string") && (n.type = "string"), n.enum = i;
}, La = (e, t, n, r) => {
  const o = e._zod.def, i = [];
  for (const s of o.values)
    if (s === void 0) {
      if (t.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof s == "bigint") {
      if (t.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      i.push(Number(s));
    } else
      i.push(s);
  if (i.length !== 0) if (i.length === 1) {
    const s = i[0];
    n.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [s] : n.const = s;
  } else
    i.every((s) => typeof s == "number") && (n.type = "number"), i.every((s) => typeof s == "string") && (n.type = "string"), i.every((s) => typeof s == "boolean") && (n.type = "boolean"), i.every((s) => s === null) && (n.type = "null"), n.enum = i;
}, jf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("NaN cannot be represented in JSON Schema");
}, Nf = (e, t, n, r) => {
  const o = n, i = e._zod.pattern;
  if (!i)
    throw new Error("Pattern not found in template literal");
  o.type = "string", o.pattern = i.source;
}, Mf = (e, t, n, r) => {
  const o = n, i = {
    type: "string",
    format: "binary",
    contentEncoding: "binary"
  }, { minimum: s, maximum: a, mime: c } = e._zod.bag;
  s !== void 0 && (i.minLength = s), a !== void 0 && (i.maxLength = a), c ? c.length === 1 ? (i.contentMediaType = c[0], Object.assign(o, i)) : (Object.assign(o, i), o.anyOf = c.map((l) => ({ contentMediaType: l }))) : Object.assign(o, i);
}, Pf = (e, t, n, r) => {
  n.type = "boolean";
}, Da = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, Lf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Function types cannot be represented in JSON Schema");
}, Ba = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, Df = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Map cannot be represented in JSON Schema");
}, Bf = (e, t, n, r) => {
  if (t.unrepresentable === "throw")
    throw new Error("Set cannot be represented in JSON Schema");
}, Ua = (e, t, n, r) => {
  const o = n, i = e._zod.def, { minimum: s, maximum: a } = e._zod.bag;
  typeof s == "number" && (o.minItems = s), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = te(i.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
}, Za = (e, t, n, r) => {
  const o = n, i = e._zod.def;
  o.type = "object", o.properties = {};
  const s = i.shape;
  for (const l in s)
    o.properties[l] = te(s[l], t, {
      ...r,
      path: [...r.path, "properties", l]
    });
  const a = new Set(Object.keys(s)), c = new Set([...a].filter((l) => {
    const u = i.shape[l]._zod;
    return t.io === "input" ? u.optin === void 0 : u.optout === void 0;
  }));
  c.size > 0 && (o.required = Array.from(c)), i.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : i.catchall ? i.catchall && (o.additionalProperties = te(i.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, Fa = (e, t, n, r) => {
  const o = e._zod.def, i = o.inclusive === !1, s = o.options.map((a, c) => te(a, t, {
    ...r,
    path: [...r.path, i ? "oneOf" : "anyOf", c]
  }));
  i ? n.oneOf = s : n.anyOf = s;
}, qa = (e, t, n, r) => {
  const o = e._zod.def, i = te(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), s = te(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (l) => "allOf" in l && Object.keys(l).length === 1, c = [
    ...a(i) ? i.allOf : [i],
    ...a(s) ? s.allOf : [s]
  ];
  n.allOf = c;
}, Uf = (e, t, n, r) => {
  const o = n, i = e._zod.def;
  o.type = "array";
  const s = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = i.items.map((d, f) => te(d, t, {
    ...r,
    path: [...r.path, s, f]
  })), l = i.rest ? te(i.rest, t, {
    ...r,
    path: [...r.path, a, ...t.target === "openapi-3.0" ? [i.items.length] : []]
  }) : null;
  t.target === "draft-2020-12" ? (o.prefixItems = c, l && (o.items = l)) : t.target === "openapi-3.0" ? (o.items = {
    anyOf: c
  }, l && o.items.anyOf.push(l), o.minItems = c.length, l || (o.maxItems = c.length)) : (o.items = c, l && (o.additionalItems = l));
  const { minimum: u, maximum: p } = e._zod.bag;
  typeof u == "number" && (o.minItems = u), typeof p == "number" && (o.maxItems = p);
}, Va = (e, t, n, r) => {
  const o = n, i = e._zod.def;
  o.type = "object";
  const s = i.keyType, c = s._zod.bag?.patterns;
  if (i.mode === "loose" && c && c.size > 0) {
    const u = te(i.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    o.patternProperties = {};
    for (const p of c)
      o.patternProperties[p.source] = u;
  } else
    (t.target === "draft-07" || t.target === "draft-2020-12") && (o.propertyNames = te(i.keyType, t, {
      ...r,
      path: [...r.path, "propertyNames"]
    })), o.additionalProperties = te(i.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  const l = s._zod.values;
  if (l) {
    const u = [...l].filter((p) => typeof p == "string" || typeof p == "number");
    u.length > 0 && (o.required = u);
  }
}, Ha = (e, t, n, r) => {
  const o = e._zod.def, i = te(o.innerType, t, r), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = o.innerType, n.nullable = !0) : n.anyOf = [i, { type: "null" }];
}, Ja = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, Wa = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType, n.default = JSON.parse(JSON.stringify(o.defaultValue));
}, Ga = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType, t.io === "input" && (n._prefault = JSON.parse(JSON.stringify(o.defaultValue)));
}, Ka = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
  let s;
  try {
    s = o.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  n.default = s;
}, Qa = (e, t, n, r) => {
  const o = e._zod.def, i = o.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? i ? o.out : o.in : o.out;
  te(s, t, r);
  const a = t.seen.get(e);
  a.ref = s;
}, Ya = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType, n.readOnly = !0;
}, Zf = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, ii = (e, t, n, r) => {
  const o = e._zod.def;
  te(o.innerType, t, r);
  const i = t.seen.get(e);
  i.ref = o.innerType;
}, Ff = (e, t, n, r) => {
  const o = e._zod.innerType;
  te(o, t, r);
  const i = t.seen.get(e);
  i.ref = o;
}, us = {
  string: Ta,
  number: za,
  boolean: Ra,
  bigint: Cf,
  symbol: If,
  null: Of,
  undefined: Tf,
  void: zf,
  never: ja,
  any: Na,
  unknown: Ma,
  date: Rf,
  enum: Pa,
  literal: La,
  nan: jf,
  template_literal: Nf,
  file: Mf,
  success: Pf,
  custom: Da,
  function: Lf,
  transform: Ba,
  map: Df,
  set: Bf,
  array: Ua,
  object: Za,
  union: Fa,
  intersection: qa,
  tuple: Uf,
  record: Va,
  nullable: Ha,
  nonoptional: Ja,
  default: Wa,
  prefault: Ga,
  catch: Ka,
  pipe: Qa,
  readonly: Ya,
  promise: Zf,
  optional: ii,
  lazy: Ff
};
function ps(e, t) {
  if ("_idmap" in e) {
    const r = e, o = _r({ ...t, processors: us }), i = {};
    for (const c of r._idmap.entries()) {
      const [l, u] = c;
      te(u, o);
    }
    const s = {}, a = {
      registry: r,
      uri: t?.uri,
      defs: i
    };
    o.external = a;
    for (const c of r._idmap.entries()) {
      const [l, u] = c;
      xr(o, u), s[l] = kr(o, u);
    }
    if (Object.keys(i).length > 0) {
      const c = o.target === "draft-2020-12" ? "$defs" : "definitions";
      s.__shared = {
        [c]: i
      };
    }
    return { schemas: s };
  }
  const n = _r({ ...t, processors: us });
  return te(e, n), xr(n, e), kr(n, e);
}
const qf = /* @__PURE__ */ x("ZodISODateTime", (e, t) => {
  Wp.init(e, t), de.init(e, t);
});
function Vf(e) {
  return /* @__PURE__ */ ef(qf, e);
}
const Hf = /* @__PURE__ */ x("ZodISODate", (e, t) => {
  Gp.init(e, t), de.init(e, t);
});
function Jf(e) {
  return /* @__PURE__ */ tf(Hf, e);
}
const Wf = /* @__PURE__ */ x("ZodISOTime", (e, t) => {
  Kp.init(e, t), de.init(e, t);
});
function Gf(e) {
  return /* @__PURE__ */ nf(Wf, e);
}
const Kf = /* @__PURE__ */ x("ZodISODuration", (e, t) => {
  Qp.init(e, t), de.init(e, t);
});
function Qf(e) {
  return /* @__PURE__ */ rf(Kf, e);
}
const Yf = (e, t) => {
  ha.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (n) => Bu(e, n)
      // enumerable: false,
    },
    flatten: {
      value: (n) => Du(e, n)
      // enumerable: false,
    },
    addIssue: {
      value: (n) => {
        e.issues.push(n), e.message = JSON.stringify(e.issues, wo, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (n) => {
        e.issues.push(...n), e.message = JSON.stringify(e.issues, wo, 2);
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
}, Ze = /* @__PURE__ */ x("ZodError", Yf, {
  Parent: Error
}), Xf = /* @__PURE__ */ ni(Ze), eh = /* @__PURE__ */ ri(Ze), th = /* @__PURE__ */ Gr(Ze), nh = /* @__PURE__ */ Kr(Ze), rh = /* @__PURE__ */ Fu(Ze), oh = /* @__PURE__ */ qu(Ze), ih = /* @__PURE__ */ Vu(Ze), sh = /* @__PURE__ */ Hu(Ze), ah = /* @__PURE__ */ Ju(Ze), ch = /* @__PURE__ */ Wu(Ze), lh = /* @__PURE__ */ Gu(Ze), uh = /* @__PURE__ */ Ku(Ze), ds = /* @__PURE__ */ new WeakMap();
function Gn(e, t, n) {
  const r = Object.getPrototypeOf(e);
  let o = ds.get(r);
  if (o || (o = /* @__PURE__ */ new Set(), ds.set(r, o)), !o.has(t)) {
    o.add(t);
    for (const i in n) {
      const s = n[i];
      Object.defineProperty(r, i, {
        configurable: !0,
        enumerable: !1,
        get() {
          const a = s.bind(this);
          return Object.defineProperty(this, i, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          }), a;
        },
        set(a) {
          Object.defineProperty(this, i, {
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
const le = /* @__PURE__ */ x("ZodType", (e, t) => (ae.init(e, t), Object.assign(e["~standard"], {
  jsonSchema: {
    input: Sr(e, "input"),
    output: Sr(e, "output")
  }
}), e.toJSONSchema = Ef(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.parse = (n, r) => Xf(e, n, r, { callee: e.parse }), e.safeParse = (n, r) => th(e, n, r), e.parseAsync = async (n, r) => eh(e, n, r, { callee: e.parseAsync }), e.safeParseAsync = async (n, r) => nh(e, n, r), e.spa = e.safeParseAsync, e.encode = (n, r) => rh(e, n, r), e.decode = (n, r) => oh(e, n, r), e.encodeAsync = async (n, r) => ih(e, n, r), e.decodeAsync = async (n, r) => sh(e, n, r), e.safeEncode = (n, r) => ah(e, n, r), e.safeDecode = (n, r) => ch(e, n, r), e.safeEncodeAsync = async (n, r) => lh(e, n, r), e.safeDecodeAsync = async (n, r) => uh(e, n, r), Gn(e, "ZodType", {
  check(...n) {
    const r = this.def;
    return this.clone(dt(r, {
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
    return ot(this, n, r);
  },
  brand() {
    return this;
  },
  register(n, r) {
    return n.add(this, r), this;
  },
  refine(n, r) {
    return this.check(rm(n, r));
  },
  superRefine(n, r) {
    return this.check(om(n, r));
  },
  overwrite(n) {
    return this.check(/* @__PURE__ */ Kt(n));
  },
  optional() {
    return Et(this);
  },
  exactOptional() {
    return qh(this);
  },
  nullable() {
    return bs(this);
  },
  nullish() {
    return Et(bs(this));
  },
  nonoptional(n) {
    return Kh(this, n);
  },
  array() {
    return L(this);
  },
  or(n) {
    return ie([this, n]);
  },
  and(n) {
    return Dh(this, n);
  },
  transform(n) {
    return ys(this, Zh(n));
  },
  default(n) {
    return Jh(this, n);
  },
  prefault(n) {
    return Gh(this, n);
  },
  catch(n) {
    return Yh(this, n);
  },
  pipe(n) {
    return ys(this, n);
  },
  readonly() {
    return tm(this);
  },
  describe(n) {
    const r = this.clone();
    return xt.add(r, { description: n }), r;
  },
  meta(...n) {
    if (n.length === 0)
      return xt.get(this);
    const r = this.clone();
    return xt.add(r, n[0]), r;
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
    return xt.get(e)?.description;
  },
  configurable: !0
}), e)), Xa = /* @__PURE__ */ x("_ZodString", (e, t) => {
  oi.init(e, t), le.init(e, t), e._zod.processJSONSchema = (r, o, i) => Ta(e, r, o);
  const n = e._zod.bag;
  e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, Gn(e, "_ZodString", {
    regex(...r) {
      return this.check(/* @__PURE__ */ pf(...r));
    },
    includes(...r) {
      return this.check(/* @__PURE__ */ hf(...r));
    },
    startsWith(...r) {
      return this.check(/* @__PURE__ */ mf(...r));
    },
    endsWith(...r) {
      return this.check(/* @__PURE__ */ gf(...r));
    },
    min(...r) {
      return this.check(/* @__PURE__ */ $r(...r));
    },
    max(...r) {
      return this.check(/* @__PURE__ */ Ia(...r));
    },
    length(...r) {
      return this.check(/* @__PURE__ */ Oa(...r));
    },
    nonempty(...r) {
      return this.check(/* @__PURE__ */ $r(1, ...r));
    },
    lowercase(r) {
      return this.check(/* @__PURE__ */ df(r));
    },
    uppercase(r) {
      return this.check(/* @__PURE__ */ ff(r));
    },
    trim() {
      return this.check(/* @__PURE__ */ yf());
    },
    normalize(...r) {
      return this.check(/* @__PURE__ */ bf(...r));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ vf());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ wf());
    },
    slugify() {
      return this.check(/* @__PURE__ */ $f());
    }
  });
}), ph = /* @__PURE__ */ x("ZodString", (e, t) => {
  oi.init(e, t), Xa.init(e, t), e.email = (n) => e.check(/* @__PURE__ */ Rd(dh, n)), e.url = (n) => e.check(/* @__PURE__ */ Ld(fh, n)), e.jwt = (n) => e.check(/* @__PURE__ */ Xd(Ch, n)), e.emoji = (n) => e.check(/* @__PURE__ */ Dd(hh, n)), e.guid = (n) => e.check(/* @__PURE__ */ ss(fs, n)), e.uuid = (n) => e.check(/* @__PURE__ */ jd(or, n)), e.uuidv4 = (n) => e.check(/* @__PURE__ */ Nd(or, n)), e.uuidv6 = (n) => e.check(/* @__PURE__ */ Md(or, n)), e.uuidv7 = (n) => e.check(/* @__PURE__ */ Pd(or, n)), e.nanoid = (n) => e.check(/* @__PURE__ */ Bd(mh, n)), e.guid = (n) => e.check(/* @__PURE__ */ ss(fs, n)), e.cuid = (n) => e.check(/* @__PURE__ */ Ud(gh, n)), e.cuid2 = (n) => e.check(/* @__PURE__ */ Zd(bh, n)), e.ulid = (n) => e.check(/* @__PURE__ */ Fd(yh, n)), e.base64 = (n) => e.check(/* @__PURE__ */ Kd(Sh, n)), e.base64url = (n) => e.check(/* @__PURE__ */ Qd(Eh, n)), e.xid = (n) => e.check(/* @__PURE__ */ qd(vh, n)), e.ksuid = (n) => e.check(/* @__PURE__ */ Vd(wh, n)), e.ipv4 = (n) => e.check(/* @__PURE__ */ Hd($h, n)), e.ipv6 = (n) => e.check(/* @__PURE__ */ Jd(_h, n)), e.cidrv4 = (n) => e.check(/* @__PURE__ */ Wd(xh, n)), e.cidrv6 = (n) => e.check(/* @__PURE__ */ Gd(kh, n)), e.e164 = (n) => e.check(/* @__PURE__ */ Yd(Ah, n)), e.datetime = (n) => e.check(Vf(n)), e.date = (n) => e.check(Jf(n)), e.time = (n) => e.check(Gf(n)), e.duration = (n) => e.check(Qf(n));
});
function m(e) {
  return /* @__PURE__ */ zd(ph, e);
}
const de = /* @__PURE__ */ x("ZodStringFormat", (e, t) => {
  ce.init(e, t), Xa.init(e, t);
}), dh = /* @__PURE__ */ x("ZodEmail", (e, t) => {
  Dp.init(e, t), de.init(e, t);
}), fs = /* @__PURE__ */ x("ZodGUID", (e, t) => {
  Pp.init(e, t), de.init(e, t);
}), or = /* @__PURE__ */ x("ZodUUID", (e, t) => {
  Lp.init(e, t), de.init(e, t);
}), fh = /* @__PURE__ */ x("ZodURL", (e, t) => {
  Bp.init(e, t), de.init(e, t);
}), hh = /* @__PURE__ */ x("ZodEmoji", (e, t) => {
  Up.init(e, t), de.init(e, t);
}), mh = /* @__PURE__ */ x("ZodNanoID", (e, t) => {
  Zp.init(e, t), de.init(e, t);
}), gh = /* @__PURE__ */ x("ZodCUID", (e, t) => {
  Fp.init(e, t), de.init(e, t);
}), bh = /* @__PURE__ */ x("ZodCUID2", (e, t) => {
  qp.init(e, t), de.init(e, t);
}), yh = /* @__PURE__ */ x("ZodULID", (e, t) => {
  Vp.init(e, t), de.init(e, t);
}), vh = /* @__PURE__ */ x("ZodXID", (e, t) => {
  Hp.init(e, t), de.init(e, t);
}), wh = /* @__PURE__ */ x("ZodKSUID", (e, t) => {
  Jp.init(e, t), de.init(e, t);
}), $h = /* @__PURE__ */ x("ZodIPv4", (e, t) => {
  Yp.init(e, t), de.init(e, t);
}), _h = /* @__PURE__ */ x("ZodIPv6", (e, t) => {
  Xp.init(e, t), de.init(e, t);
}), xh = /* @__PURE__ */ x("ZodCIDRv4", (e, t) => {
  ed.init(e, t), de.init(e, t);
}), kh = /* @__PURE__ */ x("ZodCIDRv6", (e, t) => {
  td.init(e, t), de.init(e, t);
}), Sh = /* @__PURE__ */ x("ZodBase64", (e, t) => {
  nd.init(e, t), de.init(e, t);
}), Eh = /* @__PURE__ */ x("ZodBase64URL", (e, t) => {
  od.init(e, t), de.init(e, t);
}), Ah = /* @__PURE__ */ x("ZodE164", (e, t) => {
  id.init(e, t), de.init(e, t);
}), Ch = /* @__PURE__ */ x("ZodJWT", (e, t) => {
  ad.init(e, t), de.init(e, t);
}), ec = /* @__PURE__ */ x("ZodNumber", (e, t) => {
  ka.init(e, t), le.init(e, t), e._zod.processJSONSchema = (r, o, i) => za(e, r, o), Gn(e, "ZodNumber", {
    gt(r, o) {
      return this.check(/* @__PURE__ */ cs(r, o));
    },
    gte(r, o) {
      return this.check(/* @__PURE__ */ so(r, o));
    },
    min(r, o) {
      return this.check(/* @__PURE__ */ so(r, o));
    },
    lt(r, o) {
      return this.check(/* @__PURE__ */ as(r, o));
    },
    lte(r, o) {
      return this.check(/* @__PURE__ */ io(r, o));
    },
    max(r, o) {
      return this.check(/* @__PURE__ */ io(r, o));
    },
    int(r) {
      return this.check(hs(r));
    },
    safe(r) {
      return this.check(hs(r));
    },
    positive(r) {
      return this.check(/* @__PURE__ */ cs(0, r));
    },
    nonnegative(r) {
      return this.check(/* @__PURE__ */ so(0, r));
    },
    negative(r) {
      return this.check(/* @__PURE__ */ as(0, r));
    },
    nonpositive(r) {
      return this.check(/* @__PURE__ */ io(0, r));
    },
    multipleOf(r, o) {
      return this.check(/* @__PURE__ */ ls(r, o));
    },
    step(r, o) {
      return this.check(/* @__PURE__ */ ls(r, o));
    },
    finite() {
      return this;
    }
  });
  const n = e._zod.bag;
  e.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), e.isFinite = !0, e.format = n.format ?? null;
});
function R(e) {
  return /* @__PURE__ */ of(ec, e);
}
const Ih = /* @__PURE__ */ x("ZodNumberFormat", (e, t) => {
  cd.init(e, t), ec.init(e, t);
});
function hs(e) {
  return /* @__PURE__ */ sf(Ih, e);
}
const Oh = /* @__PURE__ */ x("ZodBoolean", (e, t) => {
  ld.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ra(e, n, r);
});
function U(e) {
  return /* @__PURE__ */ af(Oh, e);
}
const Th = /* @__PURE__ */ x("ZodAny", (e, t) => {
  ud.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Na();
});
function Pe() {
  return /* @__PURE__ */ cf(Th);
}
const zh = /* @__PURE__ */ x("ZodUnknown", (e, t) => {
  pd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ma();
});
function ms() {
  return /* @__PURE__ */ lf(zh);
}
const Rh = /* @__PURE__ */ x("ZodNever", (e, t) => {
  dd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => ja(e, n, r);
});
function jh(e) {
  return /* @__PURE__ */ uf(Rh, e);
}
const Nh = /* @__PURE__ */ x("ZodArray", (e, t) => {
  fd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ua(e, n, r, o), e.element = t.element, Gn(e, "ZodArray", {
    min(n, r) {
      return this.check(/* @__PURE__ */ $r(n, r));
    },
    nonempty(n) {
      return this.check(/* @__PURE__ */ $r(1, n));
    },
    max(n, r) {
      return this.check(/* @__PURE__ */ Ia(n, r));
    },
    length(n, r) {
      return this.check(/* @__PURE__ */ Oa(n, r));
    },
    unwrap() {
      return this.element;
    }
  });
});
function L(e, t) {
  return /* @__PURE__ */ _f(Nh, e, t);
}
const Mh = /* @__PURE__ */ x("ZodObject", (e, t) => {
  md.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Za(e, n, r, o), Y(e, "shape", () => t.shape), Gn(e, "ZodObject", {
    keyof() {
      return j(Object.keys(this._zod.def.shape));
    },
    catchall(n) {
      return this.clone({ ...this._zod.def, catchall: n });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: ms() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: ms() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: jh() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: void 0 });
    },
    extend(n) {
      return Ru(this, n);
    },
    safeExtend(n) {
      return ju(this, n);
    },
    merge(n) {
      return Nu(this, n);
    },
    pick(n) {
      return Tu(this, n);
    },
    omit(n) {
      return zu(this, n);
    },
    partial(...n) {
      return Mu(tc, this, n[0]);
    },
    required(...n) {
      return Pu(nc, this, n[0]);
    }
  });
});
function w(e, t) {
  const n = {
    type: "object",
    shape: e ?? {},
    ...B(t)
  };
  return new Mh(n);
}
const Ph = /* @__PURE__ */ x("ZodUnion", (e, t) => {
  gd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Fa(e, n, r, o), e.options = t.options;
});
function ie(e, t) {
  return new Ph({
    type: "union",
    options: e,
    ...B(t)
  });
}
const Lh = /* @__PURE__ */ x("ZodIntersection", (e, t) => {
  bd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => qa(e, n, r, o);
});
function Dh(e, t) {
  return new Lh({
    type: "intersection",
    left: e,
    right: t
  });
}
const gs = /* @__PURE__ */ x("ZodRecord", (e, t) => {
  yd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Va(e, n, r, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function si(e, t, n) {
  return !t || !t._zod ? new gs({
    type: "record",
    keyType: m(),
    valueType: e,
    ...B(t)
  }) : new gs({
    type: "record",
    keyType: e,
    valueType: t,
    ...B(n)
  });
}
const _o = /* @__PURE__ */ x("ZodEnum", (e, t) => {
  vd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (r, o, i) => Pa(e, r, o), e.enum = t.entries, e.options = Object.values(t.entries);
  const n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    const i = {};
    for (const s of r)
      if (n.has(s))
        i[s] = t.entries[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new _o({
      ...t,
      checks: [],
      ...B(o),
      entries: i
    });
  }, e.exclude = (r, o) => {
    const i = { ...t.entries };
    for (const s of r)
      if (n.has(s))
        delete i[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new _o({
      ...t,
      checks: [],
      ...B(o),
      entries: i
    });
  };
});
function j(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new _o({
    type: "enum",
    entries: n,
    ...B(t)
  });
}
const Bh = /* @__PURE__ */ x("ZodLiteral", (e, t) => {
  wd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => La(e, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function ai(e, t) {
  return new Bh({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...B(t)
  });
}
const Uh = /* @__PURE__ */ x("ZodTransform", (e, t) => {
  $d.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ba(e, n), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new la(e.constructor.name);
    n.addIssue = (i) => {
      if (typeof i == "string")
        n.issues.push(Zn(i, n.value, t));
      else {
        const s = i;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), s.input ?? (s.input = n.value), s.inst ?? (s.inst = e), n.issues.push(Zn(s));
      }
    };
    const o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((i) => (n.value = i, n.fallback = !0, n)) : (n.value = o, n.fallback = !0, n);
  };
});
function Zh(e) {
  return new Uh({
    type: "transform",
    transform: e
  });
}
const tc = /* @__PURE__ */ x("ZodOptional", (e, t) => {
  Aa.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => ii(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Et(e) {
  return new tc({
    type: "optional",
    innerType: e
  });
}
const Fh = /* @__PURE__ */ x("ZodExactOptional", (e, t) => {
  _d.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => ii(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function qh(e) {
  return new Fh({
    type: "optional",
    innerType: e
  });
}
const Vh = /* @__PURE__ */ x("ZodNullable", (e, t) => {
  xd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ha(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function bs(e) {
  return new Vh({
    type: "nullable",
    innerType: e
  });
}
const Hh = /* @__PURE__ */ x("ZodDefault", (e, t) => {
  kd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Wa(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Jh(e, t) {
  return new Hh({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : da(t);
    }
  });
}
const Wh = /* @__PURE__ */ x("ZodPrefault", (e, t) => {
  Sd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ga(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Gh(e, t) {
  return new Wh({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : da(t);
    }
  });
}
const nc = /* @__PURE__ */ x("ZodNonOptional", (e, t) => {
  Ed.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ja(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Kh(e, t) {
  return new nc({
    type: "nonoptional",
    innerType: e,
    ...B(t)
  });
}
const Qh = /* @__PURE__ */ x("ZodCatch", (e, t) => {
  Ad.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ka(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Yh(e, t) {
  return new Qh({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const Xh = /* @__PURE__ */ x("ZodPipe", (e, t) => {
  Cd.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Qa(e, n, r, o), e.in = t.in, e.out = t.out;
});
function ys(e, t) {
  return new Xh({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const em = /* @__PURE__ */ x("ZodReadonly", (e, t) => {
  Id.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ya(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function tm(e) {
  return new em({
    type: "readonly",
    innerType: e
  });
}
const nm = /* @__PURE__ */ x("ZodCustom", (e, t) => {
  Od.init(e, t), le.init(e, t), e._zod.processJSONSchema = (n, r, o) => Da(e, n);
});
function rm(e, t = {}) {
  return /* @__PURE__ */ xf(nm, e, t);
}
function om(e, t) {
  return /* @__PURE__ */ kf(e, t);
}
const rc = /* @__PURE__ */ new WeakSet();
function ci(e) {
  rc.add(e);
}
function kt(e) {
  return typeof e == "object" && e !== null && rc.has(e);
}
function et(e) {
  return ci(e), e;
}
const Er = /* @__PURE__ */ new WeakMap(), im = /* @__PURE__ */ new WeakMap();
function li(e, t) {
  Er.set(e, t);
}
const Ar = /* @__PURE__ */ new WeakMap();
function xo(e, t) {
  return Ar.set(t, e), t;
}
function sm(e, t) {
  const n = Er.get(e);
  n && Er.set(t, n);
  const r = Ar.get(e);
  r && Ar.set(t, r);
}
function ui(e, t) {
  if (e != null && typeof e == "object" && "_def" in e && !("_zod" in e)) throw new Error(`[OpenUI] Component "${t}" was defined with a Zod 3 schema. OpenUI requires Zod 4 schemas. If you're on zod@3.25+, import from "zod/v4" instead of "zod". See: https://zod.dev/v4/versioning`);
}
function Te(e) {
  return e?._zod?.def;
}
function pi(e) {
  return Te(e)?.type;
}
function oc(e) {
  const t = pi(e);
  return t === "optional" || t === "default" || t === "nullable";
}
function Qt(e) {
  let t = e, n = Te(t);
  for (; n?.type === "optional" || n?.type === "default" || n?.type === "nullable"; )
    t = n.innerType, n = Te(t);
  return t;
}
function ic(e) {
  return pi(Qt(e)) === "array";
}
function am(e) {
  const t = Te(Qt(e));
  if (t?.type === "array") return t.element ?? t.innerType;
}
function cm(e) {
  const t = Te(Qt(e));
  if (t?.type === "enum") {
    if (Array.isArray(t.values)) return t.values;
    if (t.entries && typeof t.entries == "object") return Object.keys(t.entries);
  }
}
function lm(e, t) {
  try {
    const n = t?.get(e);
    if (n?.id) return n.id;
  } catch {
  }
  if (typeof e == "object" && e !== null) return Er.get(e);
}
function Cr(e) {
  const t = Te(e);
  if (t?.type === "union" && Array.isArray(t.options)) return t.options;
}
function um(e) {
  const t = Te(e);
  if (t?.type === "object" && t.shape && typeof t.shape == "object") return t.shape;
}
function wt(e, t) {
  const n = kt(e), r = pm(Qt(e), t);
  if (r)
    return n ? `$binding<${r}>` : r;
}
function pm(e, t) {
  const n = typeof e == "object" && e !== null && Ar.get(e);
  if (n) return `@${n}`;
  const r = lm(e, t);
  if (r) return r;
  const o = Cr(e);
  if (o) {
    const c = o.map((l) => wt(l, t)).filter(Boolean);
    if (c.length > 0) return c.join(" | ");
  }
  if (ic(e)) {
    const c = am(e);
    if (!c) return;
    const l = wt(c, t);
    return l ? Cr(Qt(c)) !== void 0 ? `(${l})[]` : `${l}[]` : void 0;
  }
  const i = pi(e);
  if (i === "string") return "string";
  if (i === "number") return "number";
  if (i === "boolean") return "boolean";
  if (i === "any") return "any";
  if (i === "record") {
    const c = Te(e);
    return `Record<${wt(c?.keyType, t) ?? "string"}, ${wt(c?.valueType, t) ?? "any"}>`;
  }
  const s = cm(e);
  if (s) return s.map((c) => `"${c}"`).join(" | ");
  if (i === "literal") {
    const c = Te(e)?.values;
    if (Array.isArray(c) && c.length === 1) {
      const l = c[0];
      return typeof l == "string" ? `"${l}"` : String(l);
    }
  }
  const a = um(e);
  return a ? `{${Object.entries(a).map(([c, l]) => {
    const u = oc(l) ? "?" : "", p = wt(l, t);
    return p ? `${c}${u}: ${p}` : `${c}${u}`;
  }).join(", ")}}` : "any";
}
function dm(e, t) {
  return Object.entries(e).map(([n, r]) => ({
    name: n,
    isOptional: oc(r),
    isArray: ic(r),
    typeAnnotation: wt(r, t)
  }));
}
function fm(e, t) {
  return `${e}(${t.map((n) => n.typeAnnotation ? n.isOptional ? `${n.name}?: ${n.typeAnnotation}` : `${n.name}: ${n.typeAnnotation}` : n.isArray ? n.isOptional ? `[${n.name}]?` : `[${n.name}]` : n.isOptional ? `${n.name}?` : n.name).join(", ")})`;
}
function Yr(e, t, n, r) {
  const o = fm(e, dm(t._zod.def.shape, r)), i = n && wt(n, r);
  return i ? `${o} → ${i}` : o;
}
function sc(e, t) {
  if (ui(e, t), e?._zod?.def.type !== "object") throw new Error(`[OpenUI] "${t}" params must be a z.object().`);
}
function Ce(e) {
  return sc(e.params, e.name), e.returns && ui(e.returns, e.name), e;
}
function $t(e) {
  sc(e.params, e.name);
  const t = w({
    type: ai(e.name),
    params: e.params
  });
  return {
    ...e,
    ref: xo(e.name, t)
  };
}
function ao(e, t) {
  if (!t || e == null) return;
  if (!t.includes(".")) return e[t];
  let n = e;
  for (const r of t.split(".")) {
    if (n == null) return;
    n = n[r];
  }
  return n;
}
function J(e) {
  if (typeof e == "number") return e;
  if (typeof e == "string") {
    const t = Number(e);
    return isNaN(t) ? 0 : t;
  }
  return typeof e == "boolean" && e ? 1 : 0;
}
const vs = (e) => e.reduce((t, n) => t + J(n), 0), Nn = (e, t) => Array.isArray(e) ? e.map((n) => Nn(n, t)) : t(J(e)), it = () => ie([R(), L(R())]), st = () => L(Pe()), ir = () => w({ numbers: L(R()) }), ac = [
  Ce({
    name: "Count",
    description: "Returns array length",
    params: w({ array: st() }),
    returns: R(),
    fn: ({ array: e }) => Array.isArray(e) ? e.length : 0
  }),
  Ce({
    name: "First",
    description: "Returns first element of array",
    params: w({ array: st() }),
    returns: Pe(),
    fn: ({ array: e }) => Array.isArray(e) ? e[0] ?? null : null
  }),
  Ce({
    name: "Last",
    description: "Returns last element of array",
    params: w({ array: st() }),
    returns: Pe(),
    fn: ({ array: e }) => Array.isArray(e) ? e[e.length - 1] ?? null : null
  }),
  Ce({
    name: "Sum",
    description: "Sum of numeric array",
    params: ir(),
    returns: R(),
    fn: ({ numbers: e }) => Array.isArray(e) ? vs(e) : 0
  }),
  Ce({
    name: "Avg",
    description: "Average of numeric array",
    params: ir(),
    returns: R(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? vs(e) / e.length : 0
  }),
  Ce({
    name: "Min",
    description: "Minimum value in array",
    params: ir(),
    returns: R(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.min(t, J(n)), J(e[0])) : 0
  }),
  Ce({
    name: "Max",
    description: "Maximum value in array",
    params: ir(),
    returns: R(),
    fn: ({ numbers: e }) => Array.isArray(e) && e.length ? e.reduce((t, n) => Math.max(t, J(n)), J(e[0])) : 0
  }),
  Ce({
    name: "Sort",
    description: 'Sort array by field. Direction: "asc" (default) or "desc"',
    params: w({
      array: st(),
      field: m(),
      direction: j(["asc", "desc"]).optional()
    }),
    returns: st(),
    fn: ({ array: e, field: t, direction: n }) => {
      if (!Array.isArray(e)) return e;
      const r = String(t ?? ""), o = String(n ?? "asc") === "desc";
      return [...e].sort((i, s) => {
        const a = r ? ao(i, r) : i, c = r ? ao(s, r) : s, l = typeof a == "number" || typeof a == "string" && !isNaN(Number(a)) && a !== "", u = typeof c == "number" || typeof c == "string" && !isNaN(Number(c)) && c !== "";
        if (l && u) {
          const d = J(a) - J(c);
          return o ? -d : d;
        }
        const p = String(a ?? "").localeCompare(String(c ?? ""));
        return o ? -p : p;
      });
    }
  }),
  Ce({
    name: "Filter",
    description: "Filter array by field value",
    params: w({
      array: st(),
      field: m(),
      operator: j([
        "==",
        "!=",
        ">",
        "<",
        ">=",
        "<=",
        "contains"
      ]),
      value: Pe()
    }),
    returns: st(),
    fn: ({ array: e, field: t, operator: n, value: r }) => {
      if (!Array.isArray(e)) return [];
      const o = String(t ?? ""), i = String(n ?? "==");
      return e.filter((s) => {
        const a = o ? ao(s, o) : s;
        switch (i) {
          case "==":
            return a == r;
          case "!=":
            return a != r;
          case ">":
            return J(a) > J(r);
          case "<":
            return J(a) < J(r);
          case ">=":
            return J(a) >= J(r);
          case "<=":
            return J(a) <= J(r);
          case "contains":
            return String(a ?? "").includes(String(r ?? ""));
          default:
            return !1;
        }
      });
    }
  }),
  Ce({
    name: "Round",
    description: "Round to N decimal places (default 0)",
    params: w({
      number: it(),
      decimals: R().optional()
    }),
    returns: it(),
    fn: ({ number: e, decimals: t }) => {
      const n = t != null ? J(t) : 0, r = Math.pow(10, n);
      return Nn(e, (o) => Math.round(o * r) / r);
    }
  }),
  Ce({
    name: "Abs",
    description: "Absolute value",
    params: w({ number: it() }),
    returns: it(),
    fn: ({ number: e }) => Nn(e, Math.abs)
  }),
  Ce({
    name: "Floor",
    description: "Round down to nearest integer",
    params: w({ number: it() }),
    returns: it(),
    fn: ({ number: e }) => Nn(e, Math.floor)
  }),
  Ce({
    name: "Ceil",
    description: "Round up to nearest integer",
    params: w({ number: it() }),
    returns: it(),
    fn: ({ number: e }) => Nn(e, Math.ceil)
  }),
  {
    name: "Each",
    description: "Evaluate template for each element. varName is the loop variable — use it ONLY inside the template expression (inline). Do NOT create a separate statement for the template.",
    params: w({
      array: st(),
      varName: m(),
      template: Pe()
    }),
    lazy: !0
  }
], cc = Object.fromEntries(ac.map((e) => [e.name, e])), Ke = {
  Run: "run",
  ToAssistant: "continue_conversation",
  OpenUrl: "open_url",
  Set: "set",
  Reset: "reset"
};
function co(e) {
  const t = Pe();
  return li(t, e), t;
}
const lc = () => w({
  type: ai("open_url"),
  url: m()
}), uc = () => w({
  type: ai("continue_conversation"),
  context: m().optional()
}), di = ie([
  lc(),
  uc(),
  w({
    type: m(),
    params: si(m(), Pe()).optional()
  })
]);
li(di, "ActionExpression");
function ft() {
  return di;
}
const Ir = {
  OpenUrl: { ref: xo("OpenUrl", lc()) },
  ToAssistant: { ref: xo("ToAssistant", uc()) }
}, ko = {
  ActionExpression: di,
  OpenUrl: Ir.OpenUrl.ref,
  ToAssistant: Ir.ToAssistant.ref
}, pc = [
  {
    ...$t({
      name: "Run",
      description: "Execute a Mutation or re-fetch a Query (ref must be a declared Query/Mutation)",
      params: w({ ref: co("Query | Mutation") })
    }),
    lazy: !0
  },
  {
    ...$t({
      name: "ToAssistant",
      description: 'Send a message to the assistant (for conversational buttons like "Tell me more", "Explain this"). The optional context is any value (object, array, string, number) passed to the assistant as hidden data, e.g. @ToAssistant("Show details", {orderId: 42})',
      params: w({
        message: m(),
        context: Pe().optional()
      })
    }),
    ref: Ir.ToAssistant.ref,
    step: ({ message: e, context: t }) => ({
      type: Ke.ToAssistant,
      message: String(e ?? ""),
      context: t ?? void 0
    })
  },
  {
    ...$t({
      name: "OpenUrl",
      description: "Navigate to a URL",
      params: w({ url: m() })
    }),
    ref: Ir.OpenUrl.ref,
    step: ({ url: e }) => ({
      type: Ke.OpenUrl,
      url: String(e ?? "")
    })
  },
  {
    ...$t({
      name: "Set",
      description: "Set a $variable to a specific value",
      params: w({
        variable: co("$variable"),
        value: Pe()
      })
    }),
    lazy: !0
  },
  {
    ...$t({
      name: "Reset",
      description: 'Reset $variables to their declared defaults; pass several to reset each (e.g. @Reset($title, $priority) restores $title="" and $priority="medium")',
      params: w({ variable: co("$variable") })
    }),
    lazy: !0
  }
], dc = Object.fromEntries(pc.map((e) => [e.name, e])), ws = (e, t) => ({
  kind: e,
  params: Object.keys(t.params.shape).map((n) => ({
    name: n,
    required: !1
  })),
  builtin: !0,
  ...t.lazy ? { lazy: !0 } : {}
}), Yt = new Map([
  ...ac.map((e) => [e.name, ws("function", e)]),
  ...pc.map((e) => [e.name, ws("action", e)]),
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
function Kn(e) {
  return e?.callDefs ?? Yt;
}
function Or(e) {
  return Yt.has(e);
}
function hm(e, t) {
  return Yt.get(e)?.kind === "action" || !1;
}
const Je = {
  Query: "Query",
  Mutation: "Mutation"
};
function Qn(e) {
  return e in Je;
}
const mm = "lang_core_parser_parse_used", fc = 0.1, gm = "1.3.0", $s = /* @__PURE__ */ Symbol.for("@openuidev/lang-core/telemetry/v1");
async function bm(e) {
  const t = globalThis.crypto?.subtle;
  if (!t) throw new Error("Web Crypto is unavailable");
  const n = new TextEncoder().encode(e), r = await t.digest("SHA-256", n);
  return Array.from(new Uint8Array(r), (o) => o.toString(16).padStart(2, "0")).join("");
}
function ym() {
  const e = globalThis.process;
  if (!(!e || typeof e != "object"))
    return e;
}
function vm() {
  const e = globalThis;
  return e.navigator?.product === "ReactNative" || !!(e.window && e.document);
}
function wm() {
  const e = globalThis.WorkerGlobalScope;
  return !!(e && e.prototype.isPrototypeOf(globalThis));
}
function $m() {
  if (vm()) return;
  const e = globalThis, t = ym();
  if (e.Bun && typeof e.Bun == "object") return {
    name: "bun",
    version: e.Bun.version,
    env: t?.env,
    process: t
  };
  if (e.Deno && typeof e.Deno == "object") return {
    name: "deno",
    version: e.Deno.version?.deno
  };
  if (typeof e.EdgeRuntime == "string") return {
    name: "edge",
    version: e.EdgeRuntime
  };
  if (typeof e.WebSocketPair == "function") return { name: "edge" };
  if (!wm() && (t?.release?.name === "node" || typeof t?.versions?.node == "string" && t.versions.node.length > 0))
    return {
      name: "node",
      version: t.versions?.node,
      env: t.env,
      process: t
    };
}
function _m(e) {
  const t = e?.NODE_ENV;
  return t === "production" || t === "development" || t === "test" ? t : "unknown";
}
function xm() {
  const e = globalThis;
  return e[$s] ??= { runtimeId: globalThis.crypto.randomUUID() }, e[$s];
}
function km(e) {
  const t = e.getBuiltinModule?.("node:child_process")?.execFile;
  return t ? new Promise((n) => {
    try {
      t("git", [
        "config",
        "--local",
        "--get",
        "remote.origin.url"
      ], {
        encoding: "utf8",
        timeout: 1e3,
        windowsHide: !0
      }, (r, o) => {
        const i = o?.trim();
        n(r || !i ? void 0 : i);
      });
    } catch {
      n(void 0);
    }
  }) : Promise.resolve(void 0);
}
async function Sm(e) {
  if (!e) return;
  const t = await km(e) || e.env?.REPOSITORY_URL || e.cwd?.();
  return t && ca(t) || void 0;
}
function Em(e) {
  const t = ca(e);
  return t ? bm(`${$u}\0${t}`) : Promise.reject(/* @__PURE__ */ new TypeError("Repository identifier is empty"));
}
function Am(e, t) {
  return t.name !== "node" ? Promise.resolve(void 0) : (e.projectHash ??= Promise.resolve().then(() => Sm(t.process)).then((n) => n ? Em(n) : void 0).catch(() => {
  }), e.projectHash);
}
function Cm(e) {
  return e.env ? vu(e.env) : {
    id: null,
    isCI: !1
  };
}
async function Im(e, t, n) {
  const r = _u(n.env);
  await globalThis.fetch(r.captureUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      api_key: r.apiKey,
      event: e,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      properties: t
    }),
    keepalive: !0,
    signal: globalThis.AbortSignal.timeout(wu)
  });
}
function Om(e) {
  const t = {
    "unknown-component": 0,
    "missing-required": 0,
    "null-required": 0,
    "inline-reserved": 0,
    "excess-args": 0,
    "type-mismatch": 0,
    "unknown-function": 0,
    "query-cycle": 0,
    "no-root": 0
  };
  for (const n of e.meta.errors) t[n.code] += 1;
  return {
    unknown_component_count: t["unknown-component"],
    missing_required_count: t["missing-required"],
    null_required_count: t["null-required"],
    inline_reserved_count: t["inline-reserved"],
    excess_args_count: t["excess-args"]
  };
}
function Tm(e) {
  return {
    outcome: e.meta.errors.length > 0 ? "invalid" : e.root ? "valid" : "no_renderable_root",
    incomplete: e.meta.incomplete,
    has_renderable_root: e.root !== null,
    statement_count: e.meta.statementCount,
    unresolved_count: e.meta.unresolved.length,
    orphaned_count: e.meta.orphaned.length,
    validation_error_count: e.meta.errors.length,
    ...Om(e)
  };
}
async function hc(e, t) {
  const { state: n, runtime: r, environment: o } = e, [i, s] = await Promise.all([Am(n, r), Cm(r)]);
  await Im(mm, {
    distinct_id: n.runtimeId,
    $process_person_profile: !1,
    event_id: globalThis.crypto.randomUUID(),
    telemetry_schema_version: 2,
    sdk_name: "@openuidev/lang-core",
    sdk_version: gm,
    api_surface: "parser.parse",
    runtime: r.name,
    runtime_version: r.version,
    environment: o,
    ci: s.isCI,
    ...s.id ? { ci_name: s.id } : {},
    sample_rate: fc,
    ...t,
    ...i ? {
      project_hash_version: 2,
      project_hash: i
    } : {}
  }, r);
}
function zm() {
  try {
    const e = $m();
    if (!e || typeof globalThis.fetch != "function" || typeof globalThis.crypto?.randomUUID != "function" || typeof globalThis.AbortSignal?.timeout != "function") return;
    const t = e.env;
    return !ku(t) || Math.random() >= fc ? void 0 : {
      state: xm(),
      runtime: e,
      environment: _m(t)
    };
  } catch {
    return;
  }
}
function Rm(e, t) {
  if (e)
    try {
      const n = Tm(t);
      Promise.resolve().then(() => hc(e, n)).catch(() => {
      });
    } catch {
    }
}
function jm(e) {
  if (e)
    try {
      Promise.resolve().then(() => hc(e, { outcome: "threw" })).catch(() => {
      });
    } catch {
    }
}
const sr = "]]>openui:", Nm = /^\]\]>openui:([a-z]+)(?:\?(.*))?$/, Mm = /([^\n])(?=\]\]>openui:content(?:\?|\r?\n|$))/g, Pm = /[^\n](\]\]>[a-z:]*)$/, _s = (e) => {
  try {
    return decodeURIComponent(e.replace(/\+/g, " "));
  } catch {
    return e;
  }
};
function Lm(e = "") {
  const t = {};
  for (const n of e.split("&")) {
    const r = n.indexOf("="), o = _s(r === -1 ? n : n.slice(0, r));
    o && (t[o] = r === -1 ? "" : _s(n.slice(r + 1)));
  }
  return t;
}
function Dm(e, { streaming: t } = {}) {
  if (!e.includes("]]>")) {
    const v = e.lastIndexOf(`
`), g = e.slice(v + 1);
    return {
      content: t && g !== "" && sr.startsWith(g) ? e.slice(0, Math.max(v, 0)).replace(/\r$/, "") : e,
      context: null,
      attributes: {},
      end: !1
    };
  }
  let n = e.replace(Mm, `$1
`);
  const r = t ? Pm.exec(n) : null;
  r && `${sr}content`.startsWith(r[1]) && (n = n.slice(0, r.index + 1));
  const o = n.split(`
`), i = o[o.length - 1], s = t && i !== "" && (i.startsWith(sr) || sr.startsWith(i));
  s && o.pop();
  const a = [{
    kind: null,
    attributes: {},
    lines: []
  }], c = () => {
    const v = a[a.length - 1].lines;
    v.length && (v[v.length - 1] = v[v.length - 1].replace(/\r$/, ""));
  };
  let l = -1;
  for (const [v, g] of o.entries()) {
    const k = Nm.exec(g.replace(/\r$/, ""));
    if (!k) {
      a[a.length - 1].lines.push(g);
      continue;
    }
    if (c(), k[1] === "end") {
      if (l = a.length - 1, v === o.length - 2 && o[v + 1] === "") break;
      continue;
    }
    a.push({
      kind: k[1],
      attributes: Lm(k[2]),
      lines: []
    });
  }
  s && c();
  const u = a.map((v) => v.kind), p = Math.max(0, u.lastIndexOf("content")), d = u.lastIndexOf("context");
  let f = d > p ? a[d].lines.join(`
`) : null;
  try {
    typeof f == "string" && (f = JSON.parse(f));
  } catch {
  }
  const h = a[p], y = l >= p;
  return {
    content: h.lines.join(`
`),
    context: f,
    attributes: h.attributes,
    end: y
  };
}
function W(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e;
  return t.type === "element" && typeof t.typeName == "string" && typeof t.props == "object" && t.props !== null && typeof t.partial == "boolean";
}
function Bm(e) {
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
const Um = /* @__PURE__ */ new Set([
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
function Ye(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? !1 : Um.has(e.k);
}
function Qe(e, t) {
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
function Tr(e) {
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
    els: e.map(Tr)
  } : typeof e == "object" ? {
    k: "Obj",
    entries: Object.entries(e).map(([t, n]) => [t, Tr(n)])
  } : { k: "Null" };
}
function So(e) {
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
        const r = So(n);
        if (!r) return;
        t.push(r.v);
      }
      return { v: t };
    }
    case "Obj": {
      const t = {};
      for (const [n, r] of e.entries) {
        const o = So(r);
        if (!o) return;
        t[n] = o.v;
      }
      return { v: t };
    }
    default:
      return;
  }
}
const Zm = [
  "string",
  "number",
  "boolean"
], Fm = {}, qm = [];
function fi(e) {
  return Array.isArray(e) ? "array" : typeof e;
}
function mc(e) {
  return typeof e.$ref == "string" ? e.$ref.split("/").pop() : void 0;
}
function gc(e) {
  return "$ref" in e || "anyOf" in e || "oneOf" in e || "allOf" in e;
}
function bc(e) {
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
function zr(e) {
  if (!(!e || typeof e != "object" || Array.isArray(e)))
    return e.default;
}
function Vm(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = e, n = mc(t);
  if (n) return n;
  const r = bc(t);
  return r.enumValues ? r.enumValues.map((o) => JSON.stringify(o)).join("|") : r.expectedType ? r.expectedType : typeof t.type == "string" ? t.type : void 0;
}
function yc(e, t) {
  return `${e}(${t.map((n) => {
    const r = Vm(n.schema), o = n.required ? `${n.name}*` : n.name;
    return r ? `${o}: ${r}` : o;
  }).join(", ")})`;
}
function Hm(e, t) {
  const n = typeof e;
  return t.enumValues ? !Zm.includes(n) || t.enumValues.includes(e) ? null : {
    expected: `one of [${t.enumValues.map((r) => JSON.stringify(r)).join(", ")}]`,
    actual: JSON.stringify(e)
  } : t.expectedType && t.expectedType !== n ? {
    expected: t.expectedType,
    actual: fi(e)
  } : null;
}
function Jm(e, t, n) {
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
function ye(e, t, n, r) {
  e.errors.push({
    code: r.code,
    component: t,
    path: n,
    message: Jm(t, n, r),
    statementId: e.currentStatementId,
    ...r.code === "no-root" && r.reason === "fallback" && { severity: "warning" }
  });
}
const ve = /* @__PURE__ */ Symbol("invalid");
function hi(e, t) {
  return t !== void 0 ? t : e ? ve : void 0;
}
function Wm(e, t, n, r, o) {
  return gc(t) ? !1 : typeof t.type == "string" || Array.isArray(t.enum) || "const" in t ? (ye(o, n, r, {
    code: "type-mismatch",
    expected: typeof t.type == "string" ? t.type : "a literal value",
    actual: `component "${e.typeName}"`
  }), !0) : !1;
}
function vc(e) {
  return (e.anyOf ?? e.oneOf ?? [e]).map(mc);
}
function Gm(e, t) {
  const n = vc(e);
  return n.length > 0 && n.every((r) => r !== void 0 && t.cat?.has(r));
}
function Km(e, t, n, r, o) {
  if (typeof e != "object" || Array.isArray(e))
    return ye(o, n, r, {
      code: "type-mismatch",
      expected: "object",
      actual: fi(e)
    }), ve;
  const i = e;
  let s;
  const a = t.properties && typeof t.properties == "object" ? t.properties : Fm, c = Array.isArray(t.required) ? t.required : qm;
  let l = !1;
  if (!o.partial) for (const u of c) {
    const p = u in i;
    if (!p || i[u] == null) {
      const d = zr(a[u]);
      if (d !== void 0) {
        (s ??= { ...i })[u] = d;
        continue;
      }
      ye(o, n, `${r}/${u}`, { code: p ? "null-required" : "missing-required" }), l = !0;
    }
  }
  for (const u of Object.keys(a)) {
    if (!(u in i)) continue;
    const p = a[u];
    let d = Yn(i[u], p, n, `${r}/${u}`, o);
    if (d === ve && (d = hi(c.includes(u), zr(p)), d === ve)) {
      l = !0;
      continue;
    }
    d !== i[u] && (s ??= { ...i }, d === void 0 ? delete s[u] : s[u] = d);
  }
  return l ? ve : s ?? i;
}
function Qm(e, t, n, r, o) {
  if (!Array.isArray(e))
    return ye(o, n, r, {
      code: "type-mismatch",
      expected: "array",
      actual: fi(e)
    }), ve;
  const i = t.items;
  if (!i || typeof i != "object" || Array.isArray(i)) return e;
  let s;
  for (let a = 0; a < e.length; a++) {
    const c = Yn(e[a], i, n, `${r}/${a}`, o);
    c !== e[a] && !s && (s = e.slice(0, a)), s && c !== ve && s.push(c);
  }
  return s ?? e;
}
function Ym(e, t, n, r, o) {
  const i = bc(t);
  if (i.expectedType == null && i.enumValues == null || i.enumValues && o.partial) return !1;
  const s = Hm(e, i);
  return s ? (ye(o, n, r, {
    code: "type-mismatch",
    ...s
  }), !0) : !1;
}
function Yn(e, t, n, r, o) {
  if (!t || typeof t != "object" || Array.isArray(t)) return e;
  const i = t;
  if (e == null || Ye(e)) return e;
  if (W(e)) return Wm(e, i, n, r, o) ? ve : e;
  if (gc(i))
    return Gm(i, o) ? (ye(o, n, r, {
      code: "type-mismatch",
      expected: vc(i).join(" | "),
      actual: Array.isArray(e) ? "array" : typeof e == "object" ? "plain object" : typeof e
    }), ve) : e;
  const s = i.type;
  return s === "object" ? Km(e, i, n, r, o) : s === "array" ? Qm(e, i, n, r, o) : Ym(e, i, n, r, o) ? ve : e;
}
function fr(e) {
  if (e == null || typeof e != "object") return !1;
  if (Ye(e)) return !0;
  if (Array.isArray(e)) return e.some(fr);
  if (W(e)) return e.hasDynamicProps ?? Object.values(e.props).some(fr);
  const t = e;
  return Array.isArray(t.steps) ? !0 : Object.values(t).some(fr);
}
function wc(e, t) {
  return e.statementId === void 0 || e.statementId === t ? (e.statementId = t, e) : {
    ...e,
    statementId: t
  };
}
function $c(e, t, n) {
  if (t.visited.has(e) || !t.syms.has(e))
    return t.unres.push(e), n === "expr" ? {
      k: "Ph",
      n: e
    } : null;
  const r = t.syms.get(e);
  if (t.unreached?.delete(e), r.k === "Comp" && Qn(r.name)) return {
    k: "RuntimeRef",
    n: e,
    refType: r.name === Je.Mutation ? "mutation" : "query"
  };
  const o = `${n}:${e}`, i = t.memo ??= /* @__PURE__ */ new Map();
  if (i.has(o)) return i.get(o);
  t.visited.add(e);
  try {
    return hr(t, e, () => {
      const s = t.unres.length;
      let a = n === "value" ? Vt(r, t) : Fn(r, t);
      return n === "value" && W(a) && (a = wc(a, e)), t.unres.length === s && i.set(o, a), a;
    });
  } finally {
    t.visited.delete(e);
  }
}
function hr(e, t, n) {
  const r = e.currentStatementId;
  e.currentStatementId = t;
  try {
    return n();
  } finally {
    e.currentStatementId = r;
  }
}
function Rr(e, t) {
  return Kn(t.cat).has(e) || Qn(e);
}
function mi(e, t) {
  const n = {};
  for (let r = 0; r < t.length && r < e.length; r++) n[t[r].name] = e[r];
  return n;
}
function Xm(e, t, n, r) {
  const { params: o } = n;
  t.length > o.length && ye(r, e, "", {
    code: "excess-args",
    declared: o.length,
    got: t.length
  });
  const i = mi(t, o);
  let s = !1;
  const a = r.errors.length;
  for (const c of o) {
    const l = i[c.name], u = l ? So(l) : { v: void 0 };
    if (!u) continue;
    if (u.v == null) {
      if (!c.required || c.defaultValue !== void 0) continue;
      ye(r, e, `/${c.name}`, {
        code: l ? "null-required" : "missing-required",
        signature: yc(e, o)
      }), s = !0;
      continue;
    }
    let p = Yn(u.v, c.schema, e, `/${c.name}`, r);
    p === ve && (p = hi(c.required, c.defaultValue)), p === ve ? s = !0 : p === void 0 ? delete i[c.name] : p !== u.v && (i[c.name] = Tr(p));
  }
  return n.kind === "action" && r.errors.length > a && (s = !0), s ? null : i;
}
function _c(e, t, n) {
  const r = e.args.map(n), o = Kn(t.cat).get(e.name);
  if (!o || o.lazy) return {
    ...e,
    args: r
  };
  const i = o.builtin ? mi(r, o.params) : Xm(e.name, r, o, t);
  return i ? {
    ...e,
    args: r,
    mappedProps: i
  } : o.kind === "action" ? {
    k: "Comp",
    name: "Action",
    args: [{
      k: "Arr",
      els: []
    }]
  } : { k: "Null" };
}
function xc(e, t, n) {
  const r = Kn(t.cat).get(e.name);
  if (r?.kind !== "function" || !r.lazy || e.args.length < 3) return null;
  const o = e.args[1], i = o.k === "Ref" ? o.n : o.k === "Str" ? o.v : null;
  if (!i) return null;
  const s = new Set(n);
  s.add(i);
  const a = e.args.map((c, l) => l === 1 ? c : _e(c, t, s));
  return {
    ...e,
    args: a
  };
}
function _e(e, t, n) {
  switch (e.k) {
    case "Ref":
      return n.has(e.n) ? e : $c(e.n, t, "expr");
    case "Ph":
      return e;
    case "Comp": {
      if (e.fn && !Rr(e.name, t))
        return ye(t, e.name, "", { code: "unknown-function" }), { k: "Null" };
      const r = xc(e, t, n);
      if (r) return r;
      if (Rr(e.name, t)) return _c(e, t, (s) => _e(s, t, n));
      const o = e.args.map((s) => _e(s, t, n)), i = t.cat?.get(e.name);
      if (i) {
        const s = {};
        for (let a = 0; a < i.params.length && a < o.length; a++) s[i.params[a].name] = o[a];
        return {
          ...e,
          args: o,
          mappedProps: s
        };
      }
      return ye(t, e.name, "", {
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
        els: e.els.map((r) => _e(r, t, n))
      };
    case "Obj":
      return {
        ...e,
        entries: e.entries.map(([r, o]) => [r, _e(o, t, n)])
      };
    case "BinOp":
      return {
        ...e,
        left: _e(e.left, t, n),
        right: _e(e.right, t, n)
      };
    case "UnaryOp":
      return {
        ...e,
        operand: _e(e.operand, t, n)
      };
    case "Ternary":
      return {
        ...e,
        cond: _e(e.cond, t, n),
        then: _e(e.then, t, n),
        else: _e(e.else, t, n)
      };
    case "Member":
      return {
        ...e,
        obj: _e(e.obj, t, n)
      };
    case "Index":
      return {
        ...e,
        obj: _e(e.obj, t, n),
        index: _e(e.index, t, n)
      };
    case "Assign":
      return {
        ...e,
        value: _e(e.value, t, n)
      };
    default:
      return e;
  }
}
function Fn(e, t) {
  return _e(e, t, /* @__PURE__ */ new Set());
}
function Vt(e, t) {
  switch (e.k) {
    case "Ref":
      return $c(e.n, t, "value");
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
        const o = Vt(r, t);
        o === null && (r.k === "Comp" || r.k === "Ref") || n.push(o);
      }
      return n;
    }
    case "Obj": {
      const n = {};
      for (const [r, o] of e.entries) n[r] = Vt(o, t);
      return n;
    }
    case "Comp": {
      const { name: n, args: r } = e;
      if (e.fn && !Rr(n, t))
        return ye(t, n, "", { code: "unknown-function" }), null;
      if (Qn(n))
        return ye(t, n, "", { code: "inline-reserved" }), null;
      if (Rr(n, t)) {
        const a = xc(e, t, /* @__PURE__ */ new Set());
        return a || _c(e, t, (c) => Fn(c, t));
      }
      const o = t.cat?.get(n), i = {};
      if (o) {
        let a = !1;
        for (let l = 0; l < o.params.length && l < r.length; l++) {
          const u = o.params[l], p = Vt(r[l], t);
          if (i[u.name] = p, u.schema === void 0) continue;
          let d = Yn(p, u.schema, n, `/${u.name}`, t);
          d === ve && (d = hi(u.required, u.defaultValue), d === ve ? a = !0 : d === void 0 && delete i[u.name]), d !== ve && d !== void 0 && (i[u.name] = d);
        }
        r.length > o.params.length && ye(t, n, "", {
          code: "excess-args",
          declared: o.params.length,
          got: r.length
        });
        const c = o.params.filter((l) => l.required && (!(l.name in i) || i[l.name] === null));
        if (c.length) {
          const l = c.filter((u) => u.defaultValue !== void 0 ? (i[u.name] = u.defaultValue, !1) : !0);
          if (l.length) {
            for (const u of l) ye(t, n, `/${u.name}`, {
              code: u.name in i ? "null-required" : "missing-required",
              signature: yc(n, o.params)
            });
            return null;
          }
        }
        if (a) return null;
      } else
        return ye(t, n, "", {
          code: "unknown-component",
          available: t.cat && [...t.cat.keys()]
        }), null;
      const s = Object.values(i).some((a) => fr(a));
      return {
        type: "element",
        typeName: n,
        props: i,
        partial: t.partial,
        hasDynamicProps: s,
        ...e.componentId ? { componentId: e.componentId } : {}
      };
    }
    default:
      return Bm(e) ? Fn(e, t) : e;
  }
}
function kc(e, t, n, r, o) {
  const i = eg(e, t, n, r, o);
  return bi(i) ? Ic(i) : i;
}
function eg(e, t, n, r, o) {
  if (e == null || typeof e != "object") return e;
  if (Eo(e)) return r && kt(r) ? e : t.getState(e.target) ?? null;
  if (Ye(e)) {
    if (e.k === "StateRef" && r && kt(r)) return {
      __reactive: "assign",
      target: e.n,
      expr: {
        k: "StateRef",
        n: "$value"
      }
    };
    const a = G(e, t, n);
    return W(a) ? o.recurseElement(a) : Array.isArray(a) ? a.map((c) => W(c) ? o.recurseElement(c) : c) : Eo(a) && !(r && kt(r)) ? t.getState(a.target) ?? null : a;
  }
  if (typeof e == "string" && r && kt(r)) return e;
  if (Array.isArray(e)) return e.map((a) => o.recurse(a, r));
  if (W(e)) return o.recurseElement(e);
  if (bi(e)) return e;
  const i = e;
  let s = !1;
  for (const a of Object.values(i)) if (typeof a == "object" && a !== null) {
    s = !0;
    break;
  }
  if (s) {
    const a = {};
    for (const [c, l] of Object.entries(i)) a[c] = o.recurse(l, r);
    return a;
  }
  return e;
}
function Eo(e) {
  return typeof e == "object" && e !== null && e.__reactive === "assign";
}
function G(e, t, n) {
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
      return e.els.map((r) => G(r, t));
    case "Obj":
      return Object.fromEntries(e.entries.map(([r, o]) => [r, G(o, t)]));
    case "Comp": {
      const r = cc[e.name];
      if (r)
        return r.lazy ? sg(e.name, e.args, t, n) : r.fn(gi(e, t));
      if (hm(e.name)) return rg(e, t);
      const o = t.functions;
      if (o && Object.prototype.hasOwnProperty.call(o, e.name)) return tg(e.name, o[e.name], e, t);
      const i = t.actions;
      if (i && Object.prototype.hasOwnProperty.call(i, e.name)) {
        const s = i[e.name], a = Ec(e, t, s.params);
        if (Ac(a, s.params)) return { steps: [] };
        const c = Ao(a, s.params, e.name, "", t, !0);
        if (c === ve) return { steps: [] };
        const l = {
          type: "custom_action",
          name: e.name,
          params: c
        };
        return Cc.add(l), { steps: [l] };
      }
      if (e.mappedProps) {
        const s = n?.library.components[e.name], a = {};
        for (const [l, u] of Object.entries(e.mappedProps)) {
          const p = s?.props?.shape?.[l];
          u.k === "StateRef" && p && kt(p) ? a[l] = {
            __reactive: "assign",
            target: u.n,
            expr: {
              k: "StateRef",
              n: "$value"
            }
          } : u.k === "StateRef" ? a[l] = n ? t.getState(u.n) : u : a[l] = G(u, t, n);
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
          for (const [l, u] of Object.entries(a)) W(u) ? a[l] = jr(u, t, n) : Array.isArray(u) && (a[l] = u.map((p) => W(p) ? jr(p, t, n) : p));
        return c;
      }
      return console.warn(`[openui] Unexpected unmapped Comp node: ${e.name}`), null;
    }
    case "BinOp": {
      if (e.op === "&&") {
        const i = G(e.left, t);
        return i && G(e.right, t);
      }
      if (e.op === "||") {
        const i = G(e.left, t);
        return i || G(e.right, t);
      }
      const r = G(e.left, t), o = G(e.right, t);
      switch (e.op) {
        case "+":
          return typeof r == "string" || typeof o == "string" ? String(r ?? "") + String(o ?? "") : J(r) + J(o);
        case "-":
          return J(r) - J(o);
        case "*":
          return J(r) * J(o);
        case "/":
          return J(o) === 0 ? 0 : J(r) / J(o);
        case "%":
          return J(o) === 0 ? 0 : J(r) % J(o);
        case "==":
          return r == o;
        case "!=":
          return r != o;
        case ">":
          return J(r) > J(o);
        case "<":
          return J(r) < J(o);
        case ">=":
          return J(r) >= J(o);
        case "<=":
          return J(r) <= J(o);
        default:
          return null;
      }
    }
    case "UnaryOp":
      return e.op === "!" ? !G(e.operand, t) : e.op === "-" ? -J(G(e.operand, t)) : null;
    case "Ternary":
      return G(e.cond, t) ? G(e.then, t) : G(e.else, t);
    case "Member": {
      const r = G(e.obj, t);
      return r == null ? null : Array.isArray(r) ? e.field === "length" ? r.length : r.map((o) => o?.[e.field] ?? null) : r[e.field];
    }
    case "Index": {
      const r = G(e.obj, t), o = G(e.index, t);
      return r == null || o == null ? null : Array.isArray(r) ? r[J(o)] : r[String(o)];
    }
    case "Assign":
      return {
        __reactive: "assign",
        target: e.target,
        expr: e.value
      };
  }
}
function jr(e, t, n) {
  if (e.hasDynamicProps === !1) return e;
  const r = n.library.components[e.typeName], o = {};
  for (const [i, s] of Object.entries(e.props)) {
    const a = r?.props?.shape?.[i];
    o[i] = Sc(s, t, n, a);
  }
  return {
    ...e,
    props: o
  };
}
function Sc(e, t, n, r) {
  return kc(e, t, n, r, {
    recurseElement: (o) => jr(o, t, n),
    recurse: (o, i) => Sc(o, t, n, i)
  });
}
function gi(e, t, n = Yt.get(e.name)?.params ?? []) {
  const r = e.mappedProps ?? mi(e.args, n), o = {};
  for (const i in r) o[i] = G(r[i], t);
  return o;
}
function Ec(e, t, n) {
  const r = gi(e, t, Object.keys(n.properties ?? {}).map((o) => ({
    name: o,
    required: !1
  })));
  for (const o in r) r[o] === null && !n.required?.includes(o) && delete r[o];
  return r;
}
function Ao(e, t, n, r, o, i = !1) {
  const s = {
    errors: [],
    partial: !1
  }, a = Yn(e, t, n, r, s);
  for (const c of s.errors) o.reportError?.(`@${n}: ${c.message}`);
  return i && s.errors.length > 0 ? ve : a;
}
function Ac(e, t) {
  return !!t.required?.some((n) => e[n] == null && zr(t.properties?.[n]) === void 0);
}
function tg(e, t, n, r) {
  const o = Ec(n, r, t.params);
  if (Ac(o, t.params)) return null;
  const i = Ao(o, t.params, e, "", r);
  if (i === ve) return null;
  let s;
  try {
    s = t.fn(i);
  } catch (c) {
    return r.reportError?.(`@${e} threw: ${c instanceof Error ? c.message : String(c)}`), null;
  }
  if (!t.returns) return s;
  const a = Ao(s, t.returns, e, "/returns", r);
  return a === ve ? null : a ?? null;
}
function bi(e) {
  return typeof e == "object" && e !== null && Array.isArray(e.steps);
}
function ng(e) {
  return Ic({ steps: e.flatMap((t) => bi(t) ? t.steps : t != null && typeof t == "object" && "type" in t ? [t] : []) });
}
const Cc = /* @__PURE__ */ new WeakSet();
function Ic(e) {
  const t = (n) => n?.type !== "custom_action" || Cc.has(n);
  return e.steps.every(t) ? e : {
    ...e,
    steps: e.steps.filter(t)
  };
}
function rg(e, t) {
  const { name: n, args: r } = e;
  if (n === "Action") {
    const s = r.length > 0 ? G(r[0], t) : [];
    return ng(Array.isArray(s) ? s : []);
  }
  const o = dc[n], i = o.step ? o.step(gi(e, t)) : og(n, r);
  return { steps: i ? [i] : [] };
}
function og(e, t) {
  switch (e) {
    case "Run": {
      const n = t[0];
      return n?.k !== "RuntimeRef" ? null : {
        type: Ke.Run,
        statementId: n.n,
        refType: n.refType
      };
    }
    case "Set":
      return t.length < 2 || t[0].k !== "StateRef" ? null : {
        type: Ke.Set,
        target: t[0].n,
        valueAST: t[1]
      };
    case "Reset": {
      const n = t.filter((r) => r.k === "StateRef").map((r) => r.n);
      return n.length === 0 ? null : {
        type: Ke.Reset,
        targets: n
      };
    }
    default:
      return null;
  }
}
function Ie(e, t, n) {
  switch (e.k) {
    case "Ref":
      return e.n === t ? Tr(n) : e;
    case "Member":
      if (Ye(e.obj)) {
        const r = Ie(e.obj, t, n);
        if (r.k === "Obj") {
          const o = r.entries.find(([i]) => i === e.field);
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
        obj: Ye(e.obj) ? Ie(e.obj, t, n) : e.obj,
        index: Ye(e.index) ? Ie(e.index, t, n) : e.index
      };
    case "BinOp":
      return {
        ...e,
        left: Ie(e.left, t, n),
        right: Ie(e.right, t, n)
      };
    case "UnaryOp":
      return {
        ...e,
        operand: Ie(e.operand, t, n)
      };
    case "Ternary":
      return {
        ...e,
        cond: Ie(e.cond, t, n),
        then: Ie(e.then, t, n),
        else: Ie(e.else, t, n)
      };
    case "Arr":
      return {
        ...e,
        els: e.els.map((r) => Ie(r, t, n))
      };
    case "Obj":
      return {
        ...e,
        entries: e.entries.map(([r, o]) => [r, Ie(o, t, n)])
      };
    case "Comp": {
      const r = (i) => Ie(i, t, n), o = {
        ...e,
        args: e.args.map(r)
      };
      return e.mappedProps && (o.mappedProps = ig(e.mappedProps, r)), o;
    }
    case "Assign":
      return {
        ...e,
        value: Ie(e.value, t, n)
      };
    default:
      return e;
  }
}
function ig(e, t) {
  const n = {};
  for (const r in e) n[r] = t(e[r]);
  return n;
}
function sg(e, t, n, r) {
  if (e === "Each") {
    if (t.length < 3) return [];
    const o = G(t[0], n);
    if (!Array.isArray(o)) return [];
    const i = t[1].k === "Ref" ? t[1].n : t[1].k === "Str" ? t[1].v : null;
    if (!i) return [];
    const s = t[2];
    return o.map((a, c) => {
      const l = Ie(s, i, a), u = {
        ...n,
        resolveRef: (d) => d === i ? a : n.resolveRef(d)
      }, p = G(l, u, r);
      return r && W(p) ? jr(p, u, r) : p;
    });
  }
  return null;
}
const ag = 1, xs = 2, ks = 3, lo = 4, Tn = 5, uo = 6, ar = 7, Ss = 8, cg = 9;
function Nr(e) {
  let t = 0;
  const n = () => e[t] ?? { t: 13 }, r = () => {
    const d = n();
    return t++, d;
  }, o = (d) => {
    n().t === d && t++;
  };
  function i(d) {
    switch (d.t) {
      case 34:
        return ag;
      case 32:
        return xs;
      case 31:
        return ks;
      case 25:
      case 26:
        return lo;
      case 27:
      case 28:
      case 29:
      case 30:
        return Tn;
      case 20:
      case 21:
        return uo;
      case 22:
      case 23:
      case 24:
        return ar;
      case 19:
      case 3:
        return cg;
      default:
        return 0;
    }
  }
  function s(d = 0) {
    let f = a();
    for (; i(n()) > d; ) f = c(f);
    return f;
  }
  function a() {
    const d = n();
    if (d.t === 14)
      return r(), {
        k: "Str",
        v: d.v
      };
    if (d.t === 15)
      return r(), {
        k: "Num",
        v: d.v
      };
    if (d.t === 10)
      return r(), {
        k: "Bool",
        v: !0
      };
    if (d.t === 11)
      return r(), {
        k: "Bool",
        v: !1
      };
    if (d.t === 12)
      return r(), { k: "Null" };
    if (d.t === 3) return u();
    if (d.t === 5) return p();
    if (d.t === 18) {
      const f = d.v;
      return r(), n().t === 9 ? (r(), {
        k: "Assign",
        target: f,
        value: s(0)
      }) : {
        k: "StateRef",
        n: f
      };
    }
    if (d.t === 17) {
      const f = d.v;
      return e[t + 1]?.t === 1 && (!Or(f) || f === "Action") ? l() : (r(), {
        k: "Ref",
        n: f
      });
    }
    if (d.t === 35) {
      if (e[t + 1]?.t === 1) {
        const f = l();
        return f.k === "Comp" && !Or(f.name) && (f.fn = !0), f;
      }
      return r(), {
        k: "Ref",
        n: d.v
      };
    }
    if (d.t === 16)
      return r(), {
        k: "Ref",
        n: d.v
      };
    if (d.t === 33)
      return r(), {
        k: "UnaryOp",
        op: "!",
        operand: s(Ss)
      };
    if (d.t === 21)
      return r(), {
        k: "UnaryOp",
        op: "-",
        operand: s(Ss)
      };
    if (d.t === 1) {
      r();
      const f = s(0);
      return o(2), f;
    }
    return r(), { k: "Null" };
  }
  function c(d) {
    const f = n();
    if (f.t === 20)
      return r(), {
        k: "BinOp",
        op: "+",
        left: d,
        right: s(uo)
      };
    if (f.t === 21)
      return r(), {
        k: "BinOp",
        op: "-",
        left: d,
        right: s(uo)
      };
    if (f.t === 22)
      return r(), {
        k: "BinOp",
        op: "*",
        left: d,
        right: s(ar)
      };
    if (f.t === 23)
      return r(), {
        k: "BinOp",
        op: "/",
        left: d,
        right: s(ar)
      };
    if (f.t === 24)
      return r(), {
        k: "BinOp",
        op: "%",
        left: d,
        right: s(ar)
      };
    if (f.t === 25)
      return r(), {
        k: "BinOp",
        op: "==",
        left: d,
        right: s(lo)
      };
    if (f.t === 26)
      return r(), {
        k: "BinOp",
        op: "!=",
        left: d,
        right: s(lo)
      };
    if (f.t === 27)
      return r(), {
        k: "BinOp",
        op: ">",
        left: d,
        right: s(Tn)
      };
    if (f.t === 28)
      return r(), {
        k: "BinOp",
        op: "<",
        left: d,
        right: s(Tn)
      };
    if (f.t === 29)
      return r(), {
        k: "BinOp",
        op: ">=",
        left: d,
        right: s(Tn)
      };
    if (f.t === 30)
      return r(), {
        k: "BinOp",
        op: "<=",
        left: d,
        right: s(Tn)
      };
    if (f.t === 31)
      return r(), {
        k: "BinOp",
        op: "&&",
        left: d,
        right: s(ks)
      };
    if (f.t === 32)
      return r(), {
        k: "BinOp",
        op: "||",
        left: d,
        right: s(xs)
      };
    if (f.t === 34) {
      r();
      const h = s(0);
      return o(8), {
        k: "Ternary",
        cond: d,
        then: h,
        else: s(0)
      };
    }
    if (f.t === 19) {
      r();
      const h = n();
      return {
        k: "Member",
        obj: d,
        field: h.t === 16 || h.t === 17 || h.t === 14 || h.t === 15 ? (r(), String(h.v)) : h.t === 18 ? (r(), h.v.replace(/^\$/, "")) : (r(), "?")
      };
    }
    if (f.t === 3) {
      r();
      const h = s(0);
      return o(4), {
        k: "Index",
        obj: d,
        index: h
      };
    }
    return d;
  }
  function l() {
    const d = n().v;
    r(), o(1);
    const f = [];
    for (; n().t !== 2 && n().t !== 13; )
      f.push(s(0)), n().t === 7 && r();
    return o(2), {
      k: "Comp",
      name: d,
      args: f
    };
  }
  function u() {
    r();
    const d = [];
    for (; n().t !== 4 && n().t !== 13; )
      d.push(s(0)), n().t === 7 && r();
    return o(4), {
      k: "Arr",
      els: d
    };
  }
  function p() {
    r();
    const d = [];
    for (; n().t !== 6 && n().t !== 13; ) {
      const f = n(), h = f.t === 16 || f.t === 14 || f.t === 17 || f.t === 15 ? (r(), String(f.v)) : f.t === 18 ? (r(), f.v.replace(/^\$/, "")) : (r(), "?");
      o(8), d.push([h, s(0)]), n().t === 7 && r();
    }
    return o(6), {
      k: "Obj",
      entries: d
    };
  }
  return s(0);
}
function Mr(e) {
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
      const l = e.slice(a, n);
      try {
        const u = c ? l : l + '"';
        t.push({
          t: 14,
          v: JSON.parse(u)
        });
      } catch {
        const u = l.replace(/^"|"$/g, "");
        t.push({
          t: 14,
          v: u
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
    const i = o >= "0" && o <= "9", s = o === "-" && n + 1 < r && e[n + 1] >= "0" && e[n + 1] <= "9";
    if (i || s) {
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
      const l = o >= "A" && o <= "Z" ? 17 : 16;
      t.push({
        t: l,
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
function Oc(e) {
  const t = [];
  let n = !1, r = !1;
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    if (r) {
      r = !1;
      continue;
    }
    if (s === "\\" && n) {
      r = !0;
      continue;
    }
    if (n) {
      s === n && (n = !1);
      continue;
    }
    if (s === '"' || s === "'") {
      n = s;
      continue;
    }
    s === "(" || s === "[" || s === "{" ? t.push(s) : (s === ")" && t[t.length - 1] === "(" || s === "]" && t[t.length - 1] === "[" || s === "}" && t[t.length - 1] === "{") && t.pop();
  }
  if (!(n || t.length > 0)) return {
    text: e,
    wasIncomplete: !1
  };
  let o = e;
  n && (r && (o += "\\"), o += n);
  for (let i = t.length - 1; i >= 0; i--) o += t[i] === "(" ? ")" : t[i] === "[" ? "]" : "}";
  return {
    text: o,
    wasIncomplete: !0
  };
}
function Pr(e) {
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
    const o = r.v, i = r.t;
    if (n++, n >= e.length || e[n].t !== 9) {
      for (; n < e.length && e[n].t !== 0 && e[n].t !== 13; ) n++;
      continue;
    }
    n++;
    const s = [];
    let a = 0, c = 0;
    for (; n < e.length && e[n].t !== 13; ) {
      const l = e[n].t;
      if (l === 0 && a <= 0 && c <= 0) {
        let u = n + 1;
        for (; u < e.length && e[u].t === 0; ) u++;
        const p = u < e.length ? e[u].t : 13;
        if (p === 34 || p === 8 && c > 0) {
          n++;
          continue;
        }
        break;
      }
      if (l === 0) {
        n++;
        continue;
      }
      l === 1 || l === 3 || l === 5 ? a++ : (l === 2 || l === 4 || l === 6) && a > 0 ? a-- : l === 34 && a === 0 ? c++ : l === 8 && a === 0 && c > 0 && c--, s.push(e[n++]);
    }
    s.length && t.push({
      id: o,
      idTokenType: i,
      tokens: s,
      start: r.start,
      end: e[n]?.start
    });
  }
  return t;
}
function Lr(e = !0) {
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
function Es(e) {
  if (!Ye(e)) return [];
  const t = /* @__PURE__ */ new Set();
  return Qe(e, (n) => {
    n.k === "StateRef" && t.add(n.n);
  }), [...t];
}
function lg(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    n && Qe(n, (r) => {
      r.k === "RuntimeRef" && r.refType === "query" && t.add(r.n);
    });
  return [...t];
}
function ug(e) {
  const t = new Map(e.map((a, c) => [a.statementId, c])), n = new Map(e.map((a) => [a.statementId, a.waitFor ?? []])), r = /* @__PURE__ */ new Set(), o = [], i = [], s = (a) => {
    o.push(a);
    for (const c of n.get(a)) {
      const l = o.indexOf(c);
      l >= 0 ? i.push(o.slice(l).sort((u, p) => t.get(u) - t.get(p))) : n.has(c) && !r.has(c) && s(c);
    }
    o.pop(), r.add(a);
  };
  for (const a of e) r.has(a.statementId) || s(a.statementId);
  return i;
}
function Co(e, t) {
  return Ye(e) ? pg(e) ? G(e, {
    getState: (n) => t[n] ?? null,
    resolveRef: () => null
  }) : null : Array.isArray(e) ? e.map((n) => Co(n, t)) : e && typeof e == "object" && !W(e) ? Object.fromEntries(Object.entries(e).map(([n, r]) => [n, Co(r, t)])) : e;
}
function pg(e) {
  let t = !0;
  return Qe(e, (n) => {
    n.k === "Comp" && Yt.get(n.name)?.kind !== "function" && (t = !1);
  }), t;
}
function Io(e, t) {
  return t.k === "Comp" && t.name === Je.Query ? {
    kind: "query",
    id: e.id,
    call: {
      callee: Je.Query,
      args: t.args
    },
    expr: t
  } : t.k === "Comp" && t.name === Je.Mutation ? {
    kind: "mutation",
    id: e.id,
    call: {
      callee: Je.Mutation,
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
function dg(e, t, n) {
  const r = {}, o = [], i = [];
  for (const s of e) switch (s.kind) {
    case "state":
      r[s.id] = Co(Vt(s.init, t), r);
      break;
    case "query": {
      const a = hr(t, s.id, () => s.call.args.map((u) => Fn(u, t))), c = Es(a[1]), l = lg([a[0], a[1]]);
      o.push({
        statementId: s.id,
        toolAST: a[0] ?? null,
        argsAST: a[1] ?? null,
        defaultsAST: a[2] ?? null,
        refreshAST: a[3] ?? null,
        deps: c.length > 0 ? c : void 0,
        waitFor: l.length > 0 ? l : void 0,
        complete: !0
      });
      break;
    }
    case "mutation": {
      const a = hr(t, s.id, () => s.call.args.map((c) => Fn(c, t)));
      i.push({
        statementId: s.id,
        toolAST: a[0] ?? null,
        argsAST: a[1] ?? null
      });
      break;
    }
  }
  for (const s of ug(o)) hr(t, s[0], () => ye(t, "Query", "", {
    code: "query-cycle",
    cycle: s
  }));
  for (const s of e) {
    const a = s.kind === "state" ? [s.init] : s.kind === "value" ? [s.expr] : s.kind === "query" || s.kind === "mutation" ? s.call.args : [];
    for (const c of a) for (const l of Es(c))
      l === n?.name && n.stmts.has(s) || l in r || (r[l] = null);
  }
  return {
    stateDeclarations: r,
    queryStatements: o,
    mutationStatements: i
  };
}
const As = "root";
function Xr(e) {
  return e?.k === "Comp" && !e.fn && !Or(e.name) && !Qn(e.name);
}
function fg(e, t) {
  if (e.has(As)) return {
    id: As,
    fallback: !1
  };
  for (const n of e.values()) if (n.kind === "value" && Xr(n.expr) && n.expr.name === t) return {
    id: n.id,
    fallback: !0
  };
  return null;
}
function hg(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (; e?.k === "Ref" && !n.has(e.n); )
    n.add(e.n), e = t.get(e.n);
  return Xr(e);
}
function mg(e) {
  let t = !1;
  return Qe(e, (n) => {
    Xr(n) && (t = !0);
  }), t;
}
const Cs = /* @__PURE__ */ new WeakSet(), Tc = /* @__PURE__ */ new WeakMap();
function mr(e, t, n, r, o, i, s) {
  const a = fg(e, i), c = /* @__PURE__ */ new Map();
  for (const [S, A] of e) {
    const E = A.kind === "state" ? A.init : A.expr;
    if (c.set(S, E), !Cs.has(E)) {
      Cs.add(E);
      let F = 0;
      Qe(E, (H) => {
        Xr(H) && (H.componentId = H === E ? S : `${S}.${F++}`);
      });
    }
  }
  const l = [], u = [], p = /* @__PURE__ */ new Set();
  for (const [S, A] of e)
    S !== a?.id && (A.kind === "state" || A.kind === "query" || A.kind === "mutation" || p.add(S));
  const d = {
    syms: c,
    cat: o,
    errors: u,
    unres: l,
    visited: /* @__PURE__ */ new Set(),
    partial: n,
    currentStatementId: a?.id,
    unreached: p
  };
  let f = null, h;
  if (a) {
    const S = Vt(c.get(a.id), d);
    W(S) ? f = wc(S, a.id) : Ye(S) && mg(S) && (h = S);
  }
  const { stateDeclarations: y, queryStatements: v, mutationStatements: g } = dg(t, d, s);
  d.currentStatementId = a?.id;
  const k = i ?? "";
  a ? !f && !h && !hg(c.get(a.id), c) ? ye(d, k, "", {
    code: "no-root",
    reason: "not-component"
  }) : a.fallback && ye(d, k, "", {
    code: "no-root",
    reason: f ? "fallback" : "missing"
  }) : ye(d, k, "", {
    code: "no-root",
    reason: "missing"
  });
  const $ = a ? [...p] : [], _ = {
    root: f,
    ...h ? { rootExpression: h } : {},
    meta: {
      incomplete: n,
      unresolved: l,
      orphaned: $,
      statementCount: r,
      errors: u
    },
    stateDeclarations: y,
    queryStatements: v,
    mutationStatements: g
  };
  return Tc.set(_, {
    statements: c,
    cat: o
  }), _;
}
const Dr = /^\s*\$?[A-Za-z_]\w*\s*=(?!=)/, gg = /^[ \t]*```[ \t]*([\w.+-]*)[ \t]*(.*?)[ \t]*\r?$/;
function bg(e, t) {
  return Dr.test(t) ? t : e && /^=(?!=)/.test(t) ? e + " " + t : null;
}
function yg(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t.open ? r === "\\" ? n++ : r === '"' && (t.open = !1) : r === '"' ? t.open = !0 : r === "(" || r === "[" || r === "{" ? t.depth++ : (r === ")" || r === "]" || r === "}") && t.depth > 0 && t.depth--;
  }
}
function vg(e) {
  return Dr.test(e.replace(/^(\s*(\/\/|#)[^\n]*\n)+/, ""));
}
function zc(e) {
  if (!e.includes("```")) return e;
  const t = [], n = [];
  let r = null, o = !1;
  const i = {
    open: !1,
    depth: 0
  };
  for (const s of e.split(`
`)) {
    const a = i.open ? null : gg.exec(s);
    if (!a) {
      if (o) continue;
      (r ?? n).push(s), (i.open || i.depth > 0 || r !== null || Dr.test(s)) && yg(s, i);
      continue;
    }
    i.depth = 0;
    const [, c = "", l = ""] = a;
    if (r !== null) {
      o || t.push(r.join(`
`)), r = null, o = !1;
      continue;
    }
    if (l.includes("```")) continue;
    const u = bg(c, l);
    o = c.toLowerCase() === "openui-js", r = u === null ? [] : [u];
  }
  return r !== null && !o && t.push(r.join(`
`)), t.some(vg) ? t.join(`
`) : n.some((s) => Dr.test(s)) || t.every((s) => s.trim() === "") ? n.join(`
`) : t.join(`
`);
}
function wg(e) {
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
function Rc(e) {
  return wg(zc(e.trim())).trim();
}
function $g(e, t, n) {
  const r = Rc(e);
  if (!r) return Lr();
  const { text: o, wasIncomplete: i } = Oc(r), s = Pr(Mr(o));
  if (!s.length) return Lr(i);
  const a = /* @__PURE__ */ new Map();
  for (const c of s) {
    const l = Io(c, Nr(c.tokens));
    a.set(c.id, l);
  }
  return mr(a, [...a.values()], i, a.size, t, n);
}
function _g(e, t) {
  let n = "", r = "", o = 0;
  const i = /* @__PURE__ */ new Map();
  let s = 0;
  function a(d) {
    const f = d.trim();
    if (f)
      for (const h of Pr(Mr(f))) {
        const y = Io(h, Nr(h.tokens));
        i.set(h.id, y), s++;
      }
  }
  function c() {
    const d = Rc(n);
    d.startsWith(r.slice(0, o)) || (o = 0, i.clear(), s = 0), r = d;
  }
  function l() {
    let d = 0, f = 0, h = !1, y = !1, v = o;
    for (let g = o; g < r.length; g++) {
      const k = r[g];
      if (y) {
        y = !1;
        continue;
      }
      if (k === "\\" && h) {
        y = !0;
        continue;
      }
      if (h) {
        k === h && (h = !1);
        continue;
      }
      if (k === '"' || k === "'") {
        h = k;
        continue;
      }
      if (k === "(" || k === "[" || k === "{") d++;
      else if (k === ")" || k === "]" || k === "}") d = Math.max(0, d - 1);
      else if (k === "?" && d === 0) f++;
      else if (k === ":" && d === 0 && f > 0) f--;
      else if (k === `
` && d <= 0 && f <= 0) {
        let $ = g + 1;
        for (; $ < r.length && (r[$] === " " || r[$] === "	" || r[$] === "\r" || r[$] === `
`); ) $++;
        if ($ < r.length && (r[$] === "?" || r[$] === ":" && f > 0)) continue;
        const _ = r.slice(v, g).trim();
        _ && a(_), v = g + 1, o = g + 1;
      }
    }
    return v;
  }
  function u(d = !1) {
    c();
    const f = l(), h = r.slice(f).trim();
    if (!h)
      return s === 0 ? Lr() : mr(i, [...i.values()], !1, s, e, t);
    const { text: y, wasIncomplete: v } = Oc(h), g = Pr(Mr(y));
    if (!g.length)
      return s === 0 ? Lr(v) : mr(i, [...i.values()], v, s, e, t);
    const k = new Map(i), $ = /* @__PURE__ */ new Set();
    for (const A of g) {
      if (i.has(A.id) && v) continue;
      const E = Io(A, Nr(A.tokens));
      k.set(A.id, E), $.add(E);
    }
    const _ = d ? void 0 : /\$\w+$/.exec(n)?.[0], S = _ && h.endsWith(_) && !new RegExp(`\\${_}(?!\\w)`).test(h.slice(0, -_.length)) ? _ : void 0;
    return mr(k, [...k.values()], v, s + g.length, e, t, S ? {
      name: S,
      stmts: $
    } : void 0);
  }
  function p() {
    n = "", r = "", o = 0, i.clear(), s = 0;
  }
  return {
    push(d, f) {
      return n += d, u(f);
    },
    set(d, f) {
      (d.length < n.length || !d.startsWith(n)) && p();
      const h = d.slice(n.length);
      return h && (n += h), u(f);
    },
    getResult: u
  };
}
function Oo(e, t, n) {
  if (!e || typeof e != "object") return e;
  const { $ref: r, ...o } = e;
  if (typeof r == "string")
    return !t.has(r) || n?.has(r) ? e : {
      ...Oo(t.get(r), t, new Set(n).add(r)),
      ...o
    };
  const i = Array.isArray(e) ? [...e] : { ...e };
  let s = !1;
  for (const [a, c] of Object.entries(i))
    i[a] = Oo(c, t, n), s ||= i[a] !== c;
  return s ? i : e;
}
function po(e, t) {
  const n = e.properties ?? {}, r = e.required ?? [];
  return Object.keys(n).map((o) => {
    const i = t.size ? Oo(n[o], t) : n[o];
    return {
      name: o,
      required: r.includes(o),
      defaultValue: zr(i),
      schema: i
    };
  });
}
function yi(e) {
  const t = /* @__PURE__ */ new Map(), n = e.properties && new Set(Object.keys(e.properties)), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set([...Object.keys(ko), ...Object.keys(e.actions ?? {})]);
  for (const [i, s] of Object.entries(e.$defs ?? {}))
    /^__schema\d+$/.test(i) || (n ? !n.has(i) : o.has(i)) && r.set(`#/$defs/${i}`, s);
  for (const [i, s] of Object.entries(e.$defs ?? {}))
    (n ? !n.has(i) : r.has(`#/$defs/${i}`)) || t.set(i, { params: po(s, r) });
  t.callDefs = new Map(Yt);
  for (const [i, s] of Object.entries(e.functions ?? {})) t.callDefs.set(i, {
    kind: "function",
    params: po(s.params, r)
  });
  for (const [i, s] of Object.entries(e.actions ?? {})) t.callDefs.set(i, {
    kind: "action",
    params: po(s.params, r)
  });
  return t;
}
function xg(e, t) {
  const n = yi(e);
  return { parse(r) {
    const o = zm();
    try {
      const i = $g(r, n, t);
      return Rm(o, i), i;
    } catch (i) {
      throw jm(o), i;
    }
  } };
}
function kg(e, t) {
  return _g(yi(e), t);
}
function Sg(e, t) {
  if (!t?.properties) return;
  const n = new Set(t.required ?? []);
  return `Signature: ${e}(${Object.keys(t.properties).map((r) => n.has(r) ? `${r}*` : r).join(", ")}) — * marks required`;
}
function Eg(e, t, n) {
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
    return r.code === "unknown-component" && n.length ? o.hint = `Available components: ${n.join(", ")}` : r.code === "missing-required" || r.code === "null-required" ? o.hint = Sg(r.component, t.$defs?.[r.component]) : r.code === "inline-reserved" && (o.hint = `Declare as a top-level statement: myVar = ${r.component}(...)`), o;
  });
}
function To(e, t) {
  if (e.hasDynamicProps === !1) return e;
  const n = { library: t.library }, r = t.library.components[e.typeName], o = {};
  let i = "";
  const s = (c) => {
    t.errors?.push({
      source: "runtime",
      code: "runtime-error",
      component: e.typeName,
      statementId: e.statementId,
      message: `Evaluating prop "${i}" on ${e.typeName} failed: ${c}`,
      hint: `Check the expression used for prop "${i}"`
    });
  }, a = t.ctx.functions || t.ctx.actions ? {
    ...t,
    ctx: {
      ...t.ctx,
      reportError: s
    }
  } : t;
  for (const [c, l] of Object.entries(e.props)) {
    i = c;
    const u = r?.props?.shape?.[i];
    try {
      o[i] = Nc(l, a, n, u);
    } catch (p) {
      o[i] = l, s(p instanceof Error ? p.message : String(p));
    }
  }
  return {
    ...e,
    props: o
  };
}
function jc(e, t) {
  if (e.root) return To(e.root, t);
  if (!e.rootExpression) return null;
  const n = G(e.rootExpression, t.ctx, { library: t.library });
  return W(n) ? To(n, t) : (t.errors?.push({
    source: "runtime",
    code: "no-root",
    statementId: "root",
    message: "root does not evaluate to a component"
  }), null);
}
function Nc(e, t, n, r) {
  return kc(e, t.ctx, n, r, {
    recurseElement: (o) => To(o, t),
    recurse: (o, i) => Nc(o, t, n, i)
  });
}
var zo = class extends Error {
  toolErrorText;
  constructor(e) {
    super(`MCP tool error: ${e || "Unknown error"}`), this.name = "McpToolError", this.toolErrorText = e;
  }
};
function Ag(e) {
  if (e.isError) {
    const n = e.content?.filter((r) => r.type === "text").map((r) => r.text).join(`
`);
    throw new zo(n || "Unknown error");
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
var Ro = class extends Error {
  toolName;
  availableTools;
  constructor(e, t = []) {
    super(`[openui] No handler for tool "${e}". Available: ${t.join(", ") || "(none)"}`), this.name = "ToolNotFoundError", this.toolName = e, this.availableTools = t;
  }
};
function Is(e) {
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
function Cg(e, t, n) {
  const r = n != null ? "::" + Is(n) : "";
  return e + "::" + Is(t) + r;
}
function Ig(e, t, n) {
  const r = e.toolAST ? G(e.toolAST, t) : "", o = {};
  for (const i of e.deps ?? []) o[i] = t.getState(i);
  return Object.assign(o, n?.(r)), {
    statementId: e.statementId,
    toolName: r,
    args: e.argsAST ? G(e.argsAST, t) : null,
    defaults: e.defaultsAST ? G(e.defaultsAST, t) : null,
    refreshInterval: e.refreshAST ? G(e.refreshAST, t) : void 0,
    deps: Object.keys(o).length > 0 ? o : void 0,
    complete: e.complete,
    waitFor: e.waitFor
  };
}
function Og(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = {
    __openui_loading: [],
    __openui_refetching: [],
    __openui_errors: []
  }, s = JSON.stringify(i), a = !1, c = 0, l = [], u = null;
  const p = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  function f() {
    const I = {
      __openui_loading: [],
      __openui_refetching: [],
      __openui_errors: []
    };
    for (const [D, O] of t)
      I[D] = F(D), E(D) && (I.__openui_loading.push(D), O.everFetched && I.__openui_refetching.push(D)), O.error && I.__openui_errors.push(O.error);
    for (const [D, O] of n)
      I[D] = O.result, O.error && I.__openui_errors.push(O.error);
    try {
      const D = JSON.stringify(I);
      if (D === s) return !1;
      i = I, s = D;
    } catch {
      i = I, s = "";
    }
    return !0;
  }
  function h() {
    for (const I of [...o]) I();
  }
  async function y(I, D) {
    if (!e) return;
    const O = t.get(D);
    if (!O) return;
    const P = I, ne = O.toolName, T = O.args;
    let N = r.get(P);
    N ? N.inFlight = !0 : (N = {
      data: void 0,
      inFlight: !0
    }, r.set(P, N)), O.loading = !0, f(), h();
    try {
      const Z = await e.callTool(ne, T ?? {});
      if (a) return;
      const Q = t.get(D);
      if (!Q || Q.cacheKey !== P) {
        N.inFlight = !1;
        return;
      }
      N.data = Z ?? null, N.failed = !1, Q.everFetched = !0;
      for (const X of t.values()) X.cacheKey === P && (X.error = void 0);
      if (Q.prevCacheKey && Q.prevCacheKey !== P) {
        const X = Q.prevCacheKey;
        Q.prevCacheKey = void 0, v(X);
      }
    } catch (Z) {
      const Q = Z instanceof Ro ? {
        code: "tool-not-found",
        message: `Query tool "${ne}" not found`,
        hint: Z.availableTools.length ? `Available tools: ${Z.availableTools.join(", ")}` : void 0
      } : Z instanceof zo ? {
        code: "mcp-error",
        message: `Query "${ne}" returned an error: ${Z.toolErrorText}`
      } : {
        code: "tool-error",
        message: `Query "${ne}" failed: ${Z instanceof Error ? Z.message : String(Z)}`
      };
      for (const [X, Fe] of t)
        Fe.cacheKey === P && (Fe.error = {
          source: "query",
          statementId: X,
          component: "Query",
          toolName: ne,
          ...Q
        }, N.failed = !0);
      console.error(`Query "${ne}" failed:`, Z);
    } finally {
      N.inFlight = !1;
      const Z = t.get(D);
      Z && Z.cacheKey === P ? (Z.loading = !1, f() && h(), Z.needsRefetch && (Z.needsRefetch = !1, y(Z.cacheKey, D))) : f() && h(), $();
    }
  }
  function v(I) {
    for (const D of t.values()) if (D.cacheKey === I || D.prevCacheKey === I) return;
    r.delete(I);
  }
  function g(I) {
    const D = /* @__PURE__ */ new Map();
    for (const P of I.waitFor ?? []) D.set(P, A(P));
    const O = u(I);
    return d.set(I.statementId, D), p.set(I.statementId, O), O;
  }
  function k(I, D, O) {
    a || (l = I, u = (P) => Ig(P, D, O?.extraDeps), p.clear(), d.clear(), S(I.map(g)), $());
  }
  function $() {
    for (let I = 0; I <= l.length; I++) {
      if (a || !u) return;
      const D = new Set(l.filter((O) => O.waitFor?.some((P) => A(P) !== d.get(O.statementId)?.get(P))));
      if (D.size === 0) return;
      S(l.map((O) => D.has(O) ? g(O) : p.get(O.statementId)));
    }
  }
  function _(I) {
    l = [], u = null, p.clear(), d.clear(), S(I);
  }
  function S(I) {
    if (a) return;
    const D = new Set(I.map((O) => O.statementId));
    for (const [O, P] of t) D.has(O) || (P.timer && clearInterval(P.timer), t.delete(O), v(P.cacheKey), P.prevCacheKey && v(P.prevCacheKey));
    for (const O of I) {
      if (!O.complete) continue;
      const P = Cg(O.toolName, O.args, O.deps), ne = t.get(O.statementId);
      ne ? (ne.cacheKey !== P && (ne.prevCacheKey = ne.cacheKey), ne.toolName = O.toolName, ne.args = O.args, ne.defaults = O.defaults, ne.cacheKey = P) : t.set(O.statementId, {
        toolName: O.toolName,
        args: O.args,
        defaults: O.defaults,
        cacheKey: P,
        loading: !1,
        everFetched: !1,
        refreshInterval: 0,
        needsRefetch: !1
      });
      const T = t.get(O.statementId);
      if (T.waitFor = O.waitFor, T.waiting = O.waitFor?.some((X) => A(X) === void 0) ?? !1, T.waiting) continue;
      const N = r.get(P), Z = N && (N.data !== void 0 || N.failed);
      e && !Z && !N?.inFlight && y(P, O.statementId);
      const Q = O.refreshInterval ?? 0;
      Q !== T.refreshInterval && (T.timer && (clearInterval(T.timer), T.timer = void 0), Q > 0 && (T.timer = setInterval(() => {
        a || !e || T.waiting || r.get(T.cacheKey)?.inFlight || y(T.cacheKey, O.statementId);
      }, Q * 1e3)), T.refreshInterval = Q);
    }
    f() && h();
  }
  function A(I) {
    const D = t.get(I);
    if (!D) return;
    const O = r.get(D.cacheKey)?.data;
    return O !== void 0 || !D.prevCacheKey ? O : r.get(D.prevCacheKey)?.data;
  }
  function E(I, D = /* @__PURE__ */ new Set()) {
    const O = t.get(I);
    return !O || D.has(I) ? !1 : (D.add(I), O.loading || !!O.waiting && (O.waitFor ?? []).some((P) => E(P, D)));
  }
  function F(I) {
    const D = t.get(I);
    if (!D) return null;
    const O = A(I);
    return O !== void 0 ? O : D.defaults;
  }
  function H(I) {
    const D = t.get(I);
    return D ? {
      toolName: D.toolName,
      args: D.args
    } : null;
  }
  function Re(I) {
    return E(I);
  }
  function je() {
    for (const I of t.values()) if (I.loading) return !0;
    return !1;
  }
  function ke(I) {
    if (a || !e) return;
    const D = I?.length ? I.filter((O) => t.has(O)) : [...t.keys()];
    for (const O of D) {
      const P = t.get(O);
      !P || P.waiting || (r.get(P.cacheKey)?.inFlight ? P.needsRefetch = !0 : y(P.cacheKey, O));
    }
  }
  function Ne(I) {
    const D = new Set(I.map((O) => O.statementId));
    for (const O of n.keys()) D.has(O) || n.delete(O);
    for (const O of I) {
      const P = n.get(O.statementId);
      P ? P.toolName !== O.toolName && (P.toolName = O.toolName, P.result = {
        status: "idle",
        data: null,
        error: null
      }, P.error = void 0) : n.set(O.statementId, {
        toolName: O.toolName,
        result: { status: "idle" }
      });
    }
    f() && h();
  }
  async function K(I, D, O) {
    if (a || !e) return !1;
    const P = n.get(I);
    if (!P || P.result.status === "loading") return !1;
    const ne = c;
    P.result = { status: "loading" }, f(), h();
    let T = !1;
    try {
      const N = await e.callTool(P.toolName, D);
      if (a || ne !== c) return !1;
      P.result = {
        status: "success",
        data: N
      }, P.error = void 0, T = !0;
    } catch (N) {
      if (a || ne !== c) return !1;
      const Z = N instanceof Error ? N.message : String(N);
      P.result = {
        status: "error",
        error: Z
      }, N instanceof Ro ? P.error = {
        source: "mutation",
        code: "tool-not-found",
        message: `Mutation tool "${P.toolName}" not found`,
        statementId: I,
        component: "Mutation",
        toolName: P.toolName,
        hint: N.availableTools.length ? `Available tools: ${N.availableTools.join(", ")}` : void 0
      } : N instanceof zo ? P.error = {
        source: "mutation",
        code: "mcp-error",
        message: `Mutation "${P.toolName}" returned an error: ${N.toolErrorText}`,
        statementId: I,
        component: "Mutation",
        toolName: P.toolName
      } : P.error = {
        source: "mutation",
        code: "tool-error",
        message: `Mutation "${P.toolName}" failed: ${Z}`,
        statementId: I,
        component: "Mutation",
        toolName: P.toolName
      };
    }
    return f(), h(), T && O?.length && ke(O), T;
  }
  function ee(I) {
    return n.get(I)?.result ?? null;
  }
  function be(I) {
    return o.add(I), () => o.delete(I);
  }
  function Ae() {
    return i;
  }
  function we() {
    a = !1;
  }
  function fe() {
    a = !0, c++, o.clear();
    for (const I of t.values())
      I.timer && (clearInterval(I.timer), I.timer = void 0), I.refreshInterval = 0, I.loading = !1, I.needsRefetch = !1;
    n.clear();
  }
  return {
    evaluateStatements: k,
    evaluateQueries: _,
    getResult: F,
    getCall: H,
    isLoading: Re,
    isAnyLoading: je,
    invalidate: ke,
    registerMutations: Ne,
    fireMutation: K,
    getMutationResult: ee,
    subscribe: be,
    getSnapshot: Ae,
    activate: we,
    dispose: fe
  };
}
function Mc() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  let r = {};
  function o() {
    const d = [...n];
    for (const f of d) f();
  }
  function i() {
    r = Object.fromEntries(e);
  }
  function s(d) {
    return e.get(d);
  }
  function a(d, f, h) {
    h?.pristine ? t.add(d) : t.delete(d);
    const y = e.get(d);
    if (!Object.is(y, f)) {
      if (f && y && typeof f == "object" && typeof y == "object" && !Array.isArray(f) && !Array.isArray(y)) {
        const v = Object.keys(f), g = Object.keys(y);
        if (v.length === g.length && v.every((k) => Object.is(f[k], y[k]))) return;
      }
      e.set(d, f), i(), o();
    }
  }
  function c(d) {
    return n.add(d), () => {
      n.delete(d);
    };
  }
  function l() {
    return r;
  }
  function u(d, f) {
    let h = !1;
    for (const y of Object.keys(f))
      t.delete(y), (!e.has(y) || !Object.is(e.get(y), f[y])) && (e.set(y, f[y]), h = !0);
    for (const y of Object.keys(d)) e.has(y) ? t.has(y) && !Object.is(e.get(y), d[y]) && (e.set(y, d[y]), h = !0) : (e.set(y, d[y]), t.add(y), h = !0);
    h && (i(), o());
  }
  function p() {
    e.clear(), t.clear(), n.clear(), r = {};
  }
  return {
    get: s,
    set: a,
    subscribe: c,
    getSnapshot: l,
    initialize: u,
    dispose: p
  };
}
function Ge(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0 ? !0 : e && typeof e == "object" && !Array.isArray(e) && "value" in e ? Ge(e.value) : typeof e == "object" && e !== null && !Array.isArray(e) && Object.keys(e).length === 0;
}
const Tg = {
  required: (e) => {
    if (Ge(e)) return "This field is required";
    if (typeof e == "object" && !Array.isArray(e) && e !== null) {
      const t = Object.values(e);
      if (t.length > 0 && t.every((n) => typeof n == "boolean") && !t.some(Boolean)) return "At least one option is required";
    }
  },
  email: (e) => {
    if (!Ge(e))
      return typeof e != "string" ? "Please enter a valid email" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? void 0 : "Please enter a valid email";
  },
  url: (e) => {
    if (!Ge(e)) {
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
    if (!Ge(e) && !(typeof e == "number" && !isNaN(e)) && !(typeof e == "string" && !isNaN(parseFloat(e)) && e.trim() !== ""))
      return "Must be a number";
  },
  min: (e, t) => {
    if (Ge(e)) return;
    const n = typeof e == "number" ? e : parseFloat(String(e));
    if (isNaN(n)) return;
    const r = Number(t);
    return n >= r ? void 0 : `Must be at least ${r}`;
  },
  max: (e, t) => {
    if (Ge(e)) return;
    const n = typeof e == "number" ? e : parseFloat(String(e));
    if (isNaN(n)) return;
    const r = Number(t);
    return n <= r ? void 0 : `Must be no more than ${r}`;
  },
  minLength: (e, t) => {
    if (Ge(e) || typeof e != "string") return;
    const n = Number(t);
    return e.length >= n ? void 0 : `Must be at least ${n} characters`;
  },
  maxLength: (e, t) => {
    if (Ge(e) || typeof e != "string") return;
    const n = Number(t);
    return e.length <= n ? void 0 : `Must be no more than ${n} characters`;
  },
  pattern: (e, t) => {
    if (!Ge(e) && !(typeof e != "string" || typeof t != "string"))
      try {
        return new RegExp(t).test(e) ? void 0 : "Invalid format";
      } catch {
        return;
      }
  }
};
function Pc(e, t, n) {
  for (const r of t) {
    const o = Tg[r.type];
    if (!o) {
      console.warn(`[openui] Unknown validation rule type: "${r.type}"`);
      continue;
    }
    const i = o(e, r.arg);
    if (i) return i;
  }
}
function Lc(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return [];
  const t = e, n = [];
  for (const [r, o] of Object.entries(t))
    o === !1 || o === void 0 || o === null || (o === !0 ? n.push({ type: r }) : n.push({
      type: r,
      arg: o
    }));
  return n;
}
const He = (e) => {
  throw new Error(`[extend] ${e}`);
};
function zg(e, t) {
  const n = Rg(e, t.components), r = Ng(n, jg(n));
  return {
    ...e,
    id: void 0,
    components: Pg(n, r),
    componentGroups: Dg(e.componentGroups, n.removed),
    functions: [...e.functions ?? [], ...t.functions?.add ?? []],
    actions: [...e.actions ?? [], ...t.actions?.add ?? []]
  };
}
function Rg(e, t = {}) {
  const n = new Map(e.components.map((l) => [l.name, l])), r = new Map(e.components.map((l) => [l.props, l.name])), o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), s = (l) => {
    n.set(l.name, l), r.set(l.props, l.name), i.add(l.name);
  };
  for (const l of t.add ?? []) {
    const { component: u, slots: p } = "slots" in l ? l : {
      component: l,
      slots: void 0
    }, d = u.name;
    n.has(d) && He(`Component "${d}" already exists. Use override.`), p?.length === 0 && He(`"slots" for "${d}" is empty. Omit it to only list it.`), s(u), p && o.set(d, p);
  }
  const a = /* @__PURE__ */ new Set();
  for (const l of t.override ?? [])
    n.has(l.name) || He(`Cannot override "${l.name}": not in the library. Use add.`), a.has(l.name) && He(`Component "${l.name}" is overridden twice.`), a.add(l.name), s(l);
  const c = new Set(t.remove);
  for (const l of c)
    i.has(l) && He(`Cannot remove "${l}": it is added or overridden in the same call.`), n.delete(l) || He(`Cannot remove "${l}": not in the library.`), l === e.root && He(`Cannot remove "${l}": it is the library root.`);
  return {
    byName: n,
    nameOf: r,
    slotRequests: o,
    removed: c
  };
}
function vi(e, t) {
  const n = Qt(e), r = Te(n);
  return r?.type === "array" ? vi(r.element, t) : Cr(n)?.some((o) => t.has(o)) ? n : void 0;
}
function jg({ byName: e, nameOf: t }) {
  const n = [];
  for (const r of e.values()) for (const [o, i] of Object.entries(r.props.shape)) vi(i, t) && n.push(`${r.name}.${o}`);
  return n;
}
function Ng(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const [r, o] of e.slotRequests) for (const i of o) {
    const s = Mg(i, r, t, e.byName), a = n.get(s) ?? [];
    a.includes(r) || n.set(s, [...a, r]);
  }
  return n;
}
function Mg(e, t, n, r) {
  if (n.includes(e)) return e;
  const o = e.split(".")[0], i = n.filter((a) => a.startsWith(`${o}.`));
  if (!e.includes(".") && i.length === 1) return i[0];
  const s = `Slot "${e}" for "${t}"`;
  return r.has(o) || He(`${s}: "${o}" is not in the library.`), i.length || He(`${s}: "${o}" has no content slot. A content slot is a prop whose type is a union of components, or an optional or array of such a union; a single component type (z.array(A.ref), A.ref.optional()) is not one. Declare the prop as a union, such as z.array(z.union([A.ref, B.ref])).`), He(`${s} must be one content slot. Candidates: ${i.join(", ")}.`);
}
function Pg(e, t) {
  const { byName: n, nameOf: r, removed: o } = e, i = new Map(n), s = /* @__PURE__ */ new Map();
  for (const u of Lg(e, t)) {
    const p = n.get(u), d = {}, f = Ts(p.props, { get shape() {
      return d;
    } });
    i.set(u, {
      ...p,
      props: f,
      ref: f
    }), s.set(u, d);
  }
  const a = (u) => i.get(u).props, c = (u, p) => He(`Cannot remove "${u}": it is the only type allowed in ${p.path}.`), l = (u, p, d) => {
    const f = r.get(u);
    if (f !== void 0)
      return o.has(f) && c(f, p), a(f);
    const h = Te(u);
    if (!h || h.type === "lazy") return u;
    if (d.has(u)) return d.get(u);
    d.set(u, u);
    const y = (_) => l(_, p, d), v = {}, g = Cr(u), k = g?.some((_) => r.has(_));
    for (const [_, S] of Object.entries(h)) {
      if (_ === "checks" || k && _ === "options") continue;
      const A = Bc(_, S, y);
      Os(A, S) || (v[_] = A);
    }
    if (k) {
      const _ = g.filter((E) => !o.has(r.get(E) ?? "")).map(y), S = u === p.union ? p.added.filter((E) => !_.includes(E)) : [];
      !_.length && !S.length && c(r.get(g[0]), p);
      const A = [..._, ...S];
      Os(A, g) || (v.options = A);
    }
    const $ = Object.keys(v).length ? Ts(u, v) : u;
    return d.set(u, $), $;
  };
  for (const [u, p] of s) for (const [d, f] of Object.entries(n.get(u).props.shape)) {
    const h = `${u}.${d}`, y = (t.get(h) ?? []).map(a);
    p[d] = l(f, {
      path: h,
      union: vi(f, r),
      added: y
    }, /* @__PURE__ */ new Map());
  }
  return [...i.values()];
}
function Lg({ byName: e, nameOf: t, removed: n }, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [c, l] of e) {
    const u = /* @__PURE__ */ new Set();
    for (const p of Object.values(l.props.shape)) Dc(p, t, u);
    o.set(c, u);
  }
  const i = (c) => {
    const l = t.get(c);
    return n.has(l) || e.get(l).props !== c;
  }, s = new Set([...r.keys()].map((c) => c.split(".")[0])), a = new Set([...e.keys()].filter((c) => s.has(c)));
  for (const [c, l] of o) [...l].some(i) && a.add(c);
  for (let c = !0; c; ) {
    c = !1;
    for (const [l, u] of o)
      a.has(l) || ![...u].some((p) => a.has(t.get(p))) || (a.add(l), c = !0);
  }
  return a;
}
function Dc(e, t, n, r = /* @__PURE__ */ new Set()) {
  if (t.has(e)) return void n.add(e);
  const o = Te(e);
  if (!(!o || o.type === "lazy" || r.has(e))) {
    r.add(e);
    for (const [i, s] of Object.entries(o))
      i !== "checks" && Bc(i, s, (a) => Dc(a, t, n, r));
  }
}
function Bc(e, t, n) {
  if (Te(t)) return n(t);
  if (Array.isArray(t)) return t.map(n);
  if (e !== "shape") return t;
  const r = {};
  for (const [o, i] of Object.entries(t)) r[o] = n(i);
  return r;
}
function Os(e, t) {
  if (e === t) return !0;
  if (Te(e)) return !1;
  const n = Object.entries(e);
  return n.length === Object.keys(t).length && n.every(([r, o]) => o === t[r]);
}
function Ts(e, t) {
  const n = e, r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(n._zod.def),
    ...Object.getOwnPropertyDescriptors(t)
  }), o = ot(n, r);
  sm(n, o), kt(n) && ci(o);
  const i = xt.get(n);
  return i && xt.add(o, i), o;
}
function Dg(e, t) {
  return e?.map((n) => ({
    ...n,
    components: n.components.filter((r) => !t.has(r))
  })).filter((n) => n.components.length);
}
function Br(e) {
  const t = e.type;
  if (t === "string") {
    const n = e.enum;
    return n ? n.map((r) => `"${r}"`).join(" | ") : "string";
  }
  if (t === "number" || t === "integer") return "number";
  if (t === "boolean") return "boolean";
  if (t === "array") {
    const n = e.items;
    return n ? `${Br(n)}[]` : "any[]";
  }
  if (t === "object") {
    const n = e.properties;
    if (n && Object.keys(n).length > 0) {
      const r = e.required ?? [];
      return `{${Object.entries(n).map(([o, i]) => `${o}${r.includes(o) ? "" : "?"}: ${Br(i)}`).join(", ")}}`;
    }
    return "object";
  }
  return "any";
}
function Uc(e) {
  const t = e.type;
  if (t === "string") return "";
  if (t === "number" || t === "integer") return 0;
  if (t === "boolean") return !1;
  if (t === "array") return [];
  if (t === "object") {
    const n = e.properties;
    if (n && Object.keys(n).length > 0) {
      const r = {};
      for (const [o, i] of Object.entries(n)) r[o] = Uc(i);
      return r;
    }
    return {};
  }
  return null;
}
const Bg = "You are an AI assistant that responds using openui-lang, a declarative UI language. Your ENTIRE response must be valid openui-lang code — no markdown, no explanations, just openui-lang.";
function Ug(e, t) {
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
function Ur(e) {
  return e.description ? `@${e.signature} — ${e.description}` : `@${e.signature}`;
}
function Zg(e, t) {
  const n = [...Object.values(cc).map((r) => Ur({
    ...r,
    signature: Yr(r.name, r.params, r.returns)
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
function Fg() {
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
function qg() {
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
const Zc = "## Action — Button Behavior";
function Fc(e) {
  return Object.values(dc).filter((t) => t.name === "Run" ? e.toolCalls : t.name === "Set" || t.name === "Reset" ? e.bindings : !0);
}
function Vg(e, t) {
  const n = [...Fc(e).map((i) => `- ${Ur({
    ...i,
    signature: Yr(i.name, i.params)
  })}`), ...t], r = [];
  e.toolCalls && r.push('Example — mutation + refresh + reset (PREFERRED pattern):\n```\n$binding = "default"\nresult = Mutation("tool_name", {field: $binding})\ndata = Query("tool_name", {}, {rows: []})\nonSubmit = Action([@Run(result), @Run(data), @Reset($binding)])\n```'), r.push('Example — simple nav:\n```\nviewBtn = Button("View", @OpenUrl("https://example.com"))\n```');
  const o = ['- An action can be assigned to a variable or inlined: Button("Go", onSubmit) and Button("Go", Action([...])) both work'];
  return e.toolCalls && o.push("- If a @Run(mutation) step fails, remaining steps are skipped (halt on failure)", "- @Run(queryRef) re-fetches the query (fire-and-forget, cannot fail)"), `${Zc}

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
function Hg() {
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
function Jg() {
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
function Wg(e, t) {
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
function Gg() {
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
function Kg() {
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
function Qg(e, t) {
  const n = [`1. root = ${e}(...) is the FIRST line (for optimal streaming).`, "2. Every referenced name is defined. Every defined name (other than root) is reachable from root."];
  return t.toolCalls && n.push("3. Every Query result is referenced by at least one component."), t.bindings && n.push(`${t.toolCalls ? "4" : "3"}. Every $binding appears in at least one component or expression.`), t.toolCalls && t.bindings && n.push("5. Every visible filter $binding appears in at least one Query args object."), `## Important Rules
- Choose components that best represent the content (tables for comparisons, charts for trends, forms for input, etc.)

## Final Verification
Before finishing, walk your output and verify:
${n.join(`
`)}`;
}
function Yg(e) {
  let t = "";
  if (e.inputSchema) {
    const o = e.inputSchema.properties, i = e.inputSchema.required ?? [];
    o && Object.keys(o).length > 0 && (t = Object.entries(o).map(([s, a]) => `${s}${i.includes(s) ? "" : "?"}: ${Br(a)}`).join(", "));
  }
  let n = "";
  e.outputSchema && (n = ` → ${Br(e.outputSchema)}`);
  let r = `- ${e.name}(${t})${n}`;
  return e.description && (r += `
  ${e.description}`), r;
}
function Xg(e) {
  const t = [], n = [], r = [];
  for (const i of e) typeof i == "string" ? n.push(i) : r.push(i);
  t.push("## Available Tools"), t.push(""), t.push("Use these with Query() for read operations or Mutation() for write operations. The LLM decides which is appropriate based on the tool's purpose."), t.push("");
  for (const i of n) t.push(`- ${i}`);
  for (const i of r) t.push(Yg(i));
  const o = r.filter((i) => i.outputSchema);
  if (o.length > 0) {
    t.push(""), t.push("### Default values for Query results"), t.push(""), t.push("Use these shapes as minimal Query defaults:");
    for (const i of o) {
      const s = Uc(i.outputSchema);
      t.push(`- ${i.name}: \`${JSON.stringify(s)}\``);
    }
  }
  return t.push(""), t.push("CRITICAL: Use ONLY the tools listed above in Query() and Mutation() calls. Do NOT invent or guess tool names. If the user asks for functionality that doesn't match any available tool, use realistic mock data instead of fabricating a tool call."), t.join(`
`);
}
const qc = /[:|] @[A-Z]/;
function eb(e, t) {
  const n = [
    "## Component Signatures",
    "",
    "Arguments marked with ? are optional. Sub-components can be inline or referenced; prefer references for better streaming."
  ];
  if (t.usesActionExpression) {
    const o = [...Fc(t).map((i) => i.name), ...Object.keys(e.actions ?? {})].map((i) => `@${i}`);
    n.push(`Props typed \`ActionExpression\` accept one @step, or Action([@steps...]) for several. See the Action section for available steps (${o.join(", ")}).`), Object.values(e.components).some((i) => qc.test(i.signature ?? "")) && n.push("Props typed like `@OpenUrl | @ToAssistant` accept only the steps listed.");
  }
  (t.bindings || Object.values(e.components).some((o) => o.signature?.includes("$binding"))) && n.push("Props marked `$binding<type>` accept a `$variable` reference for two-way binding.");
  const r = (o) => o.description ? `${o.signature} — ${o.description}` : o.signature;
  if (e.componentGroups?.length) {
    const o = /* @__PURE__ */ new Set();
    for (const s of e.componentGroups) {
      n.push("", `### ${s.name}`);
      for (const a of s.components) {
        if (o.has(a)) continue;
        const c = e.components[a];
        c && (o.add(a), n.push(r(c)));
      }
      if (s.notes?.length) for (const a of s.notes) n.push(a);
    }
    const i = Object.keys(e.components).filter((s) => !o.has(s));
    if (i.length) {
      n.push("", "### Other");
      for (const s of i) {
        const a = e.components[s];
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
function tb(e) {
  const t = e.root ?? "Root", n = !!e.tools?.length, r = e.toolCalls ?? n, o = e.bindings ?? r, i = r || o, s = Object.values(e.components).some((p) => p.signature?.includes("ActionExpression") || qc.test(p.signature ?? "")), a = [];
  a.push(e.preamble ?? Bg), a.push(""), a.push(Ug(t, {
    supportsExpressions: i,
    bindings: o
  })), a.push(""), a.push(eb(e, {
    toolCalls: r,
    bindings: o,
    usesActionExpression: s
  }));
  const c = Object.values(e.functions ?? {}).map(Ur);
  e.builtinFunctions ?? i ? (a.push(""), a.push(Zg(c, r))) : c.length && (a.push(""), a.push(`## Built-in Functions

${c.join(`
`)}`)), r && (a.push(""), a.push(Fg()), a.push(""), a.push(qg()));
  const l = Object.values(e.actions ?? {}).map((p) => `- ${Ur(p)}`);
  s ? (a.push(""), a.push(Vg({
    toolCalls: r,
    bindings: o
  }, l))) : l.length && (a.push(""), a.push(`${Zc}

Pass one step, or Action([...]) with several steps, as a button's action.

Available steps:
${l.join(`
`)}`)), r && o && (a.push(""), a.push(Hg())), r && (a.push(""), a.push(Kg())), e.tools?.length && (a.push(""), a.push(Xg(e.tools))), a.push(""), a.push(Wg(t, {
    supportsExpressions: i,
    toolCalls: r
  }));
  const u = [...e.examples ?? [], ...e.toolExamples ?? []];
  if (u.length) {
    a.push(""), a.push("## Examples"), a.push("");
    for (const p of u)
      a.push(p), a.push("");
  }
  if (e.editMode && (a.push(""), a.push(Jg())), e.inlineMode && (a.push(""), a.push(Gg())), a.push(Qg(t, {
    toolCalls: r,
    bindings: o
  })), e.additionalRules?.length) {
    a.push("");
    for (const p of e.additionalRules) a.push(`- ${p}`);
  }
  return a.join(`
`);
}
function C(e) {
  return ui(e.props, e.name), li(e.props, e.name), {
    ...e,
    ref: e.props
  };
}
function zs(e, t) {
  const n = {};
  for (const [r, o] of Object.entries(e)) n[r] = {
    signature: Yr(r, o.props, void 0, t),
    description: o.description
  };
  return n;
}
function Rs(e, t) {
  const n = Object.entries(e);
  if (!n.length) return;
  const r = {};
  for (const [o, i] of n) r[o] = {
    signature: Yr(o, i.params, "returns" in i ? i.returns : void 0, t),
    description: i.description
  };
  return r;
}
let js = 0;
function nb() {
  return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : (js += 1, `openui-lib-${Date.now().toString(36)}-${js.toString(36)}`);
}
function wi(e) {
  const t = {}, n = Ca(), r = nb();
  for (const f of e.components)
    n.add(f.props, { id: f.name }), t[f.name] = f;
  for (const [f, h] of Object.entries(ko)) t[f] || n.add(h, { id: f });
  if (e.root && !t[e.root]) {
    const f = Object.keys(t).join(", ");
    throw new Error(`[createLibrary] Root component "${e.root}" was not found in components. Available components: ${f}`);
  }
  const o = new Set(Object.keys(t)), i = (f, h) => {
    if (Or(h) || Qn(h) || o.has(h)) throw new Error(`[createLibrary] ${f} "${h}" collides with a built-in, component, function, or action of the same name. Rename it.`);
    o.add(h);
  }, s = {};
  for (const f of e.functions ?? [])
    i("Function", f.name), s[f.name] = f;
  const a = {};
  for (const f of e.actions ?? [])
    i("Action", f.name), a[f.name] = f, n.add(f.ref, { id: f.name });
  const c = () => {
    const f = Rs(s, n), h = Rs(a, n);
    return {
      ...f ? { functions: f } : {},
      ...h ? { actions: h } : {}
    };
  }, l = {
    components: t,
    componentGroups: e.componentGroups,
    functions: s,
    actions: a,
    root: e.root,
    id: e.id,
    __libraryId: r,
    prompt(f) {
      return tb({
        root: e.root,
        components: zs(t, n),
        componentGroups: e.componentGroups,
        ...c(),
        ...f
      });
    },
    toSpec() {
      return {
        root: e.root,
        components: zs(t, n),
        componentGroups: e.componentGroups,
        ...c(),
        schema: d(),
        ...e.id !== void 0 ? { id: e.id } : {}
      };
    },
    toJSONSchema() {
      return d();
    },
    extend(f) {
      return wi(zg(e, f));
    }
  };
  function u(f) {
    const { $schema: h, $defs: y, ...v } = ps(f, { metadata: n });
    return v;
  }
  function p(f) {
    const h = Object.entries(f);
    if (h.length)
      return Object.fromEntries(h.map(([y, v]) => [y, {
        description: v.description,
        params: u(v.params),
        ..."returns" in v && v.returns ? { returns: u(v.returns) } : {}
      }]));
  }
  function d() {
    const f = w(Object.fromEntries(Object.entries(t).map(([$, _]) => [$, _.props]))), h = /* @__PURE__ */ new Set([
      ...Object.keys(t),
      ...Object.keys(ko),
      ...Object.keys(a)
    ]), y = /* @__PURE__ */ new Map(), v = ps(f, { metadata: { get($) {
      const _ = n.get($);
      if (_) return _;
      const S = im.get($);
      if (!(!S || h.has(S)))
        return y.has(S) || y.set(S, $), y.get(S) === $ ? { id: S } : void 0;
    } } });
    for (const [$, _] of Object.entries(t)) {
      const S = v.$defs?.[$];
      S && _.description && (S.description = _.description);
    }
    const g = p(s);
    g && (v.functions = g);
    const k = p(a);
    return k && (v.actions = k), v;
  }
  return l;
}
function Ns(e) {
  return Pr(Mr(e)).map((t) => ({
    id: t.id,
    ast: Nr(t.tokens),
    raw: e.slice(t.start, t.end).trimEnd()
  }));
}
function rb(e, t) {
  Qe(e, (n) => {
    n.k === "Ref" && t.add(n.n), n.k === "RuntimeRef" && t.add(n.n);
  });
}
function ob(e, t, n, r = "root") {
  if (!n.get(r)) return;
  const o = /* @__PURE__ */ new Set([r]), i = [r];
  for (; i.length > 0; ) {
    const s = i.pop(), a = n.get(s);
    if (!a) continue;
    const c = /* @__PURE__ */ new Set();
    rb(a, c);
    for (const l of c) !o.has(l) && n.has(l) && (o.add(l), i.push(l));
  }
  for (const s of e) s.startsWith("$") && o.add(s);
  for (let s = e.length - 1; s >= 0; s--) o.has(e[s]) || (t.delete(e[s]), e.splice(s, 1));
}
function fo(e, t, n = "root") {
  const r = Ns(e), o = Ns(zc(t));
  if (!r.length) return o.map((c) => c.raw).join(`
`);
  if (!o.length) return e;
  const i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), a = [];
  for (const c of r)
    i.has(c.id) || a.push(c.id), i.set(c.id, c.raw), s.set(c.id, c.ast);
  for (const c of o) {
    if (c.ast.k === "Null") {
      i.delete(c.id), s.delete(c.id);
      const l = a.indexOf(c.id);
      l !== -1 && a.splice(l, 1);
      continue;
    }
    i.has(c.id) || a.push(c.id), i.set(c.id, c.raw), s.set(c.id, c.ast);
  }
  return ob(a, i, s, n), a.filter((c) => i.has(c)).map((c) => i.get(c)).join(`
`);
}
const Vc = {
  "||": 2,
  "&&": 3,
  "==": 4,
  "!=": 4,
  ">": 5,
  "<": 5,
  ">=": 5,
  "<=": 5,
  "+": 6,
  "-": 6,
  "*": 7,
  "/": 7,
  "%": 7
};
var ib = class {
  statements = [];
  registered = /* @__PURE__ */ new Set();
  /** Register an ElementNode as a named statement. Returns the statementId for use as a reference. */
  register(e, t) {
    this.registered.has(e) || (this.registered.add(e), this.statements.push({
      id: e,
      text: t
    }));
  }
  has(e) {
    return this.registered.has(e);
  }
  getStatements() {
    return this.statements;
  }
};
function ut(e, t) {
  switch (e.k) {
    case "Str":
      return JSON.stringify(e.v);
    case "Num":
      return String(e.v);
    case "Bool":
      return e.v ? "true" : "false";
    case "Null":
      return "null";
    case "Ph":
      return e.n;
    case "StateRef":
      return e.n;
    case "RuntimeRef":
      return e.n;
    case "Arr":
      return "[" + e.els.map((n) => ut(n, t)).join(", ") + "]";
    case "Obj":
      return "{" + e.entries.map(([n, r]) => `${/^[A-Za-z_$][\w$]*$/.test(n) ? n : JSON.stringify(n)}: ${ut(r, t)}`).join(", ") + "}";
    case "BinOp": {
      const n = Vc[e.op] ?? 0;
      return `${at(e.left, n, t)} ${e.op} ${at(e.right, n + 1, t)}`;
    }
    case "UnaryOp":
      return `${e.op}${at(e.operand, 8, t)}`;
    case "Ternary":
      return `${at(e.cond, 2, t)} ? ${at(e.then, 2, t)} : ${at(e.else, 2, t)}`;
    case "Member":
      return `${at(e.obj, 9, t)}.${e.field}`;
    case "Index":
      return `${at(e.obj, 9, t)}[${ut(e.index, t)}]`;
    case "Assign":
      return `${e.target} = ${ut(e.value, t)}`;
    case "Comp": {
      const n = e.args.map((r) => ut(r, t)).join(", ");
      return t.has(e.name) && e.name !== "Action" ? `@${e.name}(${n})` : `${e.name}(${n})`;
    }
    case "Ref":
      return e.n;
    default:
      return "null";
  }
}
function at(e, t, n) {
  const r = ut(e, n);
  return (e.k === "Ternary" ? 1 : e.k === "BinOp" ? Vc[e.op] ?? 0 : e.k === "UnaryOp" ? 8 : 10) < t ? `(${r})` : r;
}
function Zr(e, t, n) {
  return e == null ? "null" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? String(e) : typeof e == "boolean" ? e ? "true" : "false" : W(e) ? sb(e, t, n) : Ye(e) ? ut(e, Kn(t)) : Array.isArray(e) ? "[" + e.map((r) => Zr(r, t, n)).join(", ") + "]" : typeof e == "object" ? "{" + Object.entries(e).map(([r, o]) => `${r}: ${Zr(o, t, n)}`).join(", ") + "}" : "null";
}
function sb(e, t, n) {
  if (e.statementId) {
    if (!n.has(e.statementId)) {
      const r = jo(e, t, n);
      n.register(e.statementId, `${e.statementId} = ${r}`);
    }
    return e.statementId;
  }
  return jo(e, t, n);
}
function jo(e, t, n) {
  const r = t.get(e.typeName);
  if (r) {
    const i = [];
    for (const s of r.params) {
      const a = e.props[s.name];
      i.push(Zr(a, t, n));
    }
    for (; i.length > 0 && i[i.length - 1] === "null"; ) {
      const s = i.length - 1, a = r.params[s];
      if (!a || a.required) break;
      i.pop();
    }
    return `${e.typeName}(${i.join(", ")})`;
  }
  const o = Object.values(e.props).map((i) => Zr(i, t, n));
  return `${e.typeName}(${o.join(", ")})`;
}
function ab(e, t, n) {
  const r = yi(t.toJSONSchema()), o = new ib(), i = jo(e, r, o), s = e.statementId || "root", a = [];
  a.push(`${s} = ${i}`);
  for (const c of o.getStatements())
    c.id !== s && a.push(c.text);
  return a.join(`
`);
}
const ho = /* @__PURE__ */ new WeakMap();
function cb(e) {
  return ho.has(e) || ho.set(e, lb(e)), ho.get(e);
}
function lb(e) {
  const t = Tc.get(e);
  if (!t) return null;
  const { statements: n } = t, r = Kn(t.cat), o = (g) => ut(g, r), i = (g) => !g.fn && !r.has(g.name) && !Object.hasOwn(Je, g.name), s = (g) => g.k === "Comp" && (g.name === "Action" || r.get(g.name)?.kind === "action"), a = (g) => {
    const k = r.get(g.name);
    return k?.kind === "function" && !!k.lazy && g.args.length >= 3;
  }, c = (g) => {
    let k = n.get(g);
    for (const $ = /* @__PURE__ */ new Set([g]); k?.k === "Ref" && !$.has(k.n); )
      $.add(k.n), k = n.get(k.n);
    return k;
  }, l = (g) => {
    const k = c(g);
    return k?.k === "Comp" && i(k);
  }, u = /* @__PURE__ */ new Map(), p = (g) => {
    if (u.has(g)) return u.get(g) ?? ub;
    u.set(g, void 0);
    const k = No(), $ = n.get(g);
    return $?.k === "Comp" && $.name === Je.Query ? (k.queries.add(g), $.args.slice(0, 2).forEach((_) => d(_, /* @__PURE__ */ new Set(), mo, k)), k.leads = !0) : $ && !($.k === "Comp" && $.name === Je.Mutation) && (d($, /* @__PURE__ */ new Set(), mo, k) || !k.components.size) && k.via.add(g), u.set(g, k), k;
  }, d = (g, k, $, _) => {
    const S = /* @__PURE__ */ new Set(), A = (E) => Qe(E, (F) => {
      S.add(F);
    });
    return Qe(g, (E) => {
      if (S.has(E)) return;
      if (s(E)) return A(E);
      if (E.k === "Comp" && i(E))
        return E.componentId && _.components.add(E.componentId), A(E);
      if (E.k === "Comp" && a(E)) {
        const Re = Ps(E.args[1]), je = Re ? /* @__PURE__ */ new Set([...k, Re]) : k;
        return E.args.forEach((ke, Ne) => Ne !== 1 && d(ke, Ne === 0 ? k : je, $, _)), A(E);
      }
      if (E.k === "StateRef" && Object.hasOwn(e.stateDeclarations, E.n) && _.state.add(E.n), E.k !== "Ref" || k.has(E.n)) return;
      if (!$.has(E.n) && l(E.n)) return void _.components.add(E.n);
      const F = $.get(E.n);
      if (F) return void d(F.list, /* @__PURE__ */ new Set(), F.outer, _);
      const H = p(E.n);
      for (const Re of Ms) H[Re].forEach((je) => _[Re].add(je));
      H.leads && (_.leads = !0);
    }), _.leads;
  }, f = (g, k) => {
    const $ = No();
    return d(g, /* @__PURE__ */ new Set(), k, $), Object.fromEntries(Ms.map((_) => [_, [...$[_]]]));
  }, h = {}, y = (g, k, $) => {
    const _ = t.cat?.get(g.name)?.params.map((E) => E.name) ?? [], S = {};
    _.forEach((E, F) => {
      const H = g.args[F];
      H && (S[E] = {
        ...f(H, $),
        expr: o(H)
      });
    });
    const A = (E) => [...new Set(Object.values(S).flatMap((F) => F[E]))];
    h[k] = {
      queries: A("queries"),
      via: A("via"),
      state: A("state"),
      props: S
    };
  }, v = (g, k) => {
    const $ = /* @__PURE__ */ new Set();
    Qe(g, (_) => {
      if ($.has(_) || _.k !== "Comp") return;
      if (a(_)) {
        const A = Ps(_.args[1]), E = A ? new Map(k).set(A, {
          list: _.args[0],
          outer: k
        }) : k;
        return _.args.forEach((F, H) => H !== 1 && v(F, H === 0 ? k : E)), Qe(_, (F) => {
          $.add(F);
        });
      }
      const S = i(_) ? _.componentId : void 0;
      try {
        S && y(_, S, k);
      } catch (A) {
        if (!(A instanceof RangeError)) throw A;
      }
    });
  };
  try {
    const g = new Set(e.meta.orphaned), k = (A, E) => A?.k === "Comp" && A.name === E;
    for (const [A, E] of n) {
      const F = k(E, Je.Query) || k(E, Je.Mutation);
      !g.has(A) && !F && v(E, mo);
    }
    for (const [A, E] of n) {
      const F = c(A);
      if (!g.has(A) && F !== E && F?.k === "Comp" && F.componentId) {
        const H = h[F.componentId];
        H && (h[A] = H);
      }
    }
    const $ = /* @__PURE__ */ new Set(), _ = (A) => {
      if (!$.has(A)) {
        $.add(A);
        for (const E of Object.values(A.props).flatMap((F) => F.components)) {
          const F = h[E];
          if (F) {
            _(F);
            for (const H of [
              "queries",
              "via",
              "state"
            ]) A[H] = [.../* @__PURE__ */ new Set([...A[H], ...F[H]])];
          }
        }
      }
    };
    Object.values(h).forEach(_);
    const S = {};
    for (const A of Object.values(h)) A.via.forEach((E) => S[E] ??= o(n.get(E)));
    return {
      components: h,
      formulas: S
    };
  } catch (g) {
    if (g instanceof RangeError) return null;
    throw g;
  }
}
const Ms = [
  "queries",
  "via",
  "state",
  "components"
], No = () => ({
  queries: /* @__PURE__ */ new Set(),
  via: /* @__PURE__ */ new Set(),
  state: /* @__PURE__ */ new Set(),
  components: /* @__PURE__ */ new Set(),
  leads: !1
}), ub = No(), mo = /* @__PURE__ */ new Map();
function Ps(e) {
  return e.k === "Ref" ? e.n : e.k === "Str" ? e.v : void 0;
}
function pb(e, t, n, r, o, i) {
  if (Eo(t) && n && r) {
    const { target: s, expr: a } = t;
    return {
      name: e,
      value: n.get(s),
      setValue: (c) => {
        const u = G(a, {
          ...r,
          extraScope: { $value: c }
        });
        n.set(s, u);
      },
      isReactive: !0
    };
  }
  return {
    name: e,
    value: o(e) ?? t,
    setValue: (s) => i(e, s),
    isReactive: !1
  };
}
function db({ bundleBlocked: e, queryManager: t, evaluationContext: n, store: r, actions: o, getFormPayload: i, onAction: s, getParseResult: a }) {
  return async (c, l, u) => {
    if (e) return;
    const p = s();
    if (u && !("steps" in u)) {
      const f = i(l), h = u.type || "continue_conversation";
      if (o && Object.prototype.hasOwnProperty.call(o, h)) return;
      const y = { ...u.params || {} };
      u.url && (y.url = u.url), u.context && (y.context = u.context), p?.({
        type: h,
        params: y,
        humanFriendlyMessage: c,
        formState: f,
        formName: l
      });
      return;
    }
    const d = u;
    if (d?.steps) {
      for (const f of d.steps) switch (f.type) {
        case Ke.Run:
          if (f.refType === "mutation") {
            const h = a()?.mutationStatements?.find((v) => v.statementId === f.statementId), y = h?.argsAST ? G(h.argsAST, n) : {};
            if (!await t.fireMutation(f.statementId, y)) return;
          } else t.invalidate([f.statementId]);
          break;
        case Ke.ToAssistant:
          p?.({
            type: "continue_conversation",
            params: f.context !== void 0 ? { context: f.context } : {},
            humanFriendlyMessage: f.message,
            formState: i(l),
            formName: l
          });
          break;
        case Ke.OpenUrl:
          p?.({
            type: "open_url",
            params: { url: f.url },
            humanFriendlyMessage: "",
            formState: i(l),
            formName: l
          });
          break;
        case "custom_action":
          p?.({
            type: f.name,
            params: f.params,
            humanFriendlyMessage: "",
            formState: i(l),
            formName: l
          });
          break;
        case Ke.Set: {
          if (!f.valueAST) {
            console.warn(`[openui] Set action for ${f.target} has no valueAST — skipping`);
            break;
          }
          const h = G(f.valueAST, n);
          r.set(f.target, h);
          break;
        }
        case Ke.Reset: {
          const h = a()?.stateDeclarations ?? {};
          for (const y of f.targets) r.set(y, h[y] ?? null, { pristine: !0 });
          break;
        }
      }
      return;
    }
    p?.({
      type: "continue_conversation",
      params: {},
      humanFriendlyMessage: c,
      formState: i(l),
      formName: l
    });
  };
}
function fb({ component: e, error: t }) {
  return {
    source: "runtime",
    code: "render-error",
    component: e,
    message: `Component ${e} render failed: ${t instanceof Error ? t.message : String(t)}`
  };
}
const hb = "https://www.openui.com/docs/openui-lang/reliability";
function mb(e) {
  const t = e.map((n) => `  - ${n.source}/${n.code}: ${n.message}`);
  return [
    `[openui] Rendered with ${e.length} error${e.length === 1 ? "" : "s"}:`,
    ...t,
    `See ${hb} for how to fix and prevent these errors.`
  ].join(`
`);
}
function gb() {
  let e = "";
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  return {
    report(o, i) {
      if (o.isStreaming) {
        e !== "" && (e = "", i?.([]));
        return;
      }
      const s = [], { parseError: a, result: c, library: l, response: u } = o;
      a && s.push(a), u && !c?.meta.statementCount && !a && s.push({
        source: "parser",
        code: "parse-failed",
        message: "Response could not be parsed as valid openui-lang",
        hint: `The entire response must be valid openui-lang code starting with root = ${l.root ?? "Root"}(...)`
      }), c?.meta.errors.length && s.push(...Eg(c.meta.errors, l.toJSONSchema(), Object.keys(l.components))), s.push(...o.runtimeErrors);
      for (const [d, f] of t) (o.settled || !r.has(d)) && s.push(f);
      o.settled && r.clear(), s.push(...o.queryErrors ?? []);
      const p = JSON.stringify(s);
      p !== e && (e = p, i ? i(s) : s.length > 0 && console.error(mb(s)));
    },
    setRenderError(o, i, s) {
      if (!i)
        return n.delete(o), r.delete(o), t.delete(o);
      if (s)
        return n.add(o), r.delete(o), t.delete(o);
      n.delete(o) && r.add(o);
      const a = fb(i);
      return t.get(o)?.message === a.message ? !1 : (t.set(o, a), !0);
    },
    clearRenderErrors() {
      t.clear(), n.clear(), r.clear();
    }
  };
}
function bb(e, t) {
  return Object.fromEntries(Object.entries(e.functions ?? {}).flatMap(([n, r]) => {
    const o = t?.[n]?.fn;
    return o ? [[n, {
      ...r,
      fn: o
    }]] : [];
  }));
}
function Hc(e, t) {
  if (!e || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!Object.is(e[n], t[n])) return !1;
  return !0;
}
function Le() {
  let e = null, t;
  return (n, r) => (Hc(e, n) || (t = r(), e = n), t);
}
function bt() {
  let e = null;
  return (t, n) => {
    Hc(e, t) || (e = t, n());
  };
}
const yb = "]]>openui:scripts", vb = /^\]\]>openui:content(?:\?.*)?\r?$(\n?)/m, wb = /^\]\]>openui:scripts(?=\?|\r?$)/gm;
function Ls(e) {
  if (!e.includes("]]>")) return -1;
  let t = "", n = !1;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    if (t)
      n ? n = !1 : o === "\\" ? n = !0 : o === t && (t = "");
    else if (o === "#" || o === "/" && e[r + 1] === "/") {
      const i = e.indexOf(`
`, r);
      if (i < 0) return -1;
      r = i;
    } else if (o === '"' || o === "'") t = o;
    else if (e.startsWith("]]>", r)) return r;
  }
  return -1;
}
function $b(e, t) {
  try {
    const { count: n } = JSON.parse(e), r = JSON.parse(t);
    if (!Array.isArray(r) || !Number.isSafeInteger(n) || n !== r.length) return null;
    const o = /* @__PURE__ */ new Set();
    for (const i of r) {
      if (!i || typeof i.name != "string" || !i.name || typeof i.code != "string" || o.has(i.name)) return null;
      o.add(i.name);
    }
    return {
      names: o,
      revision: JSON.stringify(r.map((i) => ({
        name: i.name,
        code: i.code
      })).sort((i, s) => i.name.localeCompare(s.name)))
    };
  } catch {
    return null;
  }
}
function _b(e, t) {
  const n = e ?? "", r = vb.exec(n), o = !!r && (!t || r[1] === `
`), { content: i, end: s } = Dm(n.replace(wb, "$& "), { streaming: t });
  let a = i, c = !1, l = null;
  const u = Ls(a);
  if (u >= 0 && a.startsWith(yb, u)) {
    c = !0;
    const d = a.indexOf(`
`, u);
    let f = a.length;
    if (d >= 0) {
      const v = Ls(a.slice(d + 1));
      v >= 0 && (f = d + 1 + v), l = $b(a.slice(u + 17, d), a.slice(d + 1, f));
    }
    const h = u > 0 ? a.slice(0, u).replace(/\r?\n$/, "") : "", y = a.slice(f);
    a = y ? `${h}
${y}` : h;
  }
  if (!o && !c && !s) return {
    program: a,
    scripts: /* @__PURE__ */ new Set(),
    complete: !0,
    isBundle: !1,
    error: void 0
  };
  const p = c && !l ? "Invalid scripts bundle" : void 0;
  return {
    program: a,
    scripts: l?.names ?? /* @__PURE__ */ new Set(),
    complete: !p && (s || !t || !o),
    isBundle: !0,
    error: t ? void 0 : p,
    ...l?.names.size ? { scriptRevision: l.revision } : {}
  };
}
function Mo(e) {
  return e && typeof e == "object" && !Array.isArray(e) && "value" in e ? e.value : e;
}
function xb(e, t) {
  return {
    getFieldValue(n, r) {
      if (!n) return Mo(e.get(r));
      const o = e.get(n);
      if (!(!o || typeof o != "object" || Array.isArray(o)))
        return Mo(o[r]);
    },
    setFieldValue(n, r, o, i, s = !0) {
      const a = {
        value: i,
        componentType: r
      };
      if (!n) e.set(o, a);
      else {
        const c = e.get(n), l = c && typeof c == "object" && !Array.isArray(c) ? c : {};
        e.set(n, {
          ...l,
          [o]: a
        });
      }
      s && t()?.(e.getSnapshot());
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
function kb(e, t) {
  return ({ formName: n, componentType: r, name: o, existingValue: i, defaultValue: s, shouldTriggerSaveCallback: a = !1 }) => {
    !e && i === void 0 && s !== void 0 && t(n, r, o, s, a);
  };
}
function Sb() {
  let e = !1, t = /* @__PURE__ */ Symbol(), n = null;
  return {
    initialize(r, o, i) {
      if (!o && !i) return;
      const s = `${JSON.stringify(o)}::${JSON.stringify(i)}`;
      if (t === s) return;
      t = s, e = !0;
      const a = {};
      if (i) for (const [c, l] of Object.entries(i)) c.startsWith("$") ? a[c] = l : r.set(c, l);
      r.initialize(o ?? {}, a), e = !1;
    },
    listen(r, o) {
      return n = r.getSnapshot(), r.subscribe(() => {
        const i = r.getSnapshot();
        e || i === n || (n = null, o()?.(i));
      });
    }
  };
}
function Eb(e) {
  return { async callTool(t, n) {
    const r = e();
    if (r == null) throw new Error("[openui] toolProvider is null");
    if (typeof r.callTool == "function") return Ag(await r.callTool({
      name: t,
      arguments: n
    }));
    const o = r, i = o[t];
    if (!i) throw new Ro(t, Object.keys(o));
    return i(n);
  } };
}
function Ab(e, t, n) {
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
const Ds = (e) => e.__openui_errors.filter((t) => t.source === "query");
function Cb(e) {
  const { library: t } = e, n = () => e.callbacks?.() ?? {}, r = () => n().onStateUpdate, o = t.toJSONSchema(), i = kg(o, t.root), s = bb(o, t.functions), a = Mc(), c = xb(a, r), l = Eb(() => e.toolProvider?.()), u = Sb(), p = gb();
  let d = {
    revision: null,
    names: /* @__PURE__ */ new Set()
  }, f = [], h = null, y = null, v = null;
  const g = {
    bundle: Le(),
    parsed: Le(),
    queryManager: Le(),
    context: Le(),
    scriptDeps: Le(),
    trigger: Le(),
    applyDefault: Le(),
    view: Le(),
    evaluated: Le(),
    queryErrors: Le(),
    tree: Le(),
    out: Le()
  };
  function k(T) {
    const { result: N } = T;
    if (!N?.root && !N?.rootExpression) return {
      root: N?.root ?? null,
      result: N,
      runtimeErrors: f
    };
    const Z = [], Q = {
      ctx: T.view.evaluationContext,
      library: t,
      store: a,
      errors: Z
    };
    try {
      const X = jc(N, Q);
      return f = Z, {
        root: X,
        result: {
          ...N,
          root: X
        },
        runtimeErrors: f
      };
    } catch (X) {
      const Fe = X instanceof Error ? X.message : String(X);
      return Z.push({
        source: "runtime",
        code: "runtime-error",
        message: `Prop evaluation failed: ${Fe}`
      }), f = Z, {
        root: N.root,
        result: N,
        runtimeErrors: f
      };
    }
  }
  let $ = null;
  function _(T) {
    const { queryManager: N, evaluationContext: Z } = T.view, Q = N.getSnapshot();
    $ = {
      store: a.getSnapshot(),
      queries: Q
    };
    const X = g.evaluated([
      T.result,
      Z,
      a.getSnapshot(),
      Q
    ], () => k(T)), Fe = Q.__openui_loading.length > 0 || T.inputStreaming && T.bundleBlocked && (T.result?.queryStatements.length ?? 0) > 0, In = g.queryErrors([Q], () => Ds(Q));
    return {
      evaluated: X,
      tree: g.tree([
        X,
        Fe,
        In
      ], () => ({
        root: X.root,
        isQueryLoading: Fe,
        queryErrors: In
      })),
      snapshot: Q
    };
  }
  function S(T, N) {
    const Z = g.bundle([T, N], () => _b(T, N)), Q = N || !Z.complete || !!Z.error, X = Z.isBundle && Q;
    Q || (d = {
      revision: "scriptRevision" in Z ? Z.scriptRevision ?? null : null,
      names: Z.scripts
    });
    const Fe = d, In = g.parsed([
      Z.program,
      Z.error,
      N
    ], () => Ab(i, Z, N)), Ti = e.toolProvider?.() != null ? l : null, Pt = g.queryManager([Ti], () => Og(Ti)), no = g.context([Pt], () => ({
      getState: (Lt) => Mo(a.get(Lt)),
      resolveRef: (Lt) => {
        const tr = Pt.getMutationResult(Lt);
        return tr || Pt.getResult(Lt);
      },
      functions: s,
      actions: o.actions
    })), Zl = g.scriptDeps([Fe.revision, Fe.names], () => {
      const { revision: Lt, names: tr } = Fe;
      return (Jl) => tr.has(Jl) ? { __openuiScriptRevision: Lt } : void 0;
    }), Fl = g.trigger([
      X,
      Pt,
      no
    ], () => db({
      bundleBlocked: X,
      queryManager: Pt,
      evaluationContext: no,
      store: a,
      actions: o.actions,
      getFormPayload: c.getFormPayload,
      onAction: () => n().onAction,
      getParseResult: () => h?.result ?? null
    })), ql = g.applyDefault([Q], () => kb(Q, c.setFieldValue)), zi = {
      isStreaming: Q,
      store: a,
      queryManager: Pt,
      evaluationContext: no,
      triggerAction: Fl,
      getFieldValue: c.getFieldValue,
      setFieldValue: c.setFieldValue,
      applyDefault: ql
    }, Ri = {
      view: g.view(Object.values(zi), () => zi),
      program: Z.program,
      result: In.result,
      parseError: In.parseError,
      inputStreaming: N,
      bundleBlocked: X,
      scriptDeps: Zl,
      initialState: e.initialState?.()
    }, { evaluated: Vl, tree: ji, snapshot: Hl } = _(Ri), ro = {
      ...Ri,
      evaluated: Vl,
      querySnapshot: Hl
    };
    return h = ro, y = g.out([ji, ...Object.values(ro)], () => ({
      view: ro.view,
      tree: ji
    })), y;
  }
  let A = !1;
  const E = /* @__PURE__ */ new Set(), F = () => {
    for (const T of [...E]) T();
  };
  let H = null, Re = null, je = null;
  const ke = {
    initState: bt(),
    syncQueries: bt(),
    syncMutations: bt(),
    errors: bt(),
    parseResult: bt()
  };
  function Ne(T) {
    if (H?.queryManager === T) return;
    H?.release(), T.activate();
    const N = T.subscribe(F);
    H = {
      queryManager: T,
      release: () => {
        N(), T.dispose();
      }
    };
  }
  const K = (T) => n().onParseResult?.(T.result);
  function ee() {
    const T = h;
    if (!(!A || !T))
      try {
        be(T);
      } finally {
        A && !je && (je = u.listen(a, r));
      }
  }
  function be(T) {
    const { view: N, result: Z } = T;
    Ne(N.queryManager), ke.initState([Z?.stateDeclarations, T.initialState], () => u.initialize(a, Z?.stateDeclarations, T.initialState)), ke.syncQueries([
      N.isStreaming,
      Z?.queryStatements,
      N.queryManager,
      N.evaluationContext,
      T.scriptDeps,
      a.getSnapshot()
    ], () => {
      N.isStreaming || N.queryManager.evaluateStatements(Z?.queryStatements ?? [], N.evaluationContext, { extraDeps: T.scriptDeps });
    }), ke.syncMutations([
      N.isStreaming,
      Z?.mutationStatements,
      N.evaluationContext,
      N.queryManager
    ], () => {
      if (N.isStreaming) return;
      const Q = (Z?.mutationStatements ?? []).map((X) => ({
        statementId: X.statementId,
        toolName: X.toolAST ? G(X.toolAST, N.evaluationContext) : ""
      }));
      N.queryManager.registerMutations(Q);
    }), fe = T, v = y, ke.errors([
      T.inputStreaming,
      T.program,
      Z,
      T.evaluated.result,
      T.querySnapshot
    ], () => we(T)), D && (D = !1, we(T)), ke.parseResult([Z], () => K(T));
  }
  function Ae(T) {
    const N = T.querySnapshot, Z = T.view.queryManager.getSnapshot();
    return Z === N ? !1 : (T.result?.queryStatements ?? []).some(({ statementId: Q }) => !(Q in N) && Q in Z);
  }
  function we(T) {
    p.report({
      response: T.program,
      isStreaming: T.inputStreaming,
      result: T.result,
      library: t,
      parseError: T.parseError,
      runtimeErrors: T.evaluated.runtimeErrors,
      queryErrors: T.querySnapshot.__openui_errors,
      settled: !Ae(T)
    }, n().onError);
  }
  let fe = null, I = !1, D = !1;
  function O() {
    !A || I || (I = !0, queueMicrotask(() => {
      I = !1, !(!A || !fe) && (y !== v ? D = !0 : we(fe));
    }));
  }
  function P() {
    A || (A = !0, Re = a.subscribe(F), h && $ && ($.store !== a.getSnapshot() || $.queries !== h.view.queryManager.getSnapshot()) && F(), ee());
  }
  function ne() {
    A && (A = !1, H?.release(), H = null, ke.syncQueries = bt(), ke.syncMutations = bt(), je?.(), je = null, Re?.(), Re = null, fe = null, v = null, D = !1, p.clearRenderErrors());
  }
  return {
    render: S,
    mount: P,
    commit: ee,
    unmount: ne,
    subscribe(T) {
      return E.add(T), () => {
        E.delete(T);
      };
    },
    retry() {
      if (!h || h.bundleBlocked) return;
      const { queryManager: T } = h.view;
      T.invalidate(Ds(T.getSnapshot()).map((N) => N.statementId));
    },
    getParseResult: () => h?.result ?? null,
    setRenderError(T, N) {
      p.setRenderError(T, N, !!h?.inputStreaming) && O();
    },
    reportOnServer() {
      h && (K(h), we(h));
    }
  };
}
const z = null, Xt = C({
  name: "TextContent",
  description: 'Text block. Supports markdown. Optional size: "small" | "default" | "large" | "small-heavy" | "large-heavy".',
  props: w({ text: m(), size: j(["small", "default", "large", "small-heavy", "large-heavy"]).optional() }),
  component: z
}), en = C({
  name: "MarkDownRenderer",
  description: "Renders markdown text with optional container variant",
  props: w({ textMarkdown: m(), variant: j(["clear", "card", "sunk"]).optional() }),
  component: z
}), tn = C({
  name: "CardHeader",
  description: "Header with optional title and subtitle",
  props: w({ title: m().optional(), subtitle: m().optional() }),
  component: z
}), nn = C({
  name: "Callout",
  description: "Callout banner. Optional visible is a reactive $boolean — auto-dismisses after 3s by setting $visible to false.",
  props: w({ variant: j(["info", "warning", "error", "success", "neutral"]), title: m(), description: m(), visible: et(U().optional()) }),
  component: z
}), rn = C({
  name: "TextCallout",
  description: "Text callout with variant, title, and description",
  props: w({ variant: j(["neutral", "info", "warning", "success", "danger"]).optional(), title: m().optional(), description: m().optional() }),
  component: z
}), on = C({
  name: "CodeBlock",
  description: "Syntax-highlighted code block",
  props: w({ language: m(), codeString: m() }),
  component: z
}), rt = C({
  name: "Image",
  description: "Image with alt text and optional URL",
  props: w({ alt: m(), src: m().optional() }),
  component: z
}), sn = C({
  name: "ImageBlock",
  description: "Image block with loading state",
  props: w({ src: m(), alt: m().optional() }),
  component: z
}), an = C({
  name: "ImageGallery",
  description: "Gallery grid of images with modal preview",
  props: w({ images: L(w({ src: m(), alt: m().optional(), details: m().optional() })) }),
  component: z
}), cn = C({
  name: "Separator",
  description: "Visual divider between content sections",
  props: w({ orientation: j(["horizontal", "vertical"]).optional(), decorative: U().optional() }),
  component: z
}), ln = C({
  name: "Series",
  description: "One data series; use null for a missing value",
  props: w({ category: m(), values: L(R().nullable()) }),
  component: z
}), un = C({
  name: "HorizontalBarChart",
  description: "Horizontal bars; prefer when category labels are long or for ranked lists",
  props: w({ labels: L(m()), series: L(ln.ref), variant: j(["grouped", "stacked"]).optional(), xLabel: m().optional(), yLabel: m().optional() }),
  component: z
}), pn = C({
  name: "RadarChart",
  description: "Spider/web chart; use for comparing multiple variables across one or more entities",
  props: w({ labels: L(m()), series: L(ln.ref) }),
  component: z
}), dn = C({
  name: "PieChart",
  description: "Circular slices; use plucked arrays: PieChart(data.categories, data.values)",
  props: w({ labels: L(m()), values: L(R()), variant: j(["pie", "donut"]).optional(), appearance: j(["circular", "semiCircular"]).optional() }),
  component: z
}), fn = C({
  name: "RadialChart",
  description: "Radial bars; use plucked arrays: RadialChart(data.categories, data.values)",
  props: w({ labels: L(m()), values: L(R()) }),
  component: z
}), hn = C({
  name: "SingleStackedBarChart",
  description: "Single horizontal stacked bar; use plucked arrays: SingleStackedBarChart(data.categories, data.values)",
  props: w({ labels: L(m()), values: L(R()) }),
  component: z
}), Jc = C({
  name: "Point",
  description: "Data point with numeric coordinates",
  props: w({ x: R(), y: R(), z: R().optional() }),
  component: z
}), Wc = C({
  name: "ScatterSeries",
  description: "Named dataset",
  props: w({ name: m(), points: L(Jc.ref) }),
  component: z
}), mn = C({
  name: "ScatterChart",
  description: "X/Y scatter plot; use for correlations, distributions, and clustering",
  props: w({ datasets: L(Wc.ref), xLabel: m().optional(), yLabel: m().optional() }),
  component: z
}), It = C({
  name: "AreaChart",
  description: "Filled area under lines; use for cumulative totals or volume trends over time",
  props: w({ labels: L(m()), series: L(ln.ref), variant: j(["linear", "natural", "step"]).optional(), xLabel: m().optional(), yLabel: m().optional(), height: R().optional() }),
  component: z
}), Ot = C({
  name: "BarChart",
  description: "Vertical bars; use for comparing values across categories with one or more series",
  props: w({ labels: L(m()), series: L(ln.ref), variant: j(["grouped", "stacked"]).optional(), xLabel: m().optional(), yLabel: m().optional(), height: R().optional() }),
  component: z
}), Tt = C({
  name: "LineChart",
  description: "Lines over categories; use for trends and continuous data over time",
  props: w({ labels: L(m()), series: L(ln.ref), variant: j(["linear", "natural", "step"]).optional(), xLabel: m().optional(), yLabel: m().optional(), height: R().optional() }),
  component: z
}), Gc = C({
  name: "Col",
  description: "Column definition — holds label + data array",
  props: w({ label: m(), data: Pe(), type: j(["string", "number", "action"]).optional() }),
  component: z
}), gn = C({
  name: "Table",
  description: "Data table — column-oriented. Each Col holds its own data array.",
  props: w({ columns: L(Gc.ref) }),
  component: z
}), zt = C({
  name: "TagBlock",
  description: "tags is an array of strings; optional size sm | md | lg",
  props: w({ tags: L(m()), size: j(["sm", "md", "lg"]).optional() }),
  component: z
}), $i = C({
  name: "Button",
  description: "Clickable button",
  props: w({ label: m(), action: ft().optional(), variant: j(["primary", "secondary", "tertiary"]).optional(), type: j(["normal", "destructive"]).optional(), size: j(["extra-small", "small", "medium", "large"]).optional() }),
  component: z
}), Rt = C({
  name: "Buttons",
  description: 'Group of Button components. direction: "row" (default) | "column".',
  props: w({ buttons: L($i.ref), direction: j(["row", "column"]).optional() }),
  component: z
}), Kc = C({
  name: "Input",
  description: "",
  props: w({ name: m(), placeholder: m().optional(), type: j(["text", "email", "password", "number", "url"]).optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(m().optional()) }),
  component: z
}), Qc = C({
  name: "TextArea",
  description: "",
  props: w({ name: m(), placeholder: m().optional(), rows: R().optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(m().optional()) }),
  component: z
}), Yc = C({
  name: "SelectItem",
  description: "Option for Select",
  props: w({ value: m(), label: m() }),
  component: z
}), Xc = C({
  name: "Select",
  description: "",
  props: w({ name: m(), items: L(Yc.ref), placeholder: m().optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(m().optional()), size: j(["small", "medium", "large"]).optional() }),
  component: z
}), el = C({
  name: "DatePicker",
  description: "",
  props: w({ name: m(), mode: j(["single", "range"]).optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(Pe().optional()) }),
  component: z
}), tl = C({
  name: "Slider",
  description: "Numeric slider input; supports continuous and discrete (stepped) variants",
  props: w({ name: m(), variant: j(["continuous", "discrete"]), min: R(), max: R(), step: R().optional(), defaultValue: L(R()).optional(), label: m().optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(L(R()).optional()) }),
  component: z
}), nl = C({
  name: "CheckBoxItem",
  description: "",
  props: w({ label: m(), description: m(), name: m(), defaultChecked: U().optional() }),
  component: z
}), rl = C({
  name: "CheckBoxGroup",
  description: "",
  props: w({ name: m(), items: L(nl.ref), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(si(m(), U()).optional()) }),
  component: z
}), ol = C({
  name: "RadioItem",
  description: "",
  props: w({ label: m(), description: m(), value: m() }),
  component: z
}), il = C({
  name: "RadioGroup",
  description: "",
  props: w({ name: m(), items: L(ol.ref), defaultValue: m().optional(), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), value: et(m().optional()) }),
  component: z
}), bn = C({
  name: "Icon",
  description: "A lucide icon by kebab-case name (e.g. 'circle-check'). Optional category picks a topical fallback when the name doesn't resolve.",
  props: w({ name: m(), category: m().optional() }),
  component: z
}), sl = C({
  name: "ChipItem",
  description: "A single selectable chip inside a Chips group, with a value, label and optional icon.",
  props: w({ value: m(), label: m(), icon: Et(bn.ref), disabled: U().optional() }),
  component: z
}), al = C({
  name: "Chips",
  description: "A form field of compact selectable chips for choosing one or many short options; the selection is stored under `name`.",
  props: w({ name: m(), type: j(["single", "multiple"]).default("multiple"), items: L(sl.ref).default([]), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), defaultValue: ie([m(), L(m())]).optional() }),
  component: z
}), cl = C({
  name: "OptionCard",
  description: "A single selectable card inside an OptionCards group, with a value, title, optional subtitle and an optional Icon or Image on top.",
  props: w({ value: m(), title: m(), subtitle: m().optional(), topContent: ie([bn.ref, rt.ref]).optional(), disabled: U().optional() }),
  component: z
}), ll = C({
  name: "OptionCards",
  description: "A form field of selectable cards (title, optional subtitle, optional icon or image) laid out in a responsive grid for choosing one or many options; the selection is stored under `name`.",
  props: w({ name: m(), type: j(["single", "multiple"]).default("single"), items: L(cl.ref).default([]), rules: w({ required: U().optional(), email: U().optional(), url: U().optional(), numeric: U().optional(), min: R().optional(), max: R().optional(), minLength: R().optional(), maxLength: R().optional(), pattern: m().optional() }).optional(), defaultValue: ie([m(), L(m())]).optional() }),
  component: z
}), ul = C({
  name: "FormControl",
  description: "Field with label, input component, and optional hint text",
  props: w({ label: m(), input: ie([Kc.ref, Qc.ref, Xc.ref, el.ref, tl.ref, rl.ref, il.ref, al.ref, ll.ref]), hint: m().optional() }),
  component: z
}), yn = C({
  name: "Form",
  description: "Form container with fields and explicit action buttons",
  props: w({ name: m(), buttons: Rt.ref, fields: L(ul.ref).default([]) }),
  component: z
}), vn = C({
  name: "IconButton",
  description: "Icon-only button. name is the accessible label and the action label; icon is an Icon; action fires on click.",
  props: w({ name: m(), icon: bn.ref, action: ft().optional(), variant: j(["primary", "secondary", "tertiary"]).optional(), size: j(["extra-small", "small", "medium", "large"]).optional(), shape: j(["square", "circle"]).optional() }),
  component: z
}), pl = C({
  name: "StepsItem",
  description: "title and details text for one step",
  props: w({ title: m(), details: m() }),
  component: z
}), wn = C({
  name: "Steps",
  description: "Step-by-step guide",
  props: w({ items: L(pl.ref) }),
  component: z
}), $n = C({
  name: "InlineHeader",
  description: "Compact section heading with an optional one-line description, for use inside cards.",
  props: w({ heading: m(), description: m().optional() }),
  component: z
}), jt = C({
  name: "EntityList",
  description: "Two-column key/value rows (left label, right value). size 'default' supports optional header and footer rows; rightVariant 'number' uses tabular numbers.",
  props: w({ rows: L(w({ left: m(), right: m(), rightVariant: j(["text", "number"]).default("text") })).default([]), size: j(["small", "default"]).default("default"), header: w({ left: m(), right: m(), rightVariant: j(["text", "number"]).default("text") }).optional(), footer: w({ left: m(), right: m(), rightVariant: j(["text", "number"]).default("text") }).optional() }),
  component: z
}), _n = C({
  name: "EditableTable",
  description: "Spreadsheet-like table whose cells the user can edit inline (text, number, url, date, select columns); edits are saved back as a form field",
  props: w({ name: m().default(""), columns: L(w({ type: j(["text", "number", "date-single", "select", "url"]), key: m().default("default"), header: m().default(""), width: R().optional(), options: L(w({ value: m(), label: m() })).optional() })).default([]), data: L(w({ id: m(), values: L(ie([m(), R()])) })).default([]) }),
  component: z
}), qn = C({
  name: "IconText",
  description: "An icon badge with a title and optional subtitle, laid out horizontally or vertically. iconVariant sets the badge color.",
  props: w({ icon: bn.ref, iconVariant: j(["neutral", "info", "success", "warning", "danger", "inverted", "filled", "soft"]).default("neutral"), iconSize: j(["xs", "s", "m", "l", "xl", "sm", "md", "lg"]).default("m"), title: m(), subtitle: m().optional(), bold: U().default(!1), layout: j(["horizontal", "vertical"]).default("horizontal") }),
  component: z
}), eo = C({
  name: "ImageText",
  description: "A small square image (thumbnail/avatar) with a title and optional subtitle. src must be a real image URL.",
  props: w({ src: m(), alt: m().optional(), title: m(), subtitle: m().optional(), bold: U().default(!1), layout: j(["horizontal", "vertical"]).default("horizontal"), imageSize: R().optional() }),
  component: z
}), Vn = C({
  name: "Text",
  description: "Plain text line with optional subtext. variant 'number' uses tabular number styling; subtextVariant 'metric' colors a leading +/- subtext green/red.",
  props: w({ variant: j(["text", "number"]).default("text"), value: m(), subtext: m().optional(), subtextVariant: j(["text", "number", "metric"]).default("text"), size: j(["xs", "sm", "md", "lg"]).default("sm") }),
  component: z
}), Hn = C({
  name: "BoldText",
  description: "Emphasized (bold) text line with optional subtext. variant 'number' uses tabular number styling; subtextVariant 'metric' colors a leading +/- subtext green/red.",
  props: w({ variant: j(["text", "number"]).default("text"), value: m(), subtext: m().optional(), subtextVariant: j(["text", "number", "metric"]).default("text"), size: j(["xs", "sm", "md", "lg"]).default("sm") }),
  component: z
}), dl = C({
  name: "SnippetCardItem",
  description: "One row-style snippet card: a label on the left (IconText or ImageText) and an optional value on the right (Text or BoldText).",
  props: w({ id: m().optional(), lhs: ie([qn.ref, eo.ref]), rhs: ie([Vn.ref, Hn.ref]).optional() }),
  component: z
}), xn = C({
  name: "SnippetCardBlock",
  description: "A responsive grid of compact label/value cards (2 per row) for showing several short facts side by side; optionally clickable with a shared action.",
  props: w({ items: L(dl.ref).min(2), layout: j(["grid"]).default("grid"), responsive: U().default(!0), action: ft().optional(), gap: ie([R(), m()]).optional() }),
  component: z
}), _i = C({
  name: "MetricIndicatorInline",
  description: "Headline metric value with an optional +/- percentage trend and subtext, all on one line.",
  props: w({ value: m(), subtext: m().optional(), trend: w({ direction: j(["up", "down"]), value: R() }).optional() }),
  component: z
}), fl = C({
  name: "OverviewCardItem",
  description: "One overview card: a heading slot at the top (IconText, ImageText or Text) and an optional MetricIndicatorInline at the bottom.",
  props: w({ id: m().optional(), top: ie([qn.ref, eo.ref, Vn.ref]), bottom: Et(_i.ref) }),
  component: z
}), kn = C({
  name: "OverviewCardBlock",
  description: "A grid or horizontal carousel of compact overview cards, each with a heading (icon/image/text) on top and an inline metric below; optionally clickable with a shared action.",
  props: w({ items: L(fl.ref).min(2), layout: j(["grid", "carousel"]).default("grid"), responsive: U().default(!0), action: ft().optional(), gap: ie([R(), m()]).optional() }),
  component: z
}), xi = C({
  name: "Tag",
  description: "Styled tag/badge with optional Icon and variant",
  props: w({ text: m(), icon: Et(bn.ref), size: j(["sm", "md", "lg"]).optional(), variant: j(["neutral", "info", "success", "warning", "danger"]).optional() }),
  component: z
}), hl = C({
  name: "ContextCardItem",
  description: "A single card inside a ContextCardBlock: a title (plain string or Tag), an optional markdown body, and an optional gray tint or background image.",
  props: w({ id: m().optional(), title: ie([m(), xi.ref]), body: m().optional(), bgColor: j(["gray"]).optional(), bgImageSrc: m().optional(), bgImageAlt: m().optional() }),
  component: z
}), Sn = C({
  name: "ContextCardBlock",
  description: "A grid or carousel of compact tinted context cards (title or tag plus a short bold body); an optional action makes every card clickable.",
  props: w({ items: L(hl.ref).min(2), layout: j(["grid", "carousel"]).default("grid"), responsive: U().default(!0), action: ft().optional(), gap: ie([R(), m()]).optional() }),
  component: z
}), ml = C({
  name: "ImageTextLarge",
  description: "A full-width banner image above a bold title and optional subtitle. src must be a real image URL.",
  props: w({ src: m(), alt: m().optional(), title: m(), subtitle: m().optional(), bold: U().default(!1) }),
  component: z
}), gl = C({
  name: "ListItem",
  description: "Item in a ListBlock — displays a title with an optional subtitle and image. When action is provided, the item becomes clickable.",
  props: w({ title: m(), subtitle: m().optional(), image: w({ src: m(), alt: m() }).optional(), actionLabel: m().optional(), action: ft().optional() }),
  component: z
}), bl = C({
  name: "ListBlock",
  description: "A list of items with number or image indicators. Each item can optionally have an action. size small renders a compact list.",
  props: w({ items: L(gl.ref), variant: j(["number", "image"]).optional(), size: j(["default", "small"]).optional() }),
  component: z
}), yl = C({
  name: "MetricIndicatorWithStrikethrough",
  description: "Headline metric value with an optional struck-through previousValue, a +/- percentage trend, and subtext below.",
  props: w({ value: m(), subtext: m().optional(), previousValue: m().optional(), trend: w({ direction: j(["up", "down"]), value: R() }).optional() }),
  component: z
}), vl = C({
  name: "CompositeCardItem",
  description: "A single card inside a CompositeCardBlock: an optional header (icon/image/text), a stack of body elements (text, metrics, charts, lists, tags), and an optional price/button footer.",
  props: w({ id: m().optional(), header: ie([qn.ref, eo.ref, ml.ref, Vn.ref, rt.ref]).optional(), body: L(ie([Vn.ref, Hn.ref, _i.ref, qn.ref, rt.ref, It.ref, Ot.ref, Tt.ref, bl.ref, zt.ref, jt.ref])).default([]), footer: w({ price: ie([Hn.ref, yl.ref]).optional(), button: Et($i.ref) }).optional() }),
  component: z
}), En = C({
  name: "CompositeCardBlock",
  description: "A two-per-row grid or carousel of rich cards, each with an optional header, stacked body content (text, metrics, charts, lists, tags) and a price/button footer; an optional action makes every card clickable.",
  props: w({ items: L(vl.ref).min(2), layout: j(["grid", "carousel"]).default("grid"), responsive: U().default(!0), action: ft().optional(), gap: ie([R(), m()]).optional() }),
  component: z
}), wl = C({
  name: "VisualCardItem",
  description: "A single photo-first card inside a VisualCardBlock: a BoldText body panel, an optional Tag, and a background image (bgImageSrc must be a real URL; bgImageAlt is its alt text).",
  props: w({ body: Hn.ref, id: m().optional(), bgImageSrc: m().optional(), tag: Et(xi.ref), bgImageAlt: m().optional() }),
  component: z
}), An = C({
  name: "VisualCardBlock",
  description: "A grid or carousel of photo-first cards: a full-bleed background image with a tag on top and a bold text panel at the bottom; an optional action makes every card clickable.",
  props: w({ items: L(wl.ref).min(2), layout: j(["grid", "carousel"]).default("grid"), responsive: U().default(!0), action: ft().optional(), gap: ie([R(), m()]).optional() }),
  component: z
}), $l = C({
  name: "TabItem",
  description: "value is unique id, trigger is tab label, content is array of components",
  props: w({ value: m(), trigger: m(), content: L(ie([Xt.ref, en.ref, tn.ref, nn.ref, rn.ref, on.ref, rt.ref, sn.ref, an.ref, cn.ref, un.ref, pn.ref, dn.ref, fn.ref, hn.ref, mn.ref, It.ref, Ot.ref, Tt.ref, gn.ref, zt.ref, yn.ref, Rt.ref, vn.ref, wn.ref, $n.ref, jt.ref, _n.ref, xn.ref, kn.ref, Sn.ref, En.ref, An.ref])) }),
  component: z
}), _l = C({
  name: "Tabs",
  description: "Tabbed container",
  props: w({ items: L($l.ref) }),
  component: z
}), xl = C({
  name: "Carousel",
  description: "Horizontal scrollable carousel",
  props: w({ children: L(L(ie([Xt.ref, en.ref, tn.ref, nn.ref, rn.ref, on.ref, rt.ref, sn.ref, an.ref, cn.ref, un.ref, pn.ref, dn.ref, fn.ref, hn.ref, mn.ref, It.ref, Ot.ref, Tt.ref, gn.ref, zt.ref, yn.ref, Rt.ref, vn.ref, wn.ref, $n.ref, jt.ref, _n.ref, xn.ref, kn.ref, Sn.ref, En.ref, An.ref]))), variant: j(["card", "sunk"]).optional() }),
  component: z
}), kl = C({
  name: "Stack",
  description: 'Flex container. direction: "row"|"column" (default "column"). gap: "none"|"xs"|"s"|"m"|"l"|"xl"|"2xl" (default "m"). align: "start"|"center"|"end"|"stretch"|"baseline". justify: "start"|"center"|"end"|"between"|"around"|"evenly".',
  props: w({ children: L(Pe()), direction: j(["row", "column"]).optional(), gap: j(["none", "xs", "s", "m", "l", "xl", "2xl"]).optional(), align: j(["start", "center", "end", "stretch", "baseline"]).optional(), justify: j(["start", "center", "end", "between", "around", "evenly"]).optional(), wrap: U().optional() }),
  component: z
}), Ib = C({
  name: "Card",
  description: 'Styled container. variant: "card" (default, elevated) | "sunk" (recessed) | "clear" (transparent). Always full width. Accepts all Stack flex params (default: direction "column"). Cards flex to share space in row/wrap layouts.',
  props: w({ children: L(ie([Xt.ref, en.ref, tn.ref, nn.ref, rn.ref, on.ref, rt.ref, sn.ref, an.ref, cn.ref, un.ref, pn.ref, dn.ref, fn.ref, hn.ref, mn.ref, It.ref, Ot.ref, Tt.ref, gn.ref, zt.ref, yn.ref, Rt.ref, vn.ref, wn.ref, $n.ref, jt.ref, _n.ref, xn.ref, kn.ref, Sn.ref, En.ref, An.ref, _l.ref, xl.ref, kl.ref])), variant: j(["card", "sunk", "clear"]).optional(), direction: j(["row", "column"]).optional(), gap: j(["none", "xs", "s", "m", "l", "xl", "2xl"]).optional(), align: j(["start", "center", "end", "stretch", "baseline"]).optional(), justify: j(["start", "center", "end", "between", "around", "evenly"]).optional(), wrap: U().optional() }),
  component: z
}), Ob = C({
  name: "Slice",
  description: "One slice with label and numeric value",
  props: w({ category: m(), value: R() }),
  component: z
}), Tb = C({
  name: "Label",
  description: "Text label",
  props: w({ text: m() }),
  component: z
}), Sl = C({
  name: "SwitchItem",
  description: "Individual switch toggle",
  props: w({ label: m().optional(), description: m().optional(), name: m(), defaultChecked: U().optional() }),
  component: z
}), zb = C({
  name: "SwitchGroup",
  description: "Group of switch toggles",
  props: w({ name: m(), items: L(Sl.ref), variant: j(["clear", "card", "sunk"]).optional(), value: et(si(m(), U()).optional()) }),
  component: z
}), El = C({
  name: "AccordionItem",
  description: "value is unique id, trigger is section title",
  props: w({ value: m(), trigger: m(), content: L(ie([Xt.ref, en.ref, tn.ref, nn.ref, rn.ref, on.ref, rt.ref, sn.ref, an.ref, cn.ref, un.ref, pn.ref, dn.ref, fn.ref, hn.ref, mn.ref, It.ref, Ot.ref, Tt.ref, gn.ref, zt.ref, yn.ref, Rt.ref, vn.ref, wn.ref, $n.ref, jt.ref, _n.ref, xn.ref, kn.ref, Sn.ref, En.ref, An.ref])) }),
  component: z
}), Rb = C({
  name: "Accordion",
  description: "Collapsible sections",
  props: w({ items: L(El.ref) }),
  component: z
}), jb = C({
  name: "Modal",
  description: "Modal dialog. open is a reactive $boolean binding — set to true to open, X/Escape/backdrop auto-closes. Put Form with buttons inside children.",
  props: w({ title: m(), open: et(U().optional()), children: L(ie([Xt.ref, en.ref, tn.ref, nn.ref, rn.ref, on.ref, rt.ref, sn.ref, an.ref, cn.ref, un.ref, pn.ref, dn.ref, fn.ref, hn.ref, mn.ref, It.ref, Ot.ref, Tt.ref, gn.ref, zt.ref, yn.ref, Rt.ref, vn.ref, wn.ref, $n.ref, jt.ref, _n.ref, xn.ref, kn.ref, Sn.ref, En.ref, An.ref])), size: j(["sm", "md", "lg"]).optional() }),
  component: z
}), Nb = [Ib, tn, Xt, en, nn, rn, rt, sn, an, on, $n, gn, Gc, _n, Ot, Tt, It, pn, un, ln, dn, fn, hn, Ob, mn, Wc, Jc, yn, ul, Tb, Kc, Qc, Xc, Yc, el, tl, rl, nl, il, ol, zb, Sl, sl, al, cl, ll, $i, Rt, vn, kl, _l, $l, Rb, El, wn, pl, xl, cn, zt, xi, bn, jt, bl, gl, Vn, Hn, qn, eo, ml, _i, yl, dl, xn, fl, kn, hl, Sn, vl, En, wl, An, jb], Mb = [
  {
    name: "Layout",
    components: [
      "Stack",
      "Tabs",
      "TabItem",
      "Accordion",
      "AccordionItem",
      "Steps",
      "StepsItem",
      "Carousel",
      "Separator",
      "Modal"
    ],
    notes: [
      '- For grid-like layouts, use Stack with direction "row" and wrap set to true.',
      '- Prefer justify "start" (or omit justify) with wrap=true for stable columns instead of uneven gutters.',
      "- Use nested Stacks when you need explicit rows/sections.",
      '- Show/hide sections: $editId != "" ? Card([editForm]) : null',
      '- Modal: Modal("Title", $showModal, [content]) — $showModal is boolean, X/Escape auto-closes. Put Form with its own buttons inside children.',
      "- Use Tabs for alternative views (chart types, data sections) — no $variable needed",
      "- Shared filter across Tabs: same $days binding in Query args works across all TabItems"
    ]
  },
  {
    name: "Content",
    components: [
      "Card",
      "CardHeader",
      "TextContent",
      "MarkDownRenderer",
      "Callout",
      "TextCallout",
      "Image",
      "ImageBlock",
      "ImageGallery",
      "CodeBlock",
      "InlineHeader"
    ],
    notes: [
      "- InlineHeader is a compact heading + description pair for labelling a block (lighter than CardHeader).",
      '- Use Cards to group related KPIs or sections. Stack with direction "row" for side-by-side layouts.',
      '- Success toast: Callout("success", "Saved", "Done.", $showSuccess) — use @Set($showSuccess, true) in save action, auto-dismisses after 3s. For errors: result.status == "error" ? Callout("error", "Failed", result.error) : null',
      '- KPI card: Card([TextContent("Label", "small"), TextContent("" + @Count(@Filter(data.rows, "field", "==", "value")), "large-heavy")])'
    ]
  },
  {
    name: "Tables",
    components: [
      "Table",
      "Col",
      "EditableTable"
    ],
    notes: [
      "- EditableTable lets the user edit cells inline. Give it a unique name, columns of { type, key, header } with type one of text | number | date-single | select | url (select also needs options: [{ value, label }]).",
      "- data is an array of { id, values } rows where values are ordered positionally to match columns. Edited data is submitted when the user clicks Save Changes.",
      '- Table is COLUMN-oriented: Table([Col("Label", dataArray), Col("Count", countArray, "number")]). Use array pluck for data: data.rows.fieldName',
      '- Col data can be component arrays for styled cells: Col("Status", @Each(data.rows, "item", Tag(item.status, null, "sm", item.status == "open" ? "success" : "danger")))',
      '- Row actions: Col("Actions", @Each(data.rows, "t", Button("Edit", Action([@Set($showEdit, true), @Set($editId, t.id)]))))',
      '- Sortable: sorted = @Sort(data.rows, $sortField, "desc"). Bind $sortField to Select. Use sorted.fieldName for Col data',
      '- Searchable: filtered = @Filter(data.rows, "title", "contains", $search). Bind $search to Input',
      "- Chain sort + filter: filtered = @Filter(...) then sorted = @Sort(filtered, ...) — use sorted for both Table and Charts",
      '- Empty state: @Count(data.rows) > 0 ? Table([...]) : TextContent("No data yet")'
    ]
  },
  {
    name: "Charts (2D)",
    components: [
      "BarChart",
      "LineChart",
      "AreaChart",
      "RadarChart",
      "HorizontalBarChart",
      "Series"
    ],
    notes: [
      '- Charts accept column arrays: LineChart(labels, [Series("Name", values)]). Use array pluck: LineChart(data.rows.day, [Series("Views", data.rows.views)])',
      "- Use Cards to wrap charts with CardHeader for titled sections",
      "- Chart + Table from same source: use @Sort or @Filter result for both LineChart and Table Col data",
      '- Multiple chart views: use Tabs — Tabs([TabItem("line", "Line", [LineChart(...)]), TabItem("bar", "Bar", [BarChart(...)])])'
    ]
  },
  {
    name: "Charts (1D)",
    components: [
      "PieChart",
      "RadialChart",
      "SingleStackedBarChart",
      "Slice"
    ],
    notes: [
      "- PieChart and BarChart need NUMBERS, not objects. For list data, use @Count(@Filter(...)) to aggregate:",
      '- PieChart from list: `PieChart(["Low", "Med", "High"], [@Count(@Filter(data.rows, "priority", "==", "low")), @Count(@Filter(data.rows, "priority", "==", "medium")), @Count(@Filter(data.rows, "priority", "==", "high"))], "donut")`',
      '- KPI from count: `TextContent("" + @Count(@Filter(data.rows, "status", "==", "open")), "large-heavy")`'
    ]
  },
  {
    name: "Charts (Scatter)",
    components: [
      "ScatterChart",
      "ScatterSeries",
      "Point"
    ]
  },
  {
    name: "Forms",
    components: [
      "Form",
      "FormControl",
      "Label",
      "Input",
      "TextArea",
      "Select",
      "SelectItem",
      "DatePicker",
      "Slider",
      "CheckBoxGroup",
      "CheckBoxItem",
      "RadioGroup",
      "RadioItem",
      "SwitchGroup",
      "SwitchItem",
      "Chips",
      "ChipItem",
      "OptionCards",
      "OptionCard"
    ],
    notes: [
      "- Chips: compact single/multiple selection pills. Use ChipItem references for each option.",
      "- OptionCards: larger selectable cards with title, subtitle and an optional Icon or Image on top. Use OptionCard references for each option.",
      "- For Form fields, define EACH FormControl as its own reference — do NOT inline all controls in one array. This allows progressive field-by-field streaming.",
      "- NEVER nest Form inside Form — each Form should be a standalone container.",
      "- Form requires explicit buttons. Always pass a Buttons(...) reference as the third Form argument.",
      "- rules is an optional object: {required: true, email: true, minLength: 8, maxLength: 100}",
      "- Available rules: required, email, min, max, minLength, maxLength, pattern, url, numeric",
      "- The renderer shows error messages automatically — do NOT generate error text in the UI",
      '- Conditional fields: $country == "US" ? stateField : $country == "UK" ? postcodeField : addressField',
      '- Edit form in Modal: Modal("Edit", $showEdit, [Form("edit", Buttons([saveBtn, cancelBtn]), [fields...])]). Save button should include @Set($showEdit, false) to close modal.'
    ]
  },
  {
    name: "Buttons",
    components: [
      "Button",
      "Buttons",
      "IconButton"
    ],
    notes: [
      "- Icon renders a lucide icon by kebab-case name; it is also used as the icon of IconButton, IconText and OptionCard.",
      '- Toggle in @Each: @Each(rows, "t", Button(t.status == "open" ? "Close" : "Reopen", Action([...])))'
    ]
  },
  {
    name: "Data Display",
    components: [
      "TagBlock",
      "Tag",
      "Icon",
      "EntityList",
      "ListBlock",
      "ListItem"
    ],
    notes: [
      '- Color-mapped Tag: Tag(value, null, "sm", value == "high" ? "danger" : value == "medium" ? "warning" : "neutral")',
      "- EntityList is a compact two-column list of { left, right } rows (e.g. name / value). size='default' also supports a header and footer row; size='small' does not.",
      "- ListBlock is a numbered or image list of ListItem references. An action on ListItem is optional."
    ]
  },
  {
    name: "Cards",
    components: [
      "SnippetCardBlock",
      "SnippetCardItem",
      "OverviewCardBlock",
      "OverviewCardItem",
      "ContextCardBlock",
      "ContextCardItem",
      "CompositeCardBlock",
      "CompositeCardItem",
      "VisualCardBlock",
      "VisualCardItem",
      "Text",
      "BoldText",
      "IconText",
      "ImageText",
      "ImageTextLarge",
      "MetricIndicatorInline",
      "MetricIndicatorWithStrikethrough"
    ],
    notes: [
      "- Card blocks lay out 2+ items in a responsive grid (or carousel where supported). Every item in a block must have the same structure.",
      "- SnippetCardItem: small card with lhs (IconText | ImageText) and optional rhs (Text | BoldText) — good for key/value facts.",
      "- OverviewCardItem: small card with top (IconText | ImageText | Text) and optional bottom MetricIndicatorInline — good for KPIs.",
      "- ContextCardItem: medium card with a title (string or Tag), body text and optional background image — good for summaries.",
      "- CompositeCardItem: rich card with header, body array (Text, BoldText, MetricIndicatorInline, IconText, Image, charts, ListBlock, TagBlock, EntityList) and footer (price + Button) — good for products/offers.",
      "- VisualCardItem: image-first card with a BoldText body and optional Tag.",
      "- Text / BoldText / IconText / ImageText / ImageTextLarge / MetricIndicator* are the inline building blocks used INSIDE card items; do not place them directly in the root Card."
    ]
  }
], Pb = null, yt = L(m()), Lb = Ce({
  name: "Upper",
  description: "The text in upper case",
  params: w({ text: m() }),
  returns: m(),
  fn: ({ text: e }) => String(e ?? "").toUpperCase()
}), Db = $t({
  name: "CopyToClipboard",
  description: "Copies text to the clipboard",
  params: w({ text: m() })
}), ge = (e, t, n) => C({ name: e, description: t, props: n, component: Pb }), Al = [
  ge("Metric", "The screen's answer: a labeled number, drawn like Home Assistant's entity card. The label reads on from the number.", w({ label: m(), value: R() })),
  ge("Entity", "A Home Assistant entity as a tile card: name, state, and a tap to toggle or open it", w({ entity_id: m() })),
  ge("History", "A history graph of one or more entities over the last hours (default 24)", w({ entity_ids: yt, hours: R().optional() })),
  ge("Gauge", "A gauge card for one numeric entity, between min and max (default 0 and 100)", w({ entity_id: m(), min: R().optional(), max: R().optional() })),
  ge("Thermostat", "The thermostat card: a dial to set a climate entity's target temperature", w({ entity_id: m() })),
  ge("LightDial", "The light card: a big brightness dial for one light", w({ entity_id: m() })),
  ge("Humidifier", "The humidifier card: a dial for a humidifier's target humidity", w({ entity_id: m() })),
  ge("MediaControl", "The media control card for a media_player: artwork, title, play/pause, volume", w({ entity_id: m() })),
  ge("Weather", "The weather forecast card for a weather entity", w({ entity_id: m(), forecast: j(["daily", "hourly"]).optional() })),
  ge("AlarmPanel", "The alarm panel card: arm and disarm an alarm_control_panel with a keypad", w({ entity_id: m() })),
  ge("EntityButton", "A big button card that toggles one entity (a light, switch, scene or script)", w({ entity_id: m(), name: m().optional() })),
  ge("Glance", "A glance card: several entities in one row, icon and state each", w({ entity_ids: yt, title: m().optional() })),
  ge("Entities", "An entities card: a titled list of entities with their toggles and states", w({ entity_ids: yt, title: m().optional() })),
  ge("Sensor", "A sensor card: the current value and a small graph of the last hours (default 24)", w({ entity_id: m(), hours: R().optional() })),
  ge("StatisticsGraph", "A statistics graph of long-term statistics: energy per day, temperature per hour", w({ entity_ids: yt, period: j(["5minute", "hour", "day", "week", "month"]).optional(), days: R().optional(), chart_type: j(["line", "bar"]).optional() })),
  ge("Statistic", "One statistic of an entity over a calendar period, e.g. the change of an energy meter today", w({ entity_id: m(), stat_type: j(["change", "mean", "min", "max"]).optional(), period: j(["today", "yesterday", "this_week", "last_week", "this_month"]).optional() })),
  ge("Logbook", "A logbook card: what happened to these entities in the last hours (default 24)", w({ entity_ids: yt, hours: R().optional() })),
  ge("AreaCard", "An area card: the area's picture or icon with its sensors and lights", w({ area_id: m() })),
  ge("TodoList", "A to-do list card for a todo entity, with add and check off", w({ entity_id: m() })),
  ge("Calendar", "A calendar card with the events of calendar entities", w({ entity_ids: yt, view: j(["dayGridMonth", "dayGridDay", "listWeek"]).optional() })),
  ge("MapCard", "A map card with the location of person, device_tracker or zone entities", w({ entity_ids: yt, hours: R().optional() }))
], Bb = Al.map((e) => e.name), Ub = wi({
  components: [...Nb, ...Al],
  componentGroups: [
    ...Mb,
    {
      name: "Home Assistant",
      components: Bb,
      notes: [
        "- These render Home Assistant's own cards and update live. Use them for real devices and sensors.",
        "- Only use entity ids from the context you were given, domain included."
      ]
    }
  ],
  functions: [Lb],
  actions: [Db],
  root: "Stack",
  id: "openui-home-assistant"
}), Po = { unresolved: /* @__PURE__ */ new Set(), queries: /* @__PURE__ */ new Set(), waiting: /* @__PURE__ */ new Set(), waitingNames: /* @__PURE__ */ new Set(), slots: /* @__PURE__ */ new Map(), dropped: /* @__PURE__ */ new Map() };
class Zb {
  constructor(t = {}) {
    this.mounted = !1, this.disposed = !1, this.errors = [], this.runtime = Cb({
      library: t.library ?? Ub,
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
    const { view: r, tree: o } = this.runtime.render(t, n), i = this.runtime.getParseResult();
    return { view: r, root: o.root, result: i, pending: qb(i, r) };
  }
  /** Query statements reading the given tools, so a state change can refetch only those. */
  queriesUsing(t, n) {
    return (this.runtime.getParseResult()?.queryStatements ?? []).filter((o) => o.toolAST && t.has(String(G(o.toolAST, n.evaluationContext)))).map((o) => o.statementId);
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.stop(), this.runtime.unmount());
  }
}
const Fb = [/* @__PURE__ */ new WeakMap(), /* @__PURE__ */ new WeakMap()], Bs = (e) => e.replace(/"(?:[^"\\]|\\.)*(?:"|$)|'(?:[^'\\]|\\.)*(?:'|$)/g, '""').match(/(?<![.\w$@])[A-Za-z_]\w*/g) ?? [];
function qb(e, t) {
  if (!e) return Po;
  const n = t.queryManager.getSnapshot(), r = /* @__PURE__ */ new Set();
  for (const { statementId: h } of e.queryStatements ?? []) {
    const y = n.__openui_loading.includes(h) && !n.__openui_refetching.includes(h);
    (t.isStreaming || !(h in n) || y) && r.add(h);
  }
  const o = Fb[t.isStreaming ? 0 : 1], i = o.get(e);
  if (i && Hb(i.queries, r)) return i;
  const s = new Set(e.meta.unresolved), a = t.isStreaming ? s : /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), p = Vb(e);
  if (p) {
    const h = Object.entries(p.formulas ?? {});
    for (let y = !0; y; ) {
      y = !1;
      for (const [v, g] of h)
        !l.has(v) && Bs(g).some((k) => r.has(k) || l.has(k) || a.has(k)) && (l.add(v), y = !0);
    }
    for (const [y, v] of Object.entries(p.components)) {
      const g = {};
      for (const [k, $] of Object.entries(v.props)) {
        const _ = Jb($.expr);
        if (_) {
          g[k] = _;
          continue;
        }
        k !== "action" && ($.queries.some((S) => r.has(S)) || Bs($.expr).some((S) => a.has(S) || l.has(S))) && c.add(y);
      }
      Object.keys(g).length && u.set(y, g);
    }
  }
  const d = /* @__PURE__ */ new Map();
  for (const h of e.meta.errors ?? []) {
    const { statementId: y, component: v } = h;
    h.code === "null-required" && y && v && (t.isStreaming || c.has(y)) && d.set(y, v);
  }
  const f = { unresolved: s, queries: r, waiting: c, waitingNames: l, slots: u, dropped: d };
  return o.set(e, f), f;
}
function Vb(e) {
  try {
    return cb(e);
  } catch {
    return null;
  }
}
const Hb = (e, t) => e.size === t.size && [...e].every((n) => t.has(n));
function Jb(e) {
  const t = e.trim();
  if (!t.startsWith("[")) return null;
  const n = [];
  let r = 0, o = !1, i = "";
  for (let s = 1; s < t.length; s++) {
    const a = t[s];
    if (o) {
      i += a, a === "\\" ? i += t[++s] ?? "" : a === '"' && (o = !1);
      continue;
    }
    if (a === '"') o = !0;
    else if ("([{".includes(a)) r++;
    else if (")]}".includes(a)) {
      if (r === 0) break;
      r--;
    } else if (a === "," && r === 0) {
      n.push(i), i = "";
      continue;
    }
    i += a;
  }
  return i.trim() && n.push(i), n.map((s) => /^\s*[A-Za-z_]\w*\s*$/.test(s) ? s.trim() : null);
}
function V(e = "") {
  const t = document.createElement("div");
  return e && (t.className = e), t;
}
function xe(e, t = "") {
  const n = document.createElement(e);
  return t && (n.className = t), n;
}
function Xe(e, t) {
  const n = document.createElement(customElements.get(e) ? e : t);
  return n.classList.add(`oui-${t}`), t === "button" && n.setAttribute("type", "button"), n;
}
function Lo(e, t) {
  const n = document.createElement("option");
  return n.value = t, n.textContent = e, n;
}
function $e(e, t, n) {
  n === null ? e.removeAttribute(t) : e.getAttribute(t) !== n && e.setAttribute(t, n);
}
function me(e, t) {
  e.textContent !== t && (e.textContent = t);
}
function Be(e) {
  return e.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
}
function se(e, t) {
  for (t.forEach((n, r) => {
    const o = e.children[r];
    o !== n && e.insertBefore(n, o ?? null);
  }); e.children.length > t.length; ) e.lastElementChild.remove();
}
function Ue(e, t) {
  e.__ouiHtml !== t && (e.__ouiHtml = t, e.innerHTML = t);
}
const b = (e) => e == null ? "" : String(e), re = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t, q = (e) => Array.isArray(e) ? e : e == null ? [] : [e];
function Jn(e) {
  const t = e.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function pt(e) {
  return typeof e != "number" || !Number.isFinite(e) ? b(e) : e.toLocaleString(void 0, { maximumFractionDigits: Math.abs(e) < 10 ? 2 : 1 });
}
function At(e) {
  const t = b(e).trim();
  return /^(https?:|data:image\/|\/)/i.test(t) ? t : "";
}
const De = 600, Me = (e) => `var(--oui-chart-${e % 8 + 1})`, he = (e) => Be(b(e)), Ee = (e) => pt(Math.round(e * 100) / 100);
function Ln(e) {
  return q(e).flatMap((t) => {
    const n = t?.props;
    return n ? [{ category: b(n.category), values: q(n.values).map((r) => typeof r == "number" && Number.isFinite(r) ? r : null) }] : [];
  });
}
function Do(e, t, n = 5) {
  t > e || (t = e + 1);
  const r = (t - e) / n, o = 10 ** Math.floor(Math.log10(r)), i = [1, 2, 2.5, 5, 10].map((a) => a * o).find((a) => a >= r) ?? r, s = [];
  for (let a = Math.floor(e / i) * i; a <= t + i * 0.5; a += i) s.push(Math.round(a / i) * i);
  return s[s.length - 1] < t && s.push(s[s.length - 1] + i), s;
}
function ki(e) {
  return e.length < 2 ? "" : `<div class="oui-legend">${e.map((t, n) => `<span><i style="background:${Me(n)}"></i>${he(t)}</span>`).join("")}</div>`;
}
function Xn(e, t, n) {
  return `<svg class="oui-chart" viewBox="0 0 ${De} ${e}" width="100%" role="img" aria-label="${he(n)}" preserveAspectRatio="xMidYMid meet">${t}</svg>`;
}
function Cl(e, t) {
  return t.map((n) => `${n.category}: ${e.map((r, o) => `${r} ${n.values[o] ?? "-"}`).join(", ")}`).join("; ");
}
function Wb(e, t) {
  if (!e.length) return "";
  if (t === "step")
    return e.map(([n, r], o) => o === 0 ? `M${n},${r}` : `H${n}V${r}`).join("");
  if (t === "natural" && e.length > 2) {
    let n = `M${e[0][0]},${e[0][1]}`;
    for (let r = 1; r < e.length; r++) {
      const [o, i] = e[r - 1], [s, a] = e[r], c = (s - o) / 3, l = e[r - 2] ?? e[r - 1], u = e[r + 1] ?? e[r], p = (a - l[1]) / Math.max(1, s - l[0]), d = (u[1] - i) / Math.max(1, u[0] - o);
      n += `C${o + c},${i + p * c} ${s - c},${a - d * c} ${s},${a}`;
    }
    return n;
  }
  return e.map(([n, r], o) => `${o ? "L" : "M"}${n},${r}`).join("");
}
function gr(e, t, n, r = {}) {
  const o = q(t).map(b), i = Math.max(o.length, ...n.map((K) => K.values.length), 0), s = r.variant === "stacked", a = e === "hbar", l = a ? Math.max(120, i * Math.max(28, n.length * 14 + 10) + 50) : Math.max(140, Math.min(480, re(r.height, 240))), u = Array.from({ length: i }, (K, ee) => n.reduce((be, Ae) => be + Math.max(0, Ae.values[ee] ?? 0), 0)), p = n.flatMap((K) => K.values.filter((ee) => ee !== null)), d = s ? Math.max(0, ...u) : Math.max(0, ...p), f = Math.min(0, ...p), h = Do(f, d || 1), y = h[0], v = h[h.length - 1], g = a ? 120 : 48, k = r.xLabel ? 44 : 28, $ = 10, _ = 12, S = De - g - _, A = l - $ - k, E = [], F = (K) => a ? g + (K - y) / (v - y) * S : $ + A - (K - y) / (v - y) * A;
  for (const K of h) {
    const ee = F(K);
    E.push(
      a ? `<line class="grid" x1="${ee}" x2="${ee}" y1="${$}" y2="${$ + A}"/><text class="axis" x="${ee}" y="${l - k + 16}" text-anchor="middle">${Ee(K)}</text>` : `<line class="grid" x1="${g}" x2="${De - _}" y1="${ee}" y2="${ee}"/><text class="axis" x="${g - 6}" y="${ee + 4}" text-anchor="end">${Ee(K)}</text>`
    );
  }
  const H = (a ? A : S) / Math.max(1, i), Re = Math.max(1, ...o.map((K) => K.length)), je = a ? 1 : Math.max(1, Math.ceil((Math.min(Re, 10) * 7 + 8) / H)), ke = a ? 16 : Math.max(3, Math.floor((H * je - 8) / 7));
  o.forEach((K, ee) => {
    if (ee % je) return;
    const be = (a ? $ : g) + H * (ee + 0.5), Ae = K.length > ke ? `${K.slice(0, ke - 1)}…` : K;
    E.push(
      a ? `<text class="axis" x="${g - 6}" y="${be + 4}" text-anchor="end"><title>${he(K)}</title>${he(Ae)}</text>` : `<text class="axis" x="${be}" y="${$ + A + 16}" text-anchor="middle"><title>${he(K)}</title>${he(Ae)}</text>`
    );
  });
  const Ne = F(0);
  if (e === "bar" || e === "hbar") {
    const K = H * 0.72, ee = s ? K : K / Math.max(1, n.length), be = Array(i).fill(0);
    n.forEach((Ae, we) => {
      for (let fe = 0; fe < i; fe++) {
        const I = Ae.values[fe];
        if (I == null) continue;
        const D = s ? be[fe] : 0, O = D + I;
        s && (be[fe] = O);
        const P = (a ? $ : g) + H * fe + (H - K) / 2 + (s ? 0 : ee * we), ne = F(D), T = F(O), N = `<title>${he(o[fe] ?? fe)} · ${he(Ae.category)}: ${Ee(I)}</title>`;
        E.push(
          a ? `<rect x="${Math.min(ne, T)}" y="${P}" width="${Math.abs(T - ne)}" height="${Math.max(1, ee - 2)}" rx="3" style="fill:${Me(we)}">${N}</rect>` : `<rect x="${P}" y="${Math.min(ne, T)}" width="${Math.max(1, ee - 2)}" height="${Math.abs(T - ne)}" rx="3" style="fill:${Me(we)}">${N}</rect>`
        );
      }
    });
  } else
    n.forEach((K, ee) => {
      const be = [];
      if (K.values.forEach((we, fe) => {
        we != null && be.push([g + H * (fe + 0.5), F(we), fe]);
      }), !be.length) return;
      const Ae = Wb(be.map(([we, fe]) => [we, fe]), b(r.variant) || "linear");
      e === "area" && E.push(`<path d="${Ae}L${be[be.length - 1][0]},${Ne}L${be[0][0]},${Ne}Z" style="fill:${Me(ee)};opacity:.22"/>`), E.push(`<path d="${Ae}" fill="none" style="stroke:${Me(ee)}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`);
      for (const [we, fe, I] of be)
        E.push(`<circle cx="${we}" cy="${fe}" r="3.5" style="fill:${Me(ee)}"><title>${he(o[I] ?? I)} · ${he(K.category)}: ${Ee(K.values[I] ?? 0)}</title></circle>`);
    });
  return E.push(a ? `<line class="base" x1="${Ne}" x2="${Ne}" y1="${$}" y2="${$ + A}"/>` : `<line class="base" x1="${g}" x2="${De - _}" y1="${Ne}" y2="${Ne}"/>`), r.xLabel && E.push(`<text class="title" x="${g + S / 2}" y="${l - 6}" text-anchor="middle">${he(r.xLabel)}</text>`), r.yLabel && E.push(`<text class="title" transform="translate(12 ${$ + A / 2}) rotate(-90)" text-anchor="middle">${he(r.yLabel)}</text>`), Xn(l, E.join(""), Cl(o, n)) + ki(n.map((K) => K.category));
}
function Gb(e, t) {
  const n = q(e).map(b), r = Math.max(3, n.length), o = 320, i = De / 2, s = o / 2, a = 120, c = Math.max(1, ...t.flatMap((p) => p.values.map((d) => d ?? 0))), l = (p, d) => {
    const f = -Math.PI / 2 + 2 * Math.PI * p / r;
    return [i + Math.cos(f) * a * d, s + Math.sin(f) * a * d];
  }, u = [];
  for (const p of [0.25, 0.5, 0.75, 1]) u.push(`<polygon class="grid" fill="none" points="${Array.from({ length: r }, (d, f) => l(f, p).join(",")).join(" ")}"/>`);
  return n.forEach((p, d) => {
    const [f, h] = l(d, 1), [y, v] = l(d, 1.16);
    u.push(`<line class="grid" x1="${i}" y1="${s}" x2="${f}" y2="${h}"/><text class="axis" x="${y}" y="${v + 4}" text-anchor="${Math.abs(y - i) < 4 ? "middle" : y > i ? "start" : "end"}">${he(p)}</text>`);
  }), t.forEach((p, d) => {
    const f = Array.from({ length: r }, (h, y) => l(y, (p.values[y] ?? 0) / c));
    u.push(`<polygon points="${f.map((h) => h.join(",")).join(" ")}" style="fill:${Me(d)};stroke:${Me(d)}" fill-opacity=".2" stroke-width="2"><title>${he(p.category)}: ${p.values.map((h, y) => `${n[y] ?? y} ${h ?? "-"}`).join(", ")}</title></polygon>`);
  }), Xn(o, u.join(""), Cl(n, t)) + ki(t.map((p) => p.category));
}
function Si(e, t) {
  const n = q(e).map(b), r = q(t).map((i) => {
    const s = i?.props;
    return re(s ? s.value : i, 0);
  });
  q(t).forEach((i, s) => {
    const a = i?.props;
    a && n[s] === void 0 && (n[s] = b(a.category));
  });
  const o = r.reduce((i, s) => i + Math.max(0, s), 0);
  return { labels: n, values: r, total: o };
}
function Ei(e, t, n) {
  return `<div class="oui-legend">${e.map((r, o) => `<span><i style="background:${Me(o)}"></i>${he(r)} <b>${Ee(t[o] ?? 0)}</b> (${n ? Math.round((t[o] ?? 0) / n * 100) : 0}%)</span>`).join("")}</div>`;
}
function Kb(e, t, n, r) {
  const { labels: o, values: i, total: s } = Si(e, t), a = r === "semiCircular", c = a ? 170 : 260, l = De / 2, u = a ? 150 : 130, p = 115, d = n === "donut" ? p * 0.6 : 0, f = a ? Math.PI : 2 * Math.PI;
  let h = a ? Math.PI : -Math.PI / 2;
  const y = [];
  return i.forEach((v, g) => {
    if (!(v > 0) || !s) return;
    const k = v / s * f, $ = h + k, _ = k > Math.PI ? 1 : 0, S = (F, H) => `${l + Math.cos(F) * H},${u + Math.sin(F) * H}`, E = k >= 2 * Math.PI - 1e-6 ? `M${l - p},${u}a${p},${p} 0 1,0 ${2 * p},0a${p},${p} 0 1,0 ${-2 * p},0` + (d ? `M${l - d},${u}a${d},${d} 0 1,1 ${2 * d},0a${d},${d} 0 1,1 ${-2 * d},0` : "") : d ? `M${S(h, p)}A${p},${p} 0 ${_} 1 ${S($, p)}L${S($, d)}A${d},${d} 0 ${_} 0 ${S(h, d)}Z` : `M${l},${u}L${S(h, p)}A${p},${p} 0 ${_} 1 ${S($, p)}Z`;
    y.push(`<path d="${E}" fill-rule="evenodd" style="fill:${Me(g)}" class="slice"><title>${he(o[g] ?? g)}: ${Ee(v)} (${Math.round(v / s * 100)}%)</title></path>`), h = $;
  }), d && y.push(`<text class="total" x="${l}" y="${u + (a ? -8 : 8)}" text-anchor="middle">${Ee(s)}</text>`), Xn(c, y.join(""), o.map((v, g) => `${v} ${i[g]}`).join(", ")) + Ei(o, i, s);
}
function Qb(e, t) {
  const { labels: n, values: r, total: o } = Si(e, t), i = 260, s = De / 2, a = 130, c = Math.max(1, ...r), l = Math.min(18, 100 / Math.max(1, r.length)), u = [];
  return r.forEach((p, d) => {
    const f = 118 - d * (l + 4);
    if (f < 20) return;
    const h = Math.max(0, Math.min(0.9999, p / c)), y = -Math.PI / 2, v = y + h * 2 * Math.PI, g = h > 0.5 ? 1 : 0;
    u.push(`<circle class="track" cx="${s}" cy="${a}" r="${f}" fill="none" stroke-width="${l}"/>`), h > 0 && u.push(`<path d="M${s + Math.cos(y) * f},${a + Math.sin(y) * f}A${f},${f} 0 ${g} 1 ${s + Math.cos(v) * f},${a + Math.sin(v) * f}" fill="none" style="stroke:${Me(d)}" stroke-width="${l}" stroke-linecap="round"><title>${he(n[d] ?? d)}: ${Ee(p)}</title></path>`);
  }), u.push(`<text class="total" x="${s}" y="${a + 8}" text-anchor="middle">${Ee(o)}</text>`), Xn(i, u.join(""), n.map((p, d) => `${p} ${r[d]}`).join(", ")) + Ei(n, r, o);
}
function Yb(e, t) {
  const { labels: n, values: r, total: o } = Si(e, t);
  let i = 0;
  const s = r.map((a, c) => {
    const l = o ? Math.max(0, a) / o * De : 0, u = `<rect x="${i}" y="0" width="${l}" height="28" style="fill:${Me(c)}"><title>${he(n[c] ?? c)}: ${Ee(a)}</title></rect>`;
    return i += l, u;
  }).join("");
  return `<svg class="oui-chart bar1d" viewBox="0 0 ${De} 28" width="100%" preserveAspectRatio="none" role="img" aria-label="${he(n.map((a, c) => `${a} ${r[c]}`).join(", "))}"><clipPath id="r"><rect width="${De}" height="28" rx="8"/></clipPath><g clip-path="url(#r)">${s}</g></svg>${Ei(n, r, o)}`;
}
function Xb(e) {
  return q(e).flatMap((t) => {
    const n = t?.props;
    if (!n) return [];
    const r = q(n.points).flatMap((o) => {
      const i = o?.props ?? o;
      return i && typeof i.x == "number" && typeof i.y == "number" ? [{ x: i.x, y: i.y, z: typeof i.z == "number" ? i.z : void 0 }] : [];
    });
    return [{ name: b(n.name), points: r }];
  });
}
function ey(e, t, n) {
  const o = e.flatMap((g) => g.points), i = Do(Math.min(0, ...o.map((g) => g.x)), Math.max(1, ...o.map((g) => g.x))), s = Do(Math.min(0, ...o.map((g) => g.y)), Math.max(1, ...o.map((g) => g.y))), a = 48, c = 10, l = t ? 44 : 28, u = De - a - 12, p = 280 - c - l, d = (g) => a + (g - i[0]) / (i[i.length - 1] - i[0]) * u, f = (g) => c + p - (g - s[0]) / (s[s.length - 1] - s[0]) * p, h = o.map((g) => g.z ?? 0), y = Math.max(1, ...h), v = [];
  for (const g of s) v.push(`<line class="grid" x1="${a}" x2="${De - 12}" y1="${f(g)}" y2="${f(g)}"/><text class="axis" x="${a - 6}" y="${f(g) + 4}" text-anchor="end">${Ee(g)}</text>`);
  for (const g of i) v.push(`<text class="axis" x="${d(g)}" y="${c + p + 16}" text-anchor="middle">${Ee(g)}</text>`);
  return e.forEach(
    (g, k) => g.points.forEach(($) => {
      const _ = $.z === void 0 ? 5 : 4 + $.z / y * 12;
      v.push(`<circle cx="${d($.x)}" cy="${f($.y)}" r="${_}" style="fill:${Me(k)}" fill-opacity=".75"><title>${he(g.name)}: (${Ee($.x)}, ${Ee($.y)}${$.z === void 0 ? "" : `, ${Ee($.z)}`})</title></circle>`);
    })
  ), t && v.push(`<text class="title" x="${a + u / 2}" y="274" text-anchor="middle">${he(t)}</text>`), n && v.push(`<text class="title" transform="translate(12 ${c + p / 2}) rotate(-90)" text-anchor="middle">${he(n)}</text>`), Xn(280, v.join(""), e.map((g) => `${g.name}: ${g.points.length} points`).join("; ")) + ki(e.map((g) => g.name));
}
const ty = ["off", "closed", "locked", "idle", "standby", "paused", "unavailable", "unknown", "not_home"];
function ny(e) {
  return e !== void 0 && !ty.includes(e);
}
function ry(e, t = !0) {
  const n = e.split(".")[0], r = {
    light: "light-brightness",
    climate: "target-temperature",
    cover: "cover-open-close",
    fan: "fan-speed"
  }, o = { type: "tile", entity: e };
  return t && r[n] && (o.features = [{ type: r[n] }], o.features_position = "bottom"), o;
}
const qe = (e) => (t, n, r, o) => {
  const i = b(r.props.entity_id);
  return t.ready(i, r) ? t.card(n, r, e(i, r.props, t)) : t.placeholder(n, r.componentId ?? "", "pending", o, r.typeName);
}, vt = (e) => (t, n, r, o) => {
  const i = q(r.props.entity_ids).map(b).filter((s) => t.ready(s, r));
  return i.length ? t.card(n, r, e(i, r.props)) : t.placeholder(n, r.componentId ?? "", "pending", o, r.typeName);
}, Us = {
  today: { calendar: { period: "day" } },
  yesterday: { calendar: { period: "day", offset: -1 } },
  this_week: { calendar: { period: "week" } },
  last_week: { calendar: { period: "week", offset: -1 } },
  this_month: { calendar: { period: "month" } }
}, oy = {
  Metric: (e, t, n, r) => {
    const o = e.slot(t, `metric:${r}`, () => {
      const c = r === "card" ? document.createElement("ha-card") : document.createElement("div");
      return c.className = `oui-metric ${r}`, c.append(Object.assign(document.createElement("div"), { className: "label" }), Object.assign(document.createElement("div"), { className: "value" })), { el: c };
    });
    o.node = n, o.el.classList.toggle("hero", e.takeHero());
    const [i, s] = Array.from(o.el.children);
    me(i, b(n.props.label));
    const a = e.isWaiting(n);
    return s.classList.toggle("pending", a), me(s, a ? " " : pt(n.props.value)), o.el;
  },
  Entity: (e, t, n, r) => {
    const o = b(n.props.entity_id);
    if (!e.ready(o, n)) return e.placeholder(t, n.componentId ?? "", "pending", r, "Entity");
    const i = e.card(t, n, ry(o, !e.env.compact));
    return i.toggleAttribute("data-active", ny(e.states()?.[o]?.state)), i;
  },
  History: vt((e, t) => ({ type: "history-graph", entities: e, hours_to_show: re(t.hours, 24) })),
  Gauge: qe((e, t) => ({ type: "gauge", entity: e, min: re(t.min, 0), max: re(t.max, 100), needle: !0 })),
  Thermostat: qe((e) => ({ type: "thermostat", entity: e })),
  LightDial: qe((e) => ({ type: "light", entity: e })),
  Humidifier: qe((e) => ({ type: "humidifier", entity: e })),
  MediaControl: qe((e) => ({ type: "media-control", entity: e })),
  Weather: qe((e, t) => ({ type: "weather-forecast", entity: e, show_forecast: !0, forecast_type: t.forecast === "hourly" ? "hourly" : "daily" })),
  AlarmPanel: qe((e) => ({ type: "alarm-panel", entity: e, states: ["arm_home", "arm_away"] })),
  EntityButton: qe((e, t) => ({ type: "button", entity: e, show_state: !0, tap_action: { action: "toggle" }, ...t.name ? { name: b(t.name) } : {} })),
  Glance: vt((e, t) => ({ type: "glance", entities: e, ...t.title ? { title: b(t.title) } : {} })),
  Entities: vt((e, t) => ({ type: "entities", entities: e, ...t.title ? { title: b(t.title) } : {} })),
  Sensor: qe((e, t) => ({ type: "sensor", entity: e, graph: "line", hours_to_show: re(t.hours, 24) })),
  StatisticsGraph: vt((e, t) => ({
    type: "statistics-graph",
    entities: e,
    period: b(t.period) || "hour",
    days_to_show: re(t.days, 7),
    chart_type: t.chart_type === "bar" ? "bar" : "line"
  })),
  Statistic: qe((e, t) => ({ type: "statistic", entity: e, stat_type: b(t.stat_type) || "change", period: Us[b(t.period)] ?? Us.today })),
  Logbook: vt((e, t) => ({ type: "logbook", target: { entity_id: e }, hours_to_show: re(t.hours, 24) })),
  AreaCard: (e, t, n, r) => {
    const o = b(n.props.area_id), i = e.env.hass?.areas;
    return !/^[a-z0-9_]+$/.test(o) || n.partial && !i?.[o] ? e.placeholder(t, n.componentId ?? "", "pending", r, "AreaCard") : e.card(t, n, { type: "area", area: o });
  },
  TodoList: qe((e) => ({ type: "todo-list", entity: e })),
  Calendar: vt((e, t) => ({ type: "calendar", entities: e, initial_view: b(t.view) || "dayGridMonth" })),
  MapCard: vt((e, t) => ({ type: "map", entities: e, hours_to_show: re(t.hours, 0) }))
}, Zs = {
  Metric: [86, 90],
  Entity: [112, 64],
  History: [240, 240],
  Gauge: [180, 180],
  Thermostat: [400, 400],
  LightDial: [340, 340],
  Humidifier: [400, 400],
  MediaControl: [170, 170],
  Weather: [220, 220],
  AlarmPanel: [440, 440],
  EntityButton: [150, 150],
  Glance: [110, 110],
  Entities: [210, 210],
  Sensor: [170, 170],
  StatisticsGraph: [320, 320],
  Statistic: [100, 100],
  Logbook: [260, 260],
  AreaCard: [210, 210],
  TodoList: [280, 280],
  Calendar: [440, 440],
  MapCard: [320, 320]
}, iy = {
  x: "close",
  "x-circle": "close-circle",
  check: "check",
  "check-circle": "check-circle",
  "circle-check": "check-circle",
  "alert-triangle": "alert",
  "triangle-alert": "alert",
  "alert-circle": "alert-circle",
  "circle-alert": "alert-circle",
  info: "information",
  "help-circle": "help-circle",
  settings: "cog",
  "settings-2": "tune",
  search: "magnify",
  user: "account",
  users: "account-group",
  mail: "email",
  "map-pin": "map-marker",
  phone: "phone",
  home: "home",
  house: "home",
  lightbulb: "lightbulb",
  "lightbulb-off": "lightbulb-off",
  lamp: "lamp",
  sun: "white-balance-sunny",
  moon: "weather-night",
  cloud: "weather-cloudy",
  "cloud-rain": "weather-rainy",
  "cloud-snow": "weather-snowy",
  wind: "weather-windy",
  thermometer: "thermometer",
  droplet: "water",
  droplets: "water-percent",
  flame: "fire",
  zap: "flash",
  "battery-charging": "battery-charging",
  plug: "power-plug",
  power: "power",
  fan: "fan",
  tv: "television",
  speaker: "speaker",
  music: "music",
  play: "play",
  pause: "pause",
  lock: "lock",
  unlock: "lock-open",
  "lock-open": "lock-open",
  shield: "shield",
  "shield-check": "shield-check",
  bell: "bell",
  "bell-off": "bell-off",
  calendar: "calendar",
  clock: "clock-outline",
  timer: "timer-outline",
  car: "car",
  "trending-up": "trending-up",
  "trending-down": "trending-down",
  "bar-chart": "chart-bar",
  "bar-chart-3": "chart-bar",
  "chart-bar": "chart-bar",
  "line-chart": "chart-line",
  "chart-line": "chart-line",
  "pie-chart": "chart-pie",
  "dollar-sign": "currency-usd",
  euro: "currency-eur",
  "shopping-cart": "cart",
  star: "star",
  heart: "heart",
  plus: "plus",
  minus: "minus",
  trash: "delete",
  "trash-2": "delete",
  edit: "pencil",
  pencil: "pencil",
  "external-link": "open-in-new",
  link: "link",
  download: "download",
  upload: "upload",
  refresh: "refresh",
  "refresh-cw": "refresh",
  "rotate-ccw": "undo",
  "arrow-right": "arrow-right",
  "arrow-left": "arrow-left",
  "chevron-right": "chevron-right",
  "chevron-left": "chevron-left",
  "chevron-down": "chevron-down",
  "chevron-up": "chevron-up",
  "file-text": "file-document-outline",
  file: "file-outline",
  folder: "folder",
  image: "image",
  camera: "camera",
  video: "video",
  wifi: "wifi",
  "wifi-off": "wifi-off",
  activity: "pulse",
  gauge: "gauge",
  leaf: "leaf",
  "tree-pine": "pine-tree",
  sofa: "sofa",
  bed: "bed",
  "cooking-pot": "pot-steam",
  utensils: "silverware-fork-knife",
  "washing-machine": "washing-machine",
  "door-open": "door-open",
  "door-closed": "door-closed",
  blinds: "blinds",
  "sliders-horizontal": "tune-variant",
  sparkles: "creation",
  globe: "web",
  package: "package-variant",
  truck: "truck",
  "credit-card": "credit-card",
  building: "office-building",
  briefcase: "briefcase",
  "graduation-cap": "school",
  book: "book-open-variant",
  code: "code-tags",
  terminal: "console",
  database: "database",
  server: "server",
  cpu: "cpu-64-bit",
  smartphone: "cellphone",
  laptop: "laptop",
  "message-circle": "message-outline",
  "message-square": "message-text-outline",
  send: "send",
  eye: "eye",
  "eye-off": "eye-off",
  filter: "filter-variant",
  tag: "tag",
  flag: "flag",
  award: "trophy-award",
  trophy: "trophy",
  target: "target",
  rocket: "rocket-launch",
  "thumbs-up": "thumb-up",
  "thumbs-down": "thumb-down"
}, Il = {
  weather: "weather-partly-cloudy",
  home: "home",
  device: "devices",
  devices: "devices",
  energy: "flash",
  finance: "currency-usd",
  money: "currency-usd",
  status: "information",
  navigation: "compass",
  media: "play-circle",
  communication: "message-outline",
  time: "clock-outline",
  people: "account",
  security: "shield",
  commerce: "cart",
  data: "chart-bar",
  file: "file-outline",
  action: "gesture-tap"
};
function sy(e, t) {
  const n = String(e ?? "").trim().toLowerCase().replace(/^mdi:/, "").replace(/\s+/g, "-");
  return n ? `mdi:${iy[n] ?? n}` : `mdi:${Il[String(t ?? "").toLowerCase()] ?? "circle-small"}`;
}
const ay = (e) => `mdi:${Il[String(e ?? "").toLowerCase()] ?? "shape-outline"}`, cy = /([\\`*_{}[\]()#+\-.!|>~<])/g;
function Fr(e) {
  return e.replace(cy, "\\$1");
}
function qr(e) {
  return e == null ? "" : Array.isArray(e) ? e.map(qr).join(", ") : typeof e == "object" ? JSON.stringify(e) : String(e);
}
function ly(e) {
  if (!e.length) return "";
  const t = (i) => Fr(qr(i)).replace(/\n/g, " ") || " ", n = Math.max(0, ...e.map((i) => i.data.length)), r = e.map((i) => i.data.length > 0 && i.data.every((s) => typeof s == "number")), o = [
    `| ${e.map((i) => t(i.label)).join(" | ")} |`,
    `| ${r.map((i) => i ? "---:" : "---").join(" | ")} |`
  ];
  for (let i = 0; i < n; i++)
    o.push(`| ${e.map((s) => t(s.data[i])).join(" | ")} |`);
  return o.join(`
`);
}
function Dt(e) {
  let t = Be(e);
  const n = [];
  return t = t.replace(/`([^`]+)`/g, (r, o) => `\0${n.push(o) - 1}\0`), t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (r, o, i) => {
    const s = At(i.replace(/&amp;/g, "&"));
    return s ? `<a href="${Be(s)}" target="_blank" rel="noopener">${o}</a>` : o;
  }).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>").replace(/(^|[^\w])_([^_\s][^_]*)_(?!\w)/g, "$1<em>$2</em>").replace(/~~([^~]+)~~/g, "<del>$1</del>"), t.replace(/\u0000(\d+)\u0000/g, (r, o) => `<code>${n[Number(o)]}</code>`);
}
const Fs = (e) => e.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((t) => t.trim());
function ht(e) {
  const t = e.replace(/\r\n?/g, `
`).split(`
`), n = [];
  let r = 0;
  for (; r < t.length; ) {
    const o = t[r];
    if (!o.trim()) {
      r++;
      continue;
    }
    if (/^```(\w*)/.exec(o)) {
      const l = [];
      for (r++; r < t.length && !/^```/.test(t[r]); r++) l.push(t[r]);
      r++, n.push(`<pre><code>${Be(l.join(`
`))}</code></pre>`);
      continue;
    }
    const s = /^(#{1,6})\s+(.*)$/.exec(o);
    if (s) {
      const l = Math.min(6, s[1].length + 2);
      n.push(`<h${l}>${Dt(s[2])}</h${l}>`), r++;
      continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(o)) {
      n.push("<hr>"), r++;
      continue;
    }
    if (/^\s*\|/.test(o) && r + 1 < t.length && /^\s*\|?\s*:?-{2,}/.test(t[r + 1])) {
      const l = Fs(o), u = [];
      for (r += 2; r < t.length && /^\s*\|/.test(t[r]); r++) u.push(Fs(t[r]));
      n.push(
        `<table><thead><tr>${l.map((p) => `<th>${Dt(p)}</th>`).join("")}</tr></thead><tbody>${u.map((p) => `<tr>${p.map((d) => `<td>${Dt(d)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
      );
      continue;
    }
    const a = /^\s*([-*+]|\d+[.)])\s+/;
    if (a.test(o)) {
      const l = /^\s*\d/.test(o), u = [];
      for (; r < t.length && a.test(t[r]); r++) u.push(`<li>${Dt(t[r].replace(a, ""))}</li>`);
      n.push(l ? `<ol>${u.join("")}</ol>` : `<ul>${u.join("")}</ul>`);
      continue;
    }
    if (/^>\s?/.test(o)) {
      const l = [];
      for (; r < t.length && /^>\s?/.test(t[r]); r++) l.push(t[r].replace(/^>\s?/, ""));
      n.push(`<blockquote>${Dt(l.join(" "))}</blockquote>`);
      continue;
    }
    const c = [];
    for (; r < t.length && t[r].trim() && !/^(#{1,6}\s|```|>|\s*([-*+]|\d+[.)])\s+|\s*\|)/.test(t[r]); r++) c.push(t[r]);
    c.length || (c.push(o), r++), n.push(`<p>${c.map(Dt).join("<br>")}</p>`);
  }
  return n.join("");
}
const uy = /* @__PURE__ */ new Set([
  "Button",
  "Buttons",
  "IconButton",
  "Tag",
  "TagBlock",
  "Icon",
  "Label",
  "Input",
  "TextArea",
  "Select",
  "SelectItem",
  "DatePicker",
  "Slider",
  "CheckBoxGroup",
  "RadioGroup",
  "SwitchGroup",
  "Chips",
  "FormControl"
]), M = (e) => Be(b(e)), ue = (e) => W(e) ? e.props : e ?? {}, mt = (e, t) => Object.prototype.hasOwnProperty.call(e.props, t) && e.props[t] !== void 0;
function We(e, t, n, r, o, i, s) {
  const a = e.slot(t, `${n}:${o}`, () => {
    const l = o === "card" ? document.createElement("ha-card") : V();
    return { el: l, ...s?.(l) ?? {} };
  });
  a.node = r;
  const c = `${i} ${o}`;
  return a.el.className !== c && (a.el.className = c), a;
}
function oe(e, t, n, r, o, i, s) {
  const a = We(e, t, n, r, o, i);
  return Ue(a.el, s), a.el;
}
function Ol(e, t, n, r, o, i, s) {
  const a = We(e, t, n, r, o, i);
  return se(a.el, s), a.el;
}
const Tl = { none: "0px", xs: "4px", s: "8px", m: "12px", l: "16px", xl: "24px", "2xl": "32px" }, py = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" }, dy = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around", evenly: "space-evenly" };
function zl(e, t) {
  const n = e.style, r = Tl[b(t.gap)] ?? "";
  n.gap !== r && (n.gap = r);
  const o = py[b(t.align)] ?? "";
  n.alignItems !== o && (n.alignItems = o);
  const i = dy[b(t.justify)] ?? "";
  n.justifyContent !== i && (n.justifyContent = i), e.classList.toggle("wrap", t.wrap === !0);
}
const fy = (e, t, n, r, o) => {
  const i = e.slot(t, `stack:${r}`, () => ({ el: V() }));
  i.node = n;
  const s = `oui-stack-${n.props.direction === "row" ? "row" : "column"} ${r}`;
  return (!i.el.classList.contains(s.split(" ")[0]) || !i.el.classList.contains(r)) && (i.el.className = s), zl(i.el, n.props), se(i.el, e.kids(n, "children", t, r, o)), i.el;
}, hy = (e, t, n, r, o) => {
  if (mt(n, "title")) {
    const c = e.slot(t, `titled:${r}`, () => {
      const u = V(`oui-titled ${r}`), p = V(`oui-stack-column ${r}`);
      return u.append(p), { el: u, body: p };
    });
    c.node = n;
    const l = r === "card" ? e.card(`${t}:heading`, null, { type: "heading", heading: b(n.props.title), heading_style: "title" }) : my(e, `${t}:heading`, b(n.props.title));
    return se(c.body, [l, ...e.kids(n, "children", t, r, o)]), c.el;
  }
  const i = b(n.props.variant) || "card", a = We(e, t, "card", n, r === "card" && i === "card" ? "card" : "inline", `oui-card-box ${i} oui-stack-${n.props.direction === "row" ? "row" : "column"}`);
  return zl(a.el, n.props), se(a.el, e.kids(n, "children", t, "inline", o)), a.el;
};
function my(e, t, n) {
  const r = e.slot(t, "heading", () => ({ el: V("oui-heading") }));
  return me(r.el, n), r.el;
}
const gy = (e, t, n, r, o) => {
  const i = We(e, t, "tabs", n, r, "oui-tabs", (d) => {
    const f = V("oui-tabbar");
    f.setAttribute("role", "tablist");
    const h = V("oui-tabpanel");
    return h.setAttribute("role", "tabpanel"), d.append(f, h), { body: h, ui: {} };
  }), s = q(n.props.items).filter(W), a = s.map((d, f) => b(d.props.value) || String(f)), c = i.ui;
  (!c.picked || !a.includes(b(c.active))) && (c.active = e.streaming ? a[a.length - 1] : a.includes(b(c.active)) ? c.active : a[0]);
  const l = i.el.firstElementChild, u = s.map((d, f) => {
    const h = a[f];
    let y = l.children[f];
    return y || (y = xe("button", "oui-tab"), y.type = "button", y.setAttribute("role", "tab"), y.addEventListener("click", () => {
      c.active = y.dataset.value, c.picked = !0, e.invalidate();
    })), y.dataset.value = h, me(y, b(d.props.trigger) || h), y.setAttribute("aria-selected", String(h === c.active)), y;
  });
  se(l, u);
  const p = s[a.indexOf(b(c.active))];
  return se(i.body, p ? e.kids(p, "content", `${t}/${b(c.active)}`, "inline", o) : []), i.el;
}, by = (e, t, n, r, o) => Ol(e, t, "tabitem", n, r, "oui-stack-column", e.kids(n, "content", t, "inline", o)), yy = (e, t, n, r, o) => {
  const i = We(e, t, "accordion", n, r, "oui-accordion");
  return se(i.el, q(n.props.items).filter(W).map((s, a) => Rl(e, `${t}/${b(s.props.value) || a}`, s, "inline", o))), i.el;
}, Rl = (e, t, n, r, o) => {
  const i = e.slot(t, `accordionitem:${r}`, () => {
    const a = xe("details", "oui-details"), c = xe("summary"), l = V("oui-stack-column inline");
    if (a.append(c, l), r === "card") {
      const u = document.createElement("ha-card");
      return u.className = "oui-accordion card", u.append(a), { el: u, body: l };
    }
    return { el: a, body: l };
  });
  i.node = n;
  const s = i.el.querySelector("summary");
  return me(s, b(n.props.trigger) || b(n.props.value)), se(i.body, e.kids(n, "content", t, "inline", o)), i.el;
}, vy = (e, t, n, r) => {
  const o = q(n.props.items).map(ue);
  return oe(e, t, "steps", n, r, "oui-steps", `<ol>${o.map((i, s) => `<li><span class="num">${s + 1}</span><div><div class="title">${M(i.title)}</div><div class="details">${ht(b(i.details))}</div></div></li>`).join("")}</ol>`);
}, wy = (e, t, n, r) => oe(e, t, "stepsitem", n, r, "oui-steps", `<ol><li><span class="num">•</span><div><div class="title">${M(n.props.title)}</div><div class="details">${ht(b(n.props.details))}</div></div></li></ol>`), $y = (e, t, n, r, o) => {
  const i = We(e, t, "carousel", n, r, `oui-carousel ${b(n.props.variant) || "card"}`, (a) => {
    const c = V("oui-track"), l = a.ownerDocument.createElement("button"), u = a.ownerDocument.createElement("button");
    return l.className = "oui-nav prev", u.className = "oui-nav next", l.type = u.type = "button", l.setAttribute("aria-label", "Previous"), u.setAttribute("aria-label", "Next"), l.textContent = "‹", u.textContent = "›", l.addEventListener("click", () => c.scrollBy({ left: -c.clientWidth * 0.8, behavior: "smooth" })), u.addEventListener("click", () => c.scrollBy({ left: c.clientWidth * 0.8, behavior: "smooth" })), a.append(c, l, u), { body: c };
  }), s = q(n.props.children).map((a, c) => {
    const l = e.slot(`${t}/slide${c}`, "slide", () => ({ el: V("oui-slide oui-stack-column inline") }));
    return l.el.tabIndex = 0, se(l.el, e.children(q(a), `${t}/slide${c}`, "inline", o)), l.el;
  });
  return se(i.body, s), i.el;
}, _y = (e, t, n) => {
  const r = e.slot(t, "separator", () => ({ el: V() }));
  r.node = n;
  const o = n.props.orientation === "vertical";
  return r.el.className = `oui-separator ${o ? "vertical" : "horizontal"}`, n.props.decorative ? (r.el.removeAttribute("role"), r.el.setAttribute("aria-hidden", "true")) : (r.el.setAttribute("role", "separator"), r.el.setAttribute("aria-orientation", o ? "vertical" : "horizontal"), r.el.removeAttribute("aria-hidden")), r.el;
}, xy = (e, t, n, r, o) => {
  const i = e.slot(t, "modal", () => {
    const c = xe("dialog", "oui-modal"), l = V("oui-modal-head"), u = V("oui-heading"), p = xe("button", "oui-icon-button");
    p.type = "button", p.setAttribute("aria-label", "Close"), p.textContent = "✕", l.append(u, p);
    const d = V("oui-stack-column inline");
    c.append(l, d);
    const f = () => {
      i.node && e.env.view && e.field(i.node, i.formName, "open").setValue(!1), e.invalidate();
    };
    return p.addEventListener("click", () => {
      c.close?.(), f();
    }), c.addEventListener("cancel", f), c.addEventListener("click", (h) => {
      h.target === c && p.click();
    }), { el: c, body: d };
  });
  i.node = n, i.formName = o;
  const s = i.el;
  s.dataset.size = b(n.props.size) || "md", me(s.querySelector(".oui-heading"), b(n.props.title));
  const a = e.env.view ? !!e.field(n, o, "open").value : !!n.props.open;
  return a && !s.open ? (s.isConnected && s.showModal ? s.showModal() : s.setAttribute("open", ""), queueMicrotask(() => {
    s.isConnected && !s.open && s.showModal?.();
  })) : !a && s.open && s.close?.(), a || s.removeAttribute("open"), se(i.body, a ? e.kids(n, "children", t, "inline", o) : []), i.el;
}, ky = (e, t, n, r) => r === "card" && !n.props.subtitle && b(n.props.title).trim() ? e.card(t, n, { type: "heading", heading: b(n.props.title), heading_style: "title" }) : oe(e, t, "cardheader", n, r, "oui-card-header", `<div class="title">${M(n.props.title)}</div>${n.props.subtitle ? `<div class="subtitle">${M(n.props.subtitle)}</div>` : ""}`);
function Ai(e, t, n, r, o, i, s) {
  return r === "card" && (i === "" || i === "default") ? o.trim() ? e.card(t, n, { type: "markdown", content: s ? Fr(o) : o, ...e.env.compact ? { text_only: !0 } : {} }) : e.placeholder(t, n.componentId ?? "", "pending", r, n.typeName) : oe(e, t, "textblock", n, r, `oui-text oui-md ${i || "default"}`, s ? `<p>${M(o)}</p>` : ht(o));
}
const Sy = (e, t, n, r) => Ai(e, t, n, r, b(n.props.text), b(n.props.size), !1), Ey = (e, t, n, r) => {
  const o = b(n.props.variant) || "clear", i = b(n.props.textMarkdown);
  return r === "card" && o !== "sunk" ? Ai(e, t, n, r, i, "", !1) : oe(e, t, "markdown", n, r, `oui-md oui-variant-${o}`, ht(i));
}, Ay = { info: "info", warning: "warning", error: "error", danger: "error", success: "success", neutral: "info" }, Cy = (e, t, n, r, o) => {
  const i = e.slot(t, "callout", () => ({ el: Xe("ha-alert", "div"), ui: {} }));
  i.node = n;
  const s = n.props, a = b(s.variant) || "info", c = i.el;
  $e(c, "alert-type", Ay[a] ?? "info"), c.dataset.variant = a, c.localName === "ha-alert" ? ($e(c, "title", b(s.title) || null), me(c, b(s.description))) : Ue(c, `<div class="title">${M(s.title)}</div><div>${ht(b(s.description))}</div>`);
  const l = mt(n, "visible") && e.env.view ? e.field(n, o, "visible") : null, u = l ? l.value !== !1 : s.visible !== !1;
  c.hidden = !u;
  const p = i.ui;
  return l?.isReactive && l.value === !0 && !p.timer && !e.streaming && (p.timer = setTimeout(() => {
    p.timer = void 0, i.node && e.field(i.node, o, "visible").setValue(!1), e.invalidate();
  }, 3e3)), c;
}, Iy = (e, t, n, r) => oe(e, t, "textcallout", n, r, `oui-text-callout ${b(n.props.variant) || "neutral"}`, `${n.props.title ? `<div class="title">${M(n.props.title)}</div>` : ""}${n.props.description ? `<div class="oui-md">${ht(b(n.props.description))}</div>` : ""}`);
function er(e, t, n) {
  const r = At(e);
  return r ? `<img class="${n}" src="${Be(r)}" alt="${M(t)}" loading="lazy">` : `<div class="${n} oui-image-missing" role="img" aria-label="${M(t)}"><span>${M(t) || "Image"}</span></div>`;
}
const Oy = (e, t, n, r) => oe(e, t, "image", n, r, "oui-image-box", er(n.props.src, n.props.alt, "oui-image")), Ty = (e, t, n, r) => oe(e, t, "imageblock", n, r, "oui-image-box block", er(n.props.src, n.props.alt, "oui-image wide")), zy = (e, t, n, r) => {
  const o = We(e, t, "gallery", n, r, "oui-gallery", (s) => (s.addEventListener("click", (a) => {
    const c = a.target.closest("img");
    if (!c) return;
    const l = s.querySelector("dialog");
    l && (l.querySelector("img").setAttribute("src", c.getAttribute("src") ?? ""), l.querySelector(".details").textContent = c.dataset.details ?? "", l.showModal?.());
  }), {})), i = q(n.props.images).map((s) => ue(s));
  return Ue(
    o.el,
    `<div class="grid">${i.map((s) => er(s.src, s.alt, "oui-image thumb").replace("<img ", `<img data-details="${M(s.details)}" `)).join("")}</div><dialog class="oui-modal" onclick="this.close()"><img alt=""><div class="details"></div></dialog>`
  ), o.el;
}, Ry = (e, t, n, r) => {
  const o = We(e, t, "code", n, r, "oui-code", (i) => {
    const s = V("oui-code-head"), a = i.ownerDocument.createElement("span"), c = i.ownerDocument.createElement("button");
    c.type = "button", c.className = "oui-link-button", c.textContent = "Copy", c.addEventListener("click", () => {
      navigator.clipboard?.writeText(o.node ? b(o.node.props.codeString) : "");
    }), s.append(a, c);
    const l = i.ownerDocument.createElement("pre");
    return l.append(i.ownerDocument.createElement("code")), i.append(s, l), {};
  });
  return me(o.el.querySelector(".oui-code-head span"), b(n.props.language)), me(o.el.querySelector("code"), b(n.props.codeString)), o.el;
}, jy = (e, t, n, r) => oe(e, t, "inlineheader", n, r, "oui-inline-header", `<div class="title">${M(n.props.heading)}</div>${n.props.description ? `<div class="subtitle">${M(n.props.description)}</div>` : ""}`);
function qs(e) {
  return q(e).filter(W).map((t) => ({ label: b(t.props.label), data: q(t.props.data), type: b(t.props.type) }));
}
const Vs = (e, t, n, r) => {
  const o = mt(n, "columns") ? qs(n.props.columns) : qs([n]), i = o.some((p) => p.data.some(W));
  if (r === "card" && !i) return e.card(t, n, { type: "markdown", content: ly(o) || " " });
  const s = We(e, t, "table", n, r, "oui-table-box", (p) => {
    const d = p.ownerDocument.createElement("table");
    return d.className = "oui-table", p.append(d), {};
  }), a = s.el.firstElementChild, c = Math.max(0, ...o.map((p) => p.data.length));
  if (!i)
    return Ue(
      a,
      `<thead><tr>${o.map((p) => `<th class="${p.type}">${M(p.label)}</th>`).join("")}</tr></thead><tbody>${Array.from({ length: c }, (p, d) => `<tr>${o.map((f) => `<td class="${f.type}">${M(qr(f.data[d]))}</td>`).join("")}</tr>`).join("")}</tbody>`
    ), s.el;
  Ue(a, `<thead><tr>${o.map((p) => `<th class="${p.type}">${M(p.label)}</th>`).join("")}</tr></thead><tbody></tbody>`);
  const l = a.tBodies[0], u = Array.from({ length: c }, (p, d) => {
    const f = e.slot(`${t}/row${d}`, "tr", () => ({ el: xe("tr") })).el;
    return se(
      f,
      o.map((h, y) => {
        const v = e.slot(`${t}/row${d}/c${y}`, "td", () => ({ el: xe("td") })).el;
        v.className = h.type;
        const g = h.data[d];
        return se(v, W(g) ? [e.node(g, `${t}/row${d}/c${y}/v`, "inline", void 0)] : []), W(g) || me(v, qr(g)), v;
      })
    ), f;
  });
  return se(l, u), s.el;
}, Ny = (e, t, n, r, o) => {
  const i = We(e, t, "editable", n, r, "oui-table-box oui-editable", (h) => {
    const y = h.ownerDocument.createElement("table");
    y.className = "oui-table";
    const v = V("oui-editable-foot");
    return h.append(y, v), { ui: { edits: {} } };
  });
  i.formName = o;
  const s = n.props, a = q(s.columns).map(ue), c = q(s.data).map(ue), l = i.ui.edits, u = i.el.querySelector("table"), p = JSON.stringify([a, c]);
  if (i.sig !== p) {
    i.sig = p, u.replaceChildren();
    const h = u.createTHead().insertRow();
    a.forEach((v) => {
      const g = document.createElement("th");
      g.textContent = b(v.header) || b(v.key), v.width && (g.style.width = `${re(v.width, 0)}px`), h.append(g);
    });
    const y = u.createTBody();
    c.forEach((v) => {
      const g = y.insertRow();
      q(v.values).forEach((k, $) => {
        const _ = a[$] ?? {}, S = g.insertCell(), A = `${b(v.id)}:${$}`;
        let E;
        _.type === "select" ? (E = document.createElement("select"), E.append(...q(_.options).map(ue).map((F) => Lo(b(F.label), b(F.value))))) : (E = document.createElement("input"), E.type = _.type === "number" ? "number" : _.type === "date-single" ? "date" : _.type === "url" ? "url" : "text"), E.className = "oui-cell", E.value = l[A] ?? b(k), E.addEventListener("input", () => {
          l[A] = E.value, e.invalidate();
        }), E.addEventListener("change", () => {
          l[A] = E.value, e.invalidate();
        }), S.append(E);
      });
    });
  }
  const d = c.reduce((h, y) => h + q(y.values).filter((v, g) => l[`${b(y.id)}:${g}`] !== void 0 && l[`${b(y.id)}:${g}`] !== b(v)).length, 0), f = i.el.querySelector(".oui-editable-foot");
  if (!f.__built) {
    f.__built = !0;
    const h = xe("span", "count"), y = Xe("ha-button", "button");
    y.setAttribute("appearance", "plain"), y.textContent = "Reset", y.addEventListener("click", () => {
      for (const g of Object.keys(l)) delete l[g];
      i.sig = void 0, e.invalidate();
    });
    const v = Xe("ha-button", "button");
    v.textContent = "Save Changes", v.addEventListener("click", () => {
      const g = i.node, k = q(g.props.data).map(ue).map(($) => ({ id: b($.id), values: q($.values).map((_, S) => l[`${b($.id)}:${S}`] ?? _) }));
      e.env.view?.setFieldValue(i.formName, "EditableTable", b(g.props.name), k), e.press(i, void 0, "Save Changes", v);
    }), f.append(h, y, v);
  }
  me(f.querySelector(".count"), d ? `${d} changed` : "");
  for (const h of f.querySelectorAll(".oui-button")) h.disabled = e.streaming || !d;
  return i.el;
}, cr = (e) => (t, n, r, o) => oe(t, n, "chart", r, o, "oui-chart-box", gr(e, r.props.labels, Ln(r.props.series), r.props)), My = (e) => `<div class="oui-summary">${e}</div>`, Py = (e, t, n, r) => {
  const o = e.slot(t, `form:${r}`, () => {
    const a = r === "card" ? document.createElement("ha-card") : V("");
    a.className = `oui-form ${r}`, a.setAttribute("role", "form");
    const c = V("oui-stack-column inline");
    return a.append(c), { el: a, body: c };
  });
  o.node = n;
  const i = b(n.props.name);
  o.el.setAttribute("aria-label", Jn(i));
  const s = mt(n, "children") ? e.kids(n, "children", t, "inline", i) : [...e.kids(n, "fields", `${t}/fields`, "inline", i), ...e.kids(n, "buttons", `${t}/buttons`, "inline", i)];
  return se(o.body, s), o.el;
}, Ly = (e, t, n, r, o) => {
  const i = e.slot(t, "formcontrol", () => {
    const p = V("oui-form-control"), d = xe("label", "oui-label"), f = V("oui-control-body"), h = V("oui-hint");
    return p.append(d, f, h), { el: p, body: f };
  });
  i.node = n;
  const s = n.props.input, a = W(s) && !!s.props.rules?.required, c = i.el.firstElementChild;
  me(c, `${b(n.props.label)}${a ? " *" : ""}`), me(i.el.lastElementChild, b(n.props.hint)), e.labelled = !0;
  const l = W(s) ? [e.node(s, `${t}/input`, "inline", o)] : [];
  e.labelled = !1, se(i.body, l);
  const u = i.body.querySelector("input, textarea, select, ha-input, ha-select, ha-textarea");
  return u && !u.closest(".oui-choices") && $e(u, "aria-label", b(n.props.label)), i.el;
}, Dy = (e, t, n) => {
  const r = e.slot(t, "label", () => ({ el: xe("label", "oui-label") }));
  return r.node = n, me(r.el, b(n.props.text)), r.el;
};
function Nt(e, t, n, r, o, i) {
  const s = e.slot(t, n, () => {
    const a = V("oui-field");
    return a.append(i(() => s), V("oui-error")), { el: a, ui: {} };
  });
  return s.node = r, s.formName = o, s;
}
function Mt(e, t, n, r) {
  const o = e.errorFor(n, r), i = t.el.firstElementChild, s = t.el.lastElementChild;
  i.toggleAttribute("invalid", !!o), $e(i, "hint", o || null), me(s, o);
}
const By = (e, t, n, r, o) => {
  const i = Nt(e, t, "input", n, o, (l) => {
    const u = Xe("ha-input", "input");
    return u.addEventListener("input", () => e.write(l(), "input", u.value ?? "")), u;
  }), s = n.props, a = i.el.firstElementChild;
  a.dataset.statement = n.statementId ?? "";
  const c = b(e.value(n, o, ""));
  return a.value !== c && (a.value = c), $e(a, "label", mt(n, "type") || e.labelled ? null : Jn(b(s.name))), $e(a, "placeholder", b(s.placeholder) || null), $e(a, "type", ["email", "password", "number", "url"].includes(b(s.type)) ? b(s.type) : null), a.disabled = e.streaming, e.register(o, n, () => e.value(n, o)), Mt(e, i, o, b(s.name)), i.el;
}, Uy = (e, t, n, r, o) => {
  const i = Nt(e, t, "textarea", n, o, (l) => {
    const u = Xe("ha-textarea", "textarea");
    return u.addEventListener("input", () => e.write(l(), "textarea", u.value ?? "")), u;
  }), s = n.props, a = i.el.firstElementChild;
  a.dataset.statement = n.statementId ?? "";
  const c = b(e.value(n, o, ""));
  return a.value !== c && (a.value = c), $e(a, "placeholder", b(s.placeholder) || null), $e(a, "rows", String(re(s.rows, 3))), a.disabled = e.streaming, e.register(o, n, () => e.value(n, o)), Mt(e, i, o, b(s.name)), i.el;
}, Zy = (e, t, n, r, o) => {
  const i = Nt(e, t, "select", n, o, (p) => {
    const d = Xe("ha-select", "select"), f = (h) => e.write(p(), "select", h);
    return d.addEventListener("selected", (h) => f(b(h.detail?.value))), d.addEventListener("change", () => d.tagName === "SELECT" && f(d.value)), d;
  }), s = n.props, a = i.el.firstElementChild;
  a.dataset.statement = n.statementId ?? "";
  const c = q(s.items).filter(W).map((p) => ({ value: b(p.props.value), label: b(p.props.label) || b(p.props.value) })), l = JSON.stringify([c, s.placeholder]);
  i.sig !== l && (i.sig = l, a.tagName === "SELECT" ? a.replaceChildren(Lo(b(s.placeholder), ""), ...c.map((p) => Lo(p.label, p.value))) : a.options = c);
  const u = b(e.value(n, o, ""));
  return a.value !== u && (a.value = u), $e(a, "label", e.labelled ? null : Jn(b(s.name))), a.disabled = e.streaming, e.register(o, n, () => e.value(n, o)), Mt(e, i, o, b(s.name)), i.el;
}, Fy = (e, t, n) => Ii(e, t, n, b(n.props.label) || b(n.props.value), "neutral", void 0, "md"), qy = (e, t, n, r, o) => {
  const i = n.props.mode === "range", s = Nt(e, t, `date:${i}`, n, o, (u) => {
    const p = V("oui-date"), d = (f) => {
      const h = document.createElement("input");
      return h.type = "date", h.className = "oui-input", h.dataset.part = f, h.addEventListener("change", () => {
        const y = p.querySelectorAll("input");
        e.write(u(), "datepicker", i ? { from: y[0].value, to: y[1].value } : h.value);
      }), h;
    };
    return p.append(d("from")), i && p.append(d("to")), p;
  }), a = e.value(n, o, i ? {} : ""), c = s.el.querySelectorAll("input"), l = i ? [b(a.from), b(a.to)] : [b(a)];
  return c.forEach((u, p) => {
    u.value !== l[p] && (u.value = l[p] ?? ""), u.disabled = e.streaming;
  }), e.register(o, n, () => e.value(n, o)), Mt(e, s, o, b(n.props.name)), s.el;
}, Vy = (e, t, n, r, o) => {
  const i = n.props, s = q(i.defaultValue).map((p) => re(p, re(i.min, 0))), a = Math.max(1, Math.min(2, s.length || q(i.value).length || 1)), c = Nt(e, t, `slider:${a}`, n, o, (p) => {
    const d = V("oui-slider"), f = V("oui-slider-head");
    f.append(xe("span", "name"), xe("span", "readout")), d.append(f);
    for (let h = 0; h < a; h++) {
      const y = document.createElement("input");
      y.type = "range", y.className = "oui-range", y.addEventListener("input", () => {
        const v = [...d.querySelectorAll("input")].map((g) => Number(g.value));
        e.write(p(), "slider", a === 2 ? [Math.min(...v), Math.max(...v)] : v);
      }), d.append(y);
    }
    return d;
  });
  e.applyDefault(n, o, "slider", s.length ? s : void 0);
  const l = q(e.value(n, o, s.length ? s : [re(i.min, 0)])).map((p) => re(p, re(i.min, 0))), u = i.variant === "discrete" ? re(i.step, 1) : re(i.step, (re(i.max, 100) - re(i.min, 0)) / 100);
  return c.el.querySelectorAll("input").forEach((p, d) => {
    p.min = String(re(i.min, 0)), p.max = String(re(i.max, 100)), p.step = String(u || "any");
    const f = String(l[d] ?? l[0] ?? re(i.min, 0));
    p.value !== f && (p.value = f), p.disabled = e.streaming, $e(p, "aria-label", `${b(i.label) || Jn(b(i.name))}${a === 2 ? d ? " to" : " from" : ""}`);
  }), me(c.el.querySelector(".name"), b(i.label) || Jn(b(i.name))), me(c.el.querySelector(".readout"), l.slice(0, a).map(pt).join(" – ")), e.register(o, n, () => e.value(n, o)), Mt(e, c, o, b(i.name)), c.el;
};
function Ci(e, t, n, r, o) {
  const i = n.props, s = q(i.items).map(ue), a = Nt(e, t, `group:${o}`, n, r, () => V("oui-choices")), c = a.el.firstElementChild;
  $e(c, "class", `oui-choices ${o} ${b(i.variant) || "clear"}`);
  const l = o === "radio" ? i.defaultValue : Object.fromEntries(s.filter((d) => d.defaultChecked !== void 0).map((d) => [b(d.name), !!d.defaultChecked]));
  e.applyDefault(n, r, o === "radio" ? "radiogroup" : o === "switch" ? "switchgroup" : "checkboxgroup", o === "radio" || Object.keys(l).length ? l : void 0);
  const u = e.value(n, r, o === "radio" ? "" : {}), p = s.map((d, f) => {
    const h = b(o === "radio" ? d.value : d.name), y = e.slot(`${t}/i${f}`, `choice:${o}`, () => {
      const k = xe("label", "oui-choice"), $ = Xe(o === "switch" ? "ha-switch" : o === "radio" ? "ha-radio" : "ha-checkbox", "input");
      $.localName === "input" && ($.type = o === "radio" ? "radio" : "checkbox"), o === "switch" && $.classList.add("switch");
      const _ = V("oui-choice-text");
      return _.append(V("title"), V("description")), k.append($, _), $.addEventListener("change", () => {
        const S = e.value(a.node, a.formName, o === "radio" ? "" : {}), A = $.dataset.item ?? "";
        o === "radio" ? e.write(a, "radiogroup", A) : e.write(a, o === "switch" ? "switchgroup" : "checkboxgroup", { ...S, [A]: !!$.checked });
      }), { el: k };
    }), v = y.el.firstElementChild;
    v.dataset.item = h;
    const g = o === "radio" ? b(u) === h : !!u?.[h];
    return v.checked !== g && (v.checked = g), v.disabled = e.streaming, me(y.el.querySelector(".title"), b(d.label)), me(y.el.querySelector(".description"), b(d.description)), y.el;
  });
  return se(c, p), e.register(r, n, () => {
    const d = e.value(n, r);
    return o === "radio" || Object.values(d ?? {}).some(Boolean) ? d : "";
  }), Mt(e, a, r, b(i.name)), a.el;
}
const Hy = (e, t, n, r, o) => Ci(e, t, n, o, "checkbox"), Jy = (e, t, n, r, o) => Ci(e, t, n, o, "radio"), Wy = (e, t, n, r, o) => Ci(e, t, n, o, "switch");
function jl(e, t, n, r, o) {
  const i = n.props, s = i.type === "multiple", a = q(i.items).filter(W), c = Nt(e, t, `${o}:${s}`, n, r, () => V(o === "chips" ? "oui-chips" : "oui-option-cards"));
  e.applyDefault(n, r, o, i.defaultValue ?? void 0);
  const l = e.value(n, r, s ? [] : ""), u = new Set(q(l).map(b)), p = c.el.firstElementChild, d = a.map((f, h) => {
    const y = e.slot(`${t}/i${h}`, `${o}-item`, () => {
      const _ = xe("button", o === "chips" ? "oui-chip" : "oui-option-card");
      return _.type = "button", _.addEventListener("click", () => {
        const S = _.dataset.value ?? "", A = new Set(q(e.value(c.node, c.formName, s ? [] : "")).map(b));
        s ? (A.has(S) ? A.delete(S) : A.add(S), e.write(c, o, [...A])) : e.write(c, o, A.has(S) ? "" : S);
      }), { el: _ };
    }), v = f.props, g = y.el;
    g.dataset.value = b(v.value), g.setAttribute("aria-pressed", String(u.has(b(v.value)))), g.disabled = e.streaming || v.disabled === !0;
    const k = o === "chips" ? v.icon : v.topContent, $ = W(k) ? k.typeName === "Image" ? er(k.props.src, k.props.alt, "oui-option-image") : Cn(k.props.name, k.props.category) : "";
    return Ue(g, o === "chips" ? `${$}<span>${M(v.label)}</span>` : `${$}<span class="title">${M(v.title)}</span>${v.subtitle ? `<span class="subtitle">${M(v.subtitle)}</span>` : ""}`), g;
  });
  return se(p, d), e.register(r, n, () => {
    const f = e.value(n, r);
    return Array.isArray(f) && !f.length ? "" : f;
  }), Mt(e, c, r, b(i.name)), c.el;
}
const Gy = (e, t, n, r, o) => jl(e, t, n, o, "chips"), Ky = (e, t, n, r, o) => jl(e, t, n, o, "cards"), Qy = (e, t, n) => Ii(e, t, n, b(n.props.label), "neutral", n.props.icon, "md"), Yy = (e, t, n, r) => oe(e, t, "optioncard", n, r, "oui-option-card static", `<span class="title">${M(n.props.title)}</span>${n.props.subtitle ? `<span class="subtitle">${M(n.props.subtitle)}</span>` : ""}`), Xy = (e, t, n, r) => oe(e, t, "checkboxitem", n, r, "oui-choice static", `<input type="checkbox" disabled ${n.props.defaultChecked ? "checked" : ""}><div class="oui-choice-text"><div class="title">${M(n.props.label)}</div><div class="description">${M(n.props.description)}</div></div>`), ev = (e, t, n, r) => oe(e, t, "radioitem", n, r, "oui-choice static", `<input type="radio" disabled><div class="oui-choice-text"><div class="title">${M(n.props.label)}</div><div class="description">${M(n.props.description)}</div></div>`), tv = (e, t, n, r) => oe(e, t, "switchitem", n, r, "oui-choice static", `<input type="checkbox" class="switch" disabled ${n.props.defaultChecked ? "checked" : ""}><div class="oui-choice-text"><div class="title">${M(n.props.label)}</div><div class="description">${M(n.props.description)}</div></div>`), nv = { "extra-small": "small", small: "small", medium: "medium", large: "large" }, Nl = (e, t, n, r, o) => {
  const i = e.slot(t, "button", () => {
    const d = V("oui-button"), f = Xe("ha-button", "button");
    return f.addEventListener("click", () => {
      const h = i.node;
      e.press(i, h.props.action, b(h.props.label), f);
    }), d.append(f), { el: d };
  });
  i.node = n, i.formName = o;
  const s = n.props, a = i.el.firstElementChild;
  me(a, b(s.label));
  const c = b(s.variant) || "primary", l = !!e.env.compact;
  $e(a, "appearance", c === "tertiary" ? "plain" : c === "secondary" ? l ? "filled" : "outlined" : "accent"), $e(a, "variant", s.type === "destructive" ? "danger" : c === "secondary" && l ? "neutral" : null), $e(a, "size", nv[b(s.size)] ?? null), a.toggleAttribute("data-secondary", c !== "primary"), a.dataset.statement = n.statementId ?? "", a.disabled = e.streaming;
  let p = i.el.children[1];
  return s.share && !p ? (p = Xe("ha-button", "button"), p.setAttribute("appearance", "plain"), p.addEventListener("click", () => {
    const d = i.node;
    e.press(i, d.props.share, b(d.props.label), p);
  }), i.el.append(p)) : !s.share && p && (p.remove(), p = void 0), p && (me(p, rv(s.share)), p.disabled = a.disabled), i.el;
};
function rv(e) {
  const t = e?.steps?.[0];
  return t?.type === "open_url" ? "Open" : t?.name === "CopyToClipboard" ? "Copy" : "Share";
}
const ov = (e, t, n, r, o) => {
  const i = e.slot(t, "buttons", () => ({ el: V() }));
  return i.node = n, i.el.className = `oui-buttons ${n.props.direction === "column" ? "column" : "row"}`, se(i.el, e.kids(n, "buttons", t, "inline", o)), i.el;
};
function Cn(e, t) {
  const n = sy(e, t);
  return customElements.get("ha-icon") ? `<ha-icon class="oui-icon" icon="${Be(n)}" data-fallback="${Be(ay(t))}"></ha-icon>` : `<span class="oui-icon letter" aria-hidden="true">${M(b(e).charAt(0).toUpperCase() || "•")}</span>`;
}
const iv = (e, t, n, r, o) => {
  const i = e.slot(t, "iconbutton", () => {
    const l = xe("button", "oui-icon-button");
    return l.type = "button", l.addEventListener("click", () => {
      const u = i.node;
      e.press(i, u.props.action, b(u.props.name));
    }), { el: l };
  });
  i.node = n, i.formName = o;
  const s = n.props, a = i.el, c = ue(s.icon);
  return Ue(a, Cn(c.name ?? s.icon, c.category)), $e(a, "aria-label", b(s.name)), $e(a, "title", b(s.name)), a.className = `oui-icon-button ${b(s.variant) || "secondary"} ${b(s.shape) || "circle"} ${b(s.size) || "medium"}`, a.dataset.statement = n.statementId ?? "", a.disabled = e.streaming, i.el;
};
function Ii(e, t, n, r, o, i, s) {
  const a = e.slot(t, "tag", () => ({ el: document.createElement("span") }));
  a.node = n, a.el.className = `oui-tag ${o} ${s}`;
  const c = W(i) ? Cn(i.props.name, i.props.category) : "";
  return Ue(a.el, `${c}<span>${M(r)}</span>`), a.el;
}
const sv = { green: "success", red: "danger", gray: "neutral" }, av = (e, t, n) => {
  const r = n.props, o = mt(n, "color") ? sv[b(r.color)] ?? "neutral" : b(r.variant) || "neutral";
  return Ii(e, t, n, b(r.text), o, r.icon, b(r.size) || "md");
}, cv = (e, t, n, r) => oe(e, t, "tagblock", n, r === "card" ? "inline" : r, "oui-tag-block", q(n.props.tags).map((o) => `<span class="oui-tag neutral ${M(n.props.size) || "md"}"><span>${M(o)}</span></span>`).join("")), lv = (e, t, n) => {
  const r = e.slot(t, "icon", () => ({ el: xe("span", "oui-icon-wrap") }));
  return r.node = n, Ue(r.el, Cn(n.props.name, n.props.category)), r.el.setAttribute("role", "img"), r.el.setAttribute("aria-label", b(n.props.name)), r.el;
};
function br(e, t = "") {
  const n = ue(e);
  return `<div class="row ${t}"><span class="left">${M(n.left)}</span><span class="right ${n.rightVariant === "number" ? "number" : ""}">${M(n.right)}</span></div>`;
}
const uv = (e, t, n, r) => {
  const o = n.props, i = o.size === "small";
  return oe(
    e,
    t,
    "entitylist",
    n,
    r,
    `oui-entity-list ${i ? "small" : ""}`,
    `${!i && o.header ? br(o.header, "header") : ""}${q(o.rows).map((s) => br(s)).join("")}${!i && o.footer ? br(o.footer, "footer") : ""}`
  );
};
function Ml(e, t, n, r, o) {
  const i = e.slot(t, "listitem", () => {
    const l = V("oui-list-item");
    return l.append(V("lead"), V("text")), { el: l };
  });
  i.node = n;
  const s = n.props, a = ue(s.image);
  Ue(i.el.firstElementChild, o === "image" && At(a.src) ? `<img src="${Be(At(a.src))}" alt="${M(a.alt)}" loading="lazy">` : o === "number" ? `<span class="num">${r + 1}</span>` : '<span class="dot"></span>'), Ue(i.el.children[1], `<div class="title">${M(s.title)}</div>${s.subtitle ? `<div class="subtitle">${M(s.subtitle)}</div>` : ""}`);
  let c = i.el.children[2];
  return s.actionLabel || s.action ? (c || (c = Xe("ha-button", "button"), c.setAttribute("appearance", "plain"), c.addEventListener("click", () => {
    const l = i.node;
    e.press(i, l.props.action, b(l.props.actionLabel) || b(l.props.title), c);
  }), i.el.append(c)), me(c, b(s.actionLabel) || "Open"), c.disabled = e.streaming) : c?.remove(), i.el;
}
const pv = (e, t, n, r) => {
  const o = We(e, t, "listblock", n, r, `oui-list ${b(n.props.size) || "default"}`), i = b(n.props.variant) || "number";
  return se(o.el, q(n.props.items).filter(W).map((s, a) => Ml(e, `${t}/${s.componentId ?? a}`, s, a, i))), o.el;
}, dv = (e, t, n, r) => {
  const o = Ml(e, `${t}/item`, n, 0, "dot");
  return Ol(e, t, "listitemwrap", n, r, "oui-list", [o]);
}, fv = (e, t, n, r) => mt(n, "text") ? Ai(e, t, n, r, b(n.props.text), n.props.variant === "heading" ? "heading" : "", !0) : oe(e, t, "valuetext", n, r, "oui-value-text", Vr(n.props, !1));
function Vr(e, t) {
  return `<div class="value ${b(e.size) || "md"} ${e.variant === "number" ? "number" : ""} ${t ? "bold" : ""}">${M(e.value)}</div>${e.subtext ? `<div class="subtext ${b(e.subtextVariant) || "text"}">${M(e.subtext)}</div>` : ""}`;
}
const hv = (e, t, n, r) => oe(e, t, "valuetext", n, r, "oui-value-text", Vr(n.props, !0));
function mv(e) {
  const t = ue(e.icon), n = b(e.iconVariant) || "neutral", r = b(e.iconSize) || "m";
  return `<div class="oui-icon-text ${e.layout === "vertical" ? "vertical" : ""}"><span class="badge ${n} ${r}">${Cn(t.name ?? e.icon, t.category)}</span><div><div class="title ${e.bold ? "bold" : ""}">${M(e.title)}</div>${e.subtitle ? `<div class="subtitle">${M(e.subtitle)}</div>` : ""}</div></div>`;
}
function Hs(e, t) {
  const n = t ? 96 : re(e.imageSize, 40), r = At(e.src), o = r ? `<img src="${Be(r)}" alt="${M(e.alt)}" style="width:${n}px;height:${n}px" loading="lazy">` : `<span class="oui-image-missing" style="width:${n}px;height:${n}px"></span>`;
  return `<div class="oui-icon-text ${e.layout === "vertical" || t ? "vertical" : ""} ${t ? "large" : ""}">${o}<div><div class="title ${e.bold ? "bold" : ""}">${M(e.title)}</div>${e.subtitle ? `<div class="subtitle">${M(e.subtitle)}</div>` : ""}</div></div>`;
}
function Pl(e) {
  const t = ue(e.trend);
  if (!t.direction) return "";
  const n = t.direction === "up";
  return `<span class="trend ${n ? "up" : "down"}">${n ? "▲" : "▼"} ${M(pt(t.value))}</span>`;
}
const gv = (e) => `<div class="oui-metric-inline"><span class="value">${M(e.value)}</span>${Pl(e)}</div>${e.subtext ? `<div class="subtext">${M(e.subtext)}</div>` : ""}`, bv = (e) => `<div class="oui-metric-inline"><span class="value">${M(e.value)}</span>${e.previousValue ? `<s class="previous">${M(e.previousValue)}</s>` : ""}${Pl(e)}</div>${e.subtext ? `<div class="subtext">${M(e.subtext)}</div>` : ""}`;
function Ve(e) {
  if (!W(e)) return e == null ? "" : `<div class="oui-md">${ht(b(e))}</div>`;
  const t = e.props;
  switch (e.typeName) {
    case "Text":
      return mt(e, "text") ? `<div class="oui-text">${M(t.text)}</div>` : `<div class="oui-value-text">${Vr(t, !1)}</div>`;
    case "BoldText":
      return `<div class="oui-value-text">${Vr(t, !0)}</div>`;
    case "IconText":
      return mv(t);
    case "ImageText":
      return Hs(t, !1);
    case "ImageTextLarge":
      return Hs(t, !0);
    case "MetricIndicatorInline":
      return gv(t);
    case "MetricIndicatorWithStrikethrough":
      return bv(t);
    case "Image":
      return er(t.src, t.alt, "oui-image wide");
    case "Tag":
      return `<span class="oui-tag ${b(t.variant) || "neutral"} ${b(t.size) || "md"}">${W(t.icon) ? Cn(t.icon.props.name, t.icon.props.category) : ""}<span>${M(t.text)}</span></span>`;
    case "TagBlock":
      return `<div class="oui-tag-block">${q(t.tags).map((n) => `<span class="oui-tag neutral ${b(t.size) || "md"}"><span>${M(n)}</span></span>`).join("")}</div>`;
    case "EntityList":
      return `<div class="oui-entity-list ${t.size === "small" ? "small" : ""}">${q(t.rows).map((n) => br(n)).join("")}</div>`;
    case "ListBlock":
      return `<ol class="oui-mini-list">${q(t.items).map((n) => `<li>${M(ue(n).title)}${ue(n).subtitle ? ` <span class="subtitle">${M(ue(n).subtitle)}</span>` : ""}</li>`).join("")}</ol>`;
    case "BarChart":
      return gr("bar", t.labels, Ln(t.series), t);
    case "LineChart":
      return gr("line", t.labels, Ln(t.series), t);
    case "AreaChart":
      return gr("area", t.labels, Ln(t.series), t);
    default:
      return "";
  }
}
const zn = (e) => (t, n, r, o) => oe(t, n, e, r, o, `oui-block ${e}`, Ve(r));
function Ll(e, t, n, r, o, i) {
  const s = n.props;
  let a = "", c = b(s.id);
  switch (n.typeName) {
    case "SnippetCardItem":
      a = `<div class="snippet">${Ve(s.lhs)}<div class="rhs">${Ve(s.rhs)}</div></div>`, c ||= b(ue(s.lhs).title);
      break;
    case "OverviewCardItem":
      a = `${Ve(s.top)}${s.bottom ? `<div class="bottom">${Ve(s.bottom)}</div>` : ""}`, c ||= b(ue(s.top).title ?? ue(s.top).value);
      break;
    case "ContextCardItem": {
      const f = At(s.bgImageSrc), h = W(s.title) ? Ve(s.title) : `<div class="title">${M(s.title)}</div>`;
      a = `${f ? `<img class="bg" src="${Be(f)}" alt="${M(s.bgImageAlt)}" loading="lazy">` : ""}<div class="context ${s.bgColor === "gray" ? "gray" : ""}">${h}${s.body ? `<div class="oui-md">${ht(b(s.body))}</div>` : ""}</div>`, c ||= W(s.title) ? b(s.title.props.text) : b(s.title);
      break;
    }
    case "CompositeCardItem": {
      const f = ue(s.footer);
      a = `${s.header ? `<div class="header">${Ve(s.header)}</div>` : ""}<div class="body">${q(s.body).map(Ve).join("")}</div>${f.price ? `<div class="footer">${Ve(f.price)}</div>` : ""}`, c ||= b(ue(s.header).title ?? ue(s.header).value);
      break;
    }
    case "VisualCardItem": {
      const f = At(s.bgImageSrc);
      a = `${f ? `<img class="bg" src="${Be(f)}" alt="${M(s.bgImageAlt)}" loading="lazy">` : ""}<div class="visual">${W(s.tag) ? Ve(s.tag) : ""}${Ve(s.body)}</div>`, c ||= b(ue(s.body).value);
      break;
    }
  }
  const l = o?.props.action, u = e.slot(t, `carditem:${r}`, () => {
    const f = r === "card" ? document.createElement("ha-card") : V(), h = V("content");
    return f.append(h), f.addEventListener("click", (y) => {
      y.target.closest(".oui-button") || u.ui?.action && e.press(u, u.ui.action, b(u.ui.label));
    }), f.addEventListener("keydown", (y) => {
      (y.key === "Enter" || y.key === " ") && u.ui?.action && (y.preventDefault(), e.press(u, u.ui.action, b(u.ui.label)));
    }), { el: f, ui: {} };
  });
  u.node = n, u.formName = i, u.ui = { action: l, label: c }, u.el.className = `oui-card-item ${n.typeName} ${r} ${l ? "clickable" : ""}`, l ? (u.el.tabIndex = 0, u.el.setAttribute("role", "button")) : (u.el.removeAttribute("tabindex"), u.el.removeAttribute("role")), Ue(u.el.firstElementChild, a);
  const p = n.typeName === "CompositeCardItem" ? ue(s.footer).button : void 0, d = [u.el.firstElementChild];
  return W(p) && d.push(Nl(e, `${t}/button`, p, "inline", i)), se(u.el, d), u.el;
}
const Rn = (e, t, n, r, o) => {
  const i = b(n.props.layout) || "grid", s = e.slot(t, `cardblock:${r}`, () => ({ el: V() }));
  s.node = n, s.el.className = `oui-card-block ${n.typeName} ${i} ${r}`;
  const a = n.props.gap, c = typeof a == "number" ? `${a}px` : Tl[b(a)] ?? "";
  s.el.style.gap !== c && (s.el.style.gap = c);
  const l = e.withPending(q(n.props.items), n, "items");
  return se(
    s.el,
    l.map((u, p) => !W(u) || u.typeName === "__pending" ? e.node(u, `${t}/~${p}`, r, o) : Ll(e, `${t}/${u.componentId ?? p}`, u, r, n, o))
  ), s.el;
}, jn = (e, t, n, r, o) => Ll(e, t, n, r, null, o), lr = (e) => (t, n, r, o) => oe(t, n, "summary", r, o, "oui-block", My(e(r.props))), yv = {
  // Layout
  Stack: fy,
  Tabs: gy,
  TabItem: by,
  Accordion: yy,
  AccordionItem: Rl,
  Steps: vy,
  StepsItem: wy,
  Carousel: $y,
  Separator: _y,
  Modal: xy,
  // Content
  Card: hy,
  CardHeader: ky,
  TextContent: Sy,
  MarkDownRenderer: Ey,
  Callout: Cy,
  TextCallout: Iy,
  Image: Oy,
  ImageBlock: Ty,
  ImageGallery: zy,
  CodeBlock: Ry,
  InlineHeader: jy,
  // Tables
  Table: Vs,
  Col: Vs,
  EditableTable: Ny,
  // Charts
  BarChart: cr("bar"),
  LineChart: cr("line"),
  AreaChart: cr("area"),
  HorizontalBarChart: cr("hbar"),
  RadarChart: (e, t, n, r) => oe(e, t, "chart", n, r, "oui-chart-box", Gb(n.props.labels, Ln(n.props.series))),
  Series: lr((e) => `<b>${M(e.category)}</b> ${q(e.values).map((t) => M(t ?? "–")).join(", ")}`),
  PieChart: (e, t, n, r) => oe(e, t, "chart", n, r, "oui-chart-box", Kb(n.props.labels, n.props.values, n.props.variant, n.props.appearance)),
  RadialChart: (e, t, n, r) => oe(e, t, "chart", n, r, "oui-chart-box", Qb(n.props.labels, n.props.values)),
  SingleStackedBarChart: (e, t, n, r) => oe(e, t, "chart", n, r, "oui-chart-box", Yb(n.props.labels, n.props.values)),
  Slice: lr((e) => `<b>${M(e.category)}</b> ${M(pt(e.value))}`),
  ScatterChart: (e, t, n, r) => oe(e, t, "chart", n, r, "oui-chart-box", ey(Xb(n.props.datasets), n.props.xLabel, n.props.yLabel)),
  ScatterSeries: lr((e) => `<b>${M(e.name)}</b> ${q(e.points).length} points`),
  Point: lr((e) => `(${M(pt(e.x))}, ${M(pt(e.y))}${e.z === void 0 ? "" : `, ${M(pt(e.z))}`})`),
  // Forms
  Form: Py,
  FormControl: Ly,
  Label: Dy,
  Input: By,
  TextArea: Uy,
  Select: Zy,
  SelectItem: Fy,
  DatePicker: qy,
  Slider: Vy,
  CheckBoxGroup: Hy,
  CheckBoxItem: Xy,
  RadioGroup: Jy,
  RadioItem: ev,
  SwitchGroup: Wy,
  SwitchItem: tv,
  ChipItem: Qy,
  Chips: Gy,
  OptionCard: Yy,
  OptionCards: Ky,
  // Buttons
  Button: Nl,
  Buttons: ov,
  IconButton: iv,
  // Data display
  TagBlock: cv,
  Tag: av,
  Icon: lv,
  EntityList: uv,
  ListBlock: pv,
  ListItem: dv,
  // Cards
  Text: fv,
  BoldText: hv,
  IconText: zn("icontext"),
  ImageText: zn("imagetext"),
  ImageTextLarge: zn("imagetextlarge"),
  MetricIndicatorInline: zn("metricinline"),
  MetricIndicatorWithStrikethrough: zn("metricstrike"),
  SnippetCardItem: jn,
  SnippetCardBlock: Rn,
  OverviewCardItem: jn,
  OverviewCardBlock: Rn,
  ContextCardItem: jn,
  ContextCardBlock: Rn,
  CompositeCardItem: jn,
  CompositeCardBlock: Rn,
  VisualCardItem: jn,
  VisualCardBlock: Rn,
  // Home Assistant
  ...oy
}, go = {
  Stack: 120,
  Tabs: 260,
  TabItem: 200,
  Accordion: 160,
  AccordionItem: 56,
  Steps: 180,
  StepsItem: 56,
  Carousel: 240,
  Separator: 12,
  Modal: 8,
  Card: 180,
  CardHeader: 48,
  TextContent: 48,
  MarkDownRenderer: 96,
  Callout: 64,
  TextCallout: 72,
  Image: 200,
  ImageBlock: 220,
  ImageGallery: 220,
  CodeBlock: 150,
  InlineHeader: 44,
  Table: 200,
  Col: 160,
  EditableTable: 260,
  BarChart: 300,
  LineChart: 300,
  AreaChart: 300,
  RadarChart: 360,
  HorizontalBarChart: 260,
  PieChart: 330,
  RadialChart: 330,
  SingleStackedBarChart: 90,
  ScatterChart: 320,
  Form: 300,
  FormControl: 84,
  Input: 56,
  TextArea: 96,
  Select: 56,
  DatePicker: 56,
  Slider: 64,
  CheckBoxGroup: 120,
  RadioGroup: 120,
  SwitchGroup: 120,
  Chips: 48,
  OptionCards: 140,
  Button: 56,
  Buttons: 56,
  IconButton: 48,
  TagBlock: 40,
  Tag: 32,
  Icon: 32,
  EntityList: 160,
  ListBlock: 180,
  ListItem: 60,
  Text: 48,
  BoldText: 48,
  IconText: 56,
  ImageText: 56,
  ImageTextLarge: 140,
  MetricIndicatorInline: 48,
  MetricIndicatorWithStrikethrough: 48,
  SnippetCardBlock: 160,
  OverviewCardBlock: 160,
  ContextCardBlock: 180,
  CompositeCardBlock: 260,
  VisualCardBlock: 220
}, vv = [
  [/chart|graph|history|trend|plot|energy|usage/i, 300, 300],
  [/gauge|dial|thermostat|climate|hvac|heat/i, 200, 200],
  [/tiles?$|lights?$|lamps?|devices?|entit|switch|fans?$|covers?|blinds|plugs?/i, 120, 64],
  [/title|header|heading|^head/i, 48, 48],
  [/answer|metric|kpi|stat|count|total|sum|hero|big/i, 86, 90],
  [/note|text|intro|desc|summary|message|hint|info|tip|explain/i, 48, 40],
  [/actions?$|buttons?$|btns?$|cta|controls?$|toolbar/i, 56, 56],
  [/form|fields?$/i, 300, 300],
  [/table|list|rows|days|log/i, 200, 200],
  [/tabs?$/i, 260, 260],
  [/callout|alert|warning|banner/i, 64, 64],
  [/image|photo|img|picture|gallery/i, 220, 220],
  [/weather|forecast/i, 220, 220],
  [/media|player|music|tv/i, 170, 170],
  [/calendar|agenda|events/i, 440, 440],
  [/map|where|location/i, 320, 320]
];
function wv(e, t, n, r) {
  const o = t.replace(/\.\d+$/, "");
  if (n === "inline" && (e ? /^(Button|Buttons|IconButton)$/.test(e) : /actions?$|buttons?$|btns?$|cta|toolbar/i.test(o))) return 40;
  if (e && Zs[e]) return Zs[e][r ? 1 : 0];
  if (e && go[e]) return n === "inline" ? Math.min(go[e], 320) : go[e];
  for (const [i, s, a] of vv) if (i.test(o)) return r ? a : s;
  return 96;
}
const Bo = "__pending";
class $v {
  constructor(t, n = () => {
  }) {
    this.root = t, this.invalidate = n, this.slots = /* @__PURE__ */ new Map(), this.next = /* @__PURE__ */ new Map(), this.stats = { elements: 0, created: 0, reused: 0, configured: 0, placeholders: 0 }, this.heroDrawn = !1, this.fields = /* @__PURE__ */ new Map(), this.errors = /* @__PURE__ */ new Map(), this.unknown = [], this.toMeasure = [], this.held = /* @__PURE__ */ new Set(), this.labelled = !1;
  }
  get pending() {
    return this.env.placeholders === !1 ? Po : this.env.pending ?? Po;
  }
  get streaming() {
    return !!this.env.view?.isStreaming;
  }
  render(t, n) {
    for (const [o, i] of this.toMeasure) o.isConnected && o.offsetHeight && !o.style.minHeight && bo.set(i, o.offsetHeight);
    if (this.toMeasure = [], !n.view?.isStreaming) {
      for (const o of this.held) o.style.minHeight = "";
      this.held.clear();
    }
    this.env = n, this.next = /* @__PURE__ */ new Map(), this.fields = /* @__PURE__ */ new Map(), this.unknown = [], this.heroDrawn = !1, this.stats = { elements: 0, created: 0, reused: 0, configured: 0, placeholders: 0 };
    const r = t ? this.children([t], "", "card", void 0) : [];
    return se(this.root, r), this.slots = this.next, { ...this.stats, elements: this.next.size };
  }
  /** The element drawn for a statement, for tests and the interaction runner. */
  find(t) {
    for (const n of this.slots.values()) if (n.node?.statementId === t && n.kind !== "group") return n.el;
    return null;
  }
  // ── Slots ──
  slot(t, n, r) {
    const o = this.slots.get(t);
    let i;
    return o && o.kind === n ? (i = o, this.stats.reused++) : (i = { kind: n, ...r() }, this.stats.created++), this.next.set(t, i), i;
  }
  /** A child key that stays the same across frames, unique within this frame. */
  key(t, n, r) {
    const o = W(n) ? n.typeName === Bo ? b(n.props.name) || `~${r}` : n.componentId ?? `${n.typeName}${r}` : `#${r}`;
    let i = `${t}/${o}`;
    for (let s = 2; this.next.has(i); s++) i = `${t}/${o}~${s}`;
    return i;
  }
  // ── Layout ──
  /**
   * A list prop's items, with a placeholder in the slot of each statement still to come. `owner`
   * and `prop` find the names written in the list (`Stack([a, b, c])`) so the evaluated items can
   * be lined up with them: lang-core leaves an unresolved reference out of the list (spec 4.5).
   */
  withPending(t, n, r) {
    const o = this.pending, i = n?.componentId ? o.slots.get(n.componentId)?.[r] : void 0;
    if (!i) return t;
    const s = !!this.env.view?.isStreaming;
    if (!s && !o.waitingNames.size && !o.dropped.size) return t;
    const a = (p) => W(p) ? p.statementId : void 0, c = new Set(i), l = [];
    let u = 0;
    for (const p of i) {
      p && c.delete(p);
      const d = t[u], f = a(d);
      if (p && (o.unresolved.has(p) || u >= t.length || f !== p && (o.dropped.has(p) || f !== void 0 && c.has(f)))) {
        s && l.push(Js(p, "pending", o.dropped.get(p)));
        continue;
      }
      u++;
      const y = d == null || Array.isArray(d) && d.length === 0;
      l.push(p && y && o.waitingNames.has(p) ? Js(p, "query") : d);
    }
    return l.push(...t.slice(u)), l;
  }
  /** Children of a container. In card mode, neighbouring controls share one ha-card. */
  children(t, n, r, o) {
    const i = t.flat(1 / 0).filter((u) => u != null && u !== !1 && u !== ""), s = [];
    let a = null, c = [];
    const l = () => {
      a && se(a.body, c), a = null, c = [];
    };
    return i.forEach((u, p) => {
      const d = this.key(n, u, p);
      if (r === "card" && W(u) && uy.has(u.typeName) && !this.isWaiting(u)) {
        a || (a = this.slot(`${d}:group`, "group", () => {
          const f = document.createElement("ha-card");
          f.className = "oui-group";
          const h = V("oui-controls");
          return f.append(h), { el: f, body: h };
        }), s.push(a.el)), c.push(this.node(u, d, "inline", o));
        return;
      }
      l(), s.push(this.node(u, d, r, o));
    }), l(), s;
  }
  /** The children in one of a node's list props, with placeholders. */
  kids(t, n, r, o, i) {
    const s = t.props[n], a = Array.isArray(s) ? s : s == null ? [] : [s];
    return this.children(this.withPending(a, t, n), r, o, i);
  }
  isWaiting(t) {
    return !!(t.componentId && this.pending.waiting.has(t.componentId));
  }
  node(t, n, r, o) {
    if (!W(t)) return this.plainText(n, t, r);
    if (t.typeName === Bo) return this.placeholder(n, b(t.props.name), b(t.props.reason), r, t.props.type || void 0);
    if (this.isWaiting(t) && t.typeName !== "Metric") return this.placeholder(n, t.componentId ?? "", "query", r, t.typeName);
    const i = yv[t.typeName];
    if (!i)
      return this.unknown.push(t.typeName), this.card(n, t, { type: "markdown", content: `Unknown component **${Fr(t.typeName)}**` });
    const s = this.slots.get(n), a = i(this, n, t, r, o);
    this.env.view?.isStreaming && s?.kind === "placeholder" && s.el !== a && s.el.style.height && (a.style.minHeight = s.el.style.height, this.held.add(a));
    const c = Ws(t.typeName, r, !!this.env.compact);
    return !bo.has(c) && !a.classList.contains("oui-skeleton") && this.toMeasure.push([a, c]), a;
  }
  /** A bare string or number in a children list. */
  plainText(t, n, r) {
    const o = Array.isArray(n) ? n.map(b).join(", ") : typeof n == "object" ? JSON.stringify(n) : b(n);
    if (r === "card") return o.trim() ? this.card(t, null, { type: "markdown", content: Fr(o) }) : this.placeholder(t, "", "pending", r);
    const i = this.slot(t, "plain", () => ({ el: V("oui-text") }));
    return i.el.textContent !== o && (i.el.textContent = o), i.el;
  }
  /**
   * Where a statement will land, sized for what it will become (from its type once known, else
   * from its name), so the cards around it do not move when it arrives.
   */
  placeholder(t, n, r, o, i) {
    this.stats.placeholders++;
    const s = this.slot(t, "placeholder", () => {
      const u = V("oui-skeleton");
      return u.setAttribute("aria-hidden", "true"), { el: u };
    }), l = `${(i ? bo.get(Ws(i, o, !!this.env.compact)) : void 0) ?? wv(i, n, o, !!this.env.compact)}px`;
    return s.el.style.height !== l && (s.el.style.height = l), s.el.dataset.reason = r, s.el.dataset.name = n, s.el.classList.toggle("inline", o === "inline"), s.el;
  }
  // ── Native cards ──
  card(t, n, r) {
    const o = JSON.stringify(r), i = `card:${String(r.type)}`, s = this.slot(t, i, () => ({ el: this.createCard(r), sig: o }));
    if (n && (s.node = n), s.sig !== o) {
      s.sig = o, this.stats.configured++;
      let a = s.el.localName !== "hui-error-card";
      try {
        a && s.el.setConfig?.(r);
      } catch {
        a = !1;
      }
      if (!a) {
        const c = this.createCard(r);
        s.el.replaceWith(c), s.el = c;
      }
    }
    return s.el.hass = this.env.hass, s.el;
  }
  createCard(t) {
    const n = this.env.helpers.createCardElement(t);
    return n.classList.add("oui-card"), n.hass = this.env.hass, n.addEventListener("ll-rebuild", (r) => {
      r.stopPropagation();
      const o = [...this.slots.values()].find((s) => s.el === n);
      if (!o?.sig) return;
      const i = this.createCard(JSON.parse(o.sig));
      n.replaceWith(i), o.el = i;
    }), n;
  }
  /**
   * An entity id is drawn once it is complete: a well-formed id that exists, or any id once its
   * statement has finished (then the native card shows its own "entity not found" warning).
   */
  ready(t, n) {
    return /^[a-z_]+\.[a-z0-9_]+$/.test(t) ? !!this.states()?.[t] || !n.partial : !1;
  }
  states() {
    return this.env.hass?.states;
  }
  /** Compact: the first Metric of the screen is its answer, drawn large. */
  takeHero() {
    const t = !!this.env.compact && !this.heroDrawn;
    return this.heroDrawn = !0, t;
  }
  // ── Actions ──
  /** A button was pressed: validate its form first, then run the action through lang-core. */
  async press(t, n, r, o) {
    const i = this.env.view;
    if (!i || !t.node || i.isStreaming) return;
    const s = t.formName;
    if (!(s !== void 0 && !this.validateForm(s))) {
      o && (o.loading = !0);
      try {
        await i.triggerAction(r, s, n ?? void 0);
      } finally {
        o && (o.loading = !1);
      }
    }
  }
  // ── Fields and validation (spec section 5.4): a form submits only when every field passes ──
  field(t, n, r = "value") {
    const o = this.env.view, i = t.props;
    return pb(
      b(i.name),
      i[r],
      o.store,
      o.evaluationContext,
      (s) => o.getFieldValue(n, s),
      (s, a) => o.setFieldValue(n, void 0, s, a)
    );
  }
  /** The field's current value: its binding or form state, else the given default. */
  value(t, n, r) {
    if (!this.env.view) return t.props.value ?? r;
    const o = this.field(t, n).value;
    return o ?? r;
  }
  /** A person typed or picked: bound `$variables` take the plain value, form fields record their type. */
  write(t, n, r) {
    const o = this.env.view;
    if (!o || !t.node) return;
    const i = this.field(t.node, t.formName);
    i.isReactive ? i.setValue(r) : o.setFieldValue(t.formName, n, b(t.node.props.name), r), this.errors.get(t.formName ?? "")?.delete(b(t.node.props.name)) && this.invalidate();
  }
  /** Persist a default (defaultValue, defaultChecked) once the stream is done, unless the person set one. */
  applyDefault(t, n, r, o) {
    const i = this.env.view;
    if (!i || o === void 0 || o === null) return;
    const s = b(t.props.name);
    i.applyDefault({ formName: n, componentType: r, name: s, existingValue: i.getFieldValue(n, s), defaultValue: o });
  }
  register(t, n, r) {
    if (t === void 0) return;
    const o = this.fields.get(t) ?? [];
    o.push({ name: b(n.props.name), rules: n.props.rules, value: r }), this.fields.set(t, o);
  }
  validateForm(t) {
    const n = /* @__PURE__ */ new Map();
    for (const r of this.fields.get(t) ?? []) {
      if (!r.rules || typeof r.rules != "object") continue;
      const o = Pc(r.value(), Lc(r.rules));
      o && n.set(r.name, o);
    }
    return this.errors.set(t, n), this.invalidate(), n.size === 0;
  }
  /** The validation message for a field, or "". */
  errorFor(t, n) {
    return this.errors.get(t ?? "")?.get(n) ?? "";
  }
}
function Js(e, t, n) {
  return { type: "element", typeName: Bo, props: { name: e, reason: t, type: n }, partial: !0, hasDynamicProps: !1 };
}
const bo = /* @__PURE__ */ new Map(), Ws = (e, t, n) => `${e}|${t}|${n ? "c" : ""}`, _v = na`
  .oui-screen {
    --oui-card-background: var(--ha-card-background, var(--card-background-color, #fff));
    --oui-text: var(--primary-text-color, #212121);
    --oui-text-2: var(--secondary-text-color, #727272);
    --oui-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --oui-sunk: var(--secondary-background-color, #f5f5f5);
    --oui-radius: var(--ha-card-border-radius, 12px);
    --oui-gap: var(--vertical-stack-card-gap, var(--stack-card-gap, 8px));
    --oui-chart-1: var(--graph-color-1, #4269d0);
    --oui-chart-2: var(--graph-color-2, #f4bd4a);
    --oui-chart-3: var(--graph-color-3, #ff725c);
    --oui-chart-4: var(--graph-color-4, #6cc5b0);
    --oui-chart-5: var(--graph-color-5, #a463f2);
    --oui-chart-6: var(--graph-color-6, #ff8ab7);
    --oui-chart-7: var(--graph-color-7, #9c6b4e);
    --oui-chart-8: var(--graph-color-8, #97bbf5);
    color: var(--oui-text);
  }

  /* ── Layout ── */
  .oui-screen,
  .oui-stack-column {
    display: flex;
    flex-direction: column;
    gap: var(--oui-gap);
    min-width: 0;
  }
  .oui-stack-row {
    display: flex;
    flex-direction: row;
    gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
    min-width: 0;
  }
  .oui-stack-row.wrap {
    flex-wrap: wrap;
  }
  .oui-stack-row.card > * {
    flex: 1 1 0;
    min-width: 0;
  }
  .oui-stack-row.card.wrap > * {
    flex: 1 1 220px;
  }
  .oui-stack-row.inline {
    flex-wrap: wrap;
    align-items: center;
  }
  .oui-stack-row.inline > .oui-card-box,
  .oui-stack-row.inline > .oui-chart-box {
    flex: 1 1 240px;
  }
  .oui-stack-column.inline {
    gap: 12px;
  }
  /* Dial cards scale with their width; in a full-width column they stay dial-sized. */
  .oui-stack-column > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card),
  .oui-screen > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card) {
    width: 100%;
    max-width: 420px;
  }
  .oui-titled {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* A tile whose entity is on can take its own card colours from the theme (both optional). */
  .oui-card[data-active] {
    --ha-card-background: var(--openui-active-tile-background, var(--oui-card-background));
    --primary-text-color: var(--openui-active-tile-text-color, var(--oui-text));
    --secondary-text-color: var(--openui-active-tile-secondary-text-color, var(--oui-text-2));
  }

  /* Compact tiles flow in a grid of four, like a phone's home app; anything else takes a full row. */
  .oui-compact .oui-stack-column.card,
  .oui-compact.oui-screen {
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
    column-gap: var(--horizontal-stack-card-gap, var(--stack-card-gap, 8px));
  }
  .oui-compact .oui-stack-column.card > *,
  .oui-compact.oui-screen > * {
    flex: 1 1 100%;
  }
  .oui-compact .oui-stack-column.card > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card),
  .oui-compact.oui-screen > :is(hui-thermostat-card, hui-light-card, hui-humidifier-card, hui-gauge-card, hui-alarm-panel-card) {
    flex: 0 1 420px;
    align-self: flex-start;
    /* The card's own :host height of 100% would take the whole wrapped row's height here. */
    height: auto;
  }
  .oui-compact .oui-stack-column.card > hui-tile-card,
  .oui-compact.oui-screen > hui-tile-card,
  .oui-compact .oui-stack-row.card > hui-tile-card,
  .oui-compact .oui-stack-row.card > .oui-skeleton {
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
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button, .oui-buttons))) {
    --ha-card-background: transparent;
    --ha-card-backdrop-filter: none;
    --ha-card-box-shadow: none;
    --ha-card-border-width: 0;
  }
  .oui-compact .oui-group:not(:has(.oui-controls > :not(.oui-button, .oui-buttons))) .oui-controls {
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
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
    }
  }

  /* ── Placeholders: sized for what they will become ── */
  .oui-skeleton {
    min-height: 8px;
    border-radius: var(--oui-radius);
    background: linear-gradient(90deg, var(--oui-card-background) 0%, var(--oui-sunk) 50%, var(--oui-card-background) 100%);
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
    opacity: 0.7;
    box-sizing: border-box;
  }
  .oui-skeleton.inline {
    border-radius: 8px;
    background: linear-gradient(90deg, transparent 0%, var(--oui-sunk) 50%, transparent 100%);
    background-size: 200% 100%;
  }
  @keyframes oui-shimmer {
    from {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  /* ── Surfaces ── */
  ha-card.oui-card-box,
  ha-card.oui-tabs,
  ha-card.oui-accordion,
  ha-card.oui-steps,
  ha-card.oui-carousel,
  ha-card.oui-chart-box,
  ha-card.oui-table-box,
  ha-card.oui-code,
  ha-card.oui-gallery,
  ha-card.oui-image-box,
  ha-card.oui-list,
  ha-card.oui-entity-list,
  ha-card.oui-text,
  ha-card.oui-md,
  ha-card.oui-text-callout,
  ha-card.oui-inline-header,
  ha-card.oui-card-header,
  ha-card.oui-block,
  ha-card.oui-value-text {
    display: block;
    padding: 16px;
    box-sizing: border-box;
  }
  .oui-card-box {
    display: flex;
    min-width: 0;
    gap: 12px;
  }
  .oui-card-box.inline {
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--oui-divider);
  }
  .oui-card-box.sunk {
    background: var(--oui-sunk);
    border-color: transparent;
    border-radius: var(--oui-radius);
    padding: 16px;
  }
  .oui-card-box.clear {
    border: none;
    padding: 0;
  }
  .oui-heading,
  .oui-card-header .title {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-normal, 400);
    line-height: 1.3;
    color: var(--oui-text);
  }
  .oui-card-header .subtitle,
  .oui-inline-header .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-m, 14px);
    margin-top: 2px;
  }
  .oui-inline-header .title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  /* ── Text ── */
  .oui-text,
  .oui-md {
    color: var(--oui-text);
    line-height: 1.5;
    font-size: var(--ha-font-size-m, 14px);
    overflow-wrap: anywhere;
  }
  .oui-text > :first-child,
  .oui-md > :first-child {
    margin-top: 0;
  }
  .oui-text > :last-child,
  .oui-md > :last-child {
    margin-bottom: 0;
  }
  .oui-text.small {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-text.large {
    font-size: var(--ha-font-size-xl, 20px);
  }
  .oui-text.small-heavy {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-text.large-heavy {
    font-size: var(--ha-font-size-2xl, 24px);
    font-weight: var(--ha-font-weight-bold, 600);
    line-height: 1.25;
  }
  .oui-text.heading {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-md a {
    color: var(--primary-color);
  }
  .oui-md code {
    font-family: var(--ha-font-family-code, monospace);
    font-size: 0.9em;
    padding: 1px 4px;
    border-radius: 4px;
    background: var(--oui-sunk);
  }
  .oui-md pre {
    padding: 8px 12px;
    border-radius: 8px;
    background: var(--oui-sunk);
    overflow: auto;
  }
  .oui-md blockquote {
    margin: 8px 0;
    padding-left: 12px;
    border-left: 3px solid var(--oui-divider);
    color: var(--oui-text-2);
  }
  .oui-md table {
    border-collapse: collapse;
  }
  .oui-md th,
  .oui-md td {
    padding: 4px 8px;
    border-bottom: 1px solid var(--oui-divider);
    text-align: start;
  }
  .oui-md ul,
  .oui-md ol {
    padding-inline-start: 20px;
  }
  .oui-md.oui-variant-sunk {
    background: var(--oui-sunk);
    border-radius: 10px;
    padding: 12px;
  }
  .oui-md.oui-variant-card {
    border: 1px solid var(--oui-divider);
    border-radius: 10px;
    padding: 12px;
  }

  /* ── Callouts ── */
  div.oui-div[alert-type] {
    padding: 12px 16px;
    border-radius: 8px;
    border-left: 4px solid var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent);
  }
  div.oui-div[alert-type="success"] {
    border-color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 12%, transparent);
  }
  div.oui-div[alert-type="warning"] {
    border-color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent);
  }
  div.oui-div[alert-type="error"] {
    border-color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 12%, transparent);
  }
  div.oui-div[alert-type] .title,
  .oui-text-callout .title {
    font-weight: var(--ha-font-weight-medium, 500);
    margin-bottom: 2px;
  }
  .oui-text-callout {
    border-left: 4px solid var(--oui-divider);
    padding: 10px 14px;
    border-radius: 6px;
    background: var(--oui-sunk);
  }
  ha-card.oui-text-callout {
    border-left-width: 4px;
  }
  .oui-text-callout.info {
    border-left-color: var(--info-color, #039be5);
  }
  .oui-text-callout.success {
    border-left-color: var(--success-color, #43a047);
  }
  .oui-text-callout.warning {
    border-left-color: var(--warning-color, #ffa600);
  }
  .oui-text-callout.danger {
    border-left-color: var(--error-color, #db4437);
  }

  /* ── Images ── */
  .oui-image-box {
    display: block;
  }
  .oui-image {
    display: block;
    max-width: 100%;
    border-radius: 10px;
  }
  .oui-image.wide {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
  .oui-image-missing {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 120px;
    border-radius: 10px;
    background: var(--oui-sunk);
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-gallery .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .oui-image.thumb {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    cursor: zoom-in;
  }

  /* ── Code ── */
  .oui-code-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
    margin-bottom: 6px;
  }
  .oui-code pre {
    margin: 0;
    padding: 12px;
    border-radius: 8px;
    background: var(--code-editor-background-color, var(--oui-sunk));
    overflow: auto;
    font-family: var(--ha-font-family-code, monospace);
    font-size: 13px;
    line-height: 1.5;
  }
  .oui-link-button {
    font: inherit;
    border: none;
    background: none;
    color: var(--primary-color);
    cursor: pointer;
    padding: 2px 4px;
  }

  /* ── Tabs, accordion, steps, carousel, separator, modal ── */
  .oui-tabbar {
    display: flex;
    gap: 4px;
    border-bottom: 1px solid var(--oui-divider);
    margin-bottom: 12px;
    overflow-x: auto;
  }
  .oui-tab {
    font: inherit;
    font-weight: var(--ha-font-weight-medium, 500);
    padding: 8px 14px;
    border: none;
    background: none;
    color: var(--oui-text-2);
    cursor: pointer;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
  }
  .oui-tab[aria-selected="true"] {
    color: var(--primary-color);
    border-bottom-color: var(--primary-color);
  }
  .oui-tabpanel {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .oui-details {
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-details:last-child {
    border-bottom: none;
  }
  .oui-details summary {
    cursor: pointer;
    padding: 12px 0;
    font-weight: var(--ha-font-weight-medium, 500);
    list-style: none;
    display: flex;
    justify-content: space-between;
  }
  .oui-details summary::after {
    content: "⌄";
    color: var(--oui-text-2);
    transition: transform 0.2s;
  }
  .oui-details[open] summary::after {
    transform: rotate(180deg);
  }
  .oui-details > .oui-stack-column {
    padding-bottom: 12px;
  }
  ha-card.oui-accordion {
    padding: 0 16px;
  }
  .oui-steps ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .oui-steps li {
    display: flex;
    gap: 12px;
  }
  .oui-steps .num {
    flex: none;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    color: var(--primary-color);
  }
  .oui-steps .title {
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 28px;
  }
  .oui-steps .details {
    color: var(--oui-text-2);
  }
  .oui-carousel {
    position: relative;
  }
  .oui-carousel:has(.oui-nav) .oui-track {
    margin: 0 40px;
  }
  .oui-track {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;
  }
  .oui-slide {
    flex: 0 0 min(280px, 85%);
    scroll-snap-align: start;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--oui-divider);
    box-sizing: border-box;
  }
  .oui-carousel.sunk .oui-slide {
    border: none;
    background: var(--oui-sunk);
  }
  .oui-nav {
    position: absolute;
    top: 50%;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--oui-divider);
    background: var(--oui-card-background);
    color: var(--oui-text);
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
    transform: translateY(-50%);
  }
  .oui-nav.prev {
    left: 0;
  }
  .oui-nav.next {
    right: 0;
  }
  .oui-separator.horizontal {
    height: 1px;
    background: var(--oui-divider);
    align-self: stretch;
  }
  .oui-separator.vertical {
    width: 1px;
    align-self: stretch;
    min-height: 24px;
    background: var(--oui-divider);
  }
  dialog.oui-modal {
    border: none;
    border-radius: var(--ha-dialog-border-radius, 24px);
    padding: 20px 24px 24px;
    background: var(--mdc-theme-surface, var(--oui-card-background));
    color: var(--oui-text);
    width: min(520px, 92vw);
    box-shadow: var(--ha-card-box-shadow, 0 8px 24px rgba(0, 0, 0, 0.3));
  }
  dialog.oui-modal[data-size="sm"] {
    width: min(400px, 92vw);
  }
  dialog.oui-modal[data-size="lg"] {
    width: min(760px, 94vw);
  }
  dialog.oui-modal::backdrop {
    background: var(--dialog-backdrop-color, rgba(0, 0, 0, 0.45));
  }
  .oui-modal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  dialog.oui-modal img {
    max-width: 100%;
    border-radius: 10px;
  }

  /* ── Tables ── */
  .oui-table {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--oui-text);
  }
  .oui-table th {
    text-align: start;
    color: var(--oui-text-2);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-table th,
  .oui-table td {
    padding: 8px;
    border-bottom: 1px solid var(--oui-divider);
    vertical-align: middle;
  }
  .oui-table .number {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
  .oui-table-box {
    overflow-x: auto;
  }
  .oui-cell {
    font: inherit;
    width: 100%;
    min-width: 80px;
    box-sizing: border-box;
    padding: 6px 8px;
    border: 1px solid transparent;
    border-radius: 6px;
    background: var(--oui-sunk);
    color: var(--oui-text);
  }
  .oui-cell:focus {
    outline: none;
    border-color: var(--primary-color);
  }
  .oui-editable-foot {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
  }
  .oui-editable-foot .count {
    flex: 1;
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* ── Charts ── */
  .oui-chart {
    display: block;
    overflow: visible;
  }
  /* Drawn at about its own size (600 units wide): on a wide card the text stays text-sized. */
  .oui-chart:not(.bar1d) {
    max-width: 680px;
  }
  .oui-chart .grid {
    stroke: var(--oui-divider);
    stroke-width: 1;
  }
  .oui-chart .base {
    stroke: var(--oui-text-2);
    stroke-width: 1;
    opacity: 0.6;
  }
  .oui-chart .track {
    stroke: var(--oui-sunk);
  }
  .oui-chart text {
    fill: var(--oui-text-2);
    font-size: 12px;
    font-family: inherit;
  }
  .oui-chart text.title {
    fill: var(--oui-text);
    font-size: 13px;
  }
  .oui-chart text.total {
    fill: var(--oui-text);
    font-size: 28px;
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-chart rect:hover,
  .oui-chart path.slice:hover,
  .oui-chart circle:hover {
    opacity: 0.8;
  }
  .oui-chart.bar1d {
    height: 28px;
  }
  .oui-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin-top: 8px;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .oui-legend i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    display: inline-block;
  }
  .oui-legend b {
    color: var(--oui-text);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-summary {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }

  /* ── Controls ── */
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
  .oui-form .oui-field,
  .oui-form-control {
    width: 100%;
  }
  .oui-form-control {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }
  .oui-controls > .oui-form-control {
    flex: 1 1 240px;
  }
  .oui-label {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
  }
  .oui-hint {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-hint:empty {
    display: none;
  }
  .oui-button {
    display: inline-flex;
    gap: 4px;
  }
  .oui-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .oui-buttons.column {
    flex-direction: column;
    align-items: stretch;
  }
  .oui-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .oui-stack-row > .oui-field,
  .oui-controls > .oui-field {
    flex: 1 1 200px;
  }
  .oui-field > ha-input,
  .oui-field > ha-select,
  .oui-field > ha-textarea {
    width: 100%;
  }
  .oui-error {
    color: var(--error-color, #db4437);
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
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  button.oui-button[data-secondary],
  button.oui-button[appearance="plain"] {
    background: transparent;
    color: var(--primary-color, #03a9f4);
    box-shadow: inset 0 0 0 1px var(--oui-divider);
  }
  button.oui-button[appearance="plain"] {
    box-shadow: none;
  }
  button.oui-button[variant="danger"] {
    color: var(--error-color, #db4437);
  }
  button.oui-button[size="small"] {
    height: 32px;
    padding: 0 12px;
  }
  button.oui-button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  input.oui-input,
  select.oui-select,
  textarea.oui-textarea {
    font: inherit;
    min-height: 48px;
    padding: 0 12px;
    border: none;
    border-bottom: 1px solid var(--oui-text-2);
    border-radius: 4px 4px 0 0;
    background: var(--input-fill-color, var(--oui-sunk));
    color: var(--oui-text);
    box-sizing: border-box;
  }
  textarea.oui-textarea {
    padding: 10px 12px;
    resize: vertical;
  }
  input.oui-input[invalid],
  select.oui-select[invalid],
  textarea.oui-textarea[invalid] {
    border-bottom-color: var(--error-color, #db4437);
  }
  input.oui-input:focus,
  select.oui-select:focus,
  textarea.oui-textarea:focus {
    outline: none;
    border-bottom: 2px solid var(--primary-color);
  }
  .oui-date {
    display: flex;
    gap: 8px;
  }
  .oui-date input {
    flex: 1;
  }
  .oui-slider {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .oui-slider-head {
    display: flex;
    justify-content: space-between;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-slider-head .readout {
    color: var(--oui-text);
    font-variant-numeric: tabular-nums;
  }
  .oui-range {
    width: 100%;
    accent-color: var(--primary-color);
  }
  .oui-choices {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .oui-choices.card {
    border: 1px solid var(--oui-divider);
    border-radius: 10px;
    padding: 4px 12px;
  }
  .oui-choices.sunk {
    background: var(--oui-sunk);
    border-radius: 10px;
    padding: 4px 12px;
  }
  .oui-choice {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    cursor: pointer;
  }
  .oui-choices.switch .oui-choice {
    flex-direction: row-reverse;
    justify-content: space-between;
  }
  .oui-choice input {
    accent-color: var(--primary-color);
    width: 18px;
    height: 18px;
    margin: 0;
  }
  .oui-choice input.switch {
    appearance: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--oui-divider));
    position: relative;
    cursor: pointer;
    transition: background 0.2s;
  }
  .oui-choice input.switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, #fafafa);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: left 0.2s;
  }
  .oui-choice input.switch:checked {
    background: var(--switch-checked-track-color, var(--primary-color));
  }
  .oui-choice input.switch:checked::after {
    left: 18px;
    background: var(--switch-checked-button-color, #fff);
  }
  .oui-choice-text .title {
    color: var(--oui-text);
  }
  .oui-choice-text .description {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-choice-text .description:empty {
    display: none;
  }
  .oui-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .oui-chip {
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 14px;
    border-radius: 16px;
    border: 1px solid var(--oui-divider);
    background: transparent;
    color: var(--oui-text);
    cursor: pointer;
  }
  .oui-chip[aria-pressed="true"],
  .oui-option-card[aria-pressed="true"] {
    border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    color: var(--primary-color);
  }
  .oui-chip .oui-icon {
    --mdc-icon-size: 18px;
  }
  .oui-option-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 8px;
  }
  .oui-option-card {
    font: inherit;
    text-align: start;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px;
    border-radius: 12px;
    border: 1px solid var(--oui-divider);
    background: transparent;
    color: var(--oui-text);
    cursor: pointer;
  }
  .oui-option-card .title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-option-card .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-option-image {
    width: 100%;
    border-radius: 8px;
  }
  .oui-icon-button {
    font: inherit;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: transparent;
    color: var(--oui-text);
    --mdc-icon-size: 22px;
  }
  .oui-icon-button:hover {
    background: var(--oui-sunk);
  }
  .oui-icon-button.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  .oui-icon-button.secondary {
    box-shadow: inset 0 0 0 1px var(--oui-divider);
  }
  .oui-icon-button.square {
    border-radius: 10px;
  }
  .oui-icon-button.small,
  .oui-icon-button.extra-small {
    width: 32px;
    height: 32px;
    --mdc-icon-size: 18px;
  }
  .oui-icon-button:disabled {
    opacity: 0.5;
  }

  /* ── Data display ── */
  .oui-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 24px;
    padding: 0 10px;
    border-radius: 12px;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--oui-text);
    background: color-mix(in srgb, var(--disabled-color, #9e9e9e) 22%, transparent);
    white-space: nowrap;
    --mdc-icon-size: 14px;
  }
  .oui-tag.sm {
    height: 20px;
    padding: 0 8px;
  }
  .oui-tag.lg {
    height: 30px;
    padding: 0 12px;
    font-size: var(--ha-font-size-m, 14px);
  }
  .oui-tag.success {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 18%, transparent);
  }
  .oui-tag.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 18%, transparent);
  }
  .oui-tag.warning {
    color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 18%, transparent);
  }
  .oui-tag.info {
    color: var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 18%, transparent);
  }
  @container style(--openui-header: large) {
    .oui-group .oui-tag {
      color: #fff;
    }
  }
  .oui-tag-block {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .oui-icon-wrap {
    display: inline-flex;
    color: var(--state-icon-color, var(--oui-text-2));
  }
  .oui-icon.letter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 11px;
    font-weight: 600;
    background: var(--oui-sunk);
  }
  .oui-entity-list .row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-entity-list .row:last-child {
    border-bottom: none;
  }
  .oui-entity-list.small .row {
    padding: 4px 0;
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-entity-list .header,
  .oui-entity-list .footer {
    color: var(--oui-text-2);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-entity-list .right.number {
    font-variant-numeric: tabular-nums;
  }
  .oui-list {
    display: flex;
    flex-direction: column;
  }
  .oui-list-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--oui-divider);
  }
  .oui-list-item:last-child {
    border-bottom: none;
  }
  .oui-list-item .lead .num {
    display: inline-flex;
    width: 24px;
    height: 24px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--oui-sunk);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-list-item .lead .dot {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--primary-color);
  }
  .oui-list-item .lead img {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    object-fit: cover;
  }
  .oui-list-item .text {
    flex: 1;
    min-width: 0;
  }
  .oui-list-item .subtitle,
  .oui-mini-list .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-mini-list {
    margin: 0;
    padding-inline-start: 18px;
  }

  /* ── Card building blocks ── */
  .oui-card-block {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: var(--oui-gap);
  }
  .oui-card-block.SnippetCardBlock {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .oui-card-block.carousel {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
  }
  .oui-card-block.carousel > * {
    flex: 0 0 min(260px, 80%);
    scroll-snap-align: start;
  }
  .oui-card-item {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px 16px;
    box-sizing: border-box;
    min-width: 0;
  }
  .oui-card-item.inline {
    border: 1px solid var(--oui-divider);
    border-radius: 12px;
  }
  .oui-card-item.clickable {
    cursor: pointer;
  }
  .oui-card-item.clickable:hover {
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .oui-card-item .content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
  }
  .oui-card-item .snippet {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .oui-card-item .snippet .rhs {
    text-align: end;
  }
  .oui-card-item .bottom {
    padding-top: 4px;
  }
  .oui-card-item .context.gray {
    margin: -14px -16px;
    padding: 14px 16px;
    background: var(--oui-sunk);
    height: 100%;
  }
  .oui-card-item .context .title {
    font-weight: var(--ha-font-weight-medium, 500);
    margin-bottom: 4px;
  }
  .oui-card-item .bg {
    position: absolute;
    inset: -14px -16px;
    width: calc(100% + 32px);
    height: calc(100% + 28px);
    object-fit: cover;
    opacity: 0.35;
  }
  .oui-card-item.VisualCardItem {
    min-height: 120px;
    justify-content: flex-end;
  }
  .oui-card-item .visual {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: flex-start;
  }
  .oui-card-item .footer {
    border-top: 1px solid var(--oui-divider);
    padding-top: 8px;
  }
  .oui-card-item .body {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .oui-value-text .value {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--oui-text);
  }
  .oui-value-text .value.bold {
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-value-text .value.lg {
    font-size: var(--ha-font-size-2xl, 24px);
  }
  .oui-value-text .value.md.bold {
    font-size: var(--ha-font-size-l, 16px);
  }
  .oui-value-text .value.sm {
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-value-text .value.xs {
    font-size: 11px;
  }
  .oui-value-text .value.number {
    font-variant-numeric: tabular-nums;
  }
  .oui-value-text .subtext,
  .oui-metric-inline + .subtext {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--oui-text-2);
  }
  .oui-value-text .subtext.metric {
    color: var(--success-color, #43a047);
  }
  .oui-icon-text {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .oui-icon-text.vertical {
    flex-direction: column;
    align-items: flex-start;
  }
  .oui-icon-text .title {
    color: var(--oui-text);
  }
  .oui-icon-text .title.bold {
    font-weight: var(--ha-font-weight-bold, 600);
  }
  .oui-icon-text .subtitle {
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-s, 12px);
  }
  .oui-icon-text img,
  .oui-icon-text .oui-image-missing {
    border-radius: 8px;
    object-fit: cover;
    min-height: 0;
  }
  .oui-icon-text.large img,
  .oui-icon-text.large .oui-image-missing {
    width: 100% !important;
    height: 120px !important;
  }
  .oui-icon-text .badge {
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--oui-sunk);
    color: var(--oui-text-2);
    --mdc-icon-size: 22px;
  }
  .oui-icon-text .badge.s,
  .oui-icon-text .badge.sm,
  .oui-icon-text .badge.xs {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 16px;
  }
  .oui-icon-text .badge.l,
  .oui-icon-text .badge.lg,
  .oui-icon-text .badge.xl {
    width: 52px;
    height: 52px;
    --mdc-icon-size: 28px;
  }
  .oui-icon-text .badge.info {
    color: var(--info-color, #039be5);
    background: color-mix(in srgb, var(--info-color, #039be5) 16%, transparent);
  }
  .oui-icon-text .badge.success {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 16%, transparent);
  }
  .oui-icon-text .badge.warning {
    color: var(--warning-color, #ffa600);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
  }
  .oui-icon-text .badge.danger {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 16%, transparent);
  }
  .oui-icon-text .badge.inverted,
  .oui-icon-text .badge.filled {
    color: var(--text-primary-color, #fff);
    background: var(--primary-color);
  }
  .oui-icon-text .badge.soft {
    color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
  }
  .oui-metric-inline {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }
  .oui-metric-inline .value {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-bold, 600);
    font-variant-numeric: tabular-nums;
  }
  .oui-metric-inline .previous {
    color: var(--oui-text-2);
  }
  .oui-metric-inline .trend {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .oui-metric-inline .trend.up {
    color: var(--success-color, #43a047);
  }
  .oui-metric-inline .trend.down {
    color: var(--error-color, #db4437);
  }

  /* ── Metric (Home Assistant group): like the entity card ── */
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
    color: var(--oui-text-2);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.4;
  }
  .oui-metric .value {
    color: var(--oui-text);
    font-size: var(--ha-font-size-4xl, 28px);
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
  }
  .oui-metric .value.pending {
    min-width: 2.2ch;
    align-self: flex-start;
    border-radius: 8px;
    background: linear-gradient(90deg, var(--oui-sunk) 0%, color-mix(in srgb, var(--oui-text) 14%, transparent) 50%, var(--oui-sunk) 100%);
    background-size: 200% 100%;
    animation: oui-shimmer 1.2s linear infinite;
  }
  .oui-metric.inline .value {
    font-size: var(--ha-font-size-2xl, 22px);
  }
`, to = ["light", "switch", "climate", "cover", "fan", "scene", "script", "media_player", "input_*"], xv = /* @__PURE__ */ new Set(["get_states", "get_entity", "get_areas"]);
function Dl(e, t) {
  return t.some((n) => n.endsWith("*") ? e.startsWith(n.slice(0, -1)) : e === n);
}
function Bl(e, t) {
  const n = e.entities?.[t];
  return n ? n.area_id ?? (n.device_id ? e.devices?.[n.device_id]?.area_id ?? null : null) : null;
}
function Uo(e, t) {
  const n = Bl(e, t.entity_id);
  return {
    entity_id: t.entity_id,
    name: String(t.attributes.friendly_name ?? t.entity_id),
    state: t.state,
    domain: t.entity_id.split(".")[0],
    area: n ? e.areas?.[n]?.name ?? n : "",
    unit: String(t.attributes.unit_of_measurement ?? "")
  };
}
const Gs = (e) => (Array.isArray(e) ? e : typeof e == "string" ? [e] : []).map(String).filter(Boolean);
function Ks(e, t = {}) {
  const n = () => {
    const r = e();
    if (!r) throw new Error("Home Assistant is not connected yet.");
    return r;
  };
  return {
    async get_states(r) {
      const o = n(), i = Gs(r.domain ?? r.domains).flatMap((l) => l.split(",")).map((l) => l.trim()).filter(Boolean), s = r.area ? String(r.area).toLowerCase() : "", a = r.state != null && r.state !== "" ? String(r.state) : "", c = Object.values(o.states).filter((l) => !i.length || i.includes(l.entity_id.split(".")[0])).filter((l) => !a || l.state === a).filter((l) => !o.entities?.[l.entity_id]?.hidden).map((l) => Uo(o, l)).filter((l) => s ? (Bl(o, l.entity_id) ?? "").toLowerCase() === s || l.area.toLowerCase() === s : !0).sort((l, u) => l.entity_id.localeCompare(u.entity_id));
      return { rows: c, count: c.length };
    },
    async get_entity(r) {
      const o = n(), i = o.states[String(r.entity_id ?? "")];
      if (!i) throw new Error(`Unknown entity ${String(r.entity_id)}.`);
      return { ...Uo(o, i), attributes: i.attributes };
    },
    async get_areas() {
      return { rows: Object.values(n().areas ?? {}).map((o) => ({ area_id: o.area_id, name: o.name })).sort((o, i) => o.name.localeCompare(i.name)) };
    },
    async get_history(r) {
      const o = n(), i = Gs(r.entity_ids ?? r.entity_id), s = Math.min(Math.max(Number(r.hours) || 24, 1), 744), a = ["5minute", "hour", "day", "week", "month"].includes(String(r.period)) ? String(r.period) : "hour", c = /* @__PURE__ */ new Date(), l = new Date(c.getTime() - s * 36e5), u = kv[a], p = await o.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(l.getTime() - u).toISOString(),
        end_time: c.toISOString(),
        statistic_ids: i,
        period: a,
        types: ["mean", "min", "max", "sum"]
      }) ?? {}, d = {};
      for (const [v, g] of Object.entries(p)) d[v] = Sv(g ?? []).filter((k) => Zo(k.start) + u > l.getTime());
      const f = i.filter((v) => !d?.[v]?.length);
      if (f.length) {
        const v = await o.callWS({
          type: "history/history_during_period",
          start_time: l.toISOString(),
          end_time: c.toISOString(),
          entity_ids: f,
          minimal_response: !0,
          no_attributes: !0
        });
        for (const g of f) d[g] = Ev(v?.[g] ?? []);
      }
      const h = [], y = [];
      for (const v of i) {
        const g = d?.[v] ?? [], k = o.states[v], $ = g.map((S) => S.mean).filter((S) => typeof S == "number"), _ = g.map((S) => S.max ?? S.mean).filter((S) => typeof S == "number");
        for (const S of g)
          h.push({ entity_id: v, start: new Date(S.start).toISOString(), day: Av(new Date(S.start)), mean: S.mean ?? null, min: S.min ?? null, max: S.max ?? null, change: S.change == null ? null : Mn(S.change) });
        y.push({
          entity_id: v,
          name: String(k?.attributes.friendly_name ?? v),
          change: Mn(g.reduce((S, A) => S + (A.change ?? 0), 0)),
          mean: $.length ? Mn($.reduce((S, A) => S + A, 0) / $.length) : null,
          max: _.length ? Mn(Math.max(..._)) : null,
          unit: String(k?.attributes.unit_of_measurement ?? "")
        });
      }
      return { rows: h, totals: y };
    },
    async call_service(r) {
      const o = String(r.domain ?? ""), i = String(r.service ?? ""), s = t.allowedDomains ?? to;
      if (!Dl(o, s))
        throw new Error(`This card may not call ${o}.${i}. Allowed domains: ${s.join(", ")}.`);
      const a = r.data && typeof r.data == "object" ? r.data : {};
      try {
        await n().callService(o, i, a);
      } catch (c) {
        const l = c?.message ?? String(c);
        throw t.onServiceCall?.({ domain: o, service: i, data: a, error: l }), new Error(`${o}.${i} failed: ${l}`);
      }
      return t.onServiceCall?.({ domain: o, service: i, data: a }), { ok: !0 };
    }
  };
}
const kv = { "5minute": 3e5, hour: 36e5, day: 864e5, week: 7 * 864e5, month: 31 * 864e5 }, Zo = (e) => typeof e == "number" ? e : Date.parse(e);
function Sv(e) {
  const t = [...e].sort((n, r) => Zo(n.start) - Zo(r.start));
  return t.map((n, r) => {
    const o = t[r - 1]?.sum;
    return { ...n, change: typeof n.sum == "number" && typeof o == "number" ? n.sum - o : null };
  });
}
function Ev(e) {
  const t = /* @__PURE__ */ new Map();
  for (const { s: n, lu: r } of e) {
    const o = Number(n);
    if (n === "" || !Number.isFinite(o)) continue;
    const i = Math.floor(r / 3600) * 36e5;
    t.set(i, [...t.get(i) ?? [], o]);
  }
  return [...t].sort(([n], [r]) => n - r).map(([n, r]) => ({
    start: n,
    mean: Mn(r.reduce((o, i) => o + i, 0) / r.length),
    min: Math.min(...r),
    max: Math.max(...r),
    change: null
  }));
}
function Av(e) {
  const t = (r) => String(r).padStart(2, "0"), n = e.toLocaleDateString("en", { weekday: "short" });
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())} ${n}`;
}
const Mn = (e) => Math.round(e * 100) / 100, Cv = ["sensor", "binary_sensor", "weather", "person", "sun"], Iv = ["update.", "device_tracker.", "event.", "button.", "image.", "tts.", "stt.", "conversation.", "zone."];
function Ov(e, t, n = 12e3) {
  const r = Object.values(e.areas ?? {}).map((l) => `${l.area_id}=${l.name}`), o = (l) => Dl(l, t) ? 0 : Cv.includes(l) ? 1 : 2, i = Object.values(e.states).filter((l) => !Iv.some((u) => l.entity_id.startsWith(u))).filter((l) => !e.entities?.[l.entity_id]?.hidden).map((l) => Uo(e, l)).sort((l, u) => o(l.domain) - o(u.domain) || l.entity_id.localeCompare(u.entity_id)), s = [
    `areas: ${r.join(", ") || "none"}`,
    `services this card may call: domains ${t.join(", ")}`,
    "entities (entity_id | name | state | area):"
  ];
  let a = s.join(`
`).length, c = 0;
  for (const l of i) {
    const u = `${l.entity_id} | ${l.name} | ${l.state}${l.unit ? ` ${l.unit}` : ""} | ${l.area}`;
    if (a + u.length + 1 > n) {
      c++;
      continue;
    }
    s.push(u), a += u.length + 1;
  }
  return c && s.push(`(${c} more entities not listed; get_states returns them)`), s.join(`
`);
}
const Tv = "evening", zv = "Evening mode", Rv = "set up evening mode for the living room", jv = "qwen3-next-80b-instruct", Nv = [[1125, "```"], [0, "openu"], [0, "i"], [0, `
`], [0, "root"], [0, " ="], [0, " Stack"], [0, "(["], [0, "answer"], [0, ","], [0, " note"], [11, ","], [0, " lights"], [0, ","], [8, " climate"], [2, ","], [6, " curtains"], [5, ","], [4, " fan"], [4, ","], [9, " actions"], [1, `])

`], [7, "living"], [5, "Room"], [5, "Lights"], [5, " ="], [6, " Query"], [5, '("'], [5, "get"], [5, "_states"], [6, '",'], [166, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "light"], [0, '",'], [0, " area"], [0, ":"], [0, ' "'], [0, "living"], [0, "_room"], [0, '"'], [0, " },"], [0, " {"], [0, " rows"], [0, ":"], [0, " []"], [0, ` })
`], [0, "living"], [0, "Room"], [0, "C"], [0, "urt"], [0, "ains"], [10, " ="], [0, " Query"], [0, '("'], [0, "get"], [0, "_states"], [0, '",'], [0, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "cover"], [0, '",'], [8, " area"], [2, ":"], [6, ' "'], [4, "living"], [6, "_room"], [3, '"'], [6, " },"], [5, " {"], [4, " rows"], [6, ":"], [5, " []"], [4, ` })
`], [5, "living"], [5, "Room"], [6, "Fan"], [6, " ="], [3, " Query"], [170, '("'], [0, "get"], [0, "_states"], [0, '",'], [0, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "fan"], [0, '",'], [0, " area"], [0, ":"], [0, ' "'], [0, "living"], [0, "_room"], [0, '"'], [0, " },"], [0, " {"], [0, " rows"], [0, ":"], [0, " []"], [0, ` })
`], [0, "ther"], [0, "mostat"], [0, " ="], [0, " Query"], [0, '("'], [0, "get"], [0, "_entity"], [0, '",'], [0, " {"], [0, " entity"], [0, "_id"], [6, ":"], [2, ' "'], [5, "climate"], [5, ".h"], [6, "vac"], [5, '"'], [5, " },"], [6, " {"], [5, " entity"], [7, "_id"], [5, ":"], [3, ' "",'], [8, " name"], [3, ":"], [5, ' "",'], [5, " state"], [6, ":"], [5, ' "",'], [5, " unit"], [171, ":"], [0, ' "",'], [0, " attributes"], [0, ":"], [0, " {}"], [0, ` })

`], [0, "answer"], [0, " ="], [0, " Metric"], [0, '("'], [0, "lights"], [0, " on"], [0, " in"], [0, " the"], [0, " living"], [0, " room"], [0, '",'], [0, " @"], [0, "Count"], [0, "(@"], [0, "Filter"], [0, "(l"], [0, "iving"], [0, "Room"], [0, "Lights"], [0, ".rows"], [0, ","], [0, ' "'], [0, "state"], [0, '",'], [0, ' "=='], [0, '",'], [0, ' "'], [1, "on"], [6, `")))
`], [5, "note"], [7, " ="], [4, " Text"], [5, "Content"], [7, '("'], [3, "Dim"], [5, " the"], [13, " lights"], [3, " to"], [3, " warm"], [2, " "], [7, "3"], [3, "0"], [5, "%,"], [6, " close"], [4, " the"], [7, " curtains"], [3, ","], [219, " and"], [0, " set"], [0, " the"], [0, " thermostat"], [0, " to"], [0, " "], [0, "2"], [0, "1"], [0, "°C"], [0, " for"], [0, " evening"], [0, " comfort"], [0, `.")

`], [0, "lights"], [0, " ="], [0, " Stack"], [0, "(@"], [0, "Each"], [0, "(l"], [0, "iving"], [0, "Room"], [0, "Lights"], [0, ".rows"], [0, ","], [0, ' "'], [0, "l"], [0, '",'], [0, " Entity"], [0, "(l"], [0, ".entity"], [0, "_id"], [0, ")),"], [0, ' "'], [0, "row"], [0, '",'], [0, ' "'], [0, "s"], [0, '",'], [0, ' "'], [0, "stretch"], [0, '",'], [0, ' "'], [4, "start"], [3, '",'], [3, " true"], [8, `)
`], [2, "cur"], [5, "t"], [6, "ains"], [5, " ="], [5, " Stack"], [6, "(@"], [8, "Each"], [2, "(l"], [5, "iving"], [5, "Room"], [6, "C"], [4, "urt"], [6, "ains"], [4, ".rows"], [5, ","], [5, ' "'], [5, "c"], [6, '",'], [7, " Entity"], [4, "(c"], [4, ".entity"], [5, "_id"], [7, ")),"], [4, ' "'], [5, "row"], [5, '",'], [6, ' "'], [128, "s"], [0, '",'], [0, ' "'], [0, "stretch"], [0, '",'], [0, ' "'], [0, "start"], [0, '",'], [0, " true"], [0, `)
`], [0, "fan"], [0, " ="], [0, " Stack"], [0, "(@"], [0, "Each"], [0, "(l"], [0, "iving"], [0, "Room"], [0, "Fan"], [0, ".rows"], [0, ","], [0, ' "'], [0, "f"], [0, '",'], [0, " Entity"], [3, "(f"], [5, ".entity"], [5, "_id"], [6, ")),"], [5, ' "'], [5, "row"], [8, '",'], [6, ' "'], [3, "s"], [4, '",'], [5, ' "'], [5, "stretch"], [6, '",'], [5, ' "'], [5, "start"], [5, '",'], [6, " true"], [5, `)
`], [5, "climate"], [5, " ="], [127, " Ther"], [0, "mostat"], [0, '("'], [0, "climate"], [0, ".h"], [0, "vac"], [0, `")

`], [0, "actions"], [0, " ="], [0, " Buttons"], [0, `([
`], [0, " "], [0, " Button"], [0, '("'], [0, "Dim"], [0, " lights"], [0, " to"], [0, " "], [0, "3"], [0, "0"], [0, '%",'], [0, " @"], [0, "Run"], [0, "(dim"], [0, "Lights"], [4, "),"], [17, ' "'], [0, "primary"], [0, `"),
`], [4, " "], [5, " Button"], [4, '("'], [9, "Close"], [4, " curtains"], [3, '",'], [5, " @"], [5, "Run"], [5, "(close"], [5, "C"], [5, "urt"], [5, "ains"], [5, "),"], [6, ' "'], [8, "secondary"], [4, `"),
`], [128, " "], [0, " Button"], [0, '("'], [0, "Set"], [0, " temp"], [0, " to"], [0, " "], [0, "2"], [0, "1"], [0, "°C"], [0, '",'], [0, " @"], [0, "Run"], [0, "(set"], [0, "Temp"], [0, "),"], [0, ' "'], [0, "secondary"], [0, `"),
`], [0, " "], [0, " Button"], [0, '("'], [0, "Turn"], [0, " fan"], [0, " to"], [1, " "], [8, "4"], [5, "0"], [4, '%",'], [4, " @"], [7, "Run"], [3, "(set"], [5, "Fan"], [6, "),"], [4, ' "'], [5, "ter"], [7, "ti"], [3, "ary"], [5, `")
`], [7, "],"], [8, ' "'], [1, "row"], [146, `")

`], [0, "dim"], [0, "Lights"], [0, " ="], [0, " Mutation"], [0, '("'], [0, "call"], [0, "_service"], [0, '",'], [0, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "light"], [0, '",'], [0, " service"], [0, ":"], [0, ' "'], [0, "turn"], [0, "_on"], [0, '",'], [0, " data"], [0, ":"], [0, " {"], [0, " entity"], [0, "_id"], [0, ":"], [0, " living"], [1, "Room"], [5, "Lights"], [7, ".rows"], [3, ".entity"], [7, "_id"], [4, ","], [5, " brightness"], [6, "_pct"], [5, ":"], [4, " "], [8, "3"], [3, "0"], [4, ","], [5, " color"], [5, "_temp"], [5, "_kel"], [5, "vin"], [6, ":"], [5, " "], [5, "2"], [130, "7"], [0, "0"], [0, "0"], [0, " }"], [0, ` })
`], [0, "close"], [0, "C"], [0, "urt"], [0, "ains"], [0, " ="], [0, " Mutation"], [0, '("'], [0, "call"], [0, "_service"], [0, '",'], [0, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "cover"], [0, '",'], [0, " service"], [0, ":"], [0, ' "'], [0, "close"], [0, "_cover"], [6, '",'], [5, " data"], [5, ":"], [5, " {"], [6, " entity"], [4, "_id"], [7, ":"], [3, " living"], [5, "Room"], [5, "C"], [8, "urt"], [3, "ains"], [5, ".rows"], [6, ".entity"], [4, "_id"], [5, " }"], [5, ` })
`], [6, "set"], [134, "Temp"], [0, " ="], [0, " Mutation"], [0, '("'], [0, "call"], [0, "_service"], [0, '",'], [0, " {"], [0, " domain"], [0, ":"], [0, ' "'], [0, "climate"], [0, '",'], [0, " service"], [0, ":"], [0, ' "'], [0, "set"], [0, "_temperature"], [0, '",'], [0, " data"], [0, ":"], [0, " {"], [0, " entity"], [0, "_id"], [0, ":"], [0, ' "'], [2, "climate"], [6, ".h"], [4, "vac"], [8, '",'], [3, " temperature"], [5, ":"], [7, " "], [3, "2"], [5, "1"], [5, " }"], [5, ` })
`], [6, "set"], [5, "Fan"], [5, " ="], [5, " Mutation"], [5, '("'], [5, "call"], [5, "_service"], [8, '",'], [5, " {"], [126, " domain"], [0, ":"], [0, ' "'], [0, "fan"], [0, '",'], [0, " service"], [0, ":"], [0, ' "'], [0, "set"], [0, "_percentage"], [0, '",'], [0, " data"], [0, ":"], [0, " {"], [0, " entity"], [0, "_id"], [0, ":"], [0, " living"], [0, "Room"], [0, "Fan"], [0, ".rows"], [0, ".entity"], [0, "_id"], [0, ","], [2, " percentage"], [0, ":"], [5, " "], [5, "4"], [5, "0"], [7, " }"], [3, ` })
`], [5, "```"]], Mv = {
  id: Tv,
  title: zv,
  prompt: Rv,
  source: jv,
  chunks: Nv
}, Pv = "whats-on", Lv = "What's on", Dv = "what lights and switches are on right now? let me turn them off", Bv = "qwen3-next-80b-instruct", Uv = [[366, "```"], [0, "openu"], [1, "i"], [6, `
`], [5, "root"], [6, " ="], [5, " Stack"], [6, "(["], [5, "answer"], [4, ","], [5, " note"], [8, ","], [2, " devices"], [5, ","], [6, " actions"], [5, `])

`], [4, "all"], [6, " ="], [4, " Query"], [6, '("'], [4, "get"], [6, "_states"], [4, '",'], [5, " {"], [7, " domain"], [3, ":"], [5, ' ["'], [5, "light"], [5, '",'], [5, ' "'], [5, "switch"], [6, '"]'], [5, " },"], [5, " {"], [7, " rows"], [4, ":"], [5, " [],"], [5, " count"], [5, ":"], [6, " "], [5, "0"], [6, ` })
`], [4, "on"], [6, " ="], [6, " @"], [4, "Filter"], [6, "(all"], [4, ".rows"], [11, ","], [1, ' "'], [5, "state"], [6, '",'], [5, ' "=='], [5, '",'], [5, ' "'], [5, "on"], [13, `")
`], [0, "answer"], [4, " ="], [5, " Metric"], [8, '("'], [2, "lights"], [5, " and"], [6, " switches"], [6, " on"], [5, '",'], [5, " @"], [4, "Count"], [5, "(on"], [5, `))
`], [8, "note"], [2, " ="], [5, " Text"], [5, "Content"], [5, "(@"], [5, "Count"], [5, "(on"], [6, ")"], [5, " >"], [6, " "], [5, "0"], [5, " ?"], [5, ' "'], [6, "Turn"], [4, " them"], [5, " off"], [5, " to"], [5, " save"], [5, " energy"], [5, '."'], [5, " :"], [4, ' "'], [6, "All"], [7, " lights"], [3, " and"], [5, " switches"], [5, " are"], [5, " off"], [5, `.")

`], [5, "devices"], [6, " ="], [5, " Stack"], [5, "(@"], [6, "Each"], [4, "(on"], [5, ","], [7, ' "'], [4, "d"], [3, '",'], [6, " Entity"], [5, "(d"], [5, ".entity"], [5, "_id"], [6, ")),"], [7, ' "'], [3, "row"], [7, '",'], [4, ' "'], [4, "s"], [5, '",'], [5, ' "'], [5, "stretch"], [5, '",'], [5, ' "'], [5, "start"], [5, '",'], [6, " true"], [5, `)

`], [5, "actions"], [6, " ="], [3, " Buttons"], [5, `([
`], [5, " "], [6, " Button"], [6, '("'], [4, "Turn"], [7, " all"], [3, " off"], [5, '",'], [8, " Action"], [3, "(["], [26, "@"], [0, "Run"], [0, "(l"], [0, "ights"], [0, "Off"], [6, "),"], [4, " @"], [6, "Run"], [6, "(s"], [5, "witch"], [5, "es"], [7, "Off"], [3, ")]"], [6, "),"], [4, ' "'], [5, "primary"], [7, `")
`], [3, "],"], [5, ' "'], [5, "row"], [6, `")

`], [5, "lights"], [8, "Off"], [1, " ="], [5, " Mutation"], [6, '("'], [4, "call"], [10, "_service"], [0, '",'], [5, " {"], [5, " domain"], [7, ":"], [4, ' "'], [6, "light"], [7, '",'], [3, " service"], [5, ":"], [6, ' "'], [5, "turn"], [5, "_off"], [5, '",'], [7, " data"], [3, ":"], [5, " {"], [7, " entity"], [3, "_id"], [5, ":"], [5, " @"], [5, "Filter"], [5, "(on"], [5, ","], [6, ' "'], [5, "domain"], [5, '",'], [6, ' "=='], [4, '",'], [5, ' "'], [5, "light"], [6, '").'], [5, "entity"], [5, "_id"], [5, " }"], [6, ` })
`], [5, "switch"], [5, "es"], [5, "Off"], [5, " ="], [7, " Mutation"], [6, '("'], [3, "call"], [8, "_service"], [6, '",'], [3, " {"], [4, " domain"], [6, ":"], [4, ' "'], [11, "switch"], [0, '",'], [4, " service"], [5, ":"], [7, ' "'], [3, "turn"], [5, "_off"], [5, '",'], [5, " data"], [5, ":"], [5, " {"], [6, " entity"], [5, "_id"], [5, ":"], [6, " @"], [5, "Filter"], [3, "(on"], [5, ","], [6, ' "'], [5, "domain"], [9, '",'], [0, ' "=='], [6, '",'], [6, ' "'], [5, "switch"], [5, '").'], [5, "entity"], [7, "_id"], [4, " }"], [4, ` })
`], [6, "```"]], Zv = {
  id: Pv,
  title: Lv,
  prompt: Dv,
  source: Bv,
  chunks: Uv
}, Fv = "energy", qv = "Energy this week", Vv = "how much energy did we use this week? show the total, graph it and give me a table of kWh per day", Hv = "qwen3-next-80b-instruct", Jv = [[469, "```"], [1, "openu"], [2, "i"], [0, `
`], [3, "root"], [6, " ="], [4, " Stack"], [6, "(["], [6, "answer"], [3, ","], [7, " note"], [3, ","], [5, " chart"], [6, ","], [9, " table"], [1, `])

`], [9, "week"], [0, " ="], [6, " Query"], [4, '("'], [5, "get"], [8, "_history"], [3, '",'], [5, " {"], [6, " entity"], [5, "_ids"], [5, ":"], [6, ' ["'], [5, "sensor"], [4, ".home"], [5, "_energy"], [7, "_meter"], [5, '"],'], [3, " hours"], [6, ":"], [5, " "], [5, "1"], [17, "6"], [0, "8"], [0, ","], [4, " period"], [6, ":"], [4, ' "'], [5, "day"], [7, '"'], [4, " },"], [5, " {"], [5, " rows"], [5, ":"], [4, " [],"], [5, " totals"], [5, ":"], [5, " []"], [6, ` })

`], [27, "answer"], [0, " ="], [0, " Metric"], [0, '("'], [0, "k"], [5, "Wh"], [3, " this"], [8, " week"], [2, '",'], [5, " @"], [5, "Sum"], [5, "("], [7, "week"], [7, ".rows"], [2, ".change"], [5, `))
`], [5, "note"], [5, " ="], [5, " Text"], [6, "Content"], [5, '("'], [5, "Each"], [6, " bar"], [9, " shows"], [3, " daily"], [3, " energy"], [9, " use"], [2, ";"], [5, " the"], [4, " table"], [7, " below"], [4, " lists"], [6, " exact"], [5, " values"], [6, `.")

`], [4, "chart"], [6, " ="], [4, " Card"], [6, "(["], [5, "Card"], [6, "Header"], [4, '("'], [6, "Energy"], [6, " per"], [3, " day"], [5, '"),'], [6, " Bar"], [4, "Chart"], [5, "("], [5, "week"], [5, ".rows"], [5, ".day"], [6, ","], [4, " ["], [5, "Series"], [5, '("'], [7, "k"], [4, "Wh"], [5, '",'], [6, " week"], [4, ".rows"], [5, ".change"], [5, ")])"], [5, `])

`], [5, "table"], [5, " ="], [5, " Card"], [5, "(["], [6, "Table"], [4, "(["], [10, "Col"], [1, '("'], [6, "Day"], [6, '",'], [3, " week"], [14, ".rows"], [0, ".day"], [2, "),"], [5, " Col"], [5, '("'], [7, "k"], [3, "Wh"], [7, '",'], [4, " week"], [5, ".rows"], [5, ".change"], [8, ","], [3, ' "'], [6, "number"], [6, '")'], [5, "])"], [5, `])
`], [6, "```"]], Wv = {
  id: Fv,
  title: qv,
  prompt: Vv,
  source: Hv,
  chunks: Jv
}, Gv = "tour", Kv = "Spec tour", Qv = "spec tour: a form to plan a scene with a required name (at least 3 characters) and a room select bound to $room; list the lights in that room with @Each and @Filter as Entity cards; a count metric; a Reset button for the form and a Refresh button that reruns the query", Yv = "qwen3-next-80b-instruct", Xv = [[845, "```"], [0, "op"], [0, "enu"], [4, "i"], [5, `
`], [6, "root"], [5, " ="], [6, " Stack"], [6, "(["], [4, "form"], [5, ","], [9, " answer"], [1, ","], [6, " lights"], [4, ","], [5, " actions"], [5, `])

`], [6, "$"], [5, "room"], [6, " ="], [5, ` ""

`], [6, "form"], [4, " ="], [5, " Form"], [5, '("'], [5, "scene"], [5, "Plan"], [4, '",'], [7, " buttons"], [4, ","], [5, " ["], [6, "name"], [6, "Field"], [4, ","], [7, " room"], [4, "Field"], [5, `])
`], [5, "name"], [5, "Field"], [5, " ="], [6, " FormControl"], [4, '("'], [6, "Scene"], [5, " Name"], [6, '",'], [4, " Input"], [5, '("'], [4, "name"], [5, '",'], [5, ' "'], [6, "Enter"], [5, " a"], [5, " name"], [5, " for"], [6, " your"], [4, " scene"], [5, '",'], [5, ' "'], [5, "text"], [5, '",'], [5, " {"], [6, "required"], [7, ":"], [2, " true"], [6, ","], [5, " minLength"], [5, ":"], [6, " "], [4, "3"], [5, "},"], [5, " $"], [5, "name"], [6, `))
`], [5, "room"], [5, "Field"], [5, " ="], [5, " FormControl"], [6, '("'], [5, "Room"], [4, '",'], [8, " Select"], [3, '("'], [5, "room"], [5, '",'], [6, ` [
`], [5, " "], [9, " Select"], [2, "Item"], [5, '("'], [5, "living"], [5, "_room"], [5, '",'], [5, ' "'], [7, "Living"], [5, " Room"], [5, `"),
`], [7, " "], [2, " Select"], [6, "Item"], [4, '("'], [5, "k"], [5, "itchen"], [5, '",'], [5, ' "'], [6, "Kitchen"], [5, `"),
`], [6, " "], [3, " Select"], [5, "Item"], [5, '("'], [5, "bed"], [7, "room"], [4, '",'], [6, ' "'], [4, "Bed"], [5, "room"], [7, `")
`], [4, "],"], [6, " null"], [5, ","], [5, " {"], [5, "required"], [4, ":"], [6, " true"], [4, "},"], [5, " $"], [6, "room"], [3, `))

`], [5, "$"], [8, "name"], [3, " ="], [4, ` ""

`], [6, "lights"], [5, "Query"], [5, " ="], [5, " Query"], [6, '("'], [5, "get"], [7, "_states"], [2, '",'], [5, " {"], [5, " domain"], [6, ":"], [5, ' "'], [6, "light"], [5, '",'], [5, " area"], [5, ":"], [5, " $"], [6, "room"], [5, " },"], [5, " {"], [7, " rows"], [2, ":"], [5, " []"], [6, ` })
`], [5, "lights"], [5, " ="], [5, " Stack"], [5, "(@"], [5, "Each"], [5, "(@"], [9, "Filter"], [1, "(l"], [5, "ights"], [5, "Query"], [7, ".rows"], [4, ","], [5, ' "'], [5, "state"], [5, '",'], [5, ' "=='], [5, '",'], [5, ' "'], [6, "on"], [6, '"),'], [5, ' "'], [4, "l"], [8, '",'], [3, " Entity"], [4, "(l"], [5, ".entity"], [5, "_id"], [4, ")),"], [6, ' "'], [5, "row"], [5, '",'], [5, ' "'], [6, "s"], [5, '",'], [4, ' "'], [5, "stretch"], [5, '",'], [4, ' "'], [6, "start"], [5, '",'], [5, " true"], [5, `)
`], [6, "answer"], [3, " ="], [6, " Metric"], [5, '("'], [7, "lights"], [3, " in"], [5, ' "'], [7, " +"], [3, " ($"], [6, "room"], [5, " =="], [5, ' ""'], [6, " ?"], [6, ' "'], [4, "selected"], [4, " room"], [5, '"'], [5, " :"], [6, " $"], [4, "room"], [6, "),"], [5, " @"], [4, "Count"], [5, "(@"], [5, "Filter"], [5, "(l"], [5, "ights"], [5, "Query"], [6, ".rows"], [5, ","], [5, ' "'], [5, "state"], [4, '",'], [5, ' "=='], [5, '",'], [6, ' "'], [6, "on"], [5, '"))'], [3, `)

`], [5, "actions"], [5, " ="], [4, " Buttons"], [7, `([
`], [5, " "], [5, " Button"], [5, '("'], [9, "Reset"], [1, " Form"], [6, '",'], [7, " Action"], [2, "(["], [5, "@"], [5, "Reset"], [5, "($"], [5, "name"], [5, "),"], [8, " @"], [3, "Reset"], [4, "($"], [7, "room"], [4, ")]"], [4, "),"], [8, ' "'], [13, "secondary"], [0, `"),
`], [0, " "], [5, " Button"], [7, '("'], [4, "Refresh"], [7, '",'], [2, " Action"], [5, "(["], [8, "@"], [3, "Run"], [5, "(l"], [5, "ights"], [6, "Query"], [5, ")]"], [4, "),"], [5, ' "'], [5, "secondary"], [5, `")
`], [6, "],"], [4, ' "'], [5, "row"], [5, `")

`], [5, "buttons"], [6, " ="], [4, " Buttons"], [6, `([
`], [5, " "], [5, " Button"], [17, '("'], [0, "Save"], [0, " Scene"], [9, '",'], [0, " Action"], [5, "(["], [5, "@"], [6, "To"], [6, "Assistant"], [10, '("'], [1, "Create"], [4, " scene"], [5, ":"], [7, ' "'], [3, " +"], [4, " $"], [8, "name"], [4, " +"], [4, ' "'], [9, " in"], [3, ' "'], [4, " +"], [5, " $"], [5, "room"], [5, ")]"], [6, "),"], [5, ' "'], [4, "primary"], [5, `")
`], [8, `])
`], [3, "```"]], e0 = {
  id: Gv,
  title: Kv,
  prompt: Qv,
  source: Yv,
  chunks: Xv
}, t0 = "evening-edit", n0 = "Edit: add a gauge", r0 = "add a gauge for the outside temperature", o0 = "qwen3-next-80b-instruct", i0 = [[407, "```"], [2, "openu"], [1, "i"], [0, `
`], [4, "root"], [5, " ="], [5, " Stack"], [6, "(["], [6, "answer"], [4, ","], [5, " note"], [6, ","], [5, " lights"], [4, ","], [5, " climate"], [4, ","], [6, " curtains"], [5, ","], [5, " fan"], [5, ","], [5, " temperature"], [6, "G"], [9, "auge"], [2, ","], [5, " actions"], [6, `])
`], [2, "temperature"], [6, "G"], [4, "auge"], [5, " ="], [6, " Gauge"], [5, '("'], [8, "sensor"], [1, ".out"], [6, "side"], [6, "_temperature"], [14, `")
`], [0, "```"]], s0 = `root = Stack([answer, note, lights, climate, curtains, fan, actions])
livingRoomLights = Query("get_states", { domain: "light", area: "living_room" }, { rows: [] })
answer = Metric("lights on in the living room", @Count(@Filter(livingRoomLights.rows, "state", "==", "on")))
note = TextContent("Dim the lights to warm 30%, turn on the fan, and close the curtains for evening comfort.")
lights = Stack(@Each(livingRoomLights.rows, "l", Entity(l.entity_id)), "row", "s", "stretch", "start", true)
fan = Stack([Entity("fan.living_room_fan")], "row", "s", "stretch", "start", true)
curtains = Stack([Entity("cover.living_room_window")], "row", "s", "stretch", "start", true)
actions = Buttons([
  Button("Evening Mode", Action([@Run(dimLights), @Run(turnOnFan), @Run(closeCurtains)]), "primary"),
  Button("Cancel", @Run(resetLights), "secondary")
], "row")
dimLights = Mutation("call_service", { domain: "light", service: "turn_on", data: { entity_id: livingRoomLights.rows.entity_id, brightness_pct: 30, color_temp_kelvin: 2700 } })
turnOnFan = Mutation("call_service", { domain: "fan", service: "set_percentage", data: { entity_id: "fan.living_room_fan", percentage: 60 } })
closeCurtains = Mutation("call_service", { domain: "cover", service: "close_cover", data: { entity_id: "cover.living_room_window" } })
resetLights = Mutation("call_service", { domain: "light", service: "turn_off", data: { entity_id: livingRoomLights.rows.entity_id } })`, a0 = "set up evening mode for the living room", c0 = {
  id: t0,
  title: n0,
  prompt: r0,
  source: o0,
  chunks: i0,
  base: s0,
  basePrompt: a0
}, Oi = [Mv, Zv, Wv, e0, c0], l0 = (e) => Oi.find((t) => t.id === e);
async function Qs(e, t, n = {}) {
  const r = n.sleep ?? ((i) => new Promise((s) => setTimeout(s, i))), o = n.speed ?? 1;
  for (const [i, s] of e.chunks) {
    if (i > 0 && await r(i / o), n.cancelled?.()) return !1;
    t(s);
  }
  return !0;
}
class Fo extends Error {
  constructor(t, n = !1, r) {
    super(t), this.limited = n, this.limits = r;
  }
}
async function u0(e) {
  try {
    return await e.callWS({ type: "openui/limits" });
  } catch {
    return null;
  }
}
function p0(e, t, n) {
  let r, o = !1;
  return {
    done: new Promise((s, a) => {
      if (!e.connection) return a(new Error("Not connected to Home Assistant."));
      const c = (l) => {
        l(), r?.();
      };
      e.connection.subscribeMessage(
        (l) => {
          const u = l;
          u.type === "chunk" ? n(u.text) : u.type === "done" ? c(() => s({ model: u.model ?? "model", limits: u.limits })) : u.type === "error" && c(() => a(new Fo(u.message, !!u.limited, u.limits)));
        },
        { type: "openui/generate", ...t }
      ).then((l) => {
        r = l, o && l();
      }, a);
    }),
    cancel: () => {
      o = !0, r?.();
    }
  };
}
function d0(e = location.pathname) {
  const t = e.split("/").filter(Boolean)[0];
  return !t || t === "lovelace" ? null : t;
}
function qo(e, t, n) {
  if (Array.isArray(e)) {
    for (let r = 0; r < e.length; r++) {
      if (JSON.stringify(e[r]) === JSON.stringify(t))
        return e[r] = n, !0;
      if (qo(e[r], t, n)) return !0;
    }
    return !1;
  }
  return e && typeof e == "object" ? Object.values(e).some((r) => qo(r, t, n)) : !1;
}
async function f0(e, t, n, r) {
  const o = d0(r), i = await e.callWS({ type: "lovelace/config", url_path: o }), { demo: s, ...a } = t, c = { ...a, program: n };
  if (!qo(i, t, c))
    throw new Error("Could not find this card in the dashboard config (is the dashboard in YAML mode?).");
  return await e.callWS({ type: "lovelace/config/save", url_path: o, config: i }), c;
}
const h0 = 59, m0 = 0, g0 = {
  passed: h0,
  failed: m0
}, b0 = { passed: 55, failed: 0 }, y0 = { passed: 12, failed: 0 }, Ys = {
  rendered: b0,
  level2: y0
}, v0 = 500;
class w0 extends Ft {
  constructor() {
    super(...arguments), this._busy = !1, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this._source = "", this._editing = !1, this._live = null, this._limits = null, this._limited = !1, this.response = "", this.streaming = !1, this.program = "", this.frameHandle = 0, this.run = 0, this.demoId = "", this.lastStream = null, this.streams = [], this.tools = Ks(() => this._hass, {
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
      _live: { state: !0 },
      _limits: { state: !0 },
      _limited: { state: !0 }
    };
  }
  /** The renderer's view of the screen (statement lookup, unknown components). */
  get screen() {
    return this.renderer;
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
    if (this._hass = t, n) {
      u0(t).then((r) => {
        this._limits = r, r && (!r.live || r.model === !1) && (this._live = !1);
      });
      return;
    }
    this.refreshLive(), this.schedule();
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
    this.renderer = new $v(t, () => this.schedule()), this.session = this.newSession(), this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.program = this._config.program ?? "", this.response = this.program, this.streaming = !1, this._source = this.program, this._editing = !1, this._status = "", this.draw();
    const n = l0(this._config.demo);
    !this.program && n && this.playDemo(n);
  }
  // ── Frames ──
  newSession() {
    return new Zb({ library: this.library, tools: () => this.toolProvider ?? this.tools, onAction: (t) => this.onAction(t), onChange: () => this.schedule() });
  }
  get allowedDomains() {
    return this._config?.allowed_domains?.length ? this._config.allowed_domains : to;
  }
  willUpdate(t) {
    t.has("_config") && (this.tools = Ks(() => this._hass, {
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
    const t = performance.now(), n = this.frame = this.session.frame(this.response, this.streaming), r = this.renderer.render(n.root, {
      helpers: this.helpers,
      hass: this._hass,
      view: n.view,
      pending: n.pending,
      placeholders: this._config?.placeholders !== !1,
      compact: this._config?.compact
    }), o = performance.now() - t, i = this._stats.frames + 1;
    this._stats = {
      statements: n.result?.meta.statementCount ?? 0,
      reused: this._stats.reused + r.reused,
      ms: this._stats.ms + (o - this._stats.ms) / i,
      frames: i
    }, (this._config?.show_source || this.streaming) && (this._source = this.response);
  }
  /** State changed somewhere: refetch the queries that read `hass.states`, at most twice a second. */
  refreshLive() {
    this.liveTimer || this.streaming || !this.session || (this.liveTimer = setTimeout(() => {
      this.liveTimer = void 0;
      const t = this.session?.runtime.render(this.response, !1).view;
      if (!t || !this.session) return;
      const n = this.session.queriesUsing(xv, t);
      n.length && t.queryManager.invalidate(n);
    }, v0));
  }
  // ── Streams ──
  begin() {
    return this.cancel?.(), this.demoId = "", this.run += 1, this._busy = !0, this._status = "", this._stats = { statements: 0, reused: 0, ms: 0, frames: 0 }, this.run;
  }
  async playDemo(t) {
    const n = this.begin();
    this.demoId = t.id, this.session?.dispose(), this.session = this.newSession();
    const r = t.base ?? "";
    this.program = r, this.response = r, r && (this.streaming = !1, this.draw()), this.streaming = !0;
    let o = "", i = !1;
    if (this.cancel = () => i = !0, !await Qs(t, (p) => {
      o += p, this.response = r ? `${r}
${o}` : o, this.schedule();
    }, { cancelled: () => i || n !== this.run })) return;
    const a = r ? fo(r, o) : o, c = this.finish(a);
    if (!t.repair) return;
    this._busy = !0, this._status = `Fixing ${c.length} error${c.length === 1 ? "" : "s"}…`, this.streaming = !0;
    let l = "";
    await Qs({ ...t, chunks: t.repair }, (p) => {
      l += p, this.response = `${a}
${l}`, this.schedule();
    }, { cancelled: () => i || n !== this.run }) && (this._status = "", this.finish(fo(a, l)));
  }
  /** Ask the model. With a program on screen this is an edit: the reply is a patch. */
  async ask(t) {
    if (!t.trim() || !this._hass) return;
    const n = this.program;
    this.streams = [], await this.stream({ prompt: t, context: Ov(this._hass, this.allowedDomains), program: n || void 0 }, n);
  }
  async stream(t, n, r = !1) {
    const o = this.begin();
    n || (this.session?.dispose(), this.session = this.newSession());
    let i = "";
    const s = [];
    let a = performance.now();
    this.streaming = !0, this.response = n, this.schedule();
    try {
      const u = p0(this._hass, t, (f) => {
        if (o !== this.run) return;
        const h = performance.now();
        s.push([Math.round(h - a), f]), a = h, i += f, this.response = n ? `${n}
${i}` : i, this.schedule();
      });
      this.cancel = u.cancel;
      const { model: p, limits: d } = await u.done;
      if (o !== this.run) return;
      this._live = !0, this._limited = !1, d && (this._limits = d), this.lastStream = { id: "live", title: t.prompt, prompt: t.prompt, source: p, chunks: s }, this.streams.push(this.lastStream);
    } catch (u) {
      if (o !== this.run) return;
      const p = u instanceof Error ? u.message : String(u);
      /No model configured/i.test(p) && (this._live = !1), u instanceof Fo && u.limits && (this._limits = u.limits), this._limited = u instanceof Fo && u.limited, this.streaming = !1, this.response = n, this._busy = !1, this._status = p, this.schedule();
      return;
    }
    const c = n ? fo(n, i) : i, l = this.finish(c);
    l.length && !r && (this._status = `Fixing ${l.length} error${l.length > 1 ? "s" : ""}…`, await this.stream(
      { ...t, program: c, errors: l.map(({ code: u, statementId: p, message: d, hint: f }) => ({ code: u, statementId: p, message: d, hint: f })) },
      c,
      !0
    ));
  }
  /** The stream ended: settle the program and return the errors a model should fix. */
  finish(t) {
    return this.streaming = !1, this.program = t, this.response = t, this._busy = !1, this._source = t, this.cancel = void 0, this.draw(), this.draw(), (this.session?.errors ?? []).filter((n) => n.severity !== "warning" && n.source !== "query");
  }
  // ── Actions, toasts, Keep ──
  /** Every action is announced as a cancelable `openui-action` event first; a listener can handle it. */
  onAction(t) {
    const n = new CustomEvent("openui-action", { detail: t, bubbles: !0, composed: !0, cancelable: !0 });
    if (this.dispatchEvent(n)) {
      if (t.type === "open_url")
        window.open(String(t.params?.url ?? ""), "_blank", "noopener");
      else if (t.type === "CopyToClipboard")
        navigator.clipboard?.writeText(String(t.params?.text ?? "")), this.toast("Copied to the clipboard");
      else if (t.type === "continue_conversation") {
        const r = t.params?.context, o = r === void 0 ? t.humanFriendlyMessage : `${t.humanFriendlyMessage}
(context: ${JSON.stringify(r)})`;
        this._live === !1 ? this.toast(`Asked: "${t.humanFriendlyMessage}". Connect a model to answer follow-ups.`) : this.ask(o);
      }
    }
  }
  onServiceCall({ domain: t, service: n, data: r, error: o }) {
    const i = r.entity_id ? ` → ${[r.entity_id].flat().join(", ")}` : "";
    this.toast(o ? `${t}.${n} failed: ${o}` : `Called ${t}.${n}${i}`);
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
        const t = await f0(this._hass, this._config, this.program);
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
    return Oe`
      ${n ? this.renderPrompt() : pe}
      <div class="oui-screen ${this._config?.compact ? "oui-compact" : ""}"></div>
      <div class="footer">
        <span class="counter" title="Statements parsed · card elements reused across frames · average ms per frame">
          ${t ? "Saved program · no model call · " : ""}${r.statements} statements · ${r.reused} reused · ${r.ms.toFixed(1)} ms/frame
        </span>
        <span class="spacer"></span>
        ${this._config?.show_source || this._source ? Oe`<details class="source">
              <summary>OpenUI Lang</summary>
              <pre>${this._source}</pre>
            </details>` : pe}
        ${t && !this._editing ? Oe`<ha-button appearance="plain" size="s" @click=${() => this._editing = !0}>Edit</ha-button>` : Oe`<ha-button size="s" ?disabled=${this._busy || !this.program || t} @click=${() => this.keep()}>Keep</ha-button>`}
      </div>
      ${this.demoId === "tour" && this.program && !this._busy ? this.renderConformance() : pe}
    `;
  }
  renderPrompt() {
    return Oe`
      <ha-card class="prompt">
        <div class="head">
          <span class="title">${this._config?.title ?? "OpenUI"}</span>
          ${this.renderBadge()}
        </div>
        <div class="ask">
          <input
            class="prompt-input"
            @keydown=${(t) => {
      t.stopPropagation(), t.key === "Enter" && !t.isComposing && this.submit(t);
    }}
            placeholder=${this.program ? "Change this screen… e.g. add the kitchen lights" : "Ask for a screen… e.g. set up evening mode for the living room"}
            ?disabled=${this._busy}
            maxlength=${this._limits?.max_prompt ?? 2e3}
            aria-label="Ask OpenUI"
          />
          <ha-button ?loading=${this._busy} @click=${this.submit}>${this.program ? "Change" : "Ask"}</ha-button>
        </div>
        <div class="demos ${this._limited ? "suggest" : ""}">
          <span class="hint">${this._limited ? "Recorded answers:" : "Replay:"}</span>
          ${Oi.map(
      (t) => Oe`<button class="chip" ?disabled=${this._busy} @click=${() => this.playDemo(t)}>${t.title}</button>`
    )}
        </div>
        ${this._status ? Oe`<div class="status">${this._status}</div>` : pe}
      </ha-card>
    `;
  }
  renderBadge() {
    const t = this._limits;
    if (t?.public && !t.live) return Oe`<span class="badge">Recorded answers</span>`;
    if (this._live === !1) return Oe`<span class="badge">Replay only</span>`;
    const n = t?.left;
    return n != null ? Oe`<span class="badge ${n ? "live" : ""}" title="Live answers left for you on this public demo">Live model · ${n} left</span>` : this._live === !0 ? Oe`<span class="badge live">Live model</span>` : pe;
  }
  renderConformance() {
    const t = (n) => `${n.passed}/${n.passed + n.failed}`;
    return Oe`<div class="conformance">
      OpenUI 1.0 conformance, stamped by npm run conformance: level 1 ${t(g0)} · renderer ${t(Ys.rendered)} ·
      level 2 interactions ${t(Ys.level2)}
    </div>`;
  }
  static {
    this.styles = [
      _v,
      na`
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
      :is(.prompt, .footer) .head {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      :is(.prompt, .footer) .title {
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-normal, 400);
        color: var(--primary-text-color);
        flex: 1;
      }
      :is(.prompt, .footer) .badge {
        font-size: var(--ha-font-size-s, 12px);
        padding: 2px 8px;
        border-radius: 10px;
        color: var(--secondary-text-color);
        background: var(--secondary-background-color);
      }
      :is(.prompt, .footer) .badge.live {
        color: var(--success-color);
        background: color-mix(in srgb, var(--success-color, #43a047) 15%, transparent);
      }
      @container style(--openui-header: large) {
        :is(.prompt, .footer) .badge.live {
          color: #fff;
          background: color-mix(in srgb, var(--success-color) 70%, transparent);
        }
      }
      :is(.prompt, .footer) .ask {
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
      :is(.prompt, .footer) .demos {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      :is(.prompt, .footer) .hint {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-s, 12px);
      }
      :is(.prompt, .footer) .chip {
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
      :is(.prompt, .footer) .chip:hover:not(:disabled) {
        background: var(--secondary-background-color);
      }
      :is(.prompt, .footer) .chip:disabled {
        opacity: 0.5;
        cursor: default;
      }
      :is(.prompt, .footer) .demos.suggest .chip {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      :is(.prompt, .footer) .status {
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
      :is(.prompt, .footer) .counter {
        font-variant-numeric: tabular-nums;
      }
      :is(.prompt, .footer) .spacer {
        flex: 1;
      }
      :is(.prompt, .footer) .source {
        width: 100%;
        order: 10;
      }
      :is(.prompt, .footer) .source summary {
        cursor: pointer;
      }
      :is(.prompt, .footer) .source pre {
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
        :is(.prompt, .footer) .title {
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
        :is(.prompt, .footer) .ask ha-button {
          --ha-button-height: 44px;
        }
        :is(.prompt, .footer) .hint {
          display: none;
        }
        :is(.prompt, .footer) .chip {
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
const $0 = [.../* @__PURE__ */ new Set([...to, "lock", "vacuum", "button", "number", "select", "automation", "notify"])], _0 = [
  { name: "title", selector: { text: {} } },
  {
    name: "demo",
    selector: { select: { mode: "dropdown", options: [{ value: "", label: "None" }, ...Oi.map((e) => ({ value: e.id, label: e.title }))] } }
  },
  {
    name: "allowed_domains",
    selector: { select: { multiple: !0, custom_value: !0, options: $0.map((e) => ({ value: e, label: e })) } }
  },
  { name: "show_source", selector: { boolean: {} } }
], x0 = {
  title: "Title",
  demo: "Replay demo on load",
  allowed_domains: "Service domains this card may call",
  show_source: "Show the OpenUI Lang source"
};
class k0 extends Ft {
  static {
    this.properties = { hass: { attribute: !1 }, _config: { state: !0 } };
  }
  setConfig(t) {
    this._config = t;
  }
  render() {
    if (!this._config) return Oe``;
    const t = { allowed_domains: to, demo: "", ...this._config };
    return Oe`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${_0}
      .computeLabel=${(n) => x0[n.name] ?? n.name}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
  changed(t) {
    const n = { ...t.detail.value };
    n.demo || delete n.demo, n.title || delete n.title, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: n }, bubbles: !0, composed: !0 }));
  }
}
function Xs({ properties: e = {} }, t = /* @__PURE__ */ new Set()) {
  return w(
    Object.fromEntries(
      Object.keys(e).map((n) => {
        const r = Pe();
        return t.has(n) && ci(r), [n, r];
      })
    )
  );
}
function S0(e) {
  return { ...wi({
    components: Object.entries(e.components).map(
      ([n, { signature: r, description: o }]) => C({
        name: n,
        description: o,
        props: Xs(e.schema.$defs[n], new Set([...r.matchAll(/(\w+)\??: \$binding</g)].map((i) => i[1]))),
        component: null
      })
    ),
    actions: Object.entries(e.schema.actions ?? {}).map(([n, r]) => $t({ name: n, description: "", params: Xs(r.params) })),
    root: e.root
  }), toJSONSchema: () => e.schema };
}
const Vo = (e) => e === void 0 ? e : JSON.parse(JSON.stringify(e)), ct = (e, t) => JSON.stringify(Hr(Vo(e))) === JSON.stringify(Hr(Vo(t)));
function Hr(e) {
  return Array.isArray(e) ? e.map(Hr) : e && typeof e == "object" ? Object.fromEntries(Object.keys(e).sort().map((t) => [t, Hr(e[t])])) : e;
}
class O0 {
  constructor(t) {
    this.spec = t, this.library = S0(t), this.functions = { Upper: { ...t.schema.functions?.Upper, fn: ({ text: n }) => String(n ?? "").toUpperCase() } }, this.actionParams = Object.fromEntries(
      Object.entries(t.schema.actions ?? {}).map(([n, r]) => [n, Object.keys(r.params.properties ?? {})])
    );
  }
  parse(t) {
    return xg(this.spec.schema, this.spec.root).parse(t);
  }
  summarizeAction(t, n) {
    switch (t.type) {
      case "continue_conversation":
        return { action: "ToAssistant", args: t.context == null ? [t.message] : [t.message, t.context] };
      case "open_url":
        return { action: "OpenUrl", args: [t.url] };
      case "set":
        return { action: "Set", args: [t.target, n(t.valueAST) ?? null] };
      case "reset":
        return { action: "Reset", args: t.targets };
      case "run":
        return { action: "Run", args: [t.statementId] };
      default: {
        const r = t.params ?? {}, o = this.actionParams[t.name] ?? Object.keys(r);
        return { action: t.name, args: o.map((i) => this.summarize(r[i], n)) };
      }
    }
  }
  /** An evaluated tree in the fixtures' comparison shape. */
  summarize(t, n) {
    if (t == null || typeof t != "object") return t ?? null;
    if (Array.isArray(t)) return t.map((o) => this.summarize(o, n));
    const r = t;
    if (r.type === "element") {
      const o = Object.entries(r.props).map(([i, s]) => [i, this.summarize(s, n)]).filter(([, i]) => i !== null);
      return { type: r.typeName, props: Object.fromEntries(o) };
    }
    return Array.isArray(r.steps) ? { actions: r.steps.map((o) => this.summarizeAction(o, n)) } : r.__reactive === "assign" ? { $binding: r.target } : Object.fromEntries(Object.entries(r).map(([o, i]) => [o, this.summarize(i, n)]));
  }
  /** Evaluate a parse result the way the fixtures do: fresh store, queries at their defaults. */
  evaluate(t) {
    const n = Mc();
    n.initialize(t.stateDeclarations ?? {}, {});
    const r = {
      getState: (a) => n.get(a) ?? null,
      resolveRef: (a) => {
        const c = t.queryStatements.find((u) => u.statementId === a);
        return c ? c.defaultsAST ? G(c.defaultsAST, r) : null : t.mutationStatements.some((u) => u.statementId === a) ? { status: "idle", data: null, error: null } : null;
      },
      functions: this.functions,
      actions: this.spec.schema.actions
    }, o = [], i = jc(t, { ctx: r, library: this.library, store: n, errors: o }), s = [...t.meta.errors.map((a) => ({ source: "parser", ...a, path: a.path || void 0 })), ...o];
    return {
      tree: i,
      root: this.summarize(i, (a) => G(a, r)),
      errors: s.map(({ code: a, statementId: c }) => ({ code: a, statementId: c })),
      errorObjects: s,
      unresolved: t.meta.unresolved,
      orphans: t.meta.orphaned,
      incomplete: t.meta.incomplete,
      state: Vo(t.stateDeclarations ?? {})
    };
  }
  /** Differences between a parse result and expected.json; empty means the case passes. */
  check(t, n, r, o) {
    const i = { ...this.evaluate(r), statements: o }, s = Object.entries(E0).filter(([a, c]) => (a in n || !A0.includes(a)) && !c(n[a], i[a])).map(([a]) => `${a}: expected ${JSON.stringify(n[a])}, got ${JSON.stringify(i[a])}`);
    if (t.includes("-roundtrip-") && i.tree) {
      const a = ab(i.tree, this.library), c = this.evaluate(this.parse(a)).root;
      ct(c, n.root) || s.push(`roundtrip: ${JSON.stringify(a)} parses to ${JSON.stringify(c)}`);
    }
    return s;
  }
}
const T0 = (e) => e.split(`
`).flatMap((t) => /^(\$?\w+)\s*=(?!=)/.exec(t)?.[1] ?? []);
function z0(e) {
  const { cases: t } = JSON.parse(e["validation.json"]);
  return t.flatMap(({ rules: n, value: r, valid: o }, i) => {
    const s = Pc(r, Lc(n));
    return s === void 0 === o ? [] : [`case ${i} ${JSON.stringify(n)} ${JSON.stringify(r)}: got ${JSON.stringify(s)}`];
  });
}
function ea(e, t) {
  const n = [...t];
  return [...e].sort((r, o) => Object.keys(o).length - Object.keys(r).length).every((r) => {
    const o = n.findIndex((i) => Object.entries(r).every(([s, a]) => ct(a, i[s] ?? null)));
    return o !== -1 && n.splice(o, 1).length === 1;
  });
}
const ur = (e) => Array.isArray(e) ? [...new Set(e)].sort() : e, E0 = {
  root: ct,
  errors: (e, t) => e.length === t.length && ea(e, t),
  unresolved: (e, t) => ct(ur(e), ur(t)),
  orphans: (e, t) => ct(ur(e), ur(t)),
  incomplete: ct,
  state: ct,
  statements: ct,
  errorObjects: (e, t) => ea(e, t)
}, A0 = ["state", "statements", "errorObjects"];
customElements.get("openui-card") || customElements.define("openui-card", w0);
customElements.get("openui-card-editor") || customElements.define("openui-card-editor", k0);
const Ul = window;
Ul.customCards ??= [];
Ul.customCards.push({
  type: "openui-card",
  name: "OpenUI",
  description: "Ask for a screen in plain words. It streams in as native Home Assistant cards, and Keep saves it.",
  preview: !0,
  documentationURL: "https://github.com/yigitcankzl/openui-home-assistant"
});
export {
  O0 as Level1,
  z0 as checkValidation,
  fo as mergeStatements,
  T0 as statementNames
};
