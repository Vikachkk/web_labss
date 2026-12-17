/**
* @vue/shared v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Zr(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ne = {}, Pt = [], Ze = () => {
}, No = () => !1, Xn = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Gn = (e) => e.startsWith("onUpdate:"), me = Object.assign, Qr = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ol = Object.prototype.hasOwnProperty, K = (e, t) => Ol.call(e, t), B = Array.isArray, wt = (e) => Kt(e) === "[object Map]", Bn = (e) => Kt(e) === "[object Set]", Ts = (e) => Kt(e) === "[object Date]", k = (e) => typeof e == "function", ie = (e) => typeof e == "string", Qe = (e) => typeof e == "symbol", Z = (e) => e !== null && typeof e == "object", Fo = (e) => (Z(e) || k(e)) && k(e.then) && k(e.catch), Lo = Object.prototype.toString, Kt = (e) => Lo.call(e), El = (e) => Kt(e).slice(8, -1), Io = (e) => Kt(e) === "[object Object]", es = (e) => ie(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, sn = /* @__PURE__ */ Zr(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Rl = 1e4, Yn = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((r) => {
    const s = t[r];
    return s !== void 0 ? s : (++n > Rl && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r));
  });
}, xl = /-\w/g, Ue = /* @__PURE__ */ Yn((e) => e.replace(xl, (t) => t.slice(1).toUpperCase())), Al = /\B([A-Z])/g, jt = /* @__PURE__ */ Yn(
  (e) => e.replace(Al, "-$1").toLowerCase()
), jo = /* @__PURE__ */ Yn((e) => e.charAt(0).toUpperCase() + e.slice(1)), ar = /* @__PURE__ */ Yn((e) => e ? `on${jo(e)}` : ""), Ge = (e, t) => !Object.is(e, t), fr = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Uo = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Tl = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ps;
const Zn = () => Ps || (Ps = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ts(e) {
  if (B(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = ie(r) ? Dl(r) : ts(r);
      if (s)
        for (const o in s)
          t[o] = s[o];
    }
    return t;
  } else if (ie(e) || Z(e))
    return e;
}
const Pl = /;(?![^(]*\))/g, Cl = /:([^]+)/, vl = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Dl(e) {
  const t = {};
  return e.replace(vl, (n) => n.startsWith("/*") ? "" : n).split(Pl).forEach((n) => {
    if (n) {
      const r = n.split(Cl);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function ns(e) {
  let t = "";
  if (ie(e))
    t = e;
  else if (B(e))
    for (let n = 0; n < e.length; n++) {
      const r = ns(e[n]);
      r && (t += r + " ");
    }
  else if (Z(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Nl = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Fl = /* @__PURE__ */ Zr(Nl);
function Mo(e) {
  return !!e || e === "";
}
function Ll(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = Qn(e[s], t[s], n);
  return r;
}
function Cs(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const o of e) {
    let i = -1;
    for (let l = 0; l < r.length; l++)
      if (!s[l] && Qn(o, r[l], n)) {
        i = l;
        break;
      }
    if (i < 0) return !1;
    s[i] = 1;
  }
  return !0;
}
function Il(e, t, n) {
  let r = wt(e), s = wt(t);
  if (r || s || (r = Bn(e), s = Bn(t), r || s))
    return r && s ? Cs(e, t, n) : !1;
  const o = Object.keys(e).length, i = Object.keys(t).length;
  if (o !== i)
    return !1;
  for (const l in e) {
    const c = K(e, l), d = K(t, l);
    if (c && !d || !c && d || !Qn(e[l], t[l], n))
      return !1;
  }
  return Ds(e) === Ds(t);
}
function vs(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, o] = n;
  if (s.has(e) || o.has(t))
    return s.get(e) === t && o.get(t) === e;
  s.set(e, t), o.set(t, e);
  const i = r(e, t, n);
  return s.delete(e), o.delete(t), i;
}
function Qn(e, t, n) {
  if (e === t) return !0;
  let r = Ts(e), s = Ts(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = Qe(e), s = Qe(t), r || s ? e === t : (r = B(e), s = B(t), r || s ? r && s ? vs(e, t, n, Ll) : !1 : (r = Z(e), s = Z(t), r || s ? !r || !s ? !1 : vs(e, t, n, Il) : String(e) === String(t))));
}
function Ds(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Kt(e) : String(e);
}
const Bo = (e) => !!(e && e.__v_isRef === !0), At = (e) => ie(e) ? e : e == null ? "" : B(e) || Z(e) && (e.toString === Lo || !k(e.toString)) ? Bo(e) ? At(e.value) : JSON.stringify(e, Ho, 2) : String(e), Ho = (e, t) => Bo(t) ? Ho(e, t.value) : wt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], o) => (n[ur(r, o) + " =>"] = s, n),
    {}
  )
} : Bn(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => ur(n))
} : Qe(t) ? ur(t) : Z(t) && !B(t) && !Io(t) ? String(t) : t, ur = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Qe(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let fe;
class $o {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && fe && (fe.active ? (this.parent = fe, this.index = (fe.scopes || (fe.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = fe;
      try {
        return fe = this, t();
      } finally {
        fe = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = fe, fe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (fe === this)
        fe = this.prevScope;
      else {
        let t = fe;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ko() {
  return fe;
}
function jl(e, t = !1) {
  fe && (fe.active ? fe.cleanups.push(e) : e());
}
let te;
const dr = /* @__PURE__ */ new WeakSet();
class qo {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, fe && (fe.active ? fe.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, dr.has(this) && (dr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Wo(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ns(this), Ko(this);
    const t = te, n = Me;
    te = this, Me = !0;
    try {
      return this.fn();
    } finally {
      zo(this), te = t, Me = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        os(t);
      this.deps = this.depsTail = void 0, Ns(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? dr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ir(this) && this.run();
  }
  get dirty() {
    return Ir(this);
  }
}
let Vo = 0, on, ln;
function Wo(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = ln, ln = e;
    return;
  }
  e.next = on, on = e;
}
function rs() {
  Vo++;
}
function ss() {
  if (--Vo > 0)
    return;
  if (ln) {
    let t = ln;
    for (ln = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; on; ) {
    let t = on;
    for (on = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Ko(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function zo(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), os(r), Ul(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ir(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Jo(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Jo(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === pn) || (e.globalVersion = pn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ir(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = te, r = Me;
  te = e, Me = !0;
  try {
    Ko(e);
    const s = e.fn(e._value);
    (t.version === 0 || Ge(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    te = n, Me = r, zo(e), e.flags &= -3;
  }
}
function os(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      os(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ul(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Me = !0;
const Xo = [];
function et() {
  Xo.push(Me), Me = !1;
}
function tt() {
  const e = Xo.pop();
  Me = e === void 0 ? !0 : e;
}
function Ns(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = te;
    te = void 0;
    try {
      t();
    } finally {
      te = n;
    }
  }
}
let pn = 0;
class Ml {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class is {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!te || !Me || te === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== te)
      n = this.activeLink = new Ml(te, this), te.deps ? (n.prevDep = te.depsTail, te.depsTail.nextDep = n, te.depsTail = n) : te.deps = te.depsTail = n, Go(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = te.depsTail, n.nextDep = void 0, te.depsTail.nextDep = n, te.depsTail = n, te.deps === n && (te.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, pn++, this.notify(t);
  }
  notify(t) {
    rs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ss();
    }
  }
}
function Go(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        Go(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const jr = /* @__PURE__ */ new WeakMap(), vt = /* @__PURE__ */ Symbol(
  ""
), Ur = /* @__PURE__ */ Symbol(
  ""
), Vt = /* @__PURE__ */ Symbol(
  ""
);
function be(e, t, n) {
  if (Me && te) {
    let r = jr.get(e);
    r || jr.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new is()), s.map = r, s.key = n), s.track();
  }
}
function ft(e, t, n, r, s, o) {
  const i = jr.get(e);
  if (!i) {
    pn++;
    return;
  }
  const l = (c) => {
    c && c.trigger();
  };
  if (rs(), t === "clear")
    i.forEach(l);
  else {
    const c = B(e), d = c && es(n);
    if (c && n === "length") {
      const u = Number(r);
      i.forEach((p, y) => {
        (y === "length" || y === Vt || !Qe(y) && y >= u) && l(p);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && l(i.get(n)), d && l(i.get(Vt)), t) {
        case "add":
          c ? d && l(i.get("length")) : (l(i.get(vt)), wt(e) && l(i.get(Ur)));
          break;
        case "delete":
          c || (l(i.get(vt)), wt(e) && l(i.get(Ur)));
          break;
        case "set":
          wt(e) && l(i.get(vt));
          break;
      }
  }
  ss();
}
function Bt(e) {
  const t = /* @__PURE__ */ z(e);
  return t === e || (be(t, "iterate", Vt), /* @__PURE__ */ De(e)) ? t : /* @__PURE__ */ Be(e) ? /* @__PURE__ */ ut(e) ? t.map((n) => St(Ne(n))) : t.map(St) : t.map(Ne);
}
function er(e) {
  return be(e = /* @__PURE__ */ z(e), "iterate", Vt), e;
}
const Bl = (e) => St(Ne(e));
function lt(e) {
  return /* @__PURE__ */ Be(e) ? /* @__PURE__ */ ut(e) ? Bl : St : Ne;
}
const Hl = {
  __proto__: null,
  [Symbol.iterator]() {
    return hr(this, Symbol.iterator, lt(this));
  },
  concat(...e) {
    return Bt(this).concat(
      ...e.map((t) => B(t) ? Bt(t) : t)
    );
  },
  entries() {
    const e = lt(this);
    return hr(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return ot(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return ot(
      this,
      "filter",
      e,
      t,
      (n) => n.map(lt(this)),
      arguments
    );
  },
  find(e, t) {
    return ot(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => lt(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return ot(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return ot(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => lt(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return ot(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return ot(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return pr(this, "includes", e);
  },
  indexOf(...e) {
    return pr(this, "indexOf", e);
  },
  join(e) {
    return Bt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return pr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return ot(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Gt(this, "pop");
  },
  push(...e) {
    return Gt(this, "push", e);
  },
  reduce(e, ...t) {
    return Ls(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ls(this, "reduceRight", e, t);
  },
  shift() {
    return Gt(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return ot(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Gt(this, "splice", e);
  },
  toReversed() {
    return Bt(this).toReversed();
  },
  toSorted(e) {
    return Bt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Bt(this).toSpliced(...e);
  },
  unshift(...e) {
    return Gt(this, "unshift", e);
  },
  values() {
    return hr(this, "values", lt(this));
  }
};
function hr(e, t, n) {
  const r = er(e), s = r[t], o = s.call(r);
  if (r !== e && !/* @__PURE__ */ De(e)) {
    if (o[Symbol.toStringTag] === "Array Iterator") {
      const i = Object.create(Object.getPrototypeOf(o));
      return i.next = () => Fs(o.next(), n), s !== Yo[t] && Object.defineProperties(i, {
        return: {
          get() {
            const l = o.return;
            return typeof l == "function" ? l.bind(o) : l;
          }
        },
        throw: {
          get() {
            const l = o.throw;
            return typeof l == "function" ? l.bind(o) : l;
          }
        }
      }), i;
    }
    o._next = o.next, o.next = () => Fs(o._next(), n);
  }
  return o;
}
function Fs(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Yo = Array.prototype;
function ot(e, t, n, r, s, o) {
  const i = er(e), l = i !== e && !/* @__PURE__ */ De(e), c = i[t];
  if (c !== Yo[t]) {
    const p = c.apply(e, o);
    return l ? Ne(p) : p;
  }
  let d = n;
  if (i !== e)
    if (l) {
      const p = lt(e);
      d = function(y, E) {
        return n.call(this, p(y), E, e);
      };
    } else n.length > 2 && (d = function(p, y) {
      return n.call(this, p, y, e);
    });
  const u = c.call(i, d, r);
  return l && s ? s(u) : u;
}
function Ls(e, t, n, r) {
  const s = er(e), o = s !== e && !/* @__PURE__ */ De(e);
  let i = n, l = !1;
  if (s !== e)
    if (o) {
      const d = lt(e);
      l = r.length === 0, i = function(u, p, y) {
        return l && (l = !1, u = d(u)), n.call(this, u, d(p), y, e);
      };
    } else n.length > 3 && (i = function(d, u, p) {
      return n.call(this, d, u, p, e);
    });
  const c = s[t](i, ...r);
  return l ? lt(e)(c) : c;
}
function pr(e, t, n) {
  const r = /* @__PURE__ */ z(e);
  be(r, "iterate", Vt);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ fs(n[0]) ? (n[0] = /* @__PURE__ */ z(n[0]), r[t](...n)) : s;
}
function Gt(e, t, n = []) {
  et(), rs();
  const r = (/* @__PURE__ */ z(e))[t].apply(e, n);
  return ss(), tt(), r;
}
const $l = /* @__PURE__ */ Zr("__proto__,__v_isRef,__isVue"), Zo = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Qe)
);
function kl(e) {
  Qe(e) || (e = String(e));
  const t = /* @__PURE__ */ z(this);
  return be(t, "has", e), t.hasOwnProperty(e);
}
class Qo {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return r === (s ? o ? Zl : ri : o ? ni : ti).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const i = B(t);
    if (!s) {
      let c;
      if (i && (c = Hl[n]))
        return c;
      if (n === "hasOwnProperty")
        return kl;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ _e(t) ? t : r
    );
    if ((Qe(n) ? Zo.has(n) : $l(n)) || (s || be(t, "get", n), o))
      return l;
    if (/* @__PURE__ */ _e(l)) {
      const c = i && es(n) ? l : l.value;
      return s && Z(c) ? /* @__PURE__ */ Br(c) : c;
    }
    return Z(l) ? s ? /* @__PURE__ */ Br(l) : /* @__PURE__ */ cs(l) : l;
  }
}
class ei extends Qo {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let o = t[n];
    const i = B(t) && es(n);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ Be(o);
      if (!/* @__PURE__ */ De(r) && !/* @__PURE__ */ Be(r) && (o = /* @__PURE__ */ z(o), r = /* @__PURE__ */ z(r)), !i && /* @__PURE__ */ _e(o) && !/* @__PURE__ */ _e(r))
        return d || (o.value = r), !0;
    }
    const l = i ? Number(n) < t.length : K(t, n), c = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ _e(t) ? t : s
    );
    return t === /* @__PURE__ */ z(s) && c && (l ? Ge(r, o) && ft(t, "set", n, r) : ft(t, "add", n, r)), c;
  }
  deleteProperty(t, n) {
    const r = K(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && ft(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!Qe(n) || !Zo.has(n)) && be(t, "has", n), r;
  }
  ownKeys(t) {
    return be(
      t,
      "iterate",
      B(t) ? "length" : vt
    ), Reflect.ownKeys(t);
  }
}
class ql extends Qo {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Vl = /* @__PURE__ */ new ei(), Wl = /* @__PURE__ */ new ql(), Kl = /* @__PURE__ */ new ei(!0);
const Mr = (e) => e, Tn = (e) => Reflect.getPrototypeOf(e);
function zl(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, o = /* @__PURE__ */ z(s), i = wt(o), l = e === "entries" || e === Symbol.iterator && i, c = e === "keys" && i, d = s[e](...r), u = n ? Mr : t ? St : Ne;
    return !t && be(
      o,
      "iterate",
      c ? Ur : vt
    ), me(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: p, done: y } = d.next();
          return y ? { value: p, done: y } : {
            value: l ? [u(p[0]), u(p[1])] : u(p),
            done: y
          };
        }
      }
    );
  };
}
function Pn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Jl(e, t) {
  const n = {
    get(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ z(o), l = /* @__PURE__ */ z(s);
      e || (Ge(s, l) && be(i, "get", s), be(i, "get", l));
      const { has: c } = Tn(i), d = t ? Mr : e ? St : Ne;
      if (c.call(i, s))
        return d(o.get(s));
      if (c.call(i, l))
        return d(o.get(l));
      o !== i && o.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && be(/* @__PURE__ */ z(s), "iterate", vt), s.size;
    },
    has(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ z(o), l = /* @__PURE__ */ z(s);
      return e || (Ge(s, l) && be(i, "has", s), be(i, "has", l)), s === l ? o.has(s) : o.has(s) || o.has(l);
    },
    forEach(s, o) {
      const i = this, l = i.__v_raw, c = /* @__PURE__ */ z(l), d = t ? Mr : e ? St : Ne;
      return !e && be(c, "iterate", vt), l.forEach((u, p) => s.call(o, d(u), d(p), i));
    }
  };
  return me(
    n,
    e ? {
      add: Pn("add"),
      set: Pn("set"),
      delete: Pn("delete"),
      clear: Pn("clear")
    } : {
      add(s) {
        const o = /* @__PURE__ */ z(this), i = Tn(o), l = /* @__PURE__ */ z(s), c = !t && !/* @__PURE__ */ De(s) && !/* @__PURE__ */ Be(s) ? l : s;
        return i.has.call(o, c) || Ge(s, c) && i.has.call(o, s) || Ge(l, c) && i.has.call(o, l) || (o.add(c), ft(o, "add", c, c)), this;
      },
      set(s, o) {
        !t && !/* @__PURE__ */ De(o) && !/* @__PURE__ */ Be(o) && (o = /* @__PURE__ */ z(o));
        const i = /* @__PURE__ */ z(this), { has: l, get: c } = Tn(i);
        let d = l.call(i, s);
        d || (s = /* @__PURE__ */ z(s), d = l.call(i, s));
        const u = c.call(i, s);
        return i.set(s, o), d ? Ge(o, u) && ft(i, "set", s, o) : ft(i, "add", s, o), this;
      },
      delete(s) {
        const o = /* @__PURE__ */ z(this), { has: i, get: l } = Tn(o);
        let c = i.call(o, s);
        c || (s = /* @__PURE__ */ z(s), c = i.call(o, s)), l && l.call(o, s);
        const d = o.delete(s);
        return c && ft(o, "delete", s, void 0), d;
      },
      clear() {
        const s = /* @__PURE__ */ z(this), o = s.size !== 0, i = s.clear();
        return o && ft(
          s,
          "clear",
          void 0,
          void 0
        ), i;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = zl(s, e, t);
  }), n;
}
function ls(e, t) {
  const n = Jl(e, t);
  return (r, s, o) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? r : Reflect.get(
    K(n, s) && s in r ? n : r,
    s,
    o
  );
}
const Xl = {
  get: /* @__PURE__ */ ls(!1, !1)
}, Gl = {
  get: /* @__PURE__ */ ls(!1, !0)
}, Yl = {
  get: /* @__PURE__ */ ls(!0, !1)
};
const ti = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), ri = /* @__PURE__ */ new WeakMap(), Zl = /* @__PURE__ */ new WeakMap();
function Ql(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function cs(e) {
  return /* @__PURE__ */ Be(e) ? e : as(
    e,
    !1,
    Vl,
    Xl,
    ti
  );
}
// @__NO_SIDE_EFFECTS__
function ec(e) {
  return as(
    e,
    !1,
    Kl,
    Gl,
    ni
  );
}
// @__NO_SIDE_EFFECTS__
function Br(e) {
  return as(
    e,
    !0,
    Wl,
    Yl,
    ri
  );
}
function as(e, t, n, r, s) {
  if (!Z(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = s.get(e);
  if (o)
    return o;
  const i = Ql(El(e));
  if (i === 0)
    return e;
  const l = new Proxy(
    e,
    i === 2 ? r : n
  );
  return s.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function ut(e) {
  return /* @__PURE__ */ Be(e) ? /* @__PURE__ */ ut(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Be(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function De(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ z(t) : e;
}
function tc(e) {
  return !K(e, "__v_skip") && Object.isExtensible(e) && Uo(e, "__v_skip", !0), e;
}
const Ne = (e) => Z(e) ? /* @__PURE__ */ cs(e) : e, St = (e) => Z(e) ? /* @__PURE__ */ Br(e) : e;
// @__NO_SIDE_EFFECTS__
function _e(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function gr(e) {
  return nc(e, !1);
}
function nc(e, t) {
  return /* @__PURE__ */ _e(e) ? e : new rc(e, t);
}
class rc {
  constructor(t, n) {
    this.dep = new is(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ z(t), this._value = n ? t : Ne(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ De(t) || /* @__PURE__ */ Be(t);
    t = r ? t : /* @__PURE__ */ z(t), Ge(t, n) && (this._rawValue = t, this._value = r ? t : Ne(t), this.dep.trigger());
  }
}
function sc(e) {
  return /* @__PURE__ */ _e(e) ? e.value : e;
}
const oc = {
  get: (e, t, n) => t === "__v_raw" ? e : sc(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ _e(s) && !/* @__PURE__ */ _e(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function si(e) {
  return /* @__PURE__ */ ut(e) ? e : new Proxy(e, oc);
}
class ic {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new is(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = pn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    te !== this)
      return Wo(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Jo(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function lc(e, t, n = !1) {
  let r, s;
  return k(e) ? r = e : (r = e.get, s = e.set), new ic(r, s, n);
}
const Cn = {}, Hn = /* @__PURE__ */ new WeakMap();
let Tt;
function cc(e, t = !1, n = Tt) {
  if (n) {
    let r = Hn.get(n);
    r || Hn.set(n, r = []), r.push(e);
  }
}
function ac(e, t, n = ne) {
  const { immediate: r, deep: s, once: o, scheduler: i, augmentJob: l, call: c, onStop: d } = n, u = (F) => s ? F : /* @__PURE__ */ De(F) || s === !1 || s === 0 ? ct(F, 1) : ct(F);
  let p, y, E, P, N = !1, j = !1;
  if (/* @__PURE__ */ _e(e) ? (y = () => e.value, N = /* @__PURE__ */ De(e)) : /* @__PURE__ */ ut(e) ? (y = () => u(e), N = !0) : B(e) ? (j = !0, N = e.some((F) => /* @__PURE__ */ ut(F) || /* @__PURE__ */ De(F)), y = () => e.map((F) => {
    if (/* @__PURE__ */ _e(F))
      return F.value;
    if (/* @__PURE__ */ ut(F))
      return u(F);
    if (k(F))
      return c ? c(F, 2) : F();
  })) : k(e) ? t ? y = c ? () => c(e, 2) : e : y = () => {
    if (E) {
      et();
      try {
        E();
      } finally {
        tt();
      }
    }
    const F = Tt;
    Tt = p;
    try {
      return c ? c(e, 3, [P]) : e(P);
    } finally {
      Tt = F;
    }
  } : y = Ze, t && s) {
    const F = y, q = s === !0 ? 1 / 0 : s;
    y = () => ct(F(), j ? q + 1 : q);
  }
  const M = ko(), C = () => {
    p.stop(), M && M.active && Qr(M.effects, p);
  };
  let w = !1;
  if (o && t) {
    const F = t;
    t = (...q) => {
      w = !0;
      try {
        return F(...q);
      } finally {
        C();
      }
    };
  }
  let m = j ? new Array(e.length).fill(Cn) : Cn;
  const $ = (F) => {
    if (!(w || !(p.flags & 1) || !p.dirty && !F))
      if (t) {
        const q = p.run();
        if (F || s || N || (j ? q.some((H, J) => Ge(H, m[J])) : Ge(q, m))) {
          const H = Tt;
          et();
          try {
            E && E(), Tt = p;
            const J = [
              q,
              // pass undefined as the old value when it's changed for the first time
              m === Cn ? void 0 : j && m[0] === Cn ? [] : m,
              P
            ];
            m = q, c ? c(t, 3, J) : (
              // @ts-expect-error
              t(...J)
            );
          } finally {
            Tt = H, tt();
          }
        }
      } else
        p.run();
  };
  return l && l($), p = new qo(y), p.scheduler = i ? () => i($, !1) : $, P = (F) => cc(F, !1, p), E = p.onStop = () => {
    const F = Hn.get(p);
    if (F) {
      if (c)
        c(F, 4);
      else
        for (const q of F) q();
      Hn.delete(p);
    }
  }, d && (p.onStop = () => {
    E(), d();
  }), t ? r ? $(!0) : m = p.run() : i ? i($.bind(null, !0), !0) : p.run(), C.pause = p.pause.bind(p), C.resume = p.resume.bind(p), C.stop = C, C;
}
function ct(e, t = 1 / 0, n) {
  if (t <= 0 || !Z(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ _e(e))
    ct(e.value, t, n);
  else if (B(e))
    if (/* @__PURE__ */ ut(e) && !/* @__PURE__ */ Be(e) && !/* @__PURE__ */ De(e)) {
      const r = /* @__PURE__ */ z(e);
      be(r, "iterate", Vt);
      for (let s = 0; s < r.length; s++) {
        const o = r[s];
        ct(/* @__PURE__ */ _e(o) ? o : Ne(o), t, n);
      }
    } else
      for (let r = 0; r < e.length; r++)
        ct(e[r], t, n);
  else if (Bn(e) || wt(e))
    e.forEach((r) => {
      ct(r, t, n);
    });
  else if (Io(e)) {
    for (const s in e)
      ct(e[s], t, n);
    const r = /* @__PURE__ */ z(e);
    for (const s of Object.getOwnPropertySymbols(r))
      Object.prototype.propertyIsEnumerable.call(r, s) && ct(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function On(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    tr(s, t, n);
  }
}
function He(e, t, n, r) {
  if (k(e)) {
    const s = On(e, t, n, r);
    return s && Fo(s) && s.catch((o) => {
      tr(o, t, n, void 0, !0);
    }), s;
  }
  if (B(e)) {
    const s = [];
    for (let o = 0; o < e.length; o++)
      s.push(He(e[o], t, n, r));
    return s;
  }
}
function tr(e, t, n, r = !0, s = !1) {
  const o = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: l } = t && t.appContext.config || ne;
  if (t) {
    let c = t.parent;
    const d = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; c; ) {
      const p = c.ec;
      if (p && !c.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || c.scope.active)) {
        for (let y = 0; y < p.length; y++)
          if (p[y](e, d, u) === !1)
            return;
      }
      c = c.parent;
    }
    if (i) {
      et(), On(i, null, 10, [
        e,
        d,
        u
      ]), tt();
      return;
    }
  }
  fc(e, n, o, r, l);
}
function fc(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const Ee = [];
let je = -1;
const Je = [];
let _t = null, $t = 0;
const oi = /* @__PURE__ */ Promise.resolve();
let $n = null;
function uc(e) {
  const t = $n || oi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function dc(e) {
  let t = je + 1, n = Ee.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = Ee[r], o = gn(s);
    o < e || o === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function us(e) {
  if (!(e.flags & 1)) {
    const t = gn(e), n = Ee[Ee.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= gn(n) ? Ee.push(e) : Ee.splice(dc(t), 0, e), e.flags |= 1, ii();
  }
}
function ii() {
  $n || ($n = oi.then(ai));
}
function hc(e) {
  if (!B(e))
    _t && e.id === -1 ? _t.splice($t + 1, 0, e) : e.flags & 1 || (Je.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Je.push(e[t]);
  ii();
}
function li(e, t, n, r = je + 1) {
  for (; r < Ee.length; r++) {
    const s = Ee[r];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      Ee.splice(r, 1), r = e ? r - 1 : je, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ci(e, t, n = 0) {
  if (Je.length) {
    let r = Je, s = 0;
    if (t) {
      r = [];
      for (let i = 0; i < Je.length; i++) {
        const l = Je[i];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? Je[s++] = l : r.push(l);
      }
    }
    const o = [...new Set(r)].sort((i, l) => gn(i) - gn(l));
    if (Je.length = s, _t) {
      for (let i = 0; i < o.length; i++)
        _t.push(o[i]);
      return;
    }
    for (_t = o, $t = 0; $t < _t.length; $t++) {
      const i = _t[$t];
      i.flags & 4 && (i.flags &= -2), i.flags & 8 || i(), i.flags &= -2;
    }
    _t = null, $t = 0;
  }
}
let mr = !1;
function pc(e, t) {
  if (mr) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(Je);
  e(), mr = !0;
  try {
    li(void 0, t), ci(void 0, n, t);
  } finally {
    mr = !1;
  }
}
const gn = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ai(e) {
  try {
    for (je = 0; je < Ee.length; je++) {
      const t = Ee[je];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), On(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; je < Ee.length; je++) {
      const t = Ee[je];
      t && (t.flags &= -2);
    }
    je = -1, Ee.length = 0, ci(), $n = null, (Ee.length || Je.length) && ai();
  }
}
let Ye = null, fi = null;
function kn(e) {
  const t = Ye;
  return Ye = e, fi = e && e.type.__scopeId || null, t;
}
function gc(e, t = Ye, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && Ws(-1);
    const o = kn(t), i = Dt.length;
    let l;
    try {
      l = e(...s);
    } finally {
      for (let c = Dt.length; c > i; c--) Fi();
      kn(o), r._d && Ws(1);
    }
    return l;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function Et(e, t, n, r) {
  let s = e;
  if (r === "beforeMount")
    e._mount = e;
  else if (r === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (r === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (s = l, l._mount = void 0);
  }
  const o = s.dirs, i = t && t.dirs;
  for (let l = 0; l < o.length; l++) {
    let c = o[l];
    i ? c.oldValue = i[l].value : r === "mounted" && c.oldValue !== void 0 && (c = me({}, c, { oldValue: void 0 }));
    let d = c.dir[r];
    d && (et(), He(d, n, 8, [
      e.el,
      c,
      s,
      t
    ]), tt());
  }
}
function mc(e, t) {
  if (Re) {
    let n = Re.provides;
    const r = Re.parent && Re.parent.provides;
    r === n && (n = Re.provides = Object.create(r)), n[e] = t;
  }
}
function Nn(e, t, n = !1) {
  const r = ya();
  if (r || qt) {
    let s = qt ? qt._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && k(t) ? t.call(r && r.proxy) : t;
  }
}
const yc = /* @__PURE__ */ Symbol.for("v-scx"), bc = () => Nn(yc);
function yr(e, t, n) {
  return ui(e, t, n);
}
function ui(e, t, n = ne) {
  const { immediate: r, deep: s, flush: o, once: i } = n, l = me({}, n), c = t && r || !t && o !== "post";
  let d;
  if (_n) {
    if (o === "sync") {
      const P = bc();
      d = P.__watcherHandles || (P.__watcherHandles = []);
    } else if (!c) {
      const P = () => {
      };
      return P.stop = Ze, P.resume = Ze, P.pause = Ze, P;
    }
  }
  let u = Re, p;
  if (u && ko() !== u.scope)
    if (u.scope.active) {
      const P = u.scope.run(() => new $o());
      P.run(
        () => jl(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              u = null, p && (p.i = null);
            })
          )
        )
      ), l.onStop = () => P.stop();
    } else
      u = null;
  l.call = (P, N, j) => He(P, u, N, j);
  let y = !1;
  o === "post" ? l.scheduler = (P) => {
    P.i = u, Se(P, u && u.suspense);
  } : o !== "sync" && (y = !0, l.scheduler = (P, N) => {
    N ? P() : us(P);
  }), l.augmentJob = (P) => {
    p = P, t && (P.flags |= 4), y && (P.flags |= 2, u && (P.id = u.uid, P.i = u));
  };
  const E = ac(e, t, l);
  return _n && (d ? d.push(E) : c && E()), E;
}
function _c(e, t, n) {
  const r = this.proxy, s = ie(e) ? e.includes(".") ? di(r, e) : () => r[e] : e.bind(r, r);
  let o;
  k(t) ? o = t : (o = t.handler, n = t);
  const i = En(this), l = ui(s, o.bind(r), n);
  return i(), l;
}
function di(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const wc = /* @__PURE__ */ Symbol("_vte"), nr = (e) => e.__isTeleport, br = /* @__PURE__ */ Symbol("_leaveCb");
function Sc(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== $e) {
        t = n;
        break;
      }
  }
  return t;
}
function hi(e) {
  if (!ds(e))
    return nr(e.type) && e.children ? Sc(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && k(n.default))
      return n.default();
  }
}
function cn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    cn(
      nr(n.type) && hi(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const r = n.isHydrating ? n.pendingBranch : n.activeBranch;
      r && cn(r, t.clone(r));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === Fe && B(e.children)) {
    const n = wi(e.children, !1);
    n && cn(n, t);
  }
}
function Hr(e) {
  if (e.component)
    return Hr(e.component.subTree);
  if (e.type === Fe) {
    const t = B(e.children) && wi(e.children, !1);
    return t ? Hr(t) : void 0;
  }
  if (e.type !== $e)
    return e;
}
function pi(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Is(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const qn = /* @__PURE__ */ new WeakMap();
function an(e, t, n, r, s = !1) {
  if (B(e)) {
    e.forEach(
      (N, j) => an(
        N,
        t && (B(t) ? t[j] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (fn(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && an(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? ms(r.component) : r.el, i = s ? null : o, { i: l, r: c } = e, d = t && t.r, u = l.refs === ne ? l.refs = {} : l.refs, p = l.setupState, y = /* @__PURE__ */ z(p), E = p === ne ? No : (N) => Is(u, N) ? !1 : K(y, N), P = (N, j) => !(j && Is(u, j));
  if (d != null && d !== c) {
    if (js(t), ie(d))
      u[d] = null, E(d) && (p[d] = null);
    else if (/* @__PURE__ */ _e(d)) {
      const N = t;
      P(d, N.k) && (d.value = null), N.k && (u[N.k] = null);
    }
  }
  if (k(c))
    On(c, l, 12, [i, u]);
  else {
    const N = ie(c), j = /* @__PURE__ */ _e(c);
    if (N || j) {
      const M = () => {
        if (e.f) {
          const C = N ? E(c) ? p[c] : u[c] : P() || !e.k ? c.value : u[e.k];
          if (s)
            B(C) && Qr(C, o);
          else if (B(C))
            C.includes(o) || C.push(o);
          else if (N)
            u[c] = [o], E(c) && (p[c] = u[c]);
          else {
            const w = [o];
            P(c, e.k) && (c.value = w), e.k && (u[e.k] = w);
          }
        } else N ? (u[c] = i, E(c) && (p[c] = i)) : j && (P(c, e.k) && (c.value = i), e.k && (u[e.k] = i));
      };
      if (i) {
        const C = () => {
          M(), qn.delete(e);
        };
        C.id = -1, qn.set(e, C), Se(C, n);
      } else
        js(e), M();
    }
  }
}
function js(e) {
  const t = qn.get(e);
  t && (t.flags |= 8, qn.delete(e));
}
Zn().requestIdleCallback;
Zn().cancelIdleCallback;
const fn = (e) => !!e.type.__asyncLoader, ds = (e) => e.type.__isKeepAlive;
function Oc(e, t) {
  gi(e, "a", t);
}
function Ec(e, t) {
  gi(e, "da", t);
}
function gi(e, t, n = Re) {
  const r = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (mn(t, r, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      ds(s.parent.vnode) && Rc(r, t, n, s), s = s.parent;
  }
}
function Rc(e, t, n, r) {
  const s = mn(
    t,
    e,
    r,
    !0
    /* prepend */
  ), o = mn(
    "um",
    () => Qr(r[t], s),
    n
  );
  o.flags = 16;
}
function mn(e, t, n = Re, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...i) => {
      et();
      const l = En(n), c = He(t, n, e, i);
      return l(), tt(), c;
    });
    return r ? s.unshift(o) : s.push(o), o;
  }
}
const gt = (e) => (t, n = Re) => {
  (!_n || e === "sp") && mn(e, (...r) => t(...r), n);
}, xc = gt("bm"), Ac = gt("m"), Tc = gt(
  "bu"
), Pc = gt("u"), Cc = gt(
  "bum"
), vc = gt("um"), Dc = gt(
  "sp"
), Nc = gt("rtg"), Fc = gt("rtc");
function Lc(e, t = Re) {
  mn("ec", e, t);
}
const Ic = /* @__PURE__ */ Symbol.for("v-ndc");
function jc(e, t, n, r) {
  let s;
  const o = n, i = B(e);
  if (i || ie(e)) {
    const l = i && /* @__PURE__ */ ut(e);
    let c = !1, d = !1;
    l && (c = !/* @__PURE__ */ De(e), d = /* @__PURE__ */ Be(e), e = er(e)), s = new Array(e.length);
    for (let u = 0, p = e.length; u < p; u++)
      s[u] = t(
        c ? d ? St(Ne(e[u])) : Ne(e[u]) : e[u],
        u,
        void 0,
        o
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let l = 0; l < e; l++)
        s[l] = t(l + 1, l, void 0, o);
    }
  else if (Z(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (l, c) => t(l, c, void 0, o)
      );
    else {
      const l = Object.keys(e);
      s = new Array(l.length);
      for (let c = 0, d = l.length; c < d; c++) {
        const u = l[c];
        s[c] = t(e[u], u, c, o);
      }
    }
  else
    s = [];
  return s;
}
const $r = (e) => e ? Mi(e) ? ms(e) : $r(e.parent) : null, un = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ me(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => $r(e.parent),
    $root: (e) => $r(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => yi(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      us(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = uc.bind(e.proxy)),
    $watch: (e) => _c.bind(e)
  })
), _r = (e, t) => e !== ne && !e.__isScriptSetup && K(e, t), Uc = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: o, accessCache: i, type: l, appContext: c } = e;
    if (t[0] !== "$") {
      const y = i[t];
      if (y !== void 0)
        switch (y) {
          case 1:
            return r[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (_r(r, t))
          return i[t] = 1, r[t];
        if (s !== ne && K(s, t))
          return i[t] = 2, s[t];
        if (K(o, t))
          return i[t] = 3, o[t];
        if (n !== ne && K(n, t))
          return i[t] = 4, n[t];
        kr && (i[t] = 0);
      }
    }
    const d = un[t];
    let u, p;
    if (d)
      return t === "$attrs" && be(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (u = l.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== ne && K(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      p = c.config.globalProperties, K(p, t)
    )
      return p[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: o } = e;
    return _r(s, t) ? (s[t] = n, !0) : r !== ne && K(r, t) ? (r[t] = n, !0) : K(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: o, type: i }
  }, l) {
    let c;
    return !!(n[l] || e !== ne && l[0] !== "$" && K(e, l) || _r(t, l) || K(o, l) || K(r, l) || K(un, l) || K(s.config.globalProperties, l) || (c = i.__cssModules) && c[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : K(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Us(e) {
  return B(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let kr = !0;
function Mc(e) {
  const t = yi(e), n = e.proxy, r = e.ctx;
  kr = !1, t.beforeCreate && Ms(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: o,
    methods: i,
    watch: l,
    provide: c,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: p,
    mounted: y,
    beforeUpdate: E,
    updated: P,
    activated: N,
    deactivated: j,
    beforeDestroy: M,
    beforeUnmount: C,
    destroyed: w,
    unmounted: m,
    render: $,
    renderTracked: F,
    renderTriggered: q,
    errorCaptured: H,
    serverPrefetch: J,
    // public API
    expose: le,
    inheritAttrs: Q,
    // assets
    components: oe,
    directives: pe,
    filters: mt
  } = t;
  if (d && Bc(d, r, null), i)
    for (const X in i) {
      const Y = i[X];
      k(Y) && (r[X] = Y.bind(n));
    }
  if (s) {
    const X = s.call(n, n);
    Z(X) && (e.data = /* @__PURE__ */ cs(X));
  }
  if (kr = !0, o)
    for (const X in o) {
      const Y = o[X], Te = k(Y) ? Y.bind(n, n) : k(Y.get) ? Y.get.bind(n, n) : Ze, ke = !k(Y) && k(Y.set) ? Y.set.bind(n) : Ze, qe = Ea({
        get: Te,
        set: ke
      });
      Object.defineProperty(r, X, {
        enumerable: !0,
        configurable: !0,
        get: () => qe.value,
        set: (xe) => qe.value = xe
      });
    }
  if (l)
    for (const X in l)
      mi(l[X], r, n, X);
  if (c) {
    const X = k(c) ? c.call(n) : c;
    Reflect.ownKeys(X).forEach((Y) => {
      mc(Y, X[Y]);
    });
  }
  u && Ms(u, e, "c");
  function ee(X, Y) {
    B(Y) ? Y.forEach((Te) => X(Te.bind(n))) : Y && X(Y.bind(n));
  }
  if (ee(xc, p), ee(Ac, y), ee(Tc, E), ee(Pc, P), ee(Oc, N), ee(Ec, j), ee(Lc, H), ee(Fc, F), ee(Nc, q), ee(Cc, C), ee(vc, m), ee(Dc, J), B(le))
    if (le.length) {
      const X = e.exposed || (e.exposed = {});
      le.forEach((Y) => {
        Object.defineProperty(X, Y, {
          get: () => n[Y],
          set: (Te) => n[Y] = Te,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  $ && e.render === Ze && (e.render = $), Q != null && (e.inheritAttrs = Q), oe && (e.components = oe), pe && (e.directives = pe), J && pi(e);
}
function Bc(e, t, n = Ze) {
  B(e) && (e = qr(e));
  for (const r in e) {
    const s = e[r];
    let o;
    Z(s) ? "default" in s ? o = Nn(
      s.from || r,
      s.default,
      !0
    ) : o = Nn(s.from || r) : o = Nn(s), /* @__PURE__ */ _e(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (i) => o.value = i
    }) : t[r] = o;
  }
}
function Ms(e, t, n) {
  He(
    B(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function mi(e, t, n, r) {
  let s = r.includes(".") ? di(n, r) : () => n[r];
  if (ie(e)) {
    const o = t[e];
    k(o) && yr(s, o);
  } else if (k(e))
    yr(s, e.bind(n));
  else if (Z(e))
    if (B(e))
      e.forEach((o) => mi(o, t, n, r));
    else {
      const o = k(e.handler) ? e.handler.bind(n) : t[e.handler];
      k(o) && yr(s, o, e);
    }
}
function yi(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: s,
    optionsCache: o,
    config: { optionMergeStrategies: i }
  } = e.appContext, l = o.get(t);
  let c;
  return l ? c = l : !s.length && !n && !r ? c = t : (c = {}, s.length && s.forEach(
    (d) => Vn(c, d, i, !0)
  ), Vn(c, t, i)), Z(t) && o.set(t, c), c;
}
function Vn(e, t, n, r = !1) {
  const { mixins: s, extends: o } = t;
  o && Vn(e, o, n, !0), s && s.forEach(
    (i) => Vn(e, i, n, !0)
  );
  for (const i in t)
    if (!(r && i === "expose")) {
      const l = Hc[i] || n && n[i];
      e[i] = l ? l(e[i], t[i]) : t[i];
    }
  return e;
}
const Hc = {
  data: Bs,
  props: Hs,
  emits: Hs,
  // objects
  methods: nn,
  computed: nn,
  // lifecycle
  beforeCreate: we,
  created: we,
  beforeMount: we,
  mounted: we,
  beforeUpdate: we,
  updated: we,
  beforeDestroy: we,
  beforeUnmount: we,
  destroyed: we,
  unmounted: we,
  activated: we,
  deactivated: we,
  errorCaptured: we,
  serverPrefetch: we,
  // assets
  components: nn,
  directives: nn,
  // watch
  watch: kc,
  // provide / inject
  provide: Bs,
  inject: $c
};
function Bs(e, t) {
  return t ? e ? function() {
    return me(
      k(e) ? e.call(this, this) : e,
      k(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $c(e, t) {
  return nn(qr(e), qr(t));
}
function qr(e) {
  if (B(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function we(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function nn(e, t) {
  return e ? me(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Hs(e, t) {
  return e ? B(e) && B(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : me(
    /* @__PURE__ */ Object.create(null),
    Us(e),
    Us(t ?? {})
  ) : t;
}
function kc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = me(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = we(e[r], t[r]);
  return n;
}
function bi() {
  return {
    app: null,
    config: {
      isNativeTag: No,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let qc = 0;
function Vc(e, t) {
  return function(r, s = null) {
    k(r) || (r = me({}, r)), s != null && !Z(s) && (s = null);
    const o = bi(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let c = !1;
    const d = o.app = {
      _uid: qc++,
      _component: r,
      _props: s,
      _container: null,
      _context: o,
      _instance: null,
      version: Ra,
      get config() {
        return o.config;
      },
      set config(u) {
      },
      use(u, ...p) {
        return i.has(u) || (u && k(u.install) ? (i.add(u), u.install(d, ...p)) : k(u) && (i.add(u), u(d, ...p))), d;
      },
      mixin(u) {
        return o.mixins.includes(u) || o.mixins.push(u), d;
      },
      component(u, p) {
        return p ? (o.components[u] = p, d) : o.components[u];
      },
      directive(u, p) {
        return p ? (o.directives[u] = p, d) : o.directives[u];
      },
      mount(u, p, y) {
        if (!c) {
          const E = d._ceVNode || dt(r, s);
          return E.appContext = o, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(E, u, y), c = !0, d._container = u, u.__vue_app__ = d, ms(E.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        c && (He(
          l,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, p) {
        return o.provides[u] = p, d;
      },
      runWithContext(u) {
        const p = qt;
        qt = d;
        try {
          return u();
        } finally {
          qt = p;
        }
      }
    };
    return d;
  };
}
let qt = null;
const Wc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ue(t)}Modifiers`] || e[`${jt(t)}Modifiers`];
function Kc(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || ne;
  let s = n;
  const o = t.startsWith("update:"), i = o && Wc(r, t.slice(7));
  i && (i.trim && (s = n.map((u) => ie(u) ? u.trim() : u)), i.number && (s = s.map(Tl)));
  let l, c = r[l = ar(t)] || // also try camelCase event handler (#2249)
  r[l = ar(Ue(t))];
  !c && o && (c = r[l = ar(jt(t))]), c && He(
    c,
    e,
    6,
    s
  );
  const d = r[l + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, He(
      d,
      e,
      6,
      s
    );
  }
}
const zc = /* @__PURE__ */ new WeakMap();
function _i(e, t, n = !1) {
  const r = n ? zc : t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const o = e.emits;
  let i = {}, l = !1;
  if (!k(e)) {
    const c = (d) => {
      const u = _i(d, t, !0);
      u && (l = !0, me(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c);
  }
  return !o && !l ? (Z(e) && r.set(e, null), null) : (B(o) ? o.forEach((c) => i[c] = null) : me(i, o), Z(e) && r.set(e, i), i);
}
function rr(e, t) {
  return !e || !Xn(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), K(e, t[0].toLowerCase() + t.slice(1)) || K(e, jt(t)) || K(e, t));
}
function $s(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [o],
    slots: i,
    attrs: l,
    emit: c,
    render: d,
    renderCache: u,
    props: p,
    data: y,
    setupState: E,
    ctx: P,
    inheritAttrs: N
  } = e, j = kn(e);
  let M, C;
  try {
    if (n.shapeFlag & 4) {
      const m = s || r, $ = m;
      M = Xe(
        d.call(
          $,
          m,
          u,
          p,
          E,
          y,
          P
        )
      ), C = l;
    } else {
      const m = t;
      M = Xe(
        m.length > 1 ? m(
          p,
          { attrs: l, slots: i, emit: c }
        ) : m(
          p,
          null
        )
      ), C = t.props ? l : Jc(l);
    }
  } catch (m) {
    Dt.length = 0, tr(m, e, 1), M = dt($e);
  }
  let w = M;
  if (C && N !== !1) {
    const m = Object.keys(C), { shapeFlag: $ } = w;
    m.length && $ & 7 && (o && m.some(Gn) && (C = Xc(
      C,
      o
    )), w = Wt(w, C, !1, !0));
  }
  if (n.dirs && (w = Wt(w, null, !1, !0), w.dirs = w.dirs ? w.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const m = nr(w.type) && hi(w) || w;
    cn(m, n.transition);
  }
  return M = w, kn(j), M;
}
function wi(e, t = !0) {
  let n;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (gs(s)) {
      if (s.type !== $e || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const Jc = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Xn(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Xc = (e, t) => {
  const n = {};
  for (const r in e)
    (!Gn(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function Gc(e, t, n) {
  const { props: r, children: s, component: o } = e, { props: i, children: l, patchFlag: c } = t, d = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return r ? ks(r, i, d) : !!i;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        const y = u[p];
        if (Si(i, r, y) && !rr(d, y))
          return !0;
      }
    }
  } else
    return (s || l) && (!l || !l.$stable) ? !0 : r === i ? !1 : r ? i ? ks(r, i, d) : !0 : !!i;
  return !1;
}
function ks(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    if (!K(e, o) || Si(t, e, o) && !rr(n, o))
      return !0;
  }
  return !1;
}
function Si(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && Z(r) && Z(s) ? !Qn(r, s) : r !== s;
}
function Yc({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const Oi = {}, Ei = () => Object.create(Oi), Ri = (e) => Object.getPrototypeOf(e) === Oi;
function Zc(e, t, n, r = !1) {
  const s = {}, o = Ei();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), xi(e, t, s, o);
  for (const i in e.propsOptions[0])
    i in s || (s[i] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ ec(s) : e.type.props ? e.props = s : e.props = o, e.attrs = o;
}
function Qc(e, t, n, r) {
  const {
    props: s,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, l = /* @__PURE__ */ z(s), [c] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let p = 0; p < u.length; p++) {
        let y = u[p];
        if (rr(e.emitsOptions, y))
          continue;
        const E = t[y];
        if (c)
          if (K(o, y))
            E !== o[y] && (o[y] = E, d = !0);
          else {
            const P = Ue(y);
            s[P] = Vr(
              c,
              l,
              P,
              E,
              e,
              !1
            );
          }
        else
          E !== o[y] && (o[y] = E, d = !0);
      }
    }
  } else {
    xi(e, t, s, o) && (d = !0);
    let u;
    for (const p in l)
      (!t || // for camelCase
      !K(t, p) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = jt(p)) === p || !K(t, u))) && (c ? n && // for camelCase
      (n[p] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[p] = Vr(
        c,
        l,
        p,
        void 0,
        e,
        !0
      )) : delete s[p]);
    if (o !== l)
      for (const p in o)
        (!t || !K(t, p)) && (delete o[p], d = !0);
  }
  d && ft(e.attrs, "set", "");
}
function xi(e, t, n, r) {
  const [s, o] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let c in t) {
      if (sn(c))
        continue;
      const d = t[c];
      let u;
      s && K(s, u = Ue(c)) ? !o || !o.includes(u) ? n[u] = d : (l || (l = {}))[u] = d : rr(e.emitsOptions, c) || (!(c in r) || d !== r[c]) && (r[c] = d, i = !0);
    }
  if (o) {
    const c = /* @__PURE__ */ z(n), d = l || ne;
    for (let u = 0; u < o.length; u++) {
      const p = o[u];
      n[p] = Vr(
        s,
        c,
        p,
        d[p],
        e,
        !K(d, p)
      );
    }
  }
  return i;
}
function Vr(e, t, n, r, s, o) {
  const i = e[n];
  if (i != null) {
    const l = K(i, "default");
    if (l && r === void 0) {
      const c = i.default;
      if (i.type !== Function && !i.skipFactory && k(c)) {
        const { propsDefaults: d } = s;
        if (n in d)
          r = d[n];
        else {
          const u = En(s);
          r = d[n] = c.call(
            null,
            t
          ), u();
        }
      } else
        r = c;
      s.ce && s.ce._setProp(n, r);
    }
    i[
      0
      /* shouldCast */
    ] && (o && !l ? r = !1 : i[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === jt(n)) && (r = !0));
  }
  return r;
}
const ea = /* @__PURE__ */ new WeakMap();
function Ai(e, t, n = !1) {
  const r = n ? ea : t.propsCache, s = r.get(e);
  if (s)
    return s;
  const o = e.props, i = {}, l = [];
  let c = !1;
  if (!k(e)) {
    const u = (p) => {
      c = !0;
      const [y, E] = Ai(p, t, !0);
      me(i, y), E && l.push(...E);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !c)
    return Z(e) && r.set(e, Pt), Pt;
  if (B(o))
    for (let u = 0; u < o.length; u++) {
      const p = Ue(o[u]);
      qs(p) && (i[p] = ne);
    }
  else if (o)
    for (const u in o) {
      const p = Ue(u);
      if (qs(p)) {
        const y = o[u], E = i[p] = B(y) || k(y) ? { type: y } : me({}, y), P = E.type;
        let N = !1, j = !0;
        if (B(P))
          for (let M = 0; M < P.length; ++M) {
            const C = P[M], w = k(C) && C.name;
            if (w === "Boolean") {
              N = !0;
              break;
            } else w === "String" && (j = !1);
          }
        else
          N = k(P) && P.name === "Boolean";
        E[
          0
          /* shouldCast */
        ] = N, E[
          1
          /* shouldCastTrue */
        ] = j, (N || K(E, "default")) && l.push(p);
      }
    }
  const d = [i, l];
  return Z(e) && r.set(e, d), d;
}
function qs(e) {
  return e[0] !== "$" && !sn(e);
}
const hs = (e) => e === "_" || e === "_ctx" || e === "$stable", ps = (e) => B(e) ? e.map(Xe) : [Xe(e)], ta = (e, t, n) => {
  if (t._n)
    return t;
  const r = gc((...s) => ps(t(...s)), n);
  return r._c = !1, r;
}, Ti = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (hs(s)) continue;
    const o = e[s];
    if (k(o))
      t[s] = ta(s, o, r);
    else if (o != null) {
      const i = ps(o);
      t[s] = () => i;
    }
  }
}, Pi = (e, t) => {
  const n = ps(t);
  e.slots.default = () => n;
}, Ci = (e, t, n) => {
  for (const r in t)
    (n || !hs(r)) && (e[r] = t[r]);
}, na = (e, t, n) => {
  const r = e.slots = Ei();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Ci(r, t, n), n && Uo(r, "_", s, !0)) : Ti(t, r);
  } else t && Pi(e, t);
}, ra = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let o = !0, i = ne;
  if (r.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? o = !1 : Ci(s, t, n) : (o = !t.$stable, Ti(t, s)), i = t;
  } else t && (Pi(e, t), i = { default: 1 });
  if (o)
    for (const l in s)
      !hs(l) && i[l] == null && delete s[l];
}, Se = aa;
function sa(e) {
  return oa(e);
}
function oa(e, t) {
  const n = Zn();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: o,
    createElement: i,
    createText: l,
    createComment: c,
    setText: d,
    setElementText: u,
    parentNode: p,
    nextSibling: y,
    setScopeId: E = Ze,
    insertStaticContent: P
  } = e, N = (a, h, g, O = null, _ = null, S = null, v = void 0, R = null, x = !!h.dynamicChildren) => {
    if (a === h)
      return;
    a && !Yt(a, h) && (O = Ve(a), xe(a, _, S, !0), a = null), h.patchFlag === -2 && (x = !1, h.dynamicChildren = null), h.dynamicChildren && a && a.dynamicChildren && a.dynamicChildren.hasOnce && (h.dynamicChildren === Pt && (h.dynamicChildren = []), h.dynamicChildren.hasOnce = !0);
    const { type: b, ref: I, shapeFlag: D } = h;
    switch (b) {
      case sr:
        j(a, h, g, O);
        break;
      case $e:
        M(a, h, g, O);
        break;
      case Sr:
        a == null && C(h, g, O, v);
        break;
      case Fe:
        oe(
          a,
          h,
          g,
          O,
          _,
          S,
          v,
          R,
          x
        );
        break;
      default:
        D & 1 ? $(
          a,
          h,
          g,
          O,
          _,
          S,
          v,
          R,
          x
        ) : D & 6 ? pe(
          a,
          h,
          g,
          O,
          _,
          S,
          v,
          R,
          x
        ) : (D & 64 || D & 128) && b.process(
          a,
          h,
          g,
          O,
          _,
          S,
          v,
          R,
          x,
          rt
        );
    }
    I != null && _ ? an(I, a && a.ref, S, h || a, !h) : I == null && a && a.ref != null && an(a.ref, null, S, a, !0);
  }, j = (a, h, g, O) => {
    if (a == null)
      r(
        h.el = l(h.children),
        g,
        O
      );
    else {
      const _ = h.el = a.el;
      h.children !== a.children && d(_, h.children);
    }
  }, M = (a, h, g, O) => {
    a == null ? r(
      h.el = c(h.children || ""),
      g,
      O
    ) : h.el = a.el;
  }, C = (a, h, g, O) => {
    [a.el, a.anchor] = P(
      a.children,
      h,
      g,
      O,
      a.el,
      a.anchor
    );
  }, w = ({ el: a, anchor: h }, g, O) => {
    let _;
    for (; a && a !== h; )
      _ = y(a), r(a, g, O), a = _;
    r(h, g, O);
  }, m = ({ el: a, anchor: h }) => {
    let g;
    for (; a && a !== h; )
      g = y(a), s(a), a = g;
    s(h);
  }, $ = (a, h, g, O, _, S, v, R, x) => {
    if (h.type === "svg" ? v = "svg" : h.type === "math" && (v = "mathml"), a == null)
      F(
        h,
        g,
        O,
        _,
        S,
        v,
        R,
        x
      );
    else {
      const b = a.el && a.el._isVueCE ? a.el : null;
      try {
        b && b._beginPatch(), J(
          a,
          h,
          _,
          S,
          v,
          R,
          x
        );
      } finally {
        b && b._endPatch();
      }
    }
  }, F = (a, h, g, O, _, S, v, R) => {
    let x, b;
    const { props: I, shapeFlag: D, transition: L, dirs: T } = a;
    if (x = a.el = i(
      a.type,
      S,
      I && I.is,
      I
    ), D & 8 ? u(x, a.children) : D & 16 && H(
      a.children,
      x,
      null,
      O,
      _,
      wr(a, S),
      v,
      R
    ), T && Et(a, null, O, "created"), q(x, a, a.scopeId, v, O), I) {
      for (const W in I)
        W !== "value" && !sn(W) && o(x, W, null, I[W], S, O);
      "value" in I && o(x, "value", null, I.value, S), (b = I.onVnodeBeforeMount) && ze(b, O, a);
    }
    T && Et(a, null, O, "beforeMount");
    const U = ia(_, L);
    U ? L.beforeEnter(x) : L && !L.persisted && (x[ca] = !0), r(x, h, g), ((b = I && I.onVnodeMounted) || U || T) && Se(() => {
      try {
        b && ze(b, O, a), U && L.enter(x), T && Et(a, null, O, "mounted");
      } finally {
      }
    }, _);
  }, q = (a, h, g, O, _) => {
    if (g && E(a, g), O)
      for (let S = 0; S < O.length; S++)
        E(a, O[S]);
    if (_) {
      let S = _.subTree;
      if (h === S || Ni(S.type) && (S.ssContent === h || S.ssFallback === h)) {
        const v = _.vnode;
        q(
          a,
          v,
          v.scopeId,
          v.slotScopeIds,
          _.parent
        );
      }
    }
  }, H = (a, h, g, O, _, S, v, R, x = 0) => {
    for (let b = x; b < a.length; b++) {
      const I = a[b] = R ? at(a[b]) : Xe(a[b]);
      N(
        null,
        I,
        h,
        g,
        O,
        _,
        S,
        v,
        R
      );
    }
  }, J = (a, h, g, O, _, S, v) => {
    const R = h.el = a.el;
    let { patchFlag: x, dynamicChildren: b, dirs: I } = h;
    x |= a.patchFlag & 16;
    const D = a.props || ne, L = h.props || ne;
    let T;
    if (g && Rt(g, !1), (T = L.onVnodeBeforeUpdate) && ze(T, g, h, a), I && Et(h, a, g, "beforeUpdate"), g && Rt(g, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    b && (!a.dynamicChildren || a.dynamicChildren.length !== b.length) && (x = 0, v = !1, b = null), (D.innerHTML && L.innerHTML == null || D.textContent && L.textContent == null) && u(R, ""), b ? le(
      a.dynamicChildren,
      b,
      R,
      g,
      O,
      wr(h, _),
      S
    ) : v || Y(
      a,
      h,
      R,
      null,
      g,
      O,
      wr(h, _),
      S,
      !1
    ), x > 0) {
      if (x & 16)
        Q(R, D, L, g, _);
      else if (x & 2 && D.class !== L.class && o(R, "class", null, L.class, _), x & 4 && o(R, "style", D.style, L.style, _), x & 8) {
        const U = h.dynamicProps;
        for (let W = 0; W < U.length; W++) {
          const V = U[W], se = D[V], de = L[V];
          (de !== se || V === "value") && o(R, V, se, de, _, g);
        }
      }
      x & 1 && a.children !== h.children && u(R, h.children);
    } else !v && b == null && Q(R, D, L, g, _);
    ((T = L.onVnodeUpdated) || I) && Se(() => {
      T && ze(T, g, h, a), I && Et(h, a, g, "updated");
    }, O);
  }, le = (a, h, g, O, _, S, v) => {
    for (let R = 0; R < h.length; R++) {
      const x = a[R], b = h[R], I = x.el || dn(x), D = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        I && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (x.type === Fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Yt(x, b) || // - In the case of a component, it could contain anything.
        x.shapeFlag & 198) ? p(I) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          g
        )
      );
      N(
        x,
        b,
        D,
        null,
        O,
        _,
        S,
        v,
        !0
      );
    }
  }, Q = (a, h, g, O, _) => {
    if (h !== g) {
      if (h !== ne)
        for (const S in h)
          !sn(S) && !(S in g) && o(
            a,
            S,
            h[S],
            null,
            _,
            O
          );
      for (const S in g) {
        if (sn(S)) continue;
        const v = g[S], R = h[S];
        v !== R && S !== "value" && o(a, S, R, v, _, O);
      }
      "value" in g && o(a, "value", h.value, g.value, _);
    }
  }, oe = (a, h, g, O, _, S, v, R, x) => {
    const b = h.el = a ? a.el : l(""), I = h.anchor = a ? a.anchor : l("");
    let { patchFlag: D, dynamicChildren: L, slotScopeIds: T } = h;
    T && (R = R ? R.concat(T) : T), a == null ? (r(b, g, O), r(I, g, O), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      g,
      I,
      _,
      S,
      v,
      R,
      x
    )) : D > 0 && D & 64 && L && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    a.dynamicChildren && a.dynamicChildren.length === L.length ? (le(
      a.dynamicChildren,
      L,
      g,
      _,
      S,
      v,
      R
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || _ && h === _.subTree) && vi(
      a,
      h,
      !0
      /* shallow */
    )) : Y(
      a,
      h,
      g,
      I,
      _,
      S,
      v,
      R,
      x
    );
  }, pe = (a, h, g, O, _, S, v, R, x) => {
    h.slotScopeIds = R, a == null ? h.shapeFlag & 512 ? _.ctx.activate(
      h,
      g,
      O,
      v,
      x
    ) : mt(
      h,
      g,
      O,
      _,
      S,
      v,
      x
    ) : Ut(a, h, x);
  }, mt = (a, h, g, O, _, S, v) => {
    const R = a.component = ma(
      a,
      O,
      _
    );
    if (ds(a) && (R.ctx.renderer = rt), ba(R, !1, v), R.asyncDep) {
      if (_ && _.registerDep(
        R,
        ee,
        v,
        S
      ), !a.el) {
        const x = R.subTree = dt($e);
        M(null, x, h, g), a.placeholder = x.el;
      }
    } else
      ee(
        R,
        a,
        h,
        g,
        _,
        S,
        v
      );
  }, Ut = (a, h, g) => {
    const O = h.component = a.component;
    if (Gc(a, h, g))
      if (O.asyncDep && !O.asyncResolved) {
        h.el = a.el, h.placeholder = a.placeholder, X(O, h, g);
        return;
      } else
        O.next = h, O.update();
    else
      h.el = a.el, h.placeholder = a.placeholder, O.vnode = h;
  }, ee = (a, h, g, O, _, S, v) => {
    const R = () => {
      if (a.isMounted) {
        let { next: D, bu: L, u: T, parent: U, vnode: W } = a;
        {
          const We = Di(a);
          if (We) {
            D && (D.el = W.el, X(a, D, v)), We.asyncDep.then(() => {
              const st = () => {
                a.job.flags & 8 || (_ && _.pendingBranch ? Se(st, _) : b());
              };
              st.flags = 48, Se(st, _);
            });
            return;
          }
        }
        let V = D, se;
        Rt(a, !1), D ? (D.el = W.el, X(a, D, v)) : D = W, L && fr(L), (se = D.props && D.props.onVnodeBeforeUpdate) && ze(se, U, D, W), Rt(a, !0);
        const de = $s(a), ye = a.subTree;
        a.subTree = de, N(
          ye,
          de,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          p(
            ye.el || dn(ye)
          ),
          // anchor may have changed if it's in a fragment
          Ve(ye),
          a,
          _,
          S
        ), D.el = de.el, V === null && Yc(a, de.el), T && Se(T, _), (se = D.props && D.props.onVnodeUpdated) && Se(
          () => ze(se, U, D, W),
          _
        );
      } else {
        let D;
        const { el: L, props: T } = h, { bm: U, m: W, parent: V, root: se, type: de } = a, ye = fn(h);
        Rt(a, !1), U && fr(U), !ye && (D = T && T.onVnodeBeforeMount) && ze(D, V, h), Rt(a, !0);
        {
          se.ce && se.ce._hasShadowRoot() && se.ce._injectChildStyle(
            de,
            a.parent ? a.parent.type : void 0
          );
          const We = a.subTree = $s(a);
          N(
            null,
            We,
            g,
            O,
            a,
            _,
            S
          ), h.el = We.el;
        }
        if (W && Se(W, _), !ye && (D = T && T.onVnodeMounted)) {
          const We = h;
          Se(
            () => ze(D, V, We),
            _
          );
        }
        (h.shapeFlag & 256 || V && fn(V.vnode) && V.vnode.shapeFlag & 256) && a.a && Se(a.a, _), a.isMounted = !0, h = g = O = null;
      }
    };
    a.scope.on();
    const x = a.effect = new qo(R);
    a.scope.off();
    const b = a.update = x.run.bind(x), I = a.job = x.runIfDirty.bind(x);
    I.i = a, I.id = a.uid, x.scheduler = () => us(I), Rt(a, !0), b();
  }, X = (a, h, g) => {
    h.component = a;
    const O = a.vnode.props;
    a.vnode = h, a.next = null, Qc(a, h.props, O, g), ra(a, h.children, g), et(), li(a), tt();
  }, Y = (a, h, g, O, _, S, v, R, x = !1) => {
    const b = a && a.children, I = a ? a.shapeFlag : 0, D = h.children, { patchFlag: L, shapeFlag: T } = h;
    if (L > 0) {
      if (L & 128) {
        ke(
          b,
          D,
          g,
          O,
          _,
          S,
          v,
          R,
          x
        );
        return;
      } else if (L & 256) {
        Te(
          b,
          D,
          g,
          O,
          _,
          S,
          v,
          R,
          x
        );
        return;
      }
    }
    T & 8 ? (I & 16 && Pe(b, _, S), D !== b && u(g, D)) : I & 16 ? T & 16 ? ke(
      b,
      D,
      g,
      O,
      _,
      S,
      v,
      R,
      x
    ) : Pe(b, _, S, !0) : (I & 8 && u(g, ""), T & 16 && H(
      D,
      g,
      O,
      _,
      S,
      v,
      R,
      x
    ));
  }, Te = (a, h, g, O, _, S, v, R, x) => {
    a = a || Pt, h = h || Pt;
    const b = a.length, I = h.length, D = Math.min(b, I);
    let L;
    for (L = 0; L < D; L++) {
      const T = h[L] = x ? at(h[L]) : Xe(h[L]);
      N(
        a[L],
        T,
        g,
        null,
        _,
        S,
        v,
        R,
        x
      );
    }
    b > I ? Pe(
      a,
      _,
      S,
      !0,
      !1,
      D
    ) : H(
      h,
      g,
      O,
      _,
      S,
      v,
      R,
      x,
      D
    );
  }, ke = (a, h, g, O, _, S, v, R, x) => {
    let b = 0;
    const I = h.length;
    let D = a.length - 1, L = I - 1;
    for (; b <= D && b <= L; ) {
      const T = a[b], U = h[b] = x ? at(h[b]) : Xe(h[b]);
      if (Yt(T, U))
        N(
          T,
          U,
          g,
          null,
          _,
          S,
          v,
          R,
          x
        );
      else
        break;
      b++;
    }
    for (; b <= D && b <= L; ) {
      const T = a[D], U = h[L] = x ? at(h[L]) : Xe(h[L]);
      if (Yt(T, U))
        N(
          T,
          U,
          g,
          null,
          _,
          S,
          v,
          R,
          x
        );
      else
        break;
      D--, L--;
    }
    if (b > D) {
      if (b <= L) {
        const T = L + 1, U = T < I ? h[T].el : O;
        for (; b <= L; )
          N(
            null,
            h[b] = x ? at(h[b]) : Xe(h[b]),
            g,
            U,
            _,
            S,
            v,
            R,
            x
          ), b++;
      }
    } else if (b > L)
      for (; b <= D; )
        xe(a[b], _, S, !0), b++;
    else {
      const T = b, U = b, W = /* @__PURE__ */ new Map();
      for (b = U; b <= L; b++) {
        const Ce = h[b] = x ? at(h[b]) : Xe(h[b]);
        Ce.key != null && W.set(Ce.key, b);
      }
      let V, se = 0;
      const de = L - U + 1;
      let ye = !1, We = 0;
      const st = new Array(de);
      for (b = 0; b < de; b++) st[b] = 0;
      for (b = T; b <= D; b++) {
        const Ce = a[b];
        if (se >= de) {
          xe(Ce, _, S, !0);
          continue;
        }
        let Ke;
        if (Ce.key != null)
          Ke = W.get(Ce.key);
        else
          for (V = U; V <= L; V++)
            if (st[V - U] === 0 && Yt(Ce, h[V])) {
              Ke = V;
              break;
            }
        Ke === void 0 ? xe(Ce, _, S, !0) : (st[Ke - U] = b + 1, Ke >= We ? We = Ke : ye = !0, N(
          Ce,
          h[Ke],
          g,
          null,
          _,
          S,
          v,
          R,
          x
        ), se++);
      }
      const Rs = ye ? la(st) : Pt;
      for (V = Rs.length - 1, b = de - 1; b >= 0; b--) {
        const Ce = U + b, Ke = h[Ce], xs = h[Ce + 1], As = Ce + 1 < I ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          xs.el || dn(xs)
        ) : O;
        st[b] === 0 ? N(
          null,
          Ke,
          g,
          As,
          _,
          S,
          v,
          R,
          x
        ) : ye && (V < 0 || b !== Rs[V] ? qe(Ke, g, As, 2) : V--);
      }
    }
  }, qe = (a, h, g, O, _ = null) => {
    const { el: S, type: v, transition: R, children: x, shapeFlag: b } = a;
    if (b & 6) {
      qe(a.component.subTree, h, g, O);
      return;
    }
    if (b & 128) {
      a.suspense.move(h, g, O);
      return;
    }
    if (b & 64) {
      v.move(a, h, g, rt);
      return;
    }
    if (v === Fe) {
      r(S, h, g);
      for (let D = 0; D < x.length; D++)
        qe(x[D], h, g, O);
      r(a.anchor, h, g);
      return;
    }
    if (v === Sr) {
      w(a, h, g);
      return;
    }
    if (O !== 2 && b & 1 && R)
      if (O === 0)
        R.persisted && !S[br] ? r(S, h, g) : (R.beforeEnter(S), r(S, h, g), Se(() => R.enter(S), _));
      else {
        const { leave: D, delayLeave: L, afterLeave: T } = R, U = () => {
          a.ctx.isUnmounted ? s(S) : r(S, h, g);
        }, W = () => {
          const V = S._isLeaving || !!S[br];
          S._isLeaving && S[br](
            !0
            /* cancelled */
          ), R.persisted && !V ? U() : D(S, () => {
            U(), T && T();
          });
        };
        L ? L(S, U, W) : W();
      }
    else
      r(S, h, g);
  }, xe = (a, h, g, O = !1, _ = !1) => {
    const {
      type: S,
      props: v,
      ref: R,
      children: x,
      dynamicChildren: b,
      shapeFlag: I,
      patchFlag: D,
      dirs: L,
      cacheIndex: T,
      memo: U
    } = a;
    if ((D === -2 || b && b.hasOnce) && (_ = !1), R != null && (et(), an(R, null, g, a, !0), tt()), T != null && (!a.ctx || a.ctx === h) && (h.renderCache[T] = void 0), I & 256 && h.ctx.deactivate(a))
      return;
    const W = I & 1 && L, V = !fn(a);
    let se;
    if (V && (se = v && v.onVnodeBeforeUnmount) && ze(se, h, a), I & 6)
      nt(a.component, g, O);
    else {
      if (I & 128) {
        a.suspense.unmount(g, O);
        return;
      }
      W && Et(a, null, h, "beforeUnmount"), I & 64 ? a.type.remove(
        a,
        h,
        g,
        rt,
        O
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (S !== Fe || D > 0 && D & 64) ? Pe(
        b,
        h,
        g,
        !1,
        !0
      ) : (S === Fe && D & 384 || !_ && I & 16) && Pe(x, h, g), O && Ie(a);
    }
    const de = U != null && T == null;
    (V && (se = v && v.onVnodeUnmounted) || W || de) && Se(() => {
      se && ze(se, h, a), W && Et(a, null, h, "unmounted"), de && (a.el = null);
    }, g);
  }, Ie = (a) => {
    const { type: h, el: g, anchor: O, transition: _ } = a, S = h === Fe;
    if (S && !_) {
      ae(g, O);
      return;
    }
    if (h === Sr) {
      m(a), _ && !_.persisted && _.afterLeave && _.afterLeave();
      return;
    }
    const v = S ? Hr(a) : a, R = () => {
      S ? p(g) && ae(g, O) : s(g), _ && !_.persisted && _.afterLeave && _.afterLeave();
    };
    if (v && v.shapeFlag & 1 && _ && !_.persisted) {
      const { leave: x, delayLeave: b } = _, I = v.el, D = () => x(I, R);
      b ? b(I, R, D) : D();
    } else
      R();
  }, ae = (a, h) => {
    let g;
    for (; a !== h; )
      g = y(a), s(a), a = g;
    s(h);
  }, nt = (a, h, g) => {
    const { bum: O, scope: _, job: S, subTree: v, um: R, m: x, a: b } = a;
    Vs(x), Vs(b), O && fr(O), _.stop(), S ? (S.flags |= 8, xe(v, a, h, g)) : v && (v.transition = a.vnode.transition, xe(v, a, h, g)), R && Se(R, h);
    const I = () => {
      a.isUnmounted = !0;
    };
    I.flags = 16, Se(I, h);
  }, Pe = (a, h, g, O = !1, _ = !1, S = 0) => {
    for (let v = S; v < a.length; v++)
      xe(a[v], h, g, O, _);
  }, Ve = (a) => {
    if (a.shapeFlag & 6)
      return Ve(a.component.subTree);
    if (a.shapeFlag & 128)
      return a.suspense.next();
    const h = y(a.anchor || a.el), g = h && h[wc];
    return g ? y(g) : h;
  }, Mt = (a, h, g) => {
    const O = a && h._vnode ? void 0 : a && a.component ? a.component.uid : ga();
    pc(() => {
      a == null ? h._vnode && xe(h._vnode, null, null, !0) : N(
        h._vnode || null,
        a,
        h,
        null,
        null,
        null,
        g
      ), h._vnode = a;
    }, O);
  }, rt = {
    p: N,
    um: xe,
    m: qe,
    r: Ie,
    mt,
    mc: H,
    pc: Y,
    pbc: le,
    n: Ve,
    o: e
  };
  return {
    render: Mt,
    hydrate: void 0,
    createApp: Vc(Mt)
  };
}
function wr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Rt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ia(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function vi(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (B(r) && B(s))
    for (let o = 0; o < r.length; o++) {
      const i = r[o];
      let l = s[o];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = s[o] = at(s[o]), l.el = i.el), !n && l.patchFlag !== -2 && vi(i, l)), l.type === sr && (l.patchFlag === -1 && (l = s[o] = at(l)), l.el = i.el), l.type === $e && !l.el && (l.el = i.el);
    }
}
function la(e) {
  const t = e.slice(), n = [0];
  let r, s, o, i, l;
  const c = e.length;
  for (r = 0; r < c; r++) {
    const d = e[r];
    if (d !== 0) {
      if (s = n[n.length - 1], e[s] < d) {
        t[r] = s, n.push(r);
        continue;
      }
      for (o = 0, i = n.length - 1; o < i; )
        l = o + i >> 1, e[n[l]] < d ? o = l + 1 : i = l;
      d < e[n[o]] && (o > 0 && (t[r] = n[o - 1]), n[o] = r);
    }
  }
  for (o = n.length, i = n[o - 1]; o-- > 0; )
    n[o] = i, i = t[i];
  return n;
}
function Di(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Di(t);
}
function Vs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function dn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return dn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? dn(n.activeBranch) : null;
}
const Ni = (e) => e.__isSuspense, ca = /* @__PURE__ */ Symbol("_deferredEnter");
function aa(e, t) {
  t && t.pendingBranch ? B(e) ? t.effects.push(...e) : t.effects.push(e) : hc(e);
}
const Fe = /* @__PURE__ */ Symbol.for("v-fgt"), sr = /* @__PURE__ */ Symbol.for("v-txt"), $e = /* @__PURE__ */ Symbol.for("v-cmt"), Sr = /* @__PURE__ */ Symbol.for("v-stc"), Dt = [];
let ve = null;
function yt(e = !1) {
  Dt.push(ve = e ? null : []);
}
function Fi() {
  Dt.pop(), ve = Dt[Dt.length - 1] || null;
}
let yn = 1;
function Ws(e, t = !1) {
  yn += e, e < 0 && ve && t && (ve.hasOnce = !0);
}
function Li(e) {
  return e.dynamicChildren = yn > 0 ? ve || Pt : null, Fi(), yn > 0 && ve && ve.push(e), e;
}
function xt(e, t, n, r, s, o) {
  return Li(
    Oe(
      e,
      t,
      n,
      r,
      s,
      o,
      !0
    )
  );
}
function fa(e, t, n, r, s) {
  return Li(
    dt(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function gs(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Yt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ii = ({ key: e }) => e ?? null, Fn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? ie(e) || /* @__PURE__ */ _e(e) || k(e) ? { i: Ye, r: e, k: t, f: !!n } : e : null);
function Oe(e, t = null, n = null, r = 0, s = null, o = e === Fe ? 0 : 1, i = !1, l = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ii(t),
    ref: t && Fn(t),
    scopeId: fi,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Ye
  };
  return l ? (Wn(c, n), o & 128 && e.normalize(c)) : n && (c.shapeFlag |= ie(n) ? 8 : 16), yn > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  ve && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && ve.push(c), c;
}
const dt = ua;
function ua(e, t = null, n = null, r = 0, s = null, o = !1) {
  if ((!e || e === Ic) && (e = $e), gs(e)) {
    const l = Wt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Wn(l, n), yn > 0 && !o && ve && (l.shapeFlag & 6 ? ve[ve.indexOf(e)] = l : ve.push(l)), l.patchFlag = -2, l;
  }
  if (Oa(e) && (e = e.__vccOpts), t) {
    t = da(t);
    let { class: l, style: c } = t;
    l && !ie(l) && (t.class = ns(l)), Z(c) && (/* @__PURE__ */ fs(c) && !B(c) && (c = me({}, c)), t.style = ts(c));
  }
  const i = ie(e) ? 1 : Ni(e) ? 128 : nr(e) ? 64 : Z(e) ? 4 : k(e) ? 2 : 0;
  return Oe(
    e,
    t,
    n,
    r,
    s,
    i,
    o,
    !0
  );
}
function da(e) {
  return e ? /* @__PURE__ */ fs(e) ? me({}, e) : Ri(e) ? me({}, e[Hi] || e) : e : null;
}
function Wt(e, t, n = !1, r = !1) {
  const { props: s, ref: o, patchFlag: i, children: l, transition: c } = e, d = t ? ha(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ii(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? B(o) ? o.concat(Fn(t)) : [o, Fn(t)] : Fn(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Fe ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Wt(e.ssContent),
    ssFallback: e.ssFallback && Wt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return c && r && cn(
    u,
    c.clone(u)
  ), u;
}
function ji(e = " ", t = 0) {
  return dt(sr, null, e, t);
}
function Or(e = "", t = !1) {
  return t ? (yt(), fa($e, null, e)) : dt($e, null, e);
}
function Xe(e) {
  return e == null || typeof e == "boolean" ? dt($e) : B(e) ? dt(
    Fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : gs(e) ? at(e) : dt(sr, null, String(e));
}
function at(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Wt(e);
}
function Wn(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (B(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), Wn(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Ri(t) ? t._ctx = Ye : s === 3 && Ye && (Ye.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (k(t)) {
    if (r & 65) {
      Wn(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ye }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [ji(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ha(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = ns([t.class, r.class]));
      else if (s === "style")
        t.style = ts([t.style, r.style]);
      else if (Xn(s)) {
        const o = t[s], i = r[s];
        i && o !== i && !(B(o) && o.includes(i)) ? t[s] = o ? [].concat(o, i) : i : i == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Gn(s) && (t[s] = i);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function ze(e, t, n, r = null) {
  He(e, t, 7, [
    n,
    r
  ]);
}
const pa = /* @__PURE__ */ bi();
let Ui = 0;
function ga() {
  return Ui;
}
function ma(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || pa, o = {
    uid: Ui++,
    vnode: e,
    type: r,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new $o(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Ai(r, s),
    emitsOptions: _i(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ne,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: ne,
    data: ne,
    props: ne,
    attrs: ne,
    slots: ne,
    refs: ne,
    setupState: ne,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Kc.bind(null, o), e.ce && e.ce(o), o;
}
let Re = null;
const ya = () => Re || Ye;
let Kn, bn;
{
  const e = Zn(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (o) => {
      s.length > 1 ? s.forEach((i) => i(o)) : s[0](o);
    };
  };
  Kn = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Re = n
  ), bn = t(
    "__VUE_SSR_SETTERS__",
    (n) => _n = n
  );
}
const En = (e) => {
  const t = Re;
  return Kn(e), e.scope.on(), () => {
    e.scope.off(), Kn(t);
  };
}, Ks = () => {
  Re && Re.scope.off(), Kn(null);
};
function Mi(e) {
  return e.vnode.shapeFlag & 4;
}
let _n = !1;
function ba(e, t = !1, n = !1) {
  t && bn(t);
  const { props: r, children: s } = e.vnode, o = Mi(e);
  Zc(e, r, o, t), na(e, s, n || t);
  const i = o ? _a(e, t) : void 0;
  return t && bn(!1), i;
}
function _a(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Uc);
  const { setup: r } = n;
  if (r) {
    et();
    const s = e.setupContext = r.length > 1 ? Sa(e) : null, o = En(e), i = On(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), l = Fo(i);
    if (tt(), o(), (l || e.sp) && !fn(e) && pi(e), l) {
      if (i.then(Ks, Ks), t)
        return i.then((c) => {
          bn(!0);
          try {
            zs(e, c, t);
          } finally {
            bn(!1);
          }
        }).catch((c) => {
          tr(c, e, 0, void 0, !0), e.ssrRender = (d, u) => u("<!---->");
        });
      e.asyncDep = i;
    } else
      zs(e, i);
  } else
    Bi(e);
}
function zs(e, t, n) {
  k(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Z(t) && (e.setupState = si(t)), Bi(e);
}
function Bi(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Ze);
  {
    const s = En(e);
    et();
    try {
      Mc(e);
    } finally {
      tt(), s();
    }
  }
}
const Hi = /* @__PURE__ */ Symbol(), wa = {
  get(e, t) {
    return be(e, "get", ""), t === Hi ? e : e[t];
  }
};
function Sa(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, wa),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function ms(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(si(tc(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in un)
        return un[n](e);
    },
    has(t, n) {
      return n in t || n in un;
    }
  })) : e.proxy;
}
function Oa(e) {
  return k(e) && "__vccOpts" in e;
}
const Ea = (e, t) => /* @__PURE__ */ lc(e, t, _n), Ra = "3.5.47";
/**
* @vue/runtime-dom v3.5.47
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Wr;
const Js = typeof window < "u" && window.trustedTypes;
if (Js)
  try {
    Wr = /* @__PURE__ */ Js.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const $i = Wr ? (e) => Wr.createHTML(e) : (e) => e, xa = "http://www.w3.org/2000/svg", Aa = "http://www.w3.org/1998/Math/MathML", it = typeof document < "u" ? document : null, Xs = it && /* @__PURE__ */ it.createElement("template"), Ta = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? it.createElementNS(xa, e) : t === "mathml" ? it.createElementNS(Aa, e) : n ? it.createElement(e, { is: n }) : it.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => it.createTextNode(e),
  createComment: (e) => it.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => it.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, s, o) {
    const i = n ? n.previousSibling : t.lastChild;
    if (s && (s === o || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === o || !(s = s.nextSibling)); )
        ;
    else {
      Xs.innerHTML = $i(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Xs.content;
      if (r === "svg" || r === "mathml") {
        const c = l.firstChild;
        for (; c.firstChild; )
          l.appendChild(c.firstChild);
        l.removeChild(c);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Pa = /* @__PURE__ */ Symbol("_vtc");
function Ca(e, t, n) {
  const r = e[Pa];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Gs = /* @__PURE__ */ Symbol("_vod"), va = /* @__PURE__ */ Symbol("_vsh"), Da = /* @__PURE__ */ Symbol(""), Na = /(?:^|;)\s*display\s*:/;
function Fa(e, t, n) {
  const r = e.style, s = ie(n);
  let o = !1;
  if (n && !s) {
    if (t)
      if (ie(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          n[l] == null && rn(r, l, "");
        }
      else
        for (const i in t)
          n[i] == null && rn(r, i, "");
    for (const i in n) {
      i === "display" && (o = !0);
      const l = n[i];
      l != null ? Ia(
        e,
        i,
        !ie(t) && t ? t[i] : void 0,
        l
      ) || rn(r, i, l) : rn(r, i, "");
    }
  } else if (s) {
    if (t !== n) {
      const i = r[Da];
      i && (n += ";" + i), r.cssText = n, o = Na.test(n);
    }
  } else t && e.removeAttribute("style");
  Gs in e && ((!s || t !== n) && (e[Gs] = o ? r.display : ""), e[va] && (r.display = "none"));
}
const vn = /\s*!important$/;
function rn(e, t, n) {
  if (B(n))
    n.forEach((r) => rn(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    vn.test(n) ? e.setProperty(t, n.replace(vn, ""), "important") : e.setProperty(t, n);
  else {
    const r = La(e, t);
    vn.test(n) ? e.setProperty(
      jt(r),
      n.replace(vn, ""),
      "important"
    ) : e[r] = n;
  }
}
const Ys = ["Webkit", "Moz", "ms"], Er = {};
function La(e, t) {
  const n = Er[t];
  if (n)
    return n;
  let r = Ue(t);
  if (r !== "filter" && r in e)
    return Er[t] = r;
  r = jo(r);
  for (let s = 0; s < Ys.length; s++) {
    const o = Ys[s] + r;
    if (o in e)
      return Er[t] = o;
  }
  return t;
}
function Ia(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && ie(r) && n === r;
}
const Zs = "http://www.w3.org/1999/xlink";
function Qs(e, t, n, r, s, o = Fl(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Zs, t.slice(6, t.length)) : e.setAttributeNS(Zs, t, n) : n == null || o && !Mo(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : Qe(n) ? String(n) : n
  );
}
function eo(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? $i(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const l = o === "OPTION" ? e.getAttribute("value") || "" : e.value, c = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Mo(n) : n == null && l === "string" ? (n = "", i = !0) : l === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(s || t);
}
function ja(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Ua(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const to = /* @__PURE__ */ Symbol("_vei");
function Ma(e, t, n, r, s = null) {
  const o = e[to] || (e[to] = {}), i = o[t];
  if (r && i)
    i.value = r;
  else {
    const [l, c] = $a(t);
    if (r) {
      const d = o[t] = Va(
        r,
        s
      );
      ja(e, l, d, c);
    } else i && (Ua(e, l, i, c), o[t] = void 0);
  }
}
const Ba = /(Once|Passive|Capture)$/, Ha = /^on:?(?:Once|Passive|Capture)$/;
function $a(e) {
  let t, n;
  for (; (n = e.match(Ba)) && !Ha.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : jt(e.slice(2)), t];
}
let Rr = 0;
const ka = /* @__PURE__ */ Promise.resolve(), qa = () => Rr || (ka.then(() => Rr = 0), Rr = Date.now());
function Va(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (B(s)) {
      const o = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        o.call(r), r._stopped = !0;
      };
      const i = s.slice(), l = [r];
      for (let c = 0; c < i.length && !r._stopped; c++) {
        const d = i[c];
        d && He(
          d,
          t,
          5,
          l
        );
      }
    } else
      He(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = qa(), n;
}
const no = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Wa = (e, t, n, r, s, o) => {
  const i = s === "svg";
  t === "class" ? Ca(e, r, i) : t === "style" ? Fa(e, n, r) : Xn(t) ? Gn(t) || Ma(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Ka(e, t, r, i)) ? (eo(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Qs(e, t, r, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (za(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !ie(r))) ? eo(e, Ue(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Qs(e, t, r, i));
};
function Ka(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && no(t) && k(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return no(t) && ie(n) ? !1 : t in e;
}
function za(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = Ue(t);
  return Array.isArray(n) ? n.some((s) => Ue(s) === r) : Object.keys(n).some((s) => Ue(s) === r);
}
const Ja = /* @__PURE__ */ me({ patchProp: Wa }, Ta);
let ro;
function Xa() {
  return ro || (ro = sa(Ja));
}
const Ga = ((...e) => {
  const t = Xa().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = Za(r);
    if (!s) return;
    const o = t._component;
    !k(o) && !o.render && !o.template && (o.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const i = n(s, !1, Ya(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), i;
  }, t;
});
function Ya(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Za(e) {
  return ie(e) ? document.querySelector(e) : e;
}
function ki(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Qa } = Object.prototype, { getPrototypeOf: ht } = Object, { iterator: Rn, toStringTag: qi } = Symbol, pt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Vi = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), or = (e, t, n) => e === Object.prototype || !n && t === null, ef = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (Vi(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, ys = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const s = ht(n);
    if (or(n, s, n === e))
      return !1;
    if (pt(n, t))
      return !0;
    n = s;
  }
  return !1;
}, tf = (e, t) => e != null && ys(e, t) ? e[t] : void 0, nf = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = ht(e);
  if (t === null && ef(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = [];
  let o = e;
  for (; o != null && s.indexOf(o) === -1; ) {
    s.push(o);
    const i = o === e ? t : ht(o);
    if (or(o, i, o === e))
      break;
    const l = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && l.push(...Object.getOwnPropertySymbols(o));
    for (const c of l)
      Vi(c) || pt(r, c) || (n[c] = e[c], r[c] = !0);
    o = i;
  }
  return n;
}, bs = /* @__PURE__ */ ((e) => (t) => {
  const n = Qa.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Le = (e) => (e = e.toLowerCase(), (t) => bs(t) === e), ir = (e) => (t) => typeof t === e, { isArray: Ft } = Array, Lt = ir("undefined");
function zt(e) {
  return e !== null && !Lt(e) && e.constructor !== null && !Lt(e.constructor) && Ae(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Wi = Le("ArrayBuffer");
function rf(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Wi(e.buffer), t;
}
const sf = ir("string"), Ae = ir("function"), of = ir("number"), Jt = (e) => e !== null && typeof e == "object", lf = (e) => e === !0 || e === !1, Ln = (e) => {
  if (!Jt(e))
    return !1;
  const t = ht(e);
  return (t === null || t === Object.prototype || ht(t) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (or(e, t, !0) || !pt(e, qi) && !pt(e, Rn));
}, cf = (e) => {
  if (!Jt(e) || zt(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, af = Le("Date"), ff = Le("File"), uf = (e) => !!(e && typeof e.uri < "u"), df = (e) => e && typeof e.getParts < "u", hf = Le("Blob"), pf = Le("FileList"), gf = Le("Set"), mf = (e) => Jt(e) && Ae(e.pipe);
function yf() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const so = yf(), oo = typeof so.FormData < "u" ? so.FormData : void 0, bf = (e) => {
  if (!e) return !1;
  if (oo && e instanceof oo) return !0;
  const t = ht(e);
  if (!t || t === Object.prototype || !Ae(e.append)) return !1;
  const n = bs(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && Ae(e.toString) && e.toString() === "[object FormData]";
}, _f = Le("URLSearchParams"), [wf, Sf, Of, Ef] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Le), Rf = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function xn(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), Ft(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (zt(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let l;
    for (r = 0; r < i; r++)
      l = o[r], t.call(null, e[l], l, e);
  }
}
function xf(e, t) {
  if (zt(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const Ct = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Ki = (e) => !Lt(e) && e !== Ct;
function Kr(...e) {
  const { caseless: t, skipUndefined: n } = Ki(this) && this || {}, r = {}, s = t ? /* @__PURE__ */ Object.create(null) : null, o = (i, l) => {
    if (l === "__proto__" || l === "constructor" || l === "prototype")
      return;
    let c = l;
    if (s && typeof l == "string") {
      const u = l.toLowerCase(), p = s[u];
      p !== void 0 && pt(r, p) ? c = p : s[u] = l;
    }
    const d = pt(r, c) ? r[c] : void 0;
    Ln(d) && Ln(i) ? r[c] = Kr(d, i) : Ln(i) ? r[c] = Kr({}, i) : Ft(i) ? r[c] = i.slice() : (!n || !Lt(i)) && (r[c] = i);
  };
  for (let i = 0, l = e.length; i < l; i++) {
    const c = e[i];
    if (!c || zt(c) || (xn(c, o), typeof c != "object" || Ft(c) || !Object.getOwnPropertySymbols))
      continue;
    const d = Object.getOwnPropertySymbols(c);
    for (let u = 0; u < d.length; u++) {
      const p = d[u];
      Uf.call(c, p) && o(c[p], p);
    }
  }
  return r;
}
const Af = (e, t, n, { allOwnKeys: r } = {}) => (xn(
  t,
  (s, o) => {
    n && Ae(s) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: ki(s, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, o, {
      __proto__: null,
      value: s,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), Tf = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Pf = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, Cf = (e, t, n, r) => {
  let s, o, i;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; )
      i = s[o], (!r || r(i, e, t)) && !l[i] && (t[i] = e[i], l[i] = !0);
    e = n !== !1 && ht(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, vf = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, Df = (e) => {
  if (!e) return null;
  if (Ft(e)) return e;
  let t = e.length;
  if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
  const n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  let s = e;
  for (; s != null && n.size < t; ) {
    if (r.has(s)) return null;
    r.add(s);
    const i = ht(s);
    if (or(s, i, s === e)) break;
    Object.getOwnPropertyNames(s).forEach((l) => {
      const c = +l;
      Number.isInteger(c) && c >= 0 && c < t && String(c) === l && pt(s, l) && n.add(c);
    }), s = i;
  }
  if (n.size !== t) return null;
  const o = new Array(t);
  for (; t-- > 0; )
    o[t] = e[t];
  return o;
}, Nf = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ht(Uint8Array)), Ff = (e, t) => {
  const r = (e && e[Rn]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, Lf = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, If = Le("HTMLFormElement"), jf = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), { propertyIsEnumerable: Uf } = Object.prototype, Mf = Le("RegExp"), zi = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  xn(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== !1 && (r[o] = i || s);
  }), Object.defineProperties(e, r);
}, Bf = (e) => {
  zi(e, (t, n) => {
    if (Ae(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (Ae(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, Hf = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = !0;
    });
  };
  return Ft(e) ? r(e) : r(String(e).split(t)), n;
}, $f = () => {
}, kf = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function qf(e) {
  return !!(e && Ae(e.append) && e[qi] === "FormData" && e[Rn]);
}
const Vf = (e) => {
  const t = /* @__PURE__ */ new WeakSet(), n = (r) => {
    if (Jt(r)) {
      if (t.has(r))
        return;
      if (zt(r))
        return r;
      if (!("toJSON" in r)) {
        t.add(r);
        let s;
        if (gf(r)) {
          s = [];
          for (const o of r) {
            const i = n(o);
            !Lt(i) && s.push(i);
          }
        } else
          s = Ft(r) ? [] : {}, xn(r, (o, i) => {
            const l = n(o);
            !Lt(l) && (s[i] = l);
          });
        return t.delete(r), s;
      }
    }
    return r;
  };
  return n(e);
}, Wf = Le("AsyncFunction"), Kf = (e) => e && (Jt(e) || Ae(e)) && Ae(e.then) && Ae(e.catch), Ji = ((e, t) => e ? setImmediate : t ? ((n, r) => (Ct.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === Ct && o === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), Ct.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", Ae(Ct.postMessage)), zf = typeof queueMicrotask < "u" ? queueMicrotask.bind(Ct) : typeof process < "u" && process.nextTick || Ji, Xi = (e) => e != null && Ae(e[Rn]), Jf = (e) => e != null && ys(e, Rn) && Xi(e), f = {
  isArray: Ft,
  isArrayBuffer: Wi,
  isBuffer: zt,
  isFormData: bf,
  isArrayBufferView: rf,
  isString: sf,
  isNumber: of,
  isBoolean: lf,
  isObject: Jt,
  isPlainObject: Ln,
  isEmptyObject: cf,
  isReadableStream: wf,
  isRequest: Sf,
  isResponse: Of,
  isHeaders: Ef,
  isUndefined: Lt,
  isDate: af,
  isFile: ff,
  isReactNativeBlob: uf,
  isReactNative: df,
  isBlob: hf,
  isRegExp: Mf,
  isFunction: Ae,
  isStream: mf,
  isURLSearchParams: _f,
  isTypedArray: Nf,
  isFileList: pf,
  forEach: xn,
  merge: Kr,
  extend: Af,
  trim: Rf,
  stripBOM: Tf,
  inherits: Pf,
  toFlatObject: Cf,
  kindOf: bs,
  kindOfTest: Le,
  endsWith: vf,
  toArray: Df,
  forEachEntry: Ff,
  matchAll: Lf,
  isHTMLForm: If,
  hasOwnProperty: pt,
  hasOwnProp: pt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: ys,
  getSafeProp: tf,
  toSafeFlatObject: nf,
  reduceDescriptors: zi,
  freezeMethods: Bf,
  toObjectSet: Hf,
  toCamelCase: jf,
  noop: $f,
  toFiniteNumber: kf,
  findKey: xf,
  global: Ct,
  isContextDefined: Ki,
  isSpecCompliantForm: qf,
  toJSONObject: Vf,
  isAsyncFn: Wf,
  isThenable: Kf,
  setImmediate: Ji,
  asap: zf,
  isIterable: Xi,
  isSafeIterable: Jf
}, Xf = f.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), Gf = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  let n, r, s;
  return e && e.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim();
    const l = f.hasOwnProp(t, n);
    !n || l && f.hasOwnProp(Xf, n) || (n === "set-cookie" ? l ? t[n].push(r) : t[n] = [r] : t[n] = l ? t[n] + ", " + r : r);
  }), t;
};
function Yf(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const Zf = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), Qf = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function _s(e, t) {
  return f.isArray(e) ? e.map((n) => _s(n, t)) : Yf(String(e).replace(t, ""));
}
const eu = (e) => _s(e, Zf), tu = (e) => _s(e, Qf);
function Gi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return f.forEach(e.toJSON(), (n, r) => {
    t[r] = tu(n);
  }), t;
}
const io = Symbol("internals");
function Zt(e) {
  return e && String(e).trim().toLowerCase();
}
function In(e) {
  return e === !1 || e == null ? e : f.isArray(e) ? e.map(In) : eu(String(e));
}
function nu(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const ru = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function xr(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function su(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34)
    return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const s = e.charCodeAt(r);
    if (s === 34 || s === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function ou(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, s = !1, o = !1;
  function i(l) {
    const c = xr(n.slice(r, l)), d = c.indexOf("=");
    if (d < 1)
      return;
    const u = xr(c.slice(0, d));
    if (!ru.test(u))
      return;
    const p = u.toLowerCase();
    if (p === "__proto__" || p === "constructor" || p === "prototype")
      return;
    const y = xr(c.slice(d + 1));
    t[p] = su(y);
  }
  for (let l = 0; l < n.length; l++) {
    const c = n.charCodeAt(l);
    s ? o ? o = !1 : c === 92 ? o = !0 : c === 34 && (s = !1) : c === 34 ? s = !0 : (c === 44 || c === 59) && (i(l), r = l + 1);
  }
  return i(n.length), t;
}
const iu = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), lu = "__Proto__", lo = (e) => e === "__proto__" ? lu : e;
function Ar(e, t, n, r, s) {
  if (f.isFunction(r))
    return r.call(e, t, n);
  if (s && (t = n), !!f.isString(t)) {
    if (f.isString(r))
      return t.indexOf(r) !== -1;
    if (f.isRegExp(r))
      return r.test(t);
  }
}
function cu(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function au(e, t) {
  const n = f.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(s, o, i) {
        return this[r].call(this, t, s, o, i);
      },
      configurable: !0
    });
  });
}
let he = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const s = this;
    function o(l, c, d) {
      const u = Zt(c);
      if (!u)
        return;
      const p = f.findKey(s, u);
      (!p || s[p] === void 0 || d === !0 || d === void 0 && s[p] !== !1) && (s[lo(p || c)] = In(l));
    }
    const i = (l, c) => f.forEach(l, (d, u) => o(d, u, c));
    if (f.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (f.isString(t) && (t = t.trim()) && !iu(t))
      i(Gf(t), n);
    else if (f.isObject(t) && f.isSafeIterable(t)) {
      let l = /* @__PURE__ */ Object.create(null), c, d;
      for (const u of t) {
        if (!f.isArray(u))
          throw new TypeError("Object iterator must return a key-value pair");
        d = u[0], f.hasOwnProp(l, d) ? (c = l[d], l[d] = f.isArray(c) ? [...c, u[1]] : [c, u[1]]) : l[d] = u[1];
      }
      i(l, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Zt(t), t) {
      const r = f.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return nu(s);
        if (f.isFunction(n))
          return n.call(this, s, r);
        if (f.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Zt(t), t) {
      const r = f.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Ar(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function o(i) {
      if (i = Zt(i), i) {
        const l = f.findKey(r, i);
        l && (!n || Ar(r, r[l], l, n)) && (delete r[l], s = !0);
      }
    }
    return f.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || Ar(this, this[o], o, t, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = /* @__PURE__ */ Object.create(null);
    return f.forEach(this, (s, o) => {
      const i = f.findKey(r, o);
      if (i) {
        n[i] = In(s), delete n[o];
        return;
      }
      const l = lo(t ? cu(o) : String(o).trim());
      l !== o && delete n[o], n[l] = In(s), r[l] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return f.forEach(this, (r, s) => {
      r != null && r !== !1 && (n[s] = t && f.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return f.isArray(t) ? t : t == null || t === !1 ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return ou(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((s) => r.set(s)), r;
  }
  static accessor(t) {
    const r = (this[io] = this[io] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const l = Zt(i);
      r[l] || (au(s, i), r[l] = !0);
    }
    return f.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
he.accessor([
  "Content-Type",
  "Content-Length",
  "Content-Encoding",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
f.reduceDescriptors(he.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
f.freezeMethods(he);
const zn = "[REDACTED ****]";
function fu(e) {
  if (f.hasOwnProp(e, "toJSON"))
    return !0;
  let t = Object.getPrototypeOf(e);
  for (; t && t !== Object.prototype; ) {
    if (f.hasOwnProp(t, "toJSON"))
      return !0;
    t = Object.getPrototypeOf(t);
  }
  return !1;
}
function uu(e, t) {
  const n = new Set(t.map((o) => String(o).toLowerCase())), r = [], s = (o) => {
    if (o === null || typeof o != "object" || f.isBuffer(o)) return o;
    if (r.indexOf(o) !== -1) return;
    o instanceof he && (o = o.toJSON()), r.push(o);
    let i;
    if (f.isArray(o))
      i = [], o.forEach((l, c) => {
        const d = s(l);
        f.isUndefined(d) || (i[c] = d);
      });
    else {
      if (!f.isPlainObject(o) && fu(o))
        return r.pop(), o;
      i = /* @__PURE__ */ Object.create(null);
      for (const [l, c] of Object.entries(o)) {
        const d = n.has(l.toLowerCase()) ? zn : s(c);
        f.isUndefined(d) || (i[l] = d);
      }
    }
    return r.pop(), i;
  };
  return s(e);
}
function co(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function du(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? co(n.message) : co(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const hu = `
Caused by: `, zr = Symbol("causeStack");
function pu(e, t) {
  const n = f.hasOwnProp(e, zr) && e[zr];
  return n && t.endsWith(n) ? t.length - n.length : -1;
}
function gu(e, t) {
  try {
    const n = t && t.stack;
    if (typeof n != "string" || !n)
      return;
    const r = e.stack;
    if (typeof r != "string" || !r)
      return;
    const s = hu + n;
    e.stack = r + s, Object.defineProperty(e, zr, { __proto__: null, value: s });
  } catch {
  }
}
let A = class Yi extends Error {
  static from(t, n, r, s, o, i) {
    let l = t.message;
    !l && f.isArray(t.errors) && t.errors.length && (l = du(t));
    const c = new Yi(l, n || t.code, r, s, o);
    return Object.defineProperty(c, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), c.name = t.name, gu(c, t), t.status != null && c.status == null && (c.status = t.status), i && Object.assign(c, i), c;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(t, n, r, s, o) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), s && (this.request = s), o && (this.response = o, this.status = o.status);
  }
  toJSON() {
    const t = this.config, n = t && f.hasOwnProp(t, "redact") ? t.redact : void 0, r = f.isArray(n) && n.length > 0 ? uu(t, n) : f.toJSONObject(t);
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: r,
      code: this.code,
      status: this.status
    };
  }
};
A.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
A.ERR_BAD_OPTION = "ERR_BAD_OPTION";
A.ECONNABORTED = "ECONNABORTED";
A.ETIMEDOUT = "ETIMEDOUT";
A.ECONNREFUSED = "ECONNREFUSED";
A.ERR_NETWORK = "ERR_NETWORK";
A.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
A.ERR_DEPRECATED = "ERR_DEPRECATED";
A.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
A.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
A.ERR_CANCELED = "ERR_CANCELED";
A.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
A.ERR_INVALID_URL = "ERR_INVALID_URL";
A.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const mu = null, Zi = 100;
function Jr(e) {
  return f.isPlainObject(e) || f.isArray(e);
}
function Qi(e) {
  return f.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Tr(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = Qi(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function yu(e) {
  return f.isArray(e) && !e.some(Jr);
}
const bu = f.toFlatObject(f, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function lr(e, t, n) {
  if (!f.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (C, w) => {
    const m = f.getSafeProp(n, C);
    return f.isUndefined(m) ? w : m;
  }, s = r("metaTokens", !0), o = r("visitor") || N, i = r("dots", !1), l = r("indexes", !1), c = r("Blob") || typeof Blob < "u" && Blob, d = r("maxDepth", Zi), u = c && f.isSpecCompliantForm(t), p = [];
  if (!f.isFunction(o))
    throw new TypeError("visitor must be a function");
  function y(C) {
    if (C === null) return "";
    if (f.isDate(C))
      return C.toISOString();
    if (f.isBoolean(C))
      return C.toString();
    if (!u && f.isBlob(C))
      throw new A("Blob is not supported. Use a Buffer instead.");
    if (f.isArrayBuffer(C) || f.isTypedArray(C)) {
      if (u && typeof c == "function")
        return new c([C]);
      throw new A(
        "Blob is not supported. Use a Buffer instead.",
        A.ERR_NOT_SUPPORT
      );
    }
    return C;
  }
  function E(C) {
    if (C > d)
      throw new A(
        "Object is too deeply nested (" + C + " levels). Max depth: " + d,
        A.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function P(C, w) {
    if (d === 1 / 0)
      return JSON.stringify(C);
    const m = [];
    return JSON.stringify(C, function(F, q) {
      if (!f.isObject(q))
        return q;
      for (; m.length && m[m.length - 1] !== this; )
        m.pop();
      return m.push(q), E(w + m.length - 1), q;
    });
  }
  function N(C, w, m) {
    let $ = C;
    if (f.isReactNative(t) && f.isReactNativeBlob(C))
      return t.append(Tr(m, w, i), y(C)), !1;
    if (C && !m && typeof C == "object") {
      if (f.endsWith(w, "{}"))
        w = s ? w : w.slice(0, -2), C = P(C, 1);
      else if (f.isArray(C) && yu(C) || (f.isFileList(C) || f.endsWith(w, "[]")) && ($ = f.toArray(C)))
        return w = Qi(w), $.forEach(function(q, H) {
          !(f.isUndefined(q) || q === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            l === !0 ? Tr([w], H, i) : l === null ? w : w + "[]",
            y(q)
          );
        }), !1;
    }
    return Jr(C) ? !0 : (t.append(Tr(m, w, i), y(C)), !1);
  }
  const j = Object.assign(bu, {
    defaultVisitor: N,
    convertValue: y,
    isVisitable: Jr
  });
  function M(C, w, m = 0) {
    if (!f.isUndefined(C)) {
      if (E(m), p.indexOf(C) !== -1)
        throw new Error("Circular reference detected in " + w.join("."));
      p.push(C), f.forEach(C, function(F, q) {
        (!(f.isUndefined(F) || F === null) && o.call(t, F, f.isString(q) ? q.trim() : q, w, j)) === !0 && M(F, w ? w.concat(q) : [q], m + 1);
      }), p.pop();
    }
  }
  if (!f.isObject(e))
    throw new TypeError("data must be an object");
  return M(e), t;
}
function ao(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function ws(e, t) {
  this._pairs = [], e && lr(e, this, t);
}
const el = ws.prototype;
el.append = function(t, n) {
  this._pairs.push([t, n]);
};
el.toString = function(t) {
  const n = t ? (r) => t.call(this, r, ao) : ao;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function _u(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function tl(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = f.isFunction(n) ? {
    serialize: n
  } : n, s = f.getSafeProp(r, "encode") || _u, o = f.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = f.isURLSearchParams(t) ? t.toString() : new ws(t, r).toString(s), i) {
    const l = e.indexOf("#");
    l !== -1 && (e = e.slice(0, l)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const Qt = Symbol("internals");
function nl(e) {
  return e ? e.length : 0;
}
function fo(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function wu(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function en(e, t) {
  const n = e.handlers, r = nl(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class uo {
  constructor() {
    this.handlers = [], this[Qt] = {
      handlersRef: this.handlers,
      handlersLength: this.handlers.length,
      handlerEntries: /* @__PURE__ */ new Map(),
      iterationDepth: 0,
      nextId: 0
    };
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, n, r) {
    const s = {
      fulfilled: t,
      rejected: n,
      // Options from a class or template object are read as usual; a value
      // only inherited from Object.prototype is ignored.
      synchronous: r && f.hasOwnInPrototypeChain(r, "synchronous") ? r.synchronous : !1,
      runWhen: r && f.hasOwnInPrototypeChain(r, "runWhen") ? r.runWhen : null
    }, o = this[Qt];
    this.handlers == null && (this.handlers = []), en(this, o);
    const i = o.nextId++;
    return this.handlers.push(s), o.handlerEntries.set(i, {
      handler: s,
      index: this.handlers.length - 1
    }), o.handlersLength = this.handlers.length, i;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[Qt];
    en(this, n);
    const r = wu(t), s = n.handlerEntries.get(r);
    if (s) {
      if (n.handlerEntries.delete(r), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, n.iterationDepth || (fo(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], en(this, this[Qt]));
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    const n = this[Qt];
    en(this, n), n.iterationDepth++;
    try {
      f.forEach(this.handlers, function(s) {
        s !== null && t(s);
      });
    } finally {
      --n.iterationDepth || (en(this, n), fo(this.handlers), n.handlersLength = nl(this.handlers));
    }
  }
}
const Ss = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, Su = typeof URLSearchParams < "u" ? URLSearchParams : ws, Ou = typeof FormData < "u" ? FormData : null, Eu = typeof Blob < "u" ? Blob : null, Ru = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Su,
    FormData: Ou,
    Blob: Eu
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Os = typeof window < "u" && typeof document < "u", Xr = typeof navigator == "object" && navigator || void 0, xu = Os && (!Xr || ["ReactNative", "NativeScript", "NS"].indexOf(Xr.product) < 0), Au = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Tu = Os && window.location.href || "http://localhost", Pu = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Os,
  hasStandardBrowserEnv: xu,
  hasStandardBrowserWebWorkerEnv: Au,
  navigator: Xr,
  origin: Tu
}, Symbol.toStringTag, { value: "Module" })), ue = {
  ...Pu,
  ...Ru
};
function Cu(e, t) {
  return lr(e, new ue.classes.URLSearchParams(), {
    visitor: function(n, r, s, o) {
      return ue.isNode && f.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const ho = Zi;
function rl(e) {
  if (e > ho)
    throw new A(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + ho,
      A.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function vu(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    rl(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function sl(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function ol(e) {
  if (!f.isArray(e)) return e;
  const t = Object.keys(e);
  return t.length !== e.length || t.some((n, r) => n !== String(r)) ? sl(e) : e;
}
function Du(e) {
  const t = [e];
  for (; t.length; ) {
    const n = t.pop();
    Object.keys(n).forEach((r) => {
      const s = n[r] = ol(n[r]);
      (f.isArray(s) || f.isPlainObject(s)) && t.push(s);
    });
  }
  return e;
}
function il(e) {
  function t(n, r, s, o) {
    rl(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const l = Number.isFinite(+i), c = o >= n.length;
    return i = !i && f.isArray(s) ? s.length : i, c ? (f.hasOwnProp(s, i) ? (s[i] = ol(s[i]), s[i] = f.isArray(s[i]) ? s[i].concat(r) : [s[i], r]) : s[i] = r, !l) : ((!f.hasOwnProp(s, i) || !f.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && f.isArray(s[i]) && (s[i] = sl(s[i])), !l);
  }
  if (f.isFormData(e) && f.isFunction(e.entries)) {
    const n = {};
    return f.forEachEntry(e, (r, s) => {
      t(vu(r), s, n, 0);
    }), Du(n);
  }
  return null;
}
const ll = Object.freeze([
  "get",
  "delete",
  "head",
  "options",
  "post",
  "put",
  "patch",
  "purge",
  "link",
  "unlink",
  "query"
]), Ht = (e, t) => e != null && f.hasOwnProp(e, t) ? e[t] : void 0;
function Nu(e, t, n) {
  if (f.isString(e))
    try {
      return (t || JSON.parse)(e), f.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Xt = {
  transitional: Ss,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = f.isObject(t);
      if (o && f.isHTMLForm(t) && (t = new FormData(t)), f.isFormData(t))
        return s ? JSON.stringify(il(t)) : t;
      if (f.isArrayBuffer(t) || f.isBuffer(t) || f.isStream(t) || f.isFile(t) || f.isBlob(t) || f.isReadableStream(t))
        return t;
      if (f.isArrayBufferView(t))
        return t.buffer;
      if (f.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let l;
      if (o) {
        const c = Ht(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Cu(t, c).toString();
        if ((l = f.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const d = Ht(this, "env"), u = d && d.FormData;
          return lr(
            l ? { "files[]": t } : t,
            u && new u(),
            c
          );
        }
      }
      return o || s ? (n.setContentType("application/json", !1), Nu(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = Ht(this, "transitional") || Xt.transitional, r = n && n.forcedJSONParsing, s = Ht(this, "responseType"), o = s === "json";
      if (f.isResponse(t) || f.isReadableStream(t))
        return t;
      if (t && f.isString(t) && (r && !s || o)) {
        const l = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, Ht(this, "parseReviver"));
        } catch (c) {
          if (l)
            throw c.name === "SyntaxError" ? A.from(c, A.ERR_BAD_RESPONSE, this, null, Ht(this, "response")) : c;
        }
      }
      return t;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: ue.classes.FormData,
    Blob: ue.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
f.forEach(ll, (e) => {
  Xt.headers[e] = {};
});
function Pr(e, t) {
  const n = this || Xt, r = t || n, s = he.from(r.headers);
  let o = r.data;
  return f.forEach(e, function(l) {
    o = l.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function cl(e) {
  return !!(e && e.__CANCEL__);
}
let An = class extends A {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", A.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function al(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new A(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? A.ERR_BAD_REQUEST : A.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const Fu = /[\t\n\r]/g;
function fl(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(Fu, "");
}
function Cr(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1].toLowerCase() || "";
}
const po = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, ul = ue.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, s, o, i) {
      if (typeof document > "u") return;
      const l = [`${e}=${encodeURIComponent(t)}`];
      f.isNumber(n) && l.push(`expires=${new Date(n).toUTCString()}`), f.isString(r) && l.push(`path=${r}`), f.isString(s) && l.push(`domain=${s}`), o === !0 && l.push("secure"), f.isString(i) && l.push(`SameSite=${i}`), document.cookie = l.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie;
      if (!t) return null;
      const n = t.split(";");
      for (let r = 0; r < n.length; r++) {
        const s = n[r].replace(/^\s+/, ""), o = s.indexOf("=");
        if (o !== -1 && s.slice(0, o) === e)
          return po(s.slice(o + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const t = typeof window < "u" && window.cookieStore;
        if (t && f.isFunction(t.get)) {
          const n = await t.get(e);
          return n ? po(n.value) : null;
        }
      } catch {
      }
      return this.read(e);
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    async readAsync() {
      return null;
    },
    remove() {
    }
  }
);
function Lu(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(c) {
    const d = Date.now(), u = r[o];
    i || (i = d), n[s] = c, r[s] = d;
    let p = o, y = 0;
    for (; p !== s; )
      y += n[p++], p = p % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), d - i < t)
      return;
    const E = u && d - u;
    return E ? Math.round(y * 1e3 / E) : void 0;
  };
}
function Iu(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (u, p = Date.now()) => {
    n = p, s = null, o && (clearTimeout(o), o = null), e(...u);
  };
  return [(...u) => {
    const p = Date.now(), y = p - n;
    y >= r ? i(u, p) : (s = u, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - y)));
  }, () => s && i(s), (...u) => i(u)];
}
const Jn = (e, t, n = 3) => {
  let r = 0;
  const s = Lu(50, 250);
  return Iu((o) => {
    if (!o || !f.isNumber(o.loaded))
      return;
    const i = o.loaded, l = o.lengthComputable ? o.total : void 0, c = Math.max(0, l != null ? Math.min(i, l) : i), d = Math.max(0, c - r), u = s(d);
    r = Math.max(r, c);
    const p = {
      loaded: c,
      total: l,
      progress: l ? c / l : void 0,
      bytes: d,
      rate: u || void 0,
      estimated: u && l ? (l - c) / u : void 0,
      event: o,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(p);
  }, n);
}, go = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, mo = (e, t = f.asap) => (...n) => t(() => e(...n)), ju = ue.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (t) => (t = new URL(t, document.baseURI || ue.origin), e.protocol === t.protocol && e.host === t.host && e.port === t.port))(new URL(ue.origin)) : () => !0;
function Uu(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Mu(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return n === 0 ? "/" + t.replace(/^[/\\\t\n\r]+/, "") : e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const Bu = /^https?:(?!\/\/)/i;
function Hu(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${zn}`);
}
function $u(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${zn}@`), n = t.indexOf("#"), s = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${zn}`
  );
  return n === -1 ? s : `${s}#${Hu(t.slice(n + 1))}`;
}
function yo(e, t) {
  if (typeof e == "string") {
    const n = fl(e);
    if (Bu.test(n))
      throw new A(
        `Invalid URL ${JSON.stringify($u(n))}: missing "//" after protocol`,
        A.ERR_INVALID_URL,
        t
      );
  }
}
function dl(e, t, n, r) {
  yo(t, r);
  let s = !Uu(t);
  return e && (s || n === !1) ? (yo(e, r), Mu(e, t)) : t;
}
function ku(e) {
  const t = [{ value: e }], n = /* @__PURE__ */ new WeakSet(), r = /* @__PURE__ */ new WeakSet();
  for (; t.length; ) {
    const { value: s, done: o } = t.pop();
    if (!f.isPlainObject(s) && !f.isArray(s)) continue;
    if (o) {
      n.delete(s);
      continue;
    }
    if (n.has(s))
      throw new A(
        "Circular reference detected in params",
        A.ERR_BAD_OPTION_VALUE
      );
    if (r.has(s)) continue;
    r.add(s), n.add(s), t.push({ value: s, done: !0 });
    const i = Object.keys(s);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(s).forEach((l) => {
      const c = Object.getOwnPropertyDescriptor(s, l);
      c && c.enumerable && i.push(l);
    }), i.forEach((l) => {
      if (l === "__proto__" || l === "constructor" || l === "prototype") {
        const c = Object.getOwnPropertyDescriptor(s, l);
        c && f.hasOwnProp(c, "value") && t.push({ value: c.value });
      } else
        t.push({ value: s[l] });
    });
  }
}
const bo = (e) => e instanceof he ? { ...e } : e, Gr = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((t) => {
    const n = Object.getOwnPropertyDescriptor(e, t);
    return n && n.enumerable;
  })
) : Object.keys(e);
function qu(e, t) {
  const n = [], r = /* @__PURE__ */ new WeakMap(), s = {};
  function o(l, c) {
    if (!f.isPlainObject(c))
      return f.isArray(c) ? c.slice() : c;
    const d = f.isPlainObject(l) ? l : s;
    let u = r.get(c);
    if (u || (u = /* @__PURE__ */ new WeakMap(), r.set(c, u)), u.has(d)) return u.get(d);
    const p = {};
    return u.set(d, p), n.push({ base: d, source: c, result: p }), p;
  }
  const i = f.isUndefined(t) ? o(void 0, e) : o(e, t);
  for (; n.length; ) {
    const { base: l, source: c, result: d } = n.pop(), u = new Set(Gr(l)), p = new Set(Gr(c));
    (/* @__PURE__ */ new Set([...u, ...p])).forEach((E) => {
      if (E === "__proto__" || E === "constructor" || E === "prototype") return;
      const P = p.has(E), N = P ? c[E] : void 0, j = (!P || f.isPlainObject(N)) && u.has(E) ? l[E] : void 0;
      d[E] = P ? o(j, N) : o(void 0, j);
    });
  }
  return ku(i), i;
}
function Ot(e, t, n, r) {
  return f.isPlainObject(e) && f.isPlainObject(t) ? f.merge.call({ caseless: r }, e, t) : f.isPlainObject(t) ? f.merge({}, t) : f.isArray(t) ? t.slice() : t;
}
function hl(e, t, n, r) {
  if (f.isUndefined(t)) {
    if (!f.isUndefined(e))
      return Ot(void 0, e, n, r);
  } else return Ot(e, t, n, r);
}
function vr(e, t) {
  if (!f.isUndefined(t))
    return Ot(void 0, t);
}
function re(e, t) {
  if (f.isUndefined(t)) {
    if (!f.isUndefined(e))
      return Ot(void 0, e);
  } else return Ot(void 0, t);
}
function Vu(e, t, n) {
  const r = f.hasOwnProp(t, "transitional") ? t.transitional : void 0;
  if (!f.isUndefined(r))
    if (f.isPlainObject(r)) {
      if (f.hasOwnProp(r, n))
        return r[n];
    } else
      return;
  const s = f.hasOwnProp(e, "transitional") ? e.transitional : void 0;
  if (f.isPlainObject(s) && f.hasOwnProp(s, n))
    return s[n];
}
function Yr(e, t, n, r, s) {
  if (f.hasOwnProp(s, n))
    return Ot(e, t);
  if (f.hasOwnProp(r, n))
    return Ot(void 0, e);
}
function Wu(e, t, n) {
  return hl(bo(e), bo(t), n, !0);
}
const Ku = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), _o = {
  url: vr,
  method: vr,
  data: vr,
  baseURL: re,
  transformRequest: re,
  transformResponse: re,
  params: qu,
  paramsSerializer: re,
  timeout: re,
  timeoutErrorMessage: re,
  withCredentials: re,
  withXSRFToken: re,
  adapter: re,
  responseType: re,
  xsrfCookieName: re,
  xsrfHeaderName: re,
  onUploadProgress: re,
  onDownloadProgress: re,
  decompress: re,
  maxContentLength: re,
  maxBodyLength: re,
  beforeRedirect: re,
  transport: re,
  httpAgent: re,
  httpsAgent: re,
  cancelToken: re,
  socketPath: re,
  allowedSocketPaths: re,
  responseEncoding: re,
  validateStatus: Yr,
  headers: Wu
};
function It(e, t) {
  e = e || {}, t = t || {};
  const n = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", Ku);
  const r = Gr({ ...e, ...t });
  for (let s = 0, o = r.length; s < o; s++) {
    const i = r[s];
    if (i === "__proto__" || i === "constructor" || i === "prototype") continue;
    const l = f.hasOwnProp(_o, i) ? _o[i] : hl, c = f.hasOwnProp(e, i) ? e[i] : void 0, d = f.hasOwnProp(t, i) ? t[i] : void 0, u = l === Yr ? l(c, d, i, e, t) : l(c, d, i);
    f.isUndefined(u) && l !== Yr || (n[i] = u);
  }
  return f.hasOwnProp(t, "validateStatus") && f.isUndefined(t.validateStatus) && Vu(e, t, "validateStatusUndefinedResolves") === !1 && (f.hasOwnProp(e, "validateStatus") ? n.validateStatus = Ot(void 0, e.validateStatus) : delete n.validateStatus), n;
}
const zu = ["content-type", "content-length"];
function Ju(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, s]) => {
    zu.includes(r.toLowerCase()) && e.set(r, s);
  });
}
const wo = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Xu = (e) => ul.read(e);
function pl(e, t = Xu) {
  const n = It({}, e), r = (E) => f.hasOwnProp(n, E) ? n[E] : void 0, s = r("data");
  let o = r("withXSRFToken");
  const i = r("xsrfHeaderName"), l = r("xsrfCookieName");
  let c = r("headers");
  const d = r("auth"), u = r("baseURL"), p = r("allowAbsoluteUrls"), y = r("url");
  if (n.headers = c = he.from(c), n.url = tl(
    dl(u, y, p, n),
    r("params"),
    r("paramsSerializer")
  ), d) {
    const E = f.getSafeProp(d, "username") || "", P = f.getSafeProp(d, "password") || "", N = r("transitional"), j = N && f.hasOwnProp(N, "encodeBasicAuthUsername") && N.encodeBasicAuthUsername === !0;
    try {
      c.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (j ? wo(E) : E) + ":" + (P ? wo(P) : "")
        )
      );
    } catch (M) {
      throw A.from(M, A.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (f.isFormData(s)) {
    const E = f.getSafeProp(s, "getHeaders");
    ue.hasStandardBrowserEnv || ue.hasStandardBrowserWebWorkerEnv || f.isReactNative(s) ? c.setContentType(void 0) : f.isFunction(E) && Ju(c, E.call(s), r("formDataHeaderPolicy"));
  }
  if (ue.hasStandardBrowserEnv && (f.isFunction(o) && (o = o(n)), o === !0 || o == null && ju(n.url))) {
    const P = i && l && t(l);
    P && c.set(i, P);
  }
  return n;
}
const Gu = typeof XMLHttpRequest < "u", Yu = Gu && function(e) {
  return new Promise(function(n, r) {
    let s;
    try {
      const H = ue.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      s = H && f.isFunction(H.get);
    } catch {
    }
    let o;
    const i = pl(
      e,
      s ? (H) => (o = H, null) : void 0
    );
    let l = i.data;
    const c = he.from(i.headers).normalize();
    let { responseType: d, onUploadProgress: u, onDownloadProgress: p } = i, y, E, P, N, j, M, C;
    function w() {
      clearTimeout(E);
      try {
        j && j();
      } catch (H) {
        setTimeout(() => {
          throw H;
        });
      }
      try {
        M && M();
      } catch (H) {
        setTimeout(() => {
          throw H;
        });
      }
      m && (N && m.removeEventListener("progress", N), m.upload && (P && m.upload.removeEventListener("progress", P), j && m.upload.removeEventListener("loadend", j))), i.cancelToken && i.cancelToken.unsubscribe(y), i.signal && i.signal.removeEventListener("abort", y);
    }
    let m = new XMLHttpRequest();
    m.open(i.method.toUpperCase(), i.url, !0), m.timeout = i.timeout;
    function $(H) {
      if (!m)
        return;
      if (m.status === 0 && (Cr(fl(i.url)) || Cr(ue.origin)) !== "file" && !(m.responseURL && m.responseURL.startsWith("file:"))) {
        r(new A("Request aborted", A.ECONNABORTED, e, m)), w(), m = null;
        return;
      }
      try {
        H ? C && C(H) : M && M();
      } catch (oe) {
        setTimeout(() => {
          throw oe;
        });
      }
      if (!m)
        return;
      const J = he.from(
        "getAllResponseHeaders" in m && m.getAllResponseHeaders()
      ), Q = {
        data: !d || d === "text" || d === "json" ? m.responseText : m.response,
        status: m.status,
        statusText: m.statusText,
        headers: J,
        config: e,
        request: m
      };
      al(
        function(pe) {
          n(pe), w();
        },
        function(pe) {
          r(pe), w();
        },
        Q
      ), m = null;
    }
    if ("onloadend" in m ? m.onloadend = $ : m.onreadystatechange = function() {
      !m || m.readyState !== 4 || m.status === 0 && !(m.responseURL && m.responseURL.startsWith("file:")) || setTimeout($);
    }, m.onabort = function() {
      m && (r(new A("Request aborted", A.ECONNABORTED, e, m)), w(), m = null);
    }, m.onerror = function(J) {
      const le = J && J.message ? J.message : "Network Error", Q = new A(le, A.ERR_NETWORK, e, m);
      Q.event = J || null, r(Q), w(), m = null;
    }, m.ontimeout = function() {
      if (!m) return;
      let J = i.timeout ? "timeout of " + i.timeout + "ms exceeded" : "timeout exceeded";
      const le = i.transitional || Ss;
      i.timeoutErrorMessage && (J = i.timeoutErrorMessage), r(
        new A(
          J,
          le.clarifyTimeoutError ? A.ETIMEDOUT : A.ECONNABORTED,
          e,
          m
        )
      ), w(), m = null;
    }, l === void 0 && c.setContentType(null), f.isUndefined(i.withCredentials) || (m.withCredentials = !!i.withCredentials), d && d !== "json" && (m.responseType = i.responseType), p && ([N, M, C] = Jn(
      p,
      !0
    ), m.addEventListener("progress", N)), u && m.upload && ([P, j] = Jn(u), m.upload.addEventListener("progress", P), m.upload.addEventListener("loadend", j)), i.cancelToken || i.signal) {
      if (y = (H) => {
        if (!m)
          return;
        r(!H || H.type ? new An(null, e, m) : H);
        const J = m;
        w(), m = null, J.abort();
      }, i.cancelToken && i.cancelToken.subscribe(y), !m) return;
      i.signal && (i.signal.aborted ? y() : i.signal.addEventListener("abort", y));
    }
    if (!m) return;
    const F = Cr(i.url);
    if (F && !ue.protocols.includes(F)) {
      r(
        new A(
          "Unsupported protocol " + F + ":",
          A.ERR_BAD_REQUEST,
          e
        )
      ), w();
      return;
    }
    const q = () => {
      m && ("setRequestHeader" in m && f.forEach(
        Gi(c),
        function(J, le) {
          m.setRequestHeader(le, J);
        }
      ), m.send(l || null));
    };
    if (o) {
      const H = typeof performance < "u" && f.isFunction(performance.now) ? () => performance.now() : Date.now, J = m.timeout > 0 ? H() + Number(m.timeout) : void 0, le = () => {
        if (!m) return;
        const Q = m;
        Q.ontimeout(), Q.abort();
      };
      if (J !== void 0) {
        const Q = () => {
          const oe = J - H();
          oe > 0 ? E = setTimeout(Q, Math.min(oe, 2147483647)) : le();
        };
        Q();
      }
      ul.readAsync(o).then((Q) => {
        if (m) {
          if (J !== void 0 && H() >= J) {
            le();
            return;
          }
          if (Q) {
            const oe = f.hasOwnProp(i, "xsrfHeaderName") && i.xsrfHeaderName;
            c.set(oe, Q);
          }
          q();
        }
      }).catch((Q) => {
        m && (r(A.from(Q, null, e, m)), w(), m = null);
      });
    } else
      q();
  });
}, Zu = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const s = function(c) {
    if (!r) {
      r = !0, i();
      const d = c instanceof Error ? c : this.reason;
      n.abort(
        d instanceof A ? d : new An(d instanceof Error ? d.message : d)
      );
    }
  };
  let o = t && setTimeout(() => {
    o = null, s(new A(`timeout of ${t}ms exceeded`, A.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (o && clearTimeout(o), o = null, e.forEach((c) => {
      const d = f.getSafeProp(c, "unsubscribe");
      f.isFunction(d) ? d.call(c, s) : c.removeEventListener("abort", s);
    }), e = null);
  };
  e.forEach((c) => {
    if (!r) {
      if (c.aborted) {
        s.call(c);
        return;
      }
      c.addEventListener("abort", s, { once: !0 });
    }
  });
  const { signal: l } = n;
  return l.unsubscribe = () => f.asap(i), l;
}, Qu = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, ed = async function* (e, t) {
  for await (const n of td(e))
    yield* Qu(n, t);
}, td = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, So = (e, t, n, r) => {
  const s = ed(e, t);
  let o = 0, i, l = (c) => {
    i || (i = !0, r && r(c));
  };
  return new ReadableStream(
    {
      async pull(c) {
        try {
          const { done: d, value: u } = await s.next();
          if (d) {
            l(), c.close();
            return;
          }
          let p = u.byteLength;
          if (n) {
            let y = o += p;
            n(y);
          }
          c.enqueue(new Uint8Array(u));
        } catch (d) {
          throw s.return().catch(() => {
          }), l(d), d;
        }
      },
      cancel(c) {
        return l(c), s.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, bt = `\r
`, Oo = (e) => String(e).replace(/\r\n|\r|\n/g, bt), Eo = (e) => String(e).replace(
  /[\r\n"]/g,
  (t) => t === "\r" ? "%0D" : t === `
` ? "%0A" : "%22"
), tn = (e, t) => {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e.charCodeAt(r);
    t && (s === 13 || s === 10) ? (s === 13 && e.charCodeAt(r + 1) === 10 && r++, n += 2) : s < 128 ? n++ : s < 2048 ? n += 2 : s >= 55296 && s <= 56319 && e.charCodeAt(r + 1) >= 56320 && e.charCodeAt(r + 1) <= 57343 ? (n += 4, r++) : n += 3;
  }
  return n;
};
class jn extends TypeError {
  constructor(t, n) {
    super(t), this.name = "FormDataError", this.reason = n;
  }
}
function nd(e, t, n, r, s) {
  if (!f.isFunction(t))
    throw new jn("Blob is not supported", "blob");
  if (!f.isString(s) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(s) || / $/.test(s))
    throw new jn("Invalid multipart boundary", "boundary");
  const o = "--" + s + "--" + bt;
  let i = o.length;
  const l = [], c = (u) => {
    if (i + u > n) throw r();
  };
  c(0);
  for (const [u, p] of e) {
    const y = f.isString(p), E = y ? tn(p, !0) : p.size;
    if (!Number.isFinite(E) || E < 0)
      throw new jn("Unsupported FormData part size", "part");
    c(
      E + tn(u, !0) + (!y && p.name ? tn(p.name, !1) : 0) + (!y && p.type ? tn(p.type, !1) : 0)
    );
    let P = "--" + s + bt + 'Content-Disposition: form-data; name="' + Eo(Oo(u)) + '"';
    y || (P += '; filename="' + Eo(f.isString(p.name) ? p.name : "blob") + '"' + bt + "Content-Type: " + String(p.type || "application/octet-stream").replace(/[\r\n]/g, "")), P += bt + bt;
    const N = tn(P, !1) + E + bt.length;
    c(N), i += N, l.push({ header: P, value: p, isString: y });
  }
  const d = [];
  for (const u of l)
    d.push(u.header, u.isString ? Oo(u.value) : u.value, bt);
  return d.push(o), new t(d, { type: "multipart/form-data; boundary=" + s });
}
function rd(e, t, n, r, s) {
  if (!f.isFunction(t))
    throw new A("Blob is not supported", A.ERR_NOT_SUPPORT);
  if (s === void 0)
    if (f.isFunction(ue.generateString))
      s = "axios-" + ue.generateString(36, "0123456789abcdef");
    else {
      const o = f.global.crypto;
      if (!o || !f.isFunction(o.getRandomValues))
        throw new A("Random byte generation is not supported", A.ERR_NOT_SUPPORT);
      const i = new Uint8Array(18);
      o.getRandomValues(i), s = "axios-" + Array.from(i, (l) => ("0" + l.toString(16)).slice(-2)).join("");
    }
  try {
    return nd(e, t, n, r, s);
  } catch (o) {
    if (o instanceof jn) {
      const i = o.reason === "boundary" ? A.ERR_BAD_OPTION_VALUE : A.ERR_BAD_REQUEST;
      throw new A(o.message, i);
    }
    throw o;
  }
}
const Ro = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, gl = (e, t, n) => t + 2 < n && Ro(e.charCodeAt(t + 1)) && Ro(e.charCodeAt(t + 2)), xo = (e) => e <= 57 ? e - 48 : (e & 223) - 55, sd = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, od = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, id = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, ld = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, cd = (e) => {
  const t = e.length;
  let n = 0, r = 0, s = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && gl(e, o, t) && (i = xo(e.charCodeAt(o + 1)) * 16 + xo(e.charCodeAt(o + 2)), o += 2), !od(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!sd(i) || r > 0) {
        s = !0;
        continue;
      }
      n++;
    }
  }
  return s || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? ld(e) : id(n);
}, ad = (e, t, n) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const r = e.indexOf(",");
  if (r < 0) return 0;
  const s = e.slice(5, r), o = e.slice(r + 1);
  if (n.test(s))
    return t(o);
  let l = 0;
  for (let c = 0, d = o.length; c < d; c++) {
    const u = o.charCodeAt(c);
    if (u === 37 && gl(o, c, d))
      l += 1, c += 2;
    else if (u < 128)
      l += 1;
    else if (u < 2048)
      l += 2;
    else if (u >= 55296 && u <= 56319 && c + 1 < d) {
      const p = o.charCodeAt(c + 1);
      p >= 56320 && p <= 57343 ? (l += 4, c++) : l += 3;
    } else
      l += 3;
  }
  return l;
};
function fd(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return ad(
    t === -1 ? e : e.slice(0, t),
    cd,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const Es = "1.22.0", Ao = 64 * 1024, To = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: kt } = f, ud = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Po = (e) => {
  if (!f.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Dn = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, ml = (e) => {
  try {
    if (e !== null && (typeof e == "object" || typeof e == "function")) {
      const t = e.then;
      kt(t) && t.call(e, void 0, f.noop);
    }
  } catch {
  }
}, dd = (e) => {
  if (e != null)
    try {
      const t = e.cancel;
      kt(t) && ml(t.call(e));
    } catch {
    }
}, hd = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, pd = (e) => {
  const t = f.global !== void 0 && f.global !== null ? f.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = f.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response,
      Blob: t.Blob
    },
    e
  );
  const s = f.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: o, Response: i, Blob: l } = e, c = s ? kt(s) : typeof fetch == "function", d = kt(o), u = kt(i);
  if (!c)
    return !1;
  const p = c && kt(n), y = c && (typeof r == "function" ? /* @__PURE__ */ ((w) => (m) => w.encode(m))(new r()) : async (w) => new Uint8Array(await new o(w).arrayBuffer())), E = d && p && Dn(() => {
    let w = !1;
    const m = new o(ue.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return w = !0, "half";
      }
    }), $ = m.headers.has("Content-Type");
    return m.body != null && ml(m.body.cancel()), w && !$;
  }), P = u && p && Dn(() => {
    const w = new i("").body;
    try {
      return f.isReadableStream(w);
    } finally {
      dd(w);
    }
  }), N = Object.assign(/* @__PURE__ */ Object.create(null), To);
  d && !Dn(() => new o(ue.origin, N)) && (delete N.cache, Dn(() => new o(ue.origin, N)) || (N.cache = To.cache));
  const j = {
    stream: P && ((w) => w.body)
  };
  c && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((w) => {
    !j[w] && (j[w] = (m, $) => {
      let F = m && m[w];
      if (F)
        return F.call(m);
      throw new A(
        `Response type '${w}' is not supported`,
        A.ERR_NOT_SUPPORT,
        $
      );
    });
  });
  const M = async (w) => {
    if (w == null)
      return 0;
    if (f.isBlob(w))
      return w.size;
    if (f.isArrayBufferView(w) || f.isArrayBuffer(w))
      return w.byteLength;
    if (f.isURLSearchParams(w) && (w = w + ""), f.isString(w))
      return (await y(w)).byteLength;
  }, C = async (w, m) => {
    const $ = f.toFiniteNumber(w.getContentLength());
    return $ ?? M(m);
  };
  return async (w) => {
    let {
      url: m,
      method: $,
      data: F,
      signal: q,
      cancelToken: H,
      timeout: J,
      onDownloadProgress: le,
      onUploadProgress: Q,
      responseType: oe,
      headers: pe,
      withCredentials: mt = "same-origin",
      fetchOptions: Ut,
      maxContentLength: ee,
      maxBodyLength: X,
      maxRedirects: Y
    } = pl(w);
    const Te = f.isNumber(ee) && ee > -1, ke = f.isNumber(X) && X > -1, qe = (G) => f.hasOwnProp(w, G) ? w[G] : void 0;
    let xe = s || fetch;
    oe = oe ? (oe + "").toLowerCase() : "text";
    let Ie = Zu(
      [q, H && H.toAbortSignal()],
      J
    ), ae = null;
    const nt = Ie && Ie.unsubscribe && (() => {
      Ie.unsubscribe();
    });
    let Pe, Ve = null, Mt = null;
    const rt = () => new A(
      "Request body larger than maxBodyLength limit",
      A.ERR_BAD_REQUEST,
      w,
      ae
    );
    try {
      let G;
      const a = qe("auth");
      if (a) {
        const T = f.getSafeProp(a, "username") || "", U = f.getSafeProp(a, "password") || "";
        G = {
          username: T,
          password: U
        };
      }
      let h;
      if (hd(m)) {
        if (h = new URL(m, ue.origin), !G && (h.username || h.password)) {
          const T = Po(h.username), U = Po(h.password);
          G = {
            username: T,
            password: U
          };
        }
        (h.username || h.password) && (h.username = "", h.password = "", m = h.href);
      }
      if (G && (pe.delete("authorization"), pe.set(
        "Authorization",
        "Basic " + btoa(ud((G.username || "") + ":" + (G.password || "")))
      )), Te && h && h.protocol === "data:" && fd(h.href) > ee)
        throw new A(
          "maxContentLength size of " + ee + " exceeded",
          A.ERR_BAD_RESPONSE,
          w,
          ae
        );
      const g = f.isSpecCompliantForm(F) && he.from(qe("headers")).getContentType();
      let O;
      if (f.isString(g) && /^multipart\/form-data(?:\s*;|$)/i.test(g.trim())) {
        const T = he.parseParameters(g);
        f.hasOwnProp(T, "boundary") && (O = T.boundary);
      }
      if (f.isSpecCompliantForm(F) && $ !== "get" && $ !== "head" && (ke || Q && E || O !== void 0) && (F = rd(
        F,
        l,
        ke ? X : 1 / 0,
        rt,
        O
      ), pe.setContentType(O === void 0 ? F.type : g), Pe = F.size), ke && $ !== "get" && $ !== "head") {
        const T = await M(F);
        if (typeof T == "number" && isFinite(T) && (Pe = T, T > X))
          throw rt();
      }
      const _ = ke && (f.isReadableStream(F) || f.isStream(F)), S = (T, U, W) => So(
        T,
        Ao,
        (V) => {
          if (ke && V > X)
            throw Ve = rt();
          U && U(V);
        },
        W
      );
      if (E && $ !== "get" && $ !== "head" && (Q || _)) {
        if (Pe = Pe ?? await C(pe, F), Pe !== 0 || _) {
          let T = new o(m, {
            method: "POST",
            body: F,
            duplex: "half"
          }), U;
          if (f.isFormData(F) && (U = T.headers.get("content-type")) && pe.setContentType(U), T.body) {
            const [W, V] = Q && go(
              Pe,
              Jn(mo(Q))
            ) || [];
            F = S(T.body, W, V);
          }
        }
      } else if (_ && !d && p && $ !== "get" && $ !== "head")
        F = S(F);
      else if (_ && d && !E && $ !== "get" && $ !== "head")
        throw new A(
          "Stream request bodies are not supported by the current fetch implementation",
          A.ERR_NOT_SUPPORT,
          w,
          ae
        );
      f.isString(mt) || (mt = mt ? "include" : "omit");
      const v = d && "credentials" in o.prototype;
      if (f.isFormData(F)) {
        const T = pe.getContentType();
        T && /^multipart\/form-data/i.test(T) && !/boundary=/i.test(T) && pe.delete("content-type");
      }
      pe.set("User-Agent", "axios/" + Es, !1);
      const R = Ut == null ? Ut : Object.assign(/* @__PURE__ */ Object.create(null), Ut);
      R && (delete R.body, delete R.headers, delete R.method, delete R.signal, delete R.duplex, delete R.credentials);
      const x = Object.assign(/* @__PURE__ */ Object.create(null), R, {
        signal: Ie,
        method: $.toUpperCase(),
        headers: Gi(pe.normalize()),
        body: F,
        duplex: "half",
        credentials: v ? mt : void 0
      });
      d && (f.forEach(N, (T, U) => {
        x[U] === void 0 && (x[U] = T);
      }), x.signal === void 0 && (x.signal = null), x.body === void 0 && (x.body = null)), Y === 0 && (x.redirect = "manual", R && (R.redirect = "manual")), ae = d && new o(m, x);
      let b = await (d ? xe(ae, R) : xe(m, x));
      const I = he.from(b.headers);
      if (Te) {
        const T = f.toFiniteNumber(I.getContentLength());
        if (T != null && T > ee)
          throw new A(
            "maxContentLength size of " + ee + " exceeded",
            A.ERR_BAD_RESPONSE,
            w,
            ae
          );
      }
      const D = P && (oe === "stream" || oe === "response");
      if (P && b.body && (le || Te || D && nt)) {
        const T = {};
        ["status", "statusText", "headers"].forEach((ye) => {
          T[ye] = b[ye];
        });
        const U = f.toFiniteNumber(I.getContentLength()), [W, V] = le && go(
          U,
          Jn(mo(le), !0)
        ) || [];
        let se = 0;
        const de = (ye) => {
          if (Te && (se = ye, se > ee))
            throw Mt = new A(
              "maxContentLength size of " + ee + " exceeded",
              A.ERR_BAD_RESPONSE,
              w,
              ae
            );
          W && W(ye);
        };
        b = new i(
          So(b.body, Ao, de, () => {
            V && V(), nt && nt();
          }),
          T
        );
      }
      oe = oe || "text";
      let L = await j[f.findKey(j, oe) || "text"](
        b,
        w
      );
      if (Te && !P && !D) {
        let T;
        if (L != null && (typeof L.byteLength == "number" ? T = L.byteLength : typeof L.size == "number" ? T = L.size : typeof L == "string" && (T = typeof r == "function" ? new r().encode(L).byteLength : L.length)), typeof T == "number" && T > ee)
          throw new A(
            "maxContentLength size of " + ee + " exceeded",
            A.ERR_BAD_RESPONSE,
            w,
            ae
          );
      }
      return !D && nt && nt(), await new Promise((T, U) => {
        al(T, U, {
          data: L,
          headers: he.from(b.headers),
          status: b.status,
          statusText: b.statusText,
          config: w,
          request: ae
        });
      });
    } catch (G) {
      if (nt && nt(), Ie && Ie.aborted && Ie.reason instanceof A) {
        const a = Ie.reason;
        throw a.config = w, ae && (a.request = ae), G !== a && Object.defineProperty(a, "cause", {
          __proto__: null,
          value: G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), a;
      }
      if (Ve)
        throw ae && !Ve.request && (Ve.request = ae), Ve;
      if (Mt)
        throw Mt;
      if (G instanceof A)
        throw ae && !G.request && (G.request = ae), G;
      if (G && G.name === "TypeError" && /Load failed|fetch/i.test(G.message)) {
        const a = new A(
          "Network Error",
          A.ERR_NETWORK,
          w,
          ae,
          G && G.response
        );
        throw Object.defineProperty(a, "cause", {
          __proto__: null,
          value: G.cause || G,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), a;
      }
      throw A.from(G, G && G.code, w, ae, G && G.response);
    }
  };
}, gd = /* @__PURE__ */ new Map(), yl = /* @__PURE__ */ new WeakSet(), md = (e) => {
  const t = pd(e);
  return t && yl.add(t), t;
}, yd = (e) => yl.has(e), bl = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e && f.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((E) => {
    n && f.hasOwnProp(n, E) && (t[E] = n[E]);
  });
  const { fetch: r, Request: s, Response: o, Blob: i } = t, l = [s, o, r, i];
  let c = l.length, d = c, u, p, y = gd;
  for (; d--; )
    u = l[d], p = y.get(u), p === void 0 && y.set(u, p = d ? /* @__PURE__ */ new Map() : md(t)), y = p;
  return p;
};
bl();
const wn = {
  http: mu,
  xhr: Yu,
  fetch: {
    get: bl
  }
};
f.forEach(wn, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Co = (e) => `- ${e}`, bd = (e) => f.isFunction(e) || e === null || e === !1;
function _d(e, t) {
  e = f.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let l;
    if (s = r, !bd(r) && (s = wn[(l = String(r)).toLowerCase()], s === void 0))
      throw new A(`Unknown adapter '${l}'`);
    if (s && (f.isFunction(s) || (s = s.get(t))))
      break;
    o[l || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(
      ([c, d]) => `adapter ${c} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = n ? i.length > 1 ? `since :
` + i.map(Co).join(`
`) : " " + Co(i[0]) : "as no adapter specified";
    throw new A(
      "There is no suitable adapter to dispatch the request " + l,
      A.ERR_NOT_SUPPORT
    );
  }
  return s;
}
function wd(e) {
  return !!e && (e === wn.xhr || e === wn.http || yd(e));
}
const Sn = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: _d,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: wd,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: wn
};
function _l(e, t) {
  const n = f.getSafeProp(e, "url");
  if (n != null || f.getSafeProp(e, "baseURL"))
    return;
  const r = t(), s = Sn.adapters.http;
  if (!(s && r === s && f.getSafeProp(e, "socketPath")) && Sn.isBuiltinAdapter(r))
    throw new A(
      `Invalid URL: url cannot be ${n === null ? "null" : "undefined"} when baseURL is not set`,
      A.ERR_INVALID_URL,
      e
    );
}
function Dr(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new An(null, e);
}
function Sd() {
  return typeof performance < "u" && f.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function vo(e, t) {
  return Math.max(0, Math.round(e() - t));
}
function Nr(e) {
  const t = f.toSafeFlatObject(e);
  Dr(t), t.headers = he.from(f.getSafeProp(t, "headers")), t.data = Pr.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1);
  const n = Sn.getAdapter(t.adapter || Xt.adapter, t);
  _l(t, () => n);
  const r = Sd(), s = r();
  return n(t).then(
    function(i) {
      Dr(t), i.duration = vo(r, s), t.response = i;
      try {
        i.data = Pr.call(t, t.transformResponse, i);
      } finally {
        delete t.response;
      }
      return i.headers = he.from(i.headers), i;
    },
    function(i) {
      if (!cl(i) && (Dr(t), i && i.response)) {
        i.response.duration = vo(r, s), t.response = i.response;
        try {
          i.response.data = Pr.call(
            t,
            t.transformResponse,
            i.response
          );
        } finally {
          delete t.response;
        }
        i.response.headers = he.from(i.response.headers);
      }
      return Promise.reject(i);
    }
  );
}
const cr = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  cr[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Do = {};
cr.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + Es + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, l) => {
    if (t === !1)
      throw new A(
        s(i, " has been removed" + (n ? " in " + n : "")),
        A.ERR_DEPRECATED
      );
    return n && !Do[i] && (Do[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, l) : !0;
  };
};
cr.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Od(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new A("options must be an object", A.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const o = r[s], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const l = e[o], c = l === void 0 || i(l, o, e);
      if (c !== !0)
        throw new A(
          "option " + o + " must be " + c,
          A.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new A("Unknown option " + o, A.ERR_BAD_OPTION);
  }
}
const Un = {
  assertOptions: Od,
  validators: cr
}, ge = Un.validators, Fr = (e) => {
  if (e == null || f.isPlainObject(e) || e instanceof he)
    return !0;
  try {
    return f.isObject(e) && f.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" && [
      "toJSON",
      "set",
      "get",
      "has",
      "delete",
      "clear",
      "normalize",
      "concat",
      "toString",
      Symbol.iterator
    ].every((t) => f.isFunction(f.getSafeProp(e, t)));
  } catch {
    return !1;
  }
};
let Nt = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new uo(),
      response: new uo()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error)
        try {
          let s = {};
          Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error();
          const o = s.stack;
          let i = "";
          if (typeof o == "string") {
            const l = o.indexOf(`
`);
            i = l === -1 ? "" : o.slice(l + 1);
          }
          if (!r.stack)
            r.stack = i;
          else if (i) {
            const l = i.indexOf(`
`), c = l === -1 ? -1 : i.indexOf(`
`, l + 1), d = c === -1 ? i : i.slice(c + 1), u = String(r.stack), p = pu(r, u), y = p === -1 ? u : u.slice(0, p), E = p === -1 ? "" : u.slice(p);
            y.endsWith(d) || (r.stack = y + `
` + i + E);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = It(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && Un.assertOptions(
      r,
      {
        silentJSONParsing: ge.transitional(ge.boolean),
        forcedJSONParsing: ge.transitional(ge.boolean),
        clarifyTimeoutError: ge.transitional(ge.boolean),
        legacyInterceptorReqResOrdering: ge.transitional(ge.boolean),
        advertiseZstdAcceptEncoding: ge.transitional(ge.boolean),
        validateStatusUndefinedResolves: ge.transitional(ge.boolean),
        encodeBasicAuthUsername: ge.transitional(ge.boolean)
      },
      !1
    ), s != null && (f.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : Un.assertOptions(
      s,
      {
        encode: ge.function,
        serialize: ge.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (f.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Un.assertOptions(
      n,
      {
        baseUrl: ge.spelling("baseURL"),
        withXsrfToken: ge.spelling("withXSRFToken")
      },
      !0
    ), n.method = (f.getSafeProp(n, "method") || f.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const i = f.getSafeProp(o, "common"), l = f.getSafeProp(o, n.method), c = o && f.merge(
      Fr(i) ? i : void 0,
      Fr(l) ? l : void 0
    );
    o && f.forEach(ll.concat("common"), (j) => {
      Fr(f.getSafeProp(o, j)) && delete o[j];
    }), n.headers = he.concat(c, o);
    const d = [];
    let u = !0;
    this.interceptors.request.forEach(function(M) {
      if (typeof M.runWhen == "function" && M.runWhen(n) === !1)
        return;
      u = u && M.synchronous;
      const C = n.transitional || Ss;
      C && C.legacyInterceptorReqResOrdering ? d.unshift(M.fulfilled, M.rejected) : d.push(M.fulfilled, M.rejected);
    });
    const p = [];
    this.interceptors.response.forEach(function(M) {
      p.push(M.fulfilled, M.rejected);
    });
    let y, E = 0, P;
    if (!u) {
      const j = [Nr.bind(this), void 0];
      for (j.unshift(...d), j.push(...p), P = j.length, y = Promise.resolve(n); E < P; )
        y = y.then(j[E++], j[E++]);
      return y;
    }
    P = d.length;
    let N = n;
    for (; E < P; ) {
      const j = d[E++], M = d[E++];
      try {
        N = j ? j(N) : N;
      } catch (C) {
        if (!M) {
          y = Promise.reject(C);
          break;
        }
        try {
          const w = M.call(this, C);
          f.isThenable(w) && (y = Promise.resolve(w).then(
            () => Nr.call(this, N)
          ));
        } catch (w) {
          y = Promise.reject(w);
        }
        break;
      }
    }
    if (!y)
      try {
        y = Nr.call(this, N);
      } catch (j) {
        y = Promise.reject(j);
      }
    for (E = 0, P = p.length; E < P; )
      y = y.then(p[E++], p[E++]);
    return y;
  }
  getUri(t) {
    t = It(this.defaults, t), _l(
      t,
      () => Sn.getAdapter(t.adapter || Xt.adapter, t)
    );
    const n = dl(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return tl(n, t.params, t.paramsSerializer);
  }
};
f.forEach(["delete", "get", "head", "options"], function(t) {
  Nt.prototype[t] = async function(n, r) {
    return this.request(
      It(r || {}, {
        method: t,
        url: n,
        data: r && f.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
f.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return async function(o, i, l) {
      return this.request(
        It(l || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: o,
          data: i
        })
      );
    };
  }
  Nt.prototype[t] = n(), t !== "query" && (Nt.prototype[t + "Form"] = n(!0));
});
let Ed = class wl {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(o) {
      n = o;
    });
    const r = this;
    this.promise.then((s) => {
      if (!r._listeners) return;
      let o = r._listeners.length;
      for (; o-- > 0; )
        r._listeners[o](s);
      r._listeners = null;
    }), this.promise.then = (s) => {
      let o;
      const i = new Promise((l) => {
        r.subscribe(l), o = l;
      }).then(s);
      return i.cancel = function() {
        r.unsubscribe(o);
      }, i;
    }, t(function(o, i, l) {
      r.reason || (r.reason = new An(o, i, l), n(r.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new wl(function(s) {
        t = s;
      }),
      cancel: t
    };
  }
};
function Rd(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function xd(e) {
  return f.isObject(e) && e.isAxiosError === !0;
}
const Mn = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  /**
   * @deprecated Use `ContentTooLarge` instead.
   */
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  /**
   * @deprecated Use `UnprocessableContent` instead.
   */
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(Mn).forEach(([e, t]) => {
  Mn[t] === void 0 && (Mn[t] = e);
});
function Sl(e) {
  const t = new Nt(e), n = ki(Nt.prototype.request, t);
  return f.extend(n, Nt.prototype, t, { allOwnKeys: !0 }), f.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Sl(It(e, s));
  }, n;
}
const ce = Sl(Xt);
ce.Axios = Nt;
ce.CanceledError = An;
ce.CancelToken = Ed;
ce.isCancel = cl;
ce.VERSION = Es;
ce.toFormData = lr;
ce.AxiosError = A;
ce.Cancel = ce.CanceledError;
ce.all = function(t) {
  return Promise.all(t);
};
ce.spread = Rd;
ce.isAxiosError = xd;
ce.mergeConfig = It;
ce.AxiosHeaders = he;
ce.formToJSON = (e) => il(f.isHTMLForm(e) ? new FormData(e) : e);
ce.getAdapter = Sn.getAdapter;
ce.HttpStatusCode = Mn;
ce.default = ce;
const {
  Axios: Kd,
  AxiosError: zd,
  CanceledError: Jd,
  isCancel: Xd,
  CancelToken: Gd,
  VERSION: Yd,
  all: Zd,
  Cancel: Qd,
  isAxiosError: eh,
  spread: th,
  toFormData: nh,
  AxiosHeaders: rh,
  HttpStatusCode: sh,
  formToJSON: oh,
  getAdapter: ih,
  mergeConfig: lh,
  create: ch
} = ce, Ad = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, s] of t)
    n[r] = s;
  return n;
}, Td = { class: "page" }, Pd = { class: "wrapper" }, Cd = { class: "controls" }, vd = ["disabled"], Dd = {
  key: 0,
  class: "counter"
}, Nd = {
  key: 0,
  class: "error-msg",
  role: "alert"
}, Fd = {
  key: 1,
  class: "list"
}, Ld = { class: "card" }, Id = { class: "card-number" }, jd = { class: "card-body" }, Ud = { class: "card-title" }, Md = { class: "card-text" }, Bd = {
  key: 2,
  class: "empty-hint"
}, Hd = {
  __name: "App",
  setup(e) {
    const t = /* @__PURE__ */ gr([]), n = /* @__PURE__ */ gr(!1), r = /* @__PURE__ */ gr("");
    async function s() {
      n.value = !0, r.value = "";
      try {
        const o = await ce.get("https://jsonplaceholder.typicode.com/posts");
        t.value = o.data;
      } catch (o) {
        console.error("Ошибка загрузки:", o), r.value = "Не удалось загрузить данные. Проверьте подключение к интернету.";
      } finally {
        n.value = !1;
      }
    }
    return (o, i) => (yt(), xt("main", Td, [
      Oe("div", Pd, [
        i[1] || (i[1] = Oe("header", { class: "header" }, [
          Oe("h1", { class: "title" }, " Витрина постов"),
          Oe("p", { class: "subtitle" }, "Коллекция записей, загруженных с удалённого сервера")
        ], -1)),
        Oe("div", Cd, [
          Oe("button", {
            class: "btn",
            onClick: s,
            disabled: n.value
          }, At(n.value ? "Загрузка..." : "Загрузить посты"), 9, vd),
          t.value.length ? (yt(), xt("p", Dd, [
            i[0] || (i[0] = ji(" Загружено: ", -1)),
            Oe("strong", null, At(t.value.length), 1)
          ])) : Or("", !0)
        ]),
        r.value ? (yt(), xt("p", Nd, At(r.value), 1)) : Or("", !0),
        t.value.length ? (yt(), xt("ul", Fd, [
          (yt(!0), xt(Fe, null, jc(t.value, (l, c) => (yt(), xt("li", {
            key: l.id
          }, [
            Oe("article", Ld, [
              Oe("span", Id, At(c + 1), 1),
              Oe("div", jd, [
                Oe("h2", Ud, At(l.title), 1),
                Oe("p", Md, At(l.body), 1)
              ])
            ])
          ]))), 128))
        ])) : !n.value && !r.value ? (yt(), xt("p", Bd, " Нажмите на кнопку, чтобы увидеть посты ")) : Or("", !0)
      ]),
      i[2] || (i[2] = Oe("footer", { class: "footer" }, "Лабораторная работа №4 ", -1))
    ]));
  }
}, $d = /* @__PURE__ */ Ad(Hd, [["__scopeId", "data-v-44435db0"]]), Lr = "/mf-vue.css";
function kd() {
  if (!document.querySelector(`link[data-mf-css="${Lr}"]`)) {
    const e = document.createElement("link");
    e.rel = "stylesheet", e.href = Lr, e.dataset.mfCss = Lr, document.head.appendChild(e);
  }
}
let hn = null;
function ah() {
  return Promise.resolve();
}
function fh() {
  const e = document.getElementById("mf-host");
  try {
    kd(), hn = Ga($d), hn.mount(e);
  } catch (t) {
    throw e.innerHTML = '<p class="mf-error">Ошибка mount Vue: ' + t.message + "</p>", t;
  }
  return Promise.resolve();
}
function uh() {
  return hn && (hn.unmount(), hn = null), Promise.resolve();
}
export {
  ah as bootstrap,
  fh as mount,
  uh as unmount
};
