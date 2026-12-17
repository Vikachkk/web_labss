var _s = { exports: {} }, no = {}, Rs = { exports: {} }, se = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ic;
function Gp() {
  if (Ic) return se;
  Ic = 1;
  var o = Symbol.for("react.element"), i = Symbol.for("react.portal"), u = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), d = Symbol.for("react.provider"), p = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), R = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), C = Symbol.iterator;
  function F(S) {
    return S === null || typeof S != "object" ? null : (S = C && S[C] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, ee = Object.assign, X = {};
  function $(S, P, G) {
    this.props = S, this.context = P, this.refs = X, this.updater = G || M;
  }
  $.prototype.isReactComponent = {}, $.prototype.setState = function(S, P) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, P, "setState");
  }, $.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function ue() {
  }
  ue.prototype = $.prototype;
  function W(S, P, G) {
    this.props = S, this.context = P, this.refs = X, this.updater = G || M;
  }
  var A = W.prototype = new ue();
  A.constructor = W, ee(A, $.prototype), A.isPureReactComponent = !0;
  var x = Array.isArray, ie = Object.prototype.hasOwnProperty, Z = { current: null }, ae = { key: !0, ref: !0, __self: !0, __source: !0 };
  function te(S, P, G) {
    var K, oe = {}, le = null, de = null;
    if (P != null) for (K in P.ref !== void 0 && (de = P.ref), P.key !== void 0 && (le = "" + P.key), P) ie.call(P, K) && !ae.hasOwnProperty(K) && (oe[K] = P[K]);
    var ce = arguments.length - 2;
    if (ce === 1) oe.children = G;
    else if (1 < ce) {
      for (var we = Array(ce), ne = 0; ne < ce; ne++) we[ne] = arguments[ne + 2];
      oe.children = we;
    }
    if (S && S.defaultProps) for (K in ce = S.defaultProps, ce) oe[K] === void 0 && (oe[K] = ce[K]);
    return { $$typeof: o, type: S, key: le, ref: de, props: oe, _owner: Z.current };
  }
  function he(S, P) {
    return { $$typeof: o, type: S.type, key: P, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function Ce(S) {
    return typeof S == "object" && S !== null && S.$$typeof === o;
  }
  function ye(S) {
    var P = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(G) {
      return P[G];
    });
  }
  var ge = /\/+/g;
  function Se(S, P) {
    return typeof S == "object" && S !== null && S.key != null ? ye("" + S.key) : P.toString(36);
  }
  function Ke(S, P, G, K, oe) {
    var le = typeof S;
    (le === "undefined" || le === "boolean") && (S = null);
    var de = !1;
    if (S === null) de = !0;
    else switch (le) {
      case "string":
      case "number":
        de = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case o:
          case i:
            de = !0;
        }
    }
    if (de) return de = S, oe = oe(de), S = K === "" ? "." + Se(de, 0) : K, x(oe) ? (G = "", S != null && (G = S.replace(ge, "$&/") + "/"), Ke(oe, P, G, "", function(ne) {
      return ne;
    })) : oe != null && (Ce(oe) && (oe = he(oe, G + (!oe.key || de && de.key === oe.key ? "" : ("" + oe.key).replace(ge, "$&/") + "/") + S)), P.push(oe)), 1;
    if (de = 0, K = K === "" ? "." : K + ":", x(S)) for (var ce = 0; ce < S.length; ce++) {
      le = S[ce];
      var we = K + Se(le, ce);
      de += Ke(le, P, G, we, oe);
    }
    else if (we = F(S), typeof we == "function") for (S = we.call(S), ce = 0; !(le = S.next()).done; ) le = le.value, we = K + Se(le, ce++), de += Ke(le, P, G, we, oe);
    else if (le === "object") throw P = String(S), Error("Objects are not valid as a React child (found: " + (P === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : P) + "). If you meant to render a collection of children, use an array instead.");
    return de;
  }
  function nt(S, P, G) {
    if (S == null) return S;
    var K = [], oe = 0;
    return Ke(S, K, "", "", function(le) {
      return P.call(G, le, oe++);
    }), K;
  }
  function ke(S) {
    if (S._status === -1) {
      var P = S._result;
      P = P(), P.then(function(G) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = G);
      }, function(G) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = G);
      }), S._status === -1 && (S._status = 0, S._result = P);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var ve = { current: null }, j = { transition: null }, q = { ReactCurrentDispatcher: ve, ReactCurrentBatchConfig: j, ReactCurrentOwner: Z };
  function U() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return se.Children = { map: nt, forEach: function(S, P, G) {
    nt(S, function() {
      P.apply(this, arguments);
    }, G);
  }, count: function(S) {
    var P = 0;
    return nt(S, function() {
      P++;
    }), P;
  }, toArray: function(S) {
    return nt(S, function(P) {
      return P;
    }) || [];
  }, only: function(S) {
    if (!Ce(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, se.Component = $, se.Fragment = u, se.Profiler = f, se.PureComponent = W, se.StrictMode = a, se.Suspense = w, se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = q, se.act = U, se.cloneElement = function(S, P, G) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var K = ee({}, S.props), oe = S.key, le = S.ref, de = S._owner;
    if (P != null) {
      if (P.ref !== void 0 && (le = P.ref, de = Z.current), P.key !== void 0 && (oe = "" + P.key), S.type && S.type.defaultProps) var ce = S.type.defaultProps;
      for (we in P) ie.call(P, we) && !ae.hasOwnProperty(we) && (K[we] = P[we] === void 0 && ce !== void 0 ? ce[we] : P[we]);
    }
    var we = arguments.length - 2;
    if (we === 1) K.children = G;
    else if (1 < we) {
      ce = Array(we);
      for (var ne = 0; ne < we; ne++) ce[ne] = arguments[ne + 2];
      K.children = ce;
    }
    return { $$typeof: o, type: S.type, key: oe, ref: le, props: K, _owner: de };
  }, se.createContext = function(S) {
    return S = { $$typeof: p, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: d, _context: S }, S.Consumer = S;
  }, se.createElement = te, se.createFactory = function(S) {
    var P = te.bind(null, S);
    return P.type = S, P;
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(S) {
    return { $$typeof: y, render: S };
  }, se.isValidElement = Ce, se.lazy = function(S) {
    return { $$typeof: O, _payload: { _status: -1, _result: S }, _init: ke };
  }, se.memo = function(S, P) {
    return { $$typeof: R, type: S, compare: P === void 0 ? null : P };
  }, se.startTransition = function(S) {
    var P = j.transition;
    j.transition = {};
    try {
      S();
    } finally {
      j.transition = P;
    }
  }, se.unstable_act = U, se.useCallback = function(S, P) {
    return ve.current.useCallback(S, P);
  }, se.useContext = function(S) {
    return ve.current.useContext(S);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(S) {
    return ve.current.useDeferredValue(S);
  }, se.useEffect = function(S, P) {
    return ve.current.useEffect(S, P);
  }, se.useId = function() {
    return ve.current.useId();
  }, se.useImperativeHandle = function(S, P, G) {
    return ve.current.useImperativeHandle(S, P, G);
  }, se.useInsertionEffect = function(S, P) {
    return ve.current.useInsertionEffect(S, P);
  }, se.useLayoutEffect = function(S, P) {
    return ve.current.useLayoutEffect(S, P);
  }, se.useMemo = function(S, P) {
    return ve.current.useMemo(S, P);
  }, se.useReducer = function(S, P, G) {
    return ve.current.useReducer(S, P, G);
  }, se.useRef = function(S) {
    return ve.current.useRef(S);
  }, se.useState = function(S) {
    return ve.current.useState(S);
  }, se.useSyncExternalStore = function(S, P, G) {
    return ve.current.useSyncExternalStore(S, P, G);
  }, se.useTransition = function() {
    return ve.current.useTransition();
  }, se.version = "18.3.1", se;
}
var Mc;
function Qs() {
  return Mc || (Mc = 1, Rs.exports = Gp()), Rs.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bc;
function Zp() {
  if (Bc) return no;
  Bc = 1;
  var o = Qs(), i = Symbol.for("react.element"), u = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, f = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(y, w, R) {
    var O, C = {}, F = null, M = null;
    R !== void 0 && (F = "" + R), w.key !== void 0 && (F = "" + w.key), w.ref !== void 0 && (M = w.ref);
    for (O in w) a.call(w, O) && !d.hasOwnProperty(O) && (C[O] = w[O]);
    if (y && y.defaultProps) for (O in w = y.defaultProps, w) C[O] === void 0 && (C[O] = w[O]);
    return { $$typeof: i, type: y, key: F, ref: M, props: C, _owner: f.current };
  }
  return no.Fragment = u, no.jsx = p, no.jsxs = p, no;
}
var Hc;
function bp() {
  return Hc || (Hc = 1, _s.exports = Zp()), _s.exports;
}
var _t = bp(), kl = {}, xs = { exports: {} }, at = {}, Os = { exports: {} }, Cs = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $c;
function eh() {
  return $c || ($c = 1, (function(o) {
    function i(j, q) {
      var U = j.length;
      j.push(q);
      e: for (; 0 < U; ) {
        var S = U - 1 >>> 1, P = j[S];
        if (0 < f(P, q)) j[S] = q, j[U] = P, U = S;
        else break e;
      }
    }
    function u(j) {
      return j.length === 0 ? null : j[0];
    }
    function a(j) {
      if (j.length === 0) return null;
      var q = j[0], U = j.pop();
      if (U !== q) {
        j[0] = U;
        e: for (var S = 0, P = j.length, G = P >>> 1; S < G; ) {
          var K = 2 * (S + 1) - 1, oe = j[K], le = K + 1, de = j[le];
          if (0 > f(oe, U)) le < P && 0 > f(de, oe) ? (j[S] = de, j[le] = U, S = le) : (j[S] = oe, j[K] = U, S = K);
          else if (le < P && 0 > f(de, U)) j[S] = de, j[le] = U, S = le;
          else break e;
        }
      }
      return q;
    }
    function f(j, q) {
      var U = j.sortIndex - q.sortIndex;
      return U !== 0 ? U : j.id - q.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      o.unstable_now = function() {
        return d.now();
      };
    } else {
      var p = Date, y = p.now();
      o.unstable_now = function() {
        return p.now() - y;
      };
    }
    var w = [], R = [], O = 1, C = null, F = 3, M = !1, ee = !1, X = !1, $ = typeof setTimeout == "function" ? setTimeout : null, ue = typeof clearTimeout == "function" ? clearTimeout : null, W = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function A(j) {
      for (var q = u(R); q !== null; ) {
        if (q.callback === null) a(R);
        else if (q.startTime <= j) a(R), q.sortIndex = q.expirationTime, i(w, q);
        else break;
        q = u(R);
      }
    }
    function x(j) {
      if (X = !1, A(j), !ee) if (u(w) !== null) ee = !0, ke(ie);
      else {
        var q = u(R);
        q !== null && ve(x, q.startTime - j);
      }
    }
    function ie(j, q) {
      ee = !1, X && (X = !1, ue(te), te = -1), M = !0;
      var U = F;
      try {
        for (A(q), C = u(w); C !== null && (!(C.expirationTime > q) || j && !ye()); ) {
          var S = C.callback;
          if (typeof S == "function") {
            C.callback = null, F = C.priorityLevel;
            var P = S(C.expirationTime <= q);
            q = o.unstable_now(), typeof P == "function" ? C.callback = P : C === u(w) && a(w), A(q);
          } else a(w);
          C = u(w);
        }
        if (C !== null) var G = !0;
        else {
          var K = u(R);
          K !== null && ve(x, K.startTime - q), G = !1;
        }
        return G;
      } finally {
        C = null, F = U, M = !1;
      }
    }
    var Z = !1, ae = null, te = -1, he = 5, Ce = -1;
    function ye() {
      return !(o.unstable_now() - Ce < he);
    }
    function ge() {
      if (ae !== null) {
        var j = o.unstable_now();
        Ce = j;
        var q = !0;
        try {
          q = ae(!0, j);
        } finally {
          q ? Se() : (Z = !1, ae = null);
        }
      } else Z = !1;
    }
    var Se;
    if (typeof W == "function") Se = function() {
      W(ge);
    };
    else if (typeof MessageChannel < "u") {
      var Ke = new MessageChannel(), nt = Ke.port2;
      Ke.port1.onmessage = ge, Se = function() {
        nt.postMessage(null);
      };
    } else Se = function() {
      $(ge, 0);
    };
    function ke(j) {
      ae = j, Z || (Z = !0, Se());
    }
    function ve(j, q) {
      te = $(function() {
        j(o.unstable_now());
      }, q);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, o.unstable_continueExecution = function() {
      ee || M || (ee = !0, ke(ie));
    }, o.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : he = 0 < j ? Math.floor(1e3 / j) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return F;
    }, o.unstable_getFirstCallbackNode = function() {
      return u(w);
    }, o.unstable_next = function(j) {
      switch (F) {
        case 1:
        case 2:
        case 3:
          var q = 3;
          break;
        default:
          q = F;
      }
      var U = F;
      F = q;
      try {
        return j();
      } finally {
        F = U;
      }
    }, o.unstable_pauseExecution = function() {
    }, o.unstable_requestPaint = function() {
    }, o.unstable_runWithPriority = function(j, q) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var U = F;
      F = j;
      try {
        return q();
      } finally {
        F = U;
      }
    }, o.unstable_scheduleCallback = function(j, q, U) {
      var S = o.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? S + U : S) : U = S, j) {
        case 1:
          var P = -1;
          break;
        case 2:
          P = 250;
          break;
        case 5:
          P = 1073741823;
          break;
        case 4:
          P = 1e4;
          break;
        default:
          P = 5e3;
      }
      return P = U + P, j = { id: O++, callback: q, priorityLevel: j, startTime: U, expirationTime: P, sortIndex: -1 }, U > S ? (j.sortIndex = U, i(R, j), u(w) === null && j === u(R) && (X ? (ue(te), te = -1) : X = !0, ve(x, U - S))) : (j.sortIndex = P, i(w, j), ee || M || (ee = !0, ke(ie))), j;
    }, o.unstable_shouldYield = ye, o.unstable_wrapCallback = function(j) {
      var q = F;
      return function() {
        var U = F;
        F = q;
        try {
          return j.apply(this, arguments);
        } finally {
          F = U;
        }
      };
    };
  })(Cs)), Cs;
}
var Vc;
function th() {
  return Vc || (Vc = 1, Os.exports = eh()), Os.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wc;
function nh() {
  if (Wc) return at;
  Wc = 1;
  var o = Qs(), i = th();
  function u(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), f = {};
  function d(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) a.add(t[e]);
  }
  var y = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), w = Object.prototype.hasOwnProperty, R = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, O = {}, C = {};
  function F(e) {
    return w.call(C, e) ? !0 : w.call(O, e) ? !1 : R.test(e) ? C[e] = !0 : (O[e] = !0, !1);
  }
  function M(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function ee(e, t, n, r) {
    if (t === null || typeof t > "u" || M(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function X(e, t, n, r, l, s, c) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = c;
  }
  var $ = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    $[e] = new X(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    $[t] = new X(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    $[e] = new X(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    $[e] = new X(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    $[e] = new X(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    $[e] = new X(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    $[e] = new X(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    $[e] = new X(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    $[e] = new X(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ue = /[\-:]([a-z])/g;
  function W(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ue,
      W
    );
    $[t] = new X(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ue, W);
    $[t] = new X(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ue, W);
    $[t] = new X(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    $[e] = new X(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), $.xlinkHref = new X("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    $[e] = new X(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function A(e, t, n, r) {
    var l = $.hasOwnProperty(t) ? $[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ee(t, n, l, r) && (n = null), r || l === null ? F(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var x = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ie = Symbol.for("react.element"), Z = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), te = Symbol.for("react.strict_mode"), he = Symbol.for("react.profiler"), Ce = Symbol.for("react.provider"), ye = Symbol.for("react.context"), ge = Symbol.for("react.forward_ref"), Se = Symbol.for("react.suspense"), Ke = Symbol.for("react.suspense_list"), nt = Symbol.for("react.memo"), ke = Symbol.for("react.lazy"), ve = Symbol.for("react.offscreen"), j = Symbol.iterator;
  function q(e) {
    return e === null || typeof e != "object" ? null : (e = j && e[j] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Object.assign, S;
  function P(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var G = !1;
  function K(e, t) {
    if (!e || G) return "";
    G = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (_) {
          var r = _;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (_) {
          r = _;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (_) {
          r = _;
        }
        e();
      }
    } catch (_) {
      if (_ && r && typeof _.stack == "string") {
        for (var l = _.stack.split(`
`), s = r.stack.split(`
`), c = l.length - 1, m = s.length - 1; 1 <= c && 0 <= m && l[c] !== s[m]; ) m--;
        for (; 1 <= c && 0 <= m; c--, m--) if (l[c] !== s[m]) {
          if (c !== 1 || m !== 1)
            do
              if (c--, m--, 0 > m || l[c] !== s[m]) {
                var g = `
` + l[c].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= c && 0 <= m);
          break;
        }
      }
    } finally {
      G = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? P(e) : "";
  }
  function oe(e) {
    switch (e.tag) {
      case 5:
        return P(e.type);
      case 16:
        return P("Lazy");
      case 13:
        return P("Suspense");
      case 19:
        return P("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = K(e.type, !1), e;
      case 11:
        return e = K(e.type.render, !1), e;
      case 1:
        return e = K(e.type, !0), e;
      default:
        return "";
    }
  }
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case Z:
        return "Portal";
      case he:
        return "Profiler";
      case te:
        return "StrictMode";
      case Se:
        return "Suspense";
      case Ke:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ye:
        return (e.displayName || "Context") + ".Consumer";
      case Ce:
        return (e._context.displayName || "Context") + ".Provider";
      case ge:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case nt:
        return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
      case ke:
        t = e._payload, e = e._init;
        try {
          return le(e(t));
        } catch {
        }
    }
    return null;
  }
  function de(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return le(t);
      case 8:
        return t === te ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ce(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function we(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ne(e) {
    var t = we(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, s = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(c) {
        r = "" + c, s.call(this, c);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(c) {
        r = "" + c;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function We(e) {
    e._valueTracker || (e._valueTracker = ne(e));
  }
  function Xe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = we(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Mt(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Zt(e, t) {
    var n = t.checked;
    return U({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function En(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ce(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function gr(e, t) {
    t = t.checked, t != null && A(e, "checked", t, !1);
  }
  function vr(e, t) {
    gr(e, t);
    var n = ce(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ft(e, t.type, n) : t.hasOwnProperty("defaultValue") && ft(e, t.type, ce(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function rt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function ft(e, t, n) {
    (t !== "number" || Mt(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var be = Array.isArray;
  function Bt(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ce(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function kn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return U({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function yt(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(u(92));
        if (be(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ce(n) };
  }
  function re(e, t) {
    var n = ce(t.value), r = ce(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function je(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ht(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function xt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ht(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var _n, ho = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (_n = _n || document.createElement("div"), _n.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = _n.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Ot(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var wr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, td = ["Webkit", "ms", "Moz", "O"];
  Object.keys(wr).forEach(function(e) {
    td.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), wr[t] = wr[e];
    });
  });
  function bs(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || wr.hasOwnProperty(e) && wr[e] ? ("" + t).trim() : t + "px";
  }
  function eu(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = bs(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var nd = U({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Fl(e, t) {
    if (t) {
      if (nd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function jl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ul = null;
  function Il(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ml = null, $n = null, Vn = null;
  function tu(e) {
    if (e = Hr(e)) {
      if (typeof Ml != "function") throw Error(u(280));
      var t = e.stateNode;
      t && (t = Uo(t), Ml(e.stateNode, e.type, t));
    }
  }
  function nu(e) {
    $n ? Vn ? Vn.push(e) : Vn = [e] : $n = e;
  }
  function ru() {
    if ($n) {
      var e = $n, t = Vn;
      if (Vn = $n = null, tu(e), t) for (e = 0; e < t.length; e++) tu(t[e]);
    }
  }
  function ou(e, t) {
    return e(t);
  }
  function lu() {
  }
  var Bl = !1;
  function iu(e, t, n) {
    if (Bl) return e(t, n);
    Bl = !0;
    try {
      return ou(e, t, n);
    } finally {
      Bl = !1, ($n !== null || Vn !== null) && (lu(), ru());
    }
  }
  function Sr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Uo(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(u(231, t, typeof n));
    return n;
  }
  var Hl = !1;
  if (y) try {
    var Er = {};
    Object.defineProperty(Er, "passive", { get: function() {
      Hl = !0;
    } }), window.addEventListener("test", Er, Er), window.removeEventListener("test", Er, Er);
  } catch {
    Hl = !1;
  }
  function rd(e, t, n, r, l, s, c, m, g) {
    var _ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, _);
    } catch (N) {
      this.onError(N);
    }
  }
  var kr = !1, mo = null, yo = !1, $l = null, od = { onError: function(e) {
    kr = !0, mo = e;
  } };
  function ld(e, t, n, r, l, s, c, m, g) {
    kr = !1, mo = null, rd.apply(od, arguments);
  }
  function id(e, t, n, r, l, s, c, m, g) {
    if (ld.apply(this, arguments), kr) {
      if (kr) {
        var _ = mo;
        kr = !1, mo = null;
      } else throw Error(u(198));
      yo || (yo = !0, $l = _);
    }
  }
  function Rn(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function su(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function uu(e) {
    if (Rn(e) !== e) throw Error(u(188));
  }
  function sd(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Rn(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var s = l.alternate;
      if (s === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === s.child) {
        for (s = l.child; s; ) {
          if (s === n) return uu(l), e;
          if (s === r) return uu(l), t;
          s = s.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== r.return) n = l, r = s;
      else {
        for (var c = !1, m = l.child; m; ) {
          if (m === n) {
            c = !0, n = l, r = s;
            break;
          }
          if (m === r) {
            c = !0, r = l, n = s;
            break;
          }
          m = m.sibling;
        }
        if (!c) {
          for (m = s.child; m; ) {
            if (m === n) {
              c = !0, n = s, r = l;
              break;
            }
            if (m === r) {
              c = !0, r = s, n = l;
              break;
            }
            m = m.sibling;
          }
          if (!c) throw Error(u(189));
        }
      }
      if (n.alternate !== r) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function au(e) {
    return e = sd(e), e !== null ? cu(e) : null;
  }
  function cu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = cu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var fu = i.unstable_scheduleCallback, du = i.unstable_cancelCallback, ud = i.unstable_shouldYield, ad = i.unstable_requestPaint, Le = i.unstable_now, cd = i.unstable_getCurrentPriorityLevel, Vl = i.unstable_ImmediatePriority, pu = i.unstable_UserBlockingPriority, go = i.unstable_NormalPriority, fd = i.unstable_LowPriority, hu = i.unstable_IdlePriority, vo = null, zt = null;
  function dd(e) {
    if (zt && typeof zt.onCommitFiberRoot == "function") try {
      zt.onCommitFiberRoot(vo, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ct = Math.clz32 ? Math.clz32 : md, pd = Math.log, hd = Math.LN2;
  function md(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (pd(e) / hd | 0) | 0;
  }
  var wo = 64, So = 4194304;
  function _r(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Eo(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, s = e.pingedLanes, c = n & 268435455;
    if (c !== 0) {
      var m = c & ~l;
      m !== 0 ? r = _r(m) : (s &= c, s !== 0 && (r = _r(s)));
    } else c = n & ~l, c !== 0 ? r = _r(c) : s !== 0 && (r = _r(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, s = t & -t, l >= s || l === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ct(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function yd(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function gd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var c = 31 - Ct(s), m = 1 << c, g = l[c];
      g === -1 ? ((m & n) === 0 || (m & r) !== 0) && (l[c] = yd(m, t)) : g <= t && (e.expiredLanes |= m), s &= ~m;
    }
  }
  function Wl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function mu() {
    var e = wo;
    return wo <<= 1, (wo & 4194240) === 0 && (wo = 64), e;
  }
  function Ql(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Rr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ct(t), e[t] = n;
  }
  function vd(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ct(n), s = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~s;
    }
  }
  function ql(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ct(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var me = 0;
  function yu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var gu, Kl, vu, wu, Su, Xl = !1, ko = [], bt = null, en = null, tn = null, xr = /* @__PURE__ */ new Map(), Or = /* @__PURE__ */ new Map(), nn = [], wd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Eu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        bt = null;
        break;
      case "dragenter":
      case "dragleave":
        en = null;
        break;
      case "mouseover":
      case "mouseout":
        tn = null;
        break;
      case "pointerover":
      case "pointerout":
        xr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Or.delete(t.pointerId);
    }
  }
  function Cr(e, t, n, r, l, s) {
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [l] }, t !== null && (t = Hr(t), t !== null && Kl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Sd(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return bt = Cr(bt, e, t, n, r, l), !0;
      case "dragenter":
        return en = Cr(en, e, t, n, r, l), !0;
      case "mouseover":
        return tn = Cr(tn, e, t, n, r, l), !0;
      case "pointerover":
        var s = l.pointerId;
        return xr.set(s, Cr(xr.get(s) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return s = l.pointerId, Or.set(s, Cr(Or.get(s) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function ku(e) {
    var t = xn(e.target);
    if (t !== null) {
      var n = Rn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = su(n), t !== null) {
            e.blockedOn = t, Su(e.priority, function() {
              vu(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function _o(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Yl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ul = r, n.target.dispatchEvent(r), Ul = null;
      } else return t = Hr(n), t !== null && Kl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function _u(e, t, n) {
    _o(e) && n.delete(t);
  }
  function Ed() {
    Xl = !1, bt !== null && _o(bt) && (bt = null), en !== null && _o(en) && (en = null), tn !== null && _o(tn) && (tn = null), xr.forEach(_u), Or.forEach(_u);
  }
  function Pr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Xl || (Xl = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Ed)));
  }
  function Tr(e) {
    function t(l) {
      return Pr(l, e);
    }
    if (0 < ko.length) {
      Pr(ko[0], e);
      for (var n = 1; n < ko.length; n++) {
        var r = ko[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (bt !== null && Pr(bt, e), en !== null && Pr(en, e), tn !== null && Pr(tn, e), xr.forEach(t), Or.forEach(t), n = 0; n < nn.length; n++) r = nn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < nn.length && (n = nn[0], n.blockedOn === null); ) ku(n), n.blockedOn === null && nn.shift();
  }
  var Wn = x.ReactCurrentBatchConfig, Ro = !0;
  function kd(e, t, n, r) {
    var l = me, s = Wn.transition;
    Wn.transition = null;
    try {
      me = 1, Jl(e, t, n, r);
    } finally {
      me = l, Wn.transition = s;
    }
  }
  function _d(e, t, n, r) {
    var l = me, s = Wn.transition;
    Wn.transition = null;
    try {
      me = 4, Jl(e, t, n, r);
    } finally {
      me = l, Wn.transition = s;
    }
  }
  function Jl(e, t, n, r) {
    if (Ro) {
      var l = Yl(e, t, n, r);
      if (l === null) pi(e, t, r, xo, n), Eu(e, r);
      else if (Sd(l, e, t, n, r)) r.stopPropagation();
      else if (Eu(e, r), t & 4 && -1 < wd.indexOf(e)) {
        for (; l !== null; ) {
          var s = Hr(l);
          if (s !== null && gu(s), s = Yl(e, t, n, r), s === null && pi(e, t, r, xo, n), s === l) break;
          l = s;
        }
        l !== null && r.stopPropagation();
      } else pi(e, t, r, null, n);
    }
  }
  var xo = null;
  function Yl(e, t, n, r) {
    if (xo = null, e = Il(r), e = xn(e), e !== null) if (t = Rn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = su(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return xo = e, null;
  }
  function Ru(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (cd()) {
          case Vl:
            return 1;
          case pu:
            return 4;
          case go:
          case fd:
            return 16;
          case hu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var rn = null, Gl = null, Oo = null;
  function xu() {
    if (Oo) return Oo;
    var e, t = Gl, n = t.length, r, l = "value" in rn ? rn.value : rn.textContent, s = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var c = n - e;
    for (r = 1; r <= c && t[n - r] === l[s - r]; r++) ;
    return Oo = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Co(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Po() {
    return !0;
  }
  function Ou() {
    return !1;
  }
  function dt(e) {
    function t(n, r, l, s, c) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = s, this.target = c, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(s) : s[m]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Po : Ou, this.isPropagationStopped = Ou, this;
    }
    return U(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Po);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Po);
    }, persist: function() {
    }, isPersistent: Po }), t;
  }
  var Qn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Zl = dt(Qn), Nr = U({}, Qn, { view: 0, detail: 0 }), Rd = dt(Nr), bl, ei, Lr, To = U({}, Nr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ni, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Lr && (Lr && e.type === "mousemove" ? (bl = e.screenX - Lr.screenX, ei = e.screenY - Lr.screenY) : ei = bl = 0, Lr = e), bl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ei;
  } }), Cu = dt(To), xd = U({}, To, { dataTransfer: 0 }), Od = dt(xd), Cd = U({}, Nr, { relatedTarget: 0 }), ti = dt(Cd), Pd = U({}, Qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Td = dt(Pd), Nd = U({}, Qn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ld = dt(Nd), Ad = U({}, Qn, { data: 0 }), Pu = dt(Ad), Dd = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, zd = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Fd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function jd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fd[e]) ? !!t[e] : !1;
  }
  function ni() {
    return jd;
  }
  var Ud = U({}, Nr, { key: function(e) {
    if (e.key) {
      var t = Dd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Co(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? zd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ni, charCode: function(e) {
    return e.type === "keypress" ? Co(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Co(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Id = dt(Ud), Md = U({}, To, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Tu = dt(Md), Bd = U({}, Nr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ni }), Hd = dt(Bd), $d = U({}, Qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Vd = dt($d), Wd = U({}, To, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qd = dt(Wd), qd = [9, 13, 27, 32], ri = y && "CompositionEvent" in window, Ar = null;
  y && "documentMode" in document && (Ar = document.documentMode);
  var Kd = y && "TextEvent" in window && !Ar, Nu = y && (!ri || Ar && 8 < Ar && 11 >= Ar), Lu = " ", Au = !1;
  function Du(e, t) {
    switch (e) {
      case "keyup":
        return qd.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function zu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var qn = !1;
  function Xd(e, t) {
    switch (e) {
      case "compositionend":
        return zu(t);
      case "keypress":
        return t.which !== 32 ? null : (Au = !0, Lu);
      case "textInput":
        return e = t.data, e === Lu && Au ? null : e;
      default:
        return null;
    }
  }
  function Jd(e, t) {
    if (qn) return e === "compositionend" || !ri && Du(e, t) ? (e = xu(), Oo = Gl = rn = null, qn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Nu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Yd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Fu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yd[e.type] : t === "textarea";
  }
  function ju(e, t, n, r) {
    nu(r), t = zo(t, "onChange"), 0 < t.length && (n = new Zl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Dr = null, zr = null;
  function Gd(e) {
    ea(e, 0);
  }
  function No(e) {
    var t = Gn(e);
    if (Xe(t)) return e;
  }
  function Zd(e, t) {
    if (e === "change") return t;
  }
  var Uu = !1;
  if (y) {
    var oi;
    if (y) {
      var li = "oninput" in document;
      if (!li) {
        var Iu = document.createElement("div");
        Iu.setAttribute("oninput", "return;"), li = typeof Iu.oninput == "function";
      }
      oi = li;
    } else oi = !1;
    Uu = oi && (!document.documentMode || 9 < document.documentMode);
  }
  function Mu() {
    Dr && (Dr.detachEvent("onpropertychange", Bu), zr = Dr = null);
  }
  function Bu(e) {
    if (e.propertyName === "value" && No(zr)) {
      var t = [];
      ju(t, zr, e, Il(e)), iu(Gd, t);
    }
  }
  function bd(e, t, n) {
    e === "focusin" ? (Mu(), Dr = t, zr = n, Dr.attachEvent("onpropertychange", Bu)) : e === "focusout" && Mu();
  }
  function ep(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return No(zr);
  }
  function tp(e, t) {
    if (e === "click") return No(t);
  }
  function np(e, t) {
    if (e === "input" || e === "change") return No(t);
  }
  function rp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Pt = typeof Object.is == "function" ? Object.is : rp;
  function Fr(e, t) {
    if (Pt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!w.call(t, l) || !Pt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Hu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function $u(e, t) {
    var n = Hu(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Hu(n);
    }
  }
  function Vu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Wu() {
    for (var e = window, t = Mt(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Mt(e.document);
    }
    return t;
  }
  function ii(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function op(e) {
    var t = Wu(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Vu(n.ownerDocument.documentElement, n)) {
      if (r !== null && ii(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, s = Math.min(r.start, l);
          r = r.end === void 0 ? s : Math.min(r.end, l), !e.extend && s > r && (l = r, r = s, s = l), l = $u(n, s);
          var c = $u(
            n,
            r
          );
          l && c && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== c.node || e.focusOffset !== c.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(c.node, c.offset)) : (t.setEnd(c.node, c.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var lp = y && "documentMode" in document && 11 >= document.documentMode, Kn = null, si = null, jr = null, ui = !1;
  function Qu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ui || Kn == null || Kn !== Mt(r) || (r = Kn, "selectionStart" in r && ii(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), jr && Fr(jr, r) || (jr = r, r = zo(si, "onSelect"), 0 < r.length && (t = new Zl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Kn)));
  }
  function Lo(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Xn = { animationend: Lo("Animation", "AnimationEnd"), animationiteration: Lo("Animation", "AnimationIteration"), animationstart: Lo("Animation", "AnimationStart"), transitionend: Lo("Transition", "TransitionEnd") }, ai = {}, qu = {};
  y && (qu = document.createElement("div").style, "AnimationEvent" in window || (delete Xn.animationend.animation, delete Xn.animationiteration.animation, delete Xn.animationstart.animation), "TransitionEvent" in window || delete Xn.transitionend.transition);
  function Ao(e) {
    if (ai[e]) return ai[e];
    if (!Xn[e]) return e;
    var t = Xn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in qu) return ai[e] = t[n];
    return e;
  }
  var Ku = Ao("animationend"), Xu = Ao("animationiteration"), Ju = Ao("animationstart"), Yu = Ao("transitionend"), Gu = /* @__PURE__ */ new Map(), Zu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function on(e, t) {
    Gu.set(e, t), d(t, [e]);
  }
  for (var ci = 0; ci < Zu.length; ci++) {
    var fi = Zu[ci], ip = fi.toLowerCase(), sp = fi[0].toUpperCase() + fi.slice(1);
    on(ip, "on" + sp);
  }
  on(Ku, "onAnimationEnd"), on(Xu, "onAnimationIteration"), on(Ju, "onAnimationStart"), on("dblclick", "onDoubleClick"), on("focusin", "onFocus"), on("focusout", "onBlur"), on(Yu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ur = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), up = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ur));
  function bu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, id(r, t, void 0, e), e.currentTarget = null;
  }
  function ea(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var c = r.length - 1; 0 <= c; c--) {
          var m = r[c], g = m.instance, _ = m.currentTarget;
          if (m = m.listener, g !== s && l.isPropagationStopped()) break e;
          bu(l, m, _), s = g;
        }
        else for (c = 0; c < r.length; c++) {
          if (m = r[c], g = m.instance, _ = m.currentTarget, m = m.listener, g !== s && l.isPropagationStopped()) break e;
          bu(l, m, _), s = g;
        }
      }
    }
    if (yo) throw e = $l, yo = !1, $l = null, e;
  }
  function _e(e, t) {
    var n = t[wi];
    n === void 0 && (n = t[wi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ta(t, e, 2, !1), n.add(r));
  }
  function di(e, t, n) {
    var r = 0;
    t && (r |= 4), ta(n, e, r, t);
  }
  var Do = "_reactListening" + Math.random().toString(36).slice(2);
  function Ir(e) {
    if (!e[Do]) {
      e[Do] = !0, a.forEach(function(n) {
        n !== "selectionchange" && (up.has(n) || di(n, !1, e), di(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Do] || (t[Do] = !0, di("selectionchange", !1, t));
    }
  }
  function ta(e, t, n, r) {
    switch (Ru(t)) {
      case 1:
        var l = kd;
        break;
      case 4:
        l = _d;
        break;
      default:
        l = Jl;
    }
    n = l.bind(null, t, n, e), l = void 0, !Hl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function pi(e, t, n, r, l) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var c = r.tag;
      if (c === 3 || c === 4) {
        var m = r.stateNode.containerInfo;
        if (m === l || m.nodeType === 8 && m.parentNode === l) break;
        if (c === 4) for (c = r.return; c !== null; ) {
          var g = c.tag;
          if ((g === 3 || g === 4) && (g = c.stateNode.containerInfo, g === l || g.nodeType === 8 && g.parentNode === l)) return;
          c = c.return;
        }
        for (; m !== null; ) {
          if (c = xn(m), c === null) return;
          if (g = c.tag, g === 5 || g === 6) {
            r = s = c;
            continue e;
          }
          m = m.parentNode;
        }
      }
      r = r.return;
    }
    iu(function() {
      var _ = s, N = Il(n), L = [];
      e: {
        var T = Gu.get(e);
        if (T !== void 0) {
          var I = Zl, H = e;
          switch (e) {
            case "keypress":
              if (Co(n) === 0) break e;
            case "keydown":
            case "keyup":
              I = Id;
              break;
            case "focusin":
              H = "focus", I = ti;
              break;
            case "focusout":
              H = "blur", I = ti;
              break;
            case "beforeblur":
            case "afterblur":
              I = ti;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              I = Cu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = Od;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = Hd;
              break;
            case Ku:
            case Xu:
            case Ju:
              I = Td;
              break;
            case Yu:
              I = Vd;
              break;
            case "scroll":
              I = Rd;
              break;
            case "wheel":
              I = Qd;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = Ld;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = Tu;
          }
          var V = (t & 4) !== 0, Ae = !V && e === "scroll", E = V ? T !== null ? T + "Capture" : null : T;
          V = [];
          for (var v = _, k; v !== null; ) {
            k = v;
            var D = k.stateNode;
            if (k.tag === 5 && D !== null && (k = D, E !== null && (D = Sr(v, E), D != null && V.push(Mr(v, D, k)))), Ae) break;
            v = v.return;
          }
          0 < V.length && (T = new I(T, H, null, n, N), L.push({ event: T, listeners: V }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (T = e === "mouseover" || e === "pointerover", I = e === "mouseout" || e === "pointerout", T && n !== Ul && (H = n.relatedTarget || n.fromElement) && (xn(H) || H[$t])) break e;
          if ((I || T) && (T = N.window === N ? N : (T = N.ownerDocument) ? T.defaultView || T.parentWindow : window, I ? (H = n.relatedTarget || n.toElement, I = _, H = H ? xn(H) : null, H !== null && (Ae = Rn(H), H !== Ae || H.tag !== 5 && H.tag !== 6) && (H = null)) : (I = null, H = _), I !== H)) {
            if (V = Cu, D = "onMouseLeave", E = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (V = Tu, D = "onPointerLeave", E = "onPointerEnter", v = "pointer"), Ae = I == null ? T : Gn(I), k = H == null ? T : Gn(H), T = new V(D, v + "leave", I, n, N), T.target = Ae, T.relatedTarget = k, D = null, xn(N) === _ && (V = new V(E, v + "enter", H, n, N), V.target = k, V.relatedTarget = Ae, D = V), Ae = D, I && H) t: {
              for (V = I, E = H, v = 0, k = V; k; k = Jn(k)) v++;
              for (k = 0, D = E; D; D = Jn(D)) k++;
              for (; 0 < v - k; ) V = Jn(V), v--;
              for (; 0 < k - v; ) E = Jn(E), k--;
              for (; v--; ) {
                if (V === E || E !== null && V === E.alternate) break t;
                V = Jn(V), E = Jn(E);
              }
              V = null;
            }
            else V = null;
            I !== null && na(L, T, I, V, !1), H !== null && Ae !== null && na(L, Ae, H, V, !0);
          }
        }
        e: {
          if (T = _ ? Gn(_) : window, I = T.nodeName && T.nodeName.toLowerCase(), I === "select" || I === "input" && T.type === "file") var Q = Zd;
          else if (Fu(T)) if (Uu) Q = np;
          else {
            Q = ep;
            var J = bd;
          }
          else (I = T.nodeName) && I.toLowerCase() === "input" && (T.type === "checkbox" || T.type === "radio") && (Q = tp);
          if (Q && (Q = Q(e, _))) {
            ju(L, Q, n, N);
            break e;
          }
          J && J(e, T, _), e === "focusout" && (J = T._wrapperState) && J.controlled && T.type === "number" && ft(T, "number", T.value);
        }
        switch (J = _ ? Gn(_) : window, e) {
          case "focusin":
            (Fu(J) || J.contentEditable === "true") && (Kn = J, si = _, jr = null);
            break;
          case "focusout":
            jr = si = Kn = null;
            break;
          case "mousedown":
            ui = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ui = !1, Qu(L, n, N);
            break;
          case "selectionchange":
            if (lp) break;
          case "keydown":
          case "keyup":
            Qu(L, n, N);
        }
        var Y;
        if (ri) e: {
          switch (e) {
            case "compositionstart":
              var b = "onCompositionStart";
              break e;
            case "compositionend":
              b = "onCompositionEnd";
              break e;
            case "compositionupdate":
              b = "onCompositionUpdate";
              break e;
          }
          b = void 0;
        }
        else qn ? Du(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
        b && (Nu && n.locale !== "ko" && (qn || b !== "onCompositionStart" ? b === "onCompositionEnd" && qn && (Y = xu()) : (rn = N, Gl = "value" in rn ? rn.value : rn.textContent, qn = !0)), J = zo(_, b), 0 < J.length && (b = new Pu(b, e, null, n, N), L.push({ event: b, listeners: J }), Y ? b.data = Y : (Y = zu(n), Y !== null && (b.data = Y)))), (Y = Kd ? Xd(e, n) : Jd(e, n)) && (_ = zo(_, "onBeforeInput"), 0 < _.length && (N = new Pu("onBeforeInput", "beforeinput", null, n, N), L.push({ event: N, listeners: _ }), N.data = Y));
      }
      ea(L, t);
    });
  }
  function Mr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function zo(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, s = l.stateNode;
      l.tag === 5 && s !== null && (l = s, s = Sr(e, n), s != null && r.unshift(Mr(e, s, l)), s = Sr(e, t), s != null && r.push(Mr(e, s, l))), e = e.return;
    }
    return r;
  }
  function Jn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function na(e, t, n, r, l) {
    for (var s = t._reactName, c = []; n !== null && n !== r; ) {
      var m = n, g = m.alternate, _ = m.stateNode;
      if (g !== null && g === r) break;
      m.tag === 5 && _ !== null && (m = _, l ? (g = Sr(n, s), g != null && c.unshift(Mr(n, g, m))) : l || (g = Sr(n, s), g != null && c.push(Mr(n, g, m)))), n = n.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var ap = /\r\n?/g, cp = /\u0000|\uFFFD/g;
  function ra(e) {
    return (typeof e == "string" ? e : "" + e).replace(ap, `
`).replace(cp, "");
  }
  function Fo(e, t, n) {
    if (t = ra(t), ra(e) !== t && n) throw Error(u(425));
  }
  function jo() {
  }
  var hi = null, mi = null;
  function yi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var gi = typeof setTimeout == "function" ? setTimeout : void 0, fp = typeof clearTimeout == "function" ? clearTimeout : void 0, oa = typeof Promise == "function" ? Promise : void 0, dp = typeof queueMicrotask == "function" ? queueMicrotask : typeof oa < "u" ? function(e) {
    return oa.resolve(null).then(e).catch(pp);
  } : gi;
  function pp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function vi(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Tr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Tr(t);
  }
  function ln(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function la(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Yn = Math.random().toString(36).slice(2), Ft = "__reactFiber$" + Yn, Br = "__reactProps$" + Yn, $t = "__reactContainer$" + Yn, wi = "__reactEvents$" + Yn, hp = "__reactListeners$" + Yn, mp = "__reactHandles$" + Yn;
  function xn(e) {
    var t = e[Ft];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[$t] || n[Ft]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = la(e); e !== null; ) {
          if (n = e[Ft]) return n;
          e = la(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Hr(e) {
    return e = e[Ft] || e[$t], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Gn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Uo(e) {
    return e[Br] || null;
  }
  var Si = [], Zn = -1;
  function sn(e) {
    return { current: e };
  }
  function Re(e) {
    0 > Zn || (e.current = Si[Zn], Si[Zn] = null, Zn--);
  }
  function Ee(e, t) {
    Zn++, Si[Zn] = e.current, e.current = t;
  }
  var un = {}, Je = sn(un), ot = sn(!1), On = un;
  function bn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return un;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, s;
    for (s in n) l[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function lt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Io() {
    Re(ot), Re(Je);
  }
  function ia(e, t, n) {
    if (Je.current !== un) throw Error(u(168));
    Ee(Je, t), Ee(ot, n);
  }
  function sa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(u(108, de(e) || "Unknown", l));
    return U({}, n, r);
  }
  function Mo(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || un, On = Je.current, Ee(Je, e), Ee(ot, ot.current), !0;
  }
  function ua(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(u(169));
    n ? (e = sa(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, Re(ot), Re(Je), Ee(Je, e)) : Re(ot), Ee(ot, n);
  }
  var Vt = null, Bo = !1, Ei = !1;
  function aa(e) {
    Vt === null ? Vt = [e] : Vt.push(e);
  }
  function yp(e) {
    Bo = !0, aa(e);
  }
  function an() {
    if (!Ei && Vt !== null) {
      Ei = !0;
      var e = 0, t = me;
      try {
        var n = Vt;
        for (me = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Vt = null, Bo = !1;
      } catch (l) {
        throw Vt !== null && (Vt = Vt.slice(e + 1)), fu(Vl, an), l;
      } finally {
        me = t, Ei = !1;
      }
    }
    return null;
  }
  var er = [], tr = 0, Ho = null, $o = 0, gt = [], vt = 0, Cn = null, Wt = 1, Qt = "";
  function Pn(e, t) {
    er[tr++] = $o, er[tr++] = Ho, Ho = e, $o = t;
  }
  function ca(e, t, n) {
    gt[vt++] = Wt, gt[vt++] = Qt, gt[vt++] = Cn, Cn = e;
    var r = Wt;
    e = Qt;
    var l = 32 - Ct(r) - 1;
    r &= ~(1 << l), n += 1;
    var s = 32 - Ct(t) + l;
    if (30 < s) {
      var c = l - l % 5;
      s = (r & (1 << c) - 1).toString(32), r >>= c, l -= c, Wt = 1 << 32 - Ct(t) + l | n << l | r, Qt = s + e;
    } else Wt = 1 << s | n << l | r, Qt = e;
  }
  function ki(e) {
    e.return !== null && (Pn(e, 1), ca(e, 1, 0));
  }
  function _i(e) {
    for (; e === Ho; ) Ho = er[--tr], er[tr] = null, $o = er[--tr], er[tr] = null;
    for (; e === Cn; ) Cn = gt[--vt], gt[vt] = null, Qt = gt[--vt], gt[vt] = null, Wt = gt[--vt], gt[vt] = null;
  }
  var pt = null, ht = null, Oe = !1, Tt = null;
  function fa(e, t) {
    var n = kt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function da(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, pt = e, ht = ln(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, pt = e, ht = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Cn !== null ? { id: Wt, overflow: Qt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = kt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, pt = e, ht = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ri(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function xi(e) {
    if (Oe) {
      var t = ht;
      if (t) {
        var n = t;
        if (!da(e, t)) {
          if (Ri(e)) throw Error(u(418));
          t = ln(n.nextSibling);
          var r = pt;
          t && da(e, t) ? fa(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, pt = e);
        }
      } else {
        if (Ri(e)) throw Error(u(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, pt = e;
      }
    }
  }
  function pa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    pt = e;
  }
  function Vo(e) {
    if (e !== pt) return !1;
    if (!Oe) return pa(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yi(e.type, e.memoizedProps)), t && (t = ht)) {
      if (Ri(e)) throw ha(), Error(u(418));
      for (; t; ) fa(e, t), t = ln(t.nextSibling);
    }
    if (pa(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ht = ln(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ht = null;
      }
    } else ht = pt ? ln(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ha() {
    for (var e = ht; e; ) e = ln(e.nextSibling);
  }
  function nr() {
    ht = pt = null, Oe = !1;
  }
  function Oi(e) {
    Tt === null ? Tt = [e] : Tt.push(e);
  }
  var gp = x.ReactCurrentBatchConfig;
  function $r(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(u(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(u(147, e));
        var l = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(c) {
          var m = l.refs;
          c === null ? delete m[s] : m[s] = c;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function Wo(e, t) {
    throw e = Object.prototype.toString.call(t), Error(u(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function ma(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ya(e) {
    function t(E, v) {
      if (e) {
        var k = E.deletions;
        k === null ? (E.deletions = [v], E.flags |= 16) : k.push(v);
      }
    }
    function n(E, v) {
      if (!e) return null;
      for (; v !== null; ) t(E, v), v = v.sibling;
      return null;
    }
    function r(E, v) {
      for (E = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? E.set(v.key, v) : E.set(v.index, v), v = v.sibling;
      return E;
    }
    function l(E, v) {
      return E = gn(E, v), E.index = 0, E.sibling = null, E;
    }
    function s(E, v, k) {
      return E.index = k, e ? (k = E.alternate, k !== null ? (k = k.index, k < v ? (E.flags |= 2, v) : k) : (E.flags |= 2, v)) : (E.flags |= 1048576, v);
    }
    function c(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function m(E, v, k, D) {
      return v === null || v.tag !== 6 ? (v = gs(k, E.mode, D), v.return = E, v) : (v = l(v, k), v.return = E, v);
    }
    function g(E, v, k, D) {
      var Q = k.type;
      return Q === ae ? N(E, v, k.props.children, D, k.key) : v !== null && (v.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ke && ma(Q) === v.type) ? (D = l(v, k.props), D.ref = $r(E, v, k), D.return = E, D) : (D = hl(k.type, k.key, k.props, null, E.mode, D), D.ref = $r(E, v, k), D.return = E, D);
    }
    function _(E, v, k, D) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== k.containerInfo || v.stateNode.implementation !== k.implementation ? (v = vs(k, E.mode, D), v.return = E, v) : (v = l(v, k.children || []), v.return = E, v);
    }
    function N(E, v, k, D, Q) {
      return v === null || v.tag !== 7 ? (v = jn(k, E.mode, D, Q), v.return = E, v) : (v = l(v, k), v.return = E, v);
    }
    function L(E, v, k) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = gs("" + v, E.mode, k), v.return = E, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case ie:
            return k = hl(v.type, v.key, v.props, null, E.mode, k), k.ref = $r(E, null, v), k.return = E, k;
          case Z:
            return v = vs(v, E.mode, k), v.return = E, v;
          case ke:
            var D = v._init;
            return L(E, D(v._payload), k);
        }
        if (be(v) || q(v)) return v = jn(v, E.mode, k, null), v.return = E, v;
        Wo(E, v);
      }
      return null;
    }
    function T(E, v, k, D) {
      var Q = v !== null ? v.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number") return Q !== null ? null : m(E, v, "" + k, D);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ie:
            return k.key === Q ? g(E, v, k, D) : null;
          case Z:
            return k.key === Q ? _(E, v, k, D) : null;
          case ke:
            return Q = k._init, T(
              E,
              v,
              Q(k._payload),
              D
            );
        }
        if (be(k) || q(k)) return Q !== null ? null : N(E, v, k, D, null);
        Wo(E, k);
      }
      return null;
    }
    function I(E, v, k, D, Q) {
      if (typeof D == "string" && D !== "" || typeof D == "number") return E = E.get(k) || null, m(v, E, "" + D, Q);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case ie:
            return E = E.get(D.key === null ? k : D.key) || null, g(v, E, D, Q);
          case Z:
            return E = E.get(D.key === null ? k : D.key) || null, _(v, E, D, Q);
          case ke:
            var J = D._init;
            return I(E, v, k, J(D._payload), Q);
        }
        if (be(D) || q(D)) return E = E.get(k) || null, N(v, E, D, Q, null);
        Wo(v, D);
      }
      return null;
    }
    function H(E, v, k, D) {
      for (var Q = null, J = null, Y = v, b = v = 0, $e = null; Y !== null && b < k.length; b++) {
        Y.index > b ? ($e = Y, Y = null) : $e = Y.sibling;
        var pe = T(E, Y, k[b], D);
        if (pe === null) {
          Y === null && (Y = $e);
          break;
        }
        e && Y && pe.alternate === null && t(E, Y), v = s(pe, v, b), J === null ? Q = pe : J.sibling = pe, J = pe, Y = $e;
      }
      if (b === k.length) return n(E, Y), Oe && Pn(E, b), Q;
      if (Y === null) {
        for (; b < k.length; b++) Y = L(E, k[b], D), Y !== null && (v = s(Y, v, b), J === null ? Q = Y : J.sibling = Y, J = Y);
        return Oe && Pn(E, b), Q;
      }
      for (Y = r(E, Y); b < k.length; b++) $e = I(Y, E, b, k[b], D), $e !== null && (e && $e.alternate !== null && Y.delete($e.key === null ? b : $e.key), v = s($e, v, b), J === null ? Q = $e : J.sibling = $e, J = $e);
      return e && Y.forEach(function(vn) {
        return t(E, vn);
      }), Oe && Pn(E, b), Q;
    }
    function V(E, v, k, D) {
      var Q = q(k);
      if (typeof Q != "function") throw Error(u(150));
      if (k = Q.call(k), k == null) throw Error(u(151));
      for (var J = Q = null, Y = v, b = v = 0, $e = null, pe = k.next(); Y !== null && !pe.done; b++, pe = k.next()) {
        Y.index > b ? ($e = Y, Y = null) : $e = Y.sibling;
        var vn = T(E, Y, pe.value, D);
        if (vn === null) {
          Y === null && (Y = $e);
          break;
        }
        e && Y && vn.alternate === null && t(E, Y), v = s(vn, v, b), J === null ? Q = vn : J.sibling = vn, J = vn, Y = $e;
      }
      if (pe.done) return n(
        E,
        Y
      ), Oe && Pn(E, b), Q;
      if (Y === null) {
        for (; !pe.done; b++, pe = k.next()) pe = L(E, pe.value, D), pe !== null && (v = s(pe, v, b), J === null ? Q = pe : J.sibling = pe, J = pe);
        return Oe && Pn(E, b), Q;
      }
      for (Y = r(E, Y); !pe.done; b++, pe = k.next()) pe = I(Y, E, b, pe.value, D), pe !== null && (e && pe.alternate !== null && Y.delete(pe.key === null ? b : pe.key), v = s(pe, v, b), J === null ? Q = pe : J.sibling = pe, J = pe);
      return e && Y.forEach(function(Yp) {
        return t(E, Yp);
      }), Oe && Pn(E, b), Q;
    }
    function Ae(E, v, k, D) {
      if (typeof k == "object" && k !== null && k.type === ae && k.key === null && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ie:
            e: {
              for (var Q = k.key, J = v; J !== null; ) {
                if (J.key === Q) {
                  if (Q = k.type, Q === ae) {
                    if (J.tag === 7) {
                      n(E, J.sibling), v = l(J, k.props.children), v.return = E, E = v;
                      break e;
                    }
                  } else if (J.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === ke && ma(Q) === J.type) {
                    n(E, J.sibling), v = l(J, k.props), v.ref = $r(E, J, k), v.return = E, E = v;
                    break e;
                  }
                  n(E, J);
                  break;
                } else t(E, J);
                J = J.sibling;
              }
              k.type === ae ? (v = jn(k.props.children, E.mode, D, k.key), v.return = E, E = v) : (D = hl(k.type, k.key, k.props, null, E.mode, D), D.ref = $r(E, v, k), D.return = E, E = D);
            }
            return c(E);
          case Z:
            e: {
              for (J = k.key; v !== null; ) {
                if (v.key === J) if (v.tag === 4 && v.stateNode.containerInfo === k.containerInfo && v.stateNode.implementation === k.implementation) {
                  n(E, v.sibling), v = l(v, k.children || []), v.return = E, E = v;
                  break e;
                } else {
                  n(E, v);
                  break;
                }
                else t(E, v);
                v = v.sibling;
              }
              v = vs(k, E.mode, D), v.return = E, E = v;
            }
            return c(E);
          case ke:
            return J = k._init, Ae(E, v, J(k._payload), D);
        }
        if (be(k)) return H(E, v, k, D);
        if (q(k)) return V(E, v, k, D);
        Wo(E, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" ? (k = "" + k, v !== null && v.tag === 6 ? (n(E, v.sibling), v = l(v, k), v.return = E, E = v) : (n(E, v), v = gs(k, E.mode, D), v.return = E, E = v), c(E)) : n(E, v);
    }
    return Ae;
  }
  var rr = ya(!0), ga = ya(!1), Qo = sn(null), qo = null, or = null, Ci = null;
  function Pi() {
    Ci = or = qo = null;
  }
  function Ti(e) {
    var t = Qo.current;
    Re(Qo), e._currentValue = t;
  }
  function Ni(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function lr(e, t) {
    qo = e, Ci = or = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (it = !0), e.firstContext = null);
  }
  function wt(e) {
    var t = e._currentValue;
    if (Ci !== e) if (e = { context: e, memoizedValue: t, next: null }, or === null) {
      if (qo === null) throw Error(u(308));
      or = e, qo.dependencies = { lanes: 0, firstContext: e };
    } else or = or.next = e;
    return t;
  }
  var Tn = null;
  function Li(e) {
    Tn === null ? Tn = [e] : Tn.push(e);
  }
  function va(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Li(t)) : (n.next = l.next, l.next = n), t.interleaved = n, qt(e, r);
  }
  function qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var cn = !1;
  function Ai(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function wa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Kt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function fn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (fe & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, qt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Li(r)) : (t.next = l.next, l.next = t), r.interleaved = t, qt(e, n);
  }
  function Ko(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ql(e, n);
    }
  }
  function Sa(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          s === null ? l = s = c : s = s.next = c, n = n.next;
        } while (n !== null);
        s === null ? l = s = t : s = s.next = t;
      } else l = s = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Xo(e, t, n, r) {
    var l = e.updateQueue;
    cn = !1;
    var s = l.firstBaseUpdate, c = l.lastBaseUpdate, m = l.shared.pending;
    if (m !== null) {
      l.shared.pending = null;
      var g = m, _ = g.next;
      g.next = null, c === null ? s = _ : c.next = _, c = g;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, m = N.lastBaseUpdate, m !== c && (m === null ? N.firstBaseUpdate = _ : m.next = _, N.lastBaseUpdate = g));
    }
    if (s !== null) {
      var L = l.baseState;
      c = 0, N = _ = g = null, m = s;
      do {
        var T = m.lane, I = m.eventTime;
        if ((r & T) === T) {
          N !== null && (N = N.next = {
            eventTime: I,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var H = e, V = m;
            switch (T = t, I = n, V.tag) {
              case 1:
                if (H = V.payload, typeof H == "function") {
                  L = H.call(I, L, T);
                  break e;
                }
                L = H;
                break e;
              case 3:
                H.flags = H.flags & -65537 | 128;
              case 0:
                if (H = V.payload, T = typeof H == "function" ? H.call(I, L, T) : H, T == null) break e;
                L = U({}, L, T);
                break e;
              case 2:
                cn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, T = l.effects, T === null ? l.effects = [m] : T.push(m));
        } else I = { eventTime: I, lane: T, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, N === null ? (_ = N = I, g = L) : N = N.next = I, c |= T;
        if (m = m.next, m === null) {
          if (m = l.shared.pending, m === null) break;
          T = m, m = T.next, T.next = null, l.lastBaseUpdate = T, l.shared.pending = null;
        }
      } while (!0);
      if (N === null && (g = L), l.baseState = g, l.firstBaseUpdate = _, l.lastBaseUpdate = N, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          c |= l.lane, l = l.next;
        while (l !== t);
      } else s === null && (l.shared.lanes = 0);
      An |= c, e.lanes = c, e.memoizedState = L;
    }
  }
  function Ea(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(u(191, l));
        l.call(r);
      }
    }
  }
  var Vr = {}, jt = sn(Vr), Wr = sn(Vr), Qr = sn(Vr);
  function Nn(e) {
    if (e === Vr) throw Error(u(174));
    return e;
  }
  function Di(e, t) {
    switch (Ee(Qr, t), Ee(Wr, e), Ee(jt, Vr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : xt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = xt(t, e);
    }
    Re(jt), Ee(jt, t);
  }
  function ir() {
    Re(jt), Re(Wr), Re(Qr);
  }
  function ka(e) {
    Nn(Qr.current);
    var t = Nn(jt.current), n = xt(t, e.type);
    t !== n && (Ee(Wr, e), Ee(jt, n));
  }
  function zi(e) {
    Wr.current === e && (Re(jt), Re(Wr));
  }
  var Pe = sn(0);
  function Jo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Fi = [];
  function ji() {
    for (var e = 0; e < Fi.length; e++) Fi[e]._workInProgressVersionPrimary = null;
    Fi.length = 0;
  }
  var Yo = x.ReactCurrentDispatcher, Ui = x.ReactCurrentBatchConfig, Ln = 0, Te = null, Ue = null, Be = null, Go = !1, qr = !1, Kr = 0, vp = 0;
  function Ye() {
    throw Error(u(321));
  }
  function Ii(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Pt(e[n], t[n])) return !1;
    return !0;
  }
  function Mi(e, t, n, r, l, s) {
    if (Ln = s, Te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Yo.current = e === null || e.memoizedState === null ? kp : _p, e = n(r, l), qr) {
      s = 0;
      do {
        if (qr = !1, Kr = 0, 25 <= s) throw Error(u(301));
        s += 1, Be = Ue = null, t.updateQueue = null, Yo.current = Rp, e = n(r, l);
      } while (qr);
    }
    if (Yo.current = el, t = Ue !== null && Ue.next !== null, Ln = 0, Be = Ue = Te = null, Go = !1, t) throw Error(u(300));
    return e;
  }
  function Bi() {
    var e = Kr !== 0;
    return Kr = 0, e;
  }
  function Ut() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Be === null ? Te.memoizedState = Be = e : Be = Be.next = e, Be;
  }
  function St() {
    if (Ue === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = Be === null ? Te.memoizedState : Be.next;
    if (t !== null) Be = t, Ue = e;
    else {
      if (e === null) throw Error(u(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, Be === null ? Te.memoizedState = Be = e : Be = Be.next = e;
    }
    return Be;
  }
  function Xr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Hi(e) {
    var t = St(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = Ue, l = r.baseQueue, s = n.pending;
    if (s !== null) {
      if (l !== null) {
        var c = l.next;
        l.next = s.next, s.next = c;
      }
      r.baseQueue = l = s, n.pending = null;
    }
    if (l !== null) {
      s = l.next, r = r.baseState;
      var m = c = null, g = null, _ = s;
      do {
        var N = _.lane;
        if ((Ln & N) === N) g !== null && (g = g.next = { lane: 0, action: _.action, hasEagerState: _.hasEagerState, eagerState: _.eagerState, next: null }), r = _.hasEagerState ? _.eagerState : e(r, _.action);
        else {
          var L = {
            lane: N,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          };
          g === null ? (m = g = L, c = r) : g = g.next = L, Te.lanes |= N, An |= N;
        }
        _ = _.next;
      } while (_ !== null && _ !== s);
      g === null ? c = r : g.next = m, Pt(r, t.memoizedState) || (it = !0), t.memoizedState = r, t.baseState = c, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        s = l.lane, Te.lanes |= s, An |= s, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function $i(e) {
    var t = St(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, s = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var c = l = l.next;
      do
        s = e(s, c.action), c = c.next;
      while (c !== l);
      Pt(s, t.memoizedState) || (it = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function _a() {
  }
  function Ra(e, t) {
    var n = Te, r = St(), l = t(), s = !Pt(r.memoizedState, l);
    if (s && (r.memoizedState = l, it = !0), r = r.queue, Vi(Ca.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || Be !== null && Be.memoizedState.tag & 1) {
      if (n.flags |= 2048, Jr(9, Oa.bind(null, n, r, l, t), void 0, null), He === null) throw Error(u(349));
      (Ln & 30) !== 0 || xa(n, t, l);
    }
    return l;
  }
  function xa(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Oa(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Pa(t) && Ta(e);
  }
  function Ca(e, t, n) {
    return n(function() {
      Pa(t) && Ta(e);
    });
  }
  function Pa(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Pt(e, n);
    } catch {
      return !0;
    }
  }
  function Ta(e) {
    var t = qt(e, 1);
    t !== null && Dt(t, e, 1, -1);
  }
  function Na(e) {
    var t = Ut();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Xr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ep.bind(null, Te, e), [t.memoizedState, e];
  }
  function Jr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function La() {
    return St().memoizedState;
  }
  function Zo(e, t, n, r) {
    var l = Ut();
    Te.flags |= e, l.memoizedState = Jr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function bo(e, t, n, r) {
    var l = St();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (Ue !== null) {
      var c = Ue.memoizedState;
      if (s = c.destroy, r !== null && Ii(r, c.deps)) {
        l.memoizedState = Jr(t, n, s, r);
        return;
      }
    }
    Te.flags |= e, l.memoizedState = Jr(1 | t, n, s, r);
  }
  function Aa(e, t) {
    return Zo(8390656, 8, e, t);
  }
  function Vi(e, t) {
    return bo(2048, 8, e, t);
  }
  function Da(e, t) {
    return bo(4, 2, e, t);
  }
  function za(e, t) {
    return bo(4, 4, e, t);
  }
  function Fa(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ja(e, t, n) {
    return n = n != null ? n.concat([e]) : null, bo(4, 4, Fa.bind(null, t, e), n);
  }
  function Wi() {
  }
  function Ua(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ii(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ia(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ii(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ma(e, t, n) {
    return (Ln & 21) === 0 ? (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = n) : (Pt(n, t) || (n = mu(), Te.lanes |= n, An |= n, e.baseState = !0), t);
  }
  function wp(e, t) {
    var n = me;
    me = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ui.transition;
    Ui.transition = {};
    try {
      e(!1), t();
    } finally {
      me = n, Ui.transition = r;
    }
  }
  function Ba() {
    return St().memoizedState;
  }
  function Sp(e, t, n) {
    var r = mn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ha(e)) $a(t, n);
    else if (n = va(e, t, n, r), n !== null) {
      var l = tt();
      Dt(n, e, r, l), Va(n, t, r);
    }
  }
  function Ep(e, t, n) {
    var r = mn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ha(e)) $a(t, l);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var c = t.lastRenderedState, m = s(c, n);
        if (l.hasEagerState = !0, l.eagerState = m, Pt(m, c)) {
          var g = t.interleaved;
          g === null ? (l.next = l, Li(t)) : (l.next = g.next, g.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = va(e, t, l, r), n !== null && (l = tt(), Dt(n, e, r, l), Va(n, t, r));
    }
  }
  function Ha(e) {
    var t = e.alternate;
    return e === Te || t !== null && t === Te;
  }
  function $a(e, t) {
    qr = Go = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Va(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ql(e, n);
    }
  }
  var el = { readContext: wt, useCallback: Ye, useContext: Ye, useEffect: Ye, useImperativeHandle: Ye, useInsertionEffect: Ye, useLayoutEffect: Ye, useMemo: Ye, useReducer: Ye, useRef: Ye, useState: Ye, useDebugValue: Ye, useDeferredValue: Ye, useTransition: Ye, useMutableSource: Ye, useSyncExternalStore: Ye, useId: Ye, unstable_isNewReconciler: !1 }, kp = { readContext: wt, useCallback: function(e, t) {
    return Ut().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: wt, useEffect: Aa, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Zo(
      4194308,
      4,
      Fa.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Zo(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Zo(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Ut();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Ut();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Sp.bind(null, Te, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ut();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Na, useDebugValue: Wi, useDeferredValue: function(e) {
    return Ut().memoizedState = e;
  }, useTransition: function() {
    var e = Na(!1), t = e[0];
    return e = wp.bind(null, e[1]), Ut().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Te, l = Ut();
    if (Oe) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else {
      if (n = t(), He === null) throw Error(u(349));
      (Ln & 30) !== 0 || xa(r, t, n);
    }
    l.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return l.queue = s, Aa(Ca.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Jr(9, Oa.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = Ut(), t = He.identifierPrefix;
    if (Oe) {
      var n = Qt, r = Wt;
      n = (r & ~(1 << 32 - Ct(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Kr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = vp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, _p = {
    readContext: wt,
    useCallback: Ua,
    useContext: wt,
    useEffect: Vi,
    useImperativeHandle: ja,
    useInsertionEffect: Da,
    useLayoutEffect: za,
    useMemo: Ia,
    useReducer: Hi,
    useRef: La,
    useState: function() {
      return Hi(Xr);
    },
    useDebugValue: Wi,
    useDeferredValue: function(e) {
      var t = St();
      return Ma(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = Hi(Xr)[0], t = St().memoizedState;
      return [e, t];
    },
    useMutableSource: _a,
    useSyncExternalStore: Ra,
    useId: Ba,
    unstable_isNewReconciler: !1
  }, Rp = { readContext: wt, useCallback: Ua, useContext: wt, useEffect: Vi, useImperativeHandle: ja, useInsertionEffect: Da, useLayoutEffect: za, useMemo: Ia, useReducer: $i, useRef: La, useState: function() {
    return $i(Xr);
  }, useDebugValue: Wi, useDeferredValue: function(e) {
    var t = St();
    return Ue === null ? t.memoizedState = e : Ma(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = $i(Xr)[0], t = St().memoizedState;
    return [e, t];
  }, useMutableSource: _a, useSyncExternalStore: Ra, useId: Ba, unstable_isNewReconciler: !1 };
  function Nt(e, t) {
    if (e && e.defaultProps) {
      t = U({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Qi(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : U({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var tl = { isMounted: function(e) {
    return (e = e._reactInternals) ? Rn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = tt(), l = mn(e), s = Kt(r, l);
    s.payload = t, n != null && (s.callback = n), t = fn(e, s, l), t !== null && (Dt(t, e, l, r), Ko(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = tt(), l = mn(e), s = Kt(r, l);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = fn(e, s, l), t !== null && (Dt(t, e, l, r), Ko(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = tt(), r = mn(e), l = Kt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = fn(e, l, r), t !== null && (Dt(t, e, r, n), Ko(t, e, r));
  } };
  function Wa(e, t, n, r, l, s, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, c) : t.prototype && t.prototype.isPureReactComponent ? !Fr(n, r) || !Fr(l, s) : !0;
  }
  function Qa(e, t, n) {
    var r = !1, l = un, s = t.contextType;
    return typeof s == "object" && s !== null ? s = wt(s) : (l = lt(t) ? On : Je.current, r = t.contextTypes, s = (r = r != null) ? bn(e, l) : un), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = tl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function qa(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && tl.enqueueReplaceState(t, t.state, null);
  }
  function qi(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ai(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? l.context = wt(s) : (s = lt(t) ? On : Je.current, l.context = bn(e, s)), l.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Qi(e, t, s, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && tl.enqueueReplaceState(l, l.state, null), Xo(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function sr(e, t) {
    try {
      var n = "", r = t;
      do
        n += oe(r), r = r.return;
      while (r);
      var l = n;
    } catch (s) {
      l = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ki(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Xi(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var xp = typeof WeakMap == "function" ? WeakMap : Map;
  function Ka(e, t, n) {
    n = Kt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ul || (ul = !0, as = r), Xi(e, t);
    }, n;
  }
  function Xa(e, t, n) {
    n = Kt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Xi(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      Xi(e, t), typeof r != "function" && (pn === null ? pn = /* @__PURE__ */ new Set([this]) : pn.add(this));
      var c = t.stack;
      this.componentDidCatch(t.value, { componentStack: c !== null ? c : "" });
    }), n;
  }
  function Ja(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new xp();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Mp.bind(null, e, t, n), t.then(e, e));
  }
  function Ya(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ga(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Kt(-1, 1), t.tag = 2, fn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Op = x.ReactCurrentOwner, it = !1;
  function et(e, t, n, r) {
    t.child = e === null ? ga(t, null, n, r) : rr(t, e.child, n, r);
  }
  function Za(e, t, n, r, l) {
    n = n.render;
    var s = t.ref;
    return lr(t, l), r = Mi(e, t, n, r, s, l), n = Bi(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Xt(e, t, l)) : (Oe && n && ki(t), t.flags |= 1, et(e, t, r, l), t.child);
  }
  function ba(e, t, n, r, l) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !ys(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, ec(e, t, s, r, l)) : (e = hl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & l) === 0) {
      var c = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Fr, n(c, r) && e.ref === t.ref) return Xt(e, t, l);
    }
    return t.flags |= 1, e = gn(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ec(e, t, n, r, l) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Fr(s, r) && e.ref === t.ref) if (it = !1, t.pendingProps = r = s, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (it = !0);
      else return t.lanes = e.lanes, Xt(e, t, l);
    }
    return Ji(e, t, n, r, l);
  }
  function tc(e, t, n) {
    var r = t.pendingProps, l = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ee(ar, mt), mt |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ee(ar, mt), mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Ee(ar, mt), mt |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Ee(ar, mt), mt |= r;
    return et(e, t, l, n), t.child;
  }
  function nc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ji(e, t, n, r, l) {
    var s = lt(n) ? On : Je.current;
    return s = bn(t, s), lr(t, l), n = Mi(e, t, n, r, s, l), r = Bi(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Xt(e, t, l)) : (Oe && r && ki(t), t.flags |= 1, et(e, t, n, l), t.child);
  }
  function rc(e, t, n, r, l) {
    if (lt(n)) {
      var s = !0;
      Mo(t);
    } else s = !1;
    if (lr(t, l), t.stateNode === null) rl(e, t), Qa(t, n, r), qi(t, n, r, l), r = !0;
    else if (e === null) {
      var c = t.stateNode, m = t.memoizedProps;
      c.props = m;
      var g = c.context, _ = n.contextType;
      typeof _ == "object" && _ !== null ? _ = wt(_) : (_ = lt(n) ? On : Je.current, _ = bn(t, _));
      var N = n.getDerivedStateFromProps, L = typeof N == "function" || typeof c.getSnapshotBeforeUpdate == "function";
      L || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== r || g !== _) && qa(t, c, r, _), cn = !1;
      var T = t.memoizedState;
      c.state = T, Xo(t, r, c, l), g = t.memoizedState, m !== r || T !== g || ot.current || cn ? (typeof N == "function" && (Qi(t, n, N, r), g = t.memoizedState), (m = cn || Wa(t, n, m, r, T, g, _)) ? (L || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), c.props = r, c.state = g, c.context = _, r = m) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, wa(e, t), m = t.memoizedProps, _ = t.type === t.elementType ? m : Nt(t.type, m), c.props = _, L = t.pendingProps, T = c.context, g = n.contextType, typeof g == "object" && g !== null ? g = wt(g) : (g = lt(n) ? On : Je.current, g = bn(t, g));
      var I = n.getDerivedStateFromProps;
      (N = typeof I == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== L || T !== g) && qa(t, c, r, g), cn = !1, T = t.memoizedState, c.state = T, Xo(t, r, c, l);
      var H = t.memoizedState;
      m !== L || T !== H || ot.current || cn ? (typeof I == "function" && (Qi(t, n, I, r), H = t.memoizedState), (_ = cn || Wa(t, n, _, r, T, H, g) || !1) ? (N || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, H, g), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(r, H, g)), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = H), c.props = r, c.state = H, c.context = g, r = _) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && T === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && T === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Yi(e, t, n, r, s, l);
  }
  function Yi(e, t, n, r, l, s) {
    nc(e, t);
    var c = (t.flags & 128) !== 0;
    if (!r && !c) return l && ua(t, n, !1), Xt(e, t, s);
    r = t.stateNode, Op.current = t;
    var m = c && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && c ? (t.child = rr(t, e.child, null, s), t.child = rr(t, null, m, s)) : et(e, t, m, s), t.memoizedState = r.state, l && ua(t, n, !0), t.child;
  }
  function oc(e) {
    var t = e.stateNode;
    t.pendingContext ? ia(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ia(e, t.context, !1), Di(e, t.containerInfo);
  }
  function lc(e, t, n, r, l) {
    return nr(), Oi(l), t.flags |= 256, et(e, t, n, r), t.child;
  }
  var Gi = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Zi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ic(e, t, n) {
    var r = t.pendingProps, l = Pe.current, s = !1, c = (t.flags & 128) !== 0, m;
    if ((m = c) || (m = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), m ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ee(Pe, l & 1), e === null)
      return xi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (c = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, c = { mode: "hidden", children: c }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = c) : s = ml(c, r, 0, null), e = jn(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Zi(n), t.memoizedState = Gi, e) : bi(t, c));
    if (l = e.memoizedState, l !== null && (m = l.dehydrated, m !== null)) return Cp(e, t, c, r, m, l, n);
    if (s) {
      s = r.fallback, c = t.mode, l = e.child, m = l.sibling;
      var g = { mode: "hidden", children: r.children };
      return (c & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = gn(l, g), r.subtreeFlags = l.subtreeFlags & 14680064), m !== null ? s = gn(m, s) : (s = jn(s, c, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, c = e.child.memoizedState, c = c === null ? Zi(n) : { baseLanes: c.baseLanes | n, cachePool: null, transitions: c.transitions }, s.memoizedState = c, s.childLanes = e.childLanes & ~n, t.memoizedState = Gi, r;
    }
    return s = e.child, e = s.sibling, r = gn(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function bi(e, t) {
    return t = ml({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function nl(e, t, n, r) {
    return r !== null && Oi(r), rr(t, e.child, null, n), e = bi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Cp(e, t, n, r, l, s, c) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ki(Error(u(422))), nl(e, t, c, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, l = t.mode, r = ml({ mode: "visible", children: r.children }, l, 0, null), s = jn(s, l, c, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && rr(t, e.child, null, c), t.child.memoizedState = Zi(c), t.memoizedState = Gi, s);
    if ((t.mode & 1) === 0) return nl(e, t, c, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var m = r.dgst;
      return r = m, s = Error(u(419)), r = Ki(s, r, void 0), nl(e, t, c, r);
    }
    if (m = (c & e.childLanes) !== 0, it || m) {
      if (r = He, r !== null) {
        switch (c & -c) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | c)) !== 0 ? 0 : l, l !== 0 && l !== s.retryLane && (s.retryLane = l, qt(e, l), Dt(r, e, l, -1));
      }
      return ms(), r = Ki(Error(u(421))), nl(e, t, c, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bp.bind(null, e), l._reactRetry = t, null) : (e = s.treeContext, ht = ln(l.nextSibling), pt = t, Oe = !0, Tt = null, e !== null && (gt[vt++] = Wt, gt[vt++] = Qt, gt[vt++] = Cn, Wt = e.id, Qt = e.overflow, Cn = t), t = bi(t, r.children), t.flags |= 4096, t);
  }
  function sc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ni(e.return, t, n);
  }
  function es(e, t, n, r, l) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = l);
  }
  function uc(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, s = r.tail;
    if (et(e, t, r.children, n), r = Pe.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && sc(e, n, t);
        else if (e.tag === 19) sc(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Ee(Pe, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Jo(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), es(t, !1, l, n, s);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Jo(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        es(t, !0, n, null, s);
        break;
      case "together":
        es(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function rl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Xt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), An |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = gn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = gn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Pp(e, t, n) {
    switch (t.tag) {
      case 3:
        oc(t), nr();
        break;
      case 5:
        ka(t);
        break;
      case 1:
        lt(t.type) && Mo(t);
        break;
      case 4:
        Di(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Ee(Qo, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ee(Pe, Pe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ic(e, t, n) : (Ee(Pe, Pe.current & 1), e = Xt(e, t, n), e !== null ? e.sibling : null);
        Ee(Pe, Pe.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return uc(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ee(Pe, Pe.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, tc(e, t, n);
    }
    return Xt(e, t, n);
  }
  var ac, ts, cc, fc;
  ac = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, ts = function() {
  }, cc = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Nn(jt.current);
      var s = null;
      switch (n) {
        case "input":
          l = Zt(e, l), r = Zt(e, r), s = [];
          break;
        case "select":
          l = U({}, l, { value: void 0 }), r = U({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          l = kn(e, l), r = kn(e, r), s = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = jo);
      }
      Fl(n, r);
      var c;
      n = null;
      for (_ in l) if (!r.hasOwnProperty(_) && l.hasOwnProperty(_) && l[_] != null) if (_ === "style") {
        var m = l[_];
        for (c in m) m.hasOwnProperty(c) && (n || (n = {}), n[c] = "");
      } else _ !== "dangerouslySetInnerHTML" && _ !== "children" && _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (f.hasOwnProperty(_) ? s || (s = []) : (s = s || []).push(_, null));
      for (_ in r) {
        var g = r[_];
        if (m = l != null ? l[_] : void 0, r.hasOwnProperty(_) && g !== m && (g != null || m != null)) if (_ === "style") if (m) {
          for (c in m) !m.hasOwnProperty(c) || g && g.hasOwnProperty(c) || (n || (n = {}), n[c] = "");
          for (c in g) g.hasOwnProperty(c) && m[c] !== g[c] && (n || (n = {}), n[c] = g[c]);
        } else n || (s || (s = []), s.push(
          _,
          n
        )), n = g;
        else _ === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, m = m ? m.__html : void 0, g != null && m !== g && (s = s || []).push(_, g)) : _ === "children" ? typeof g != "string" && typeof g != "number" || (s = s || []).push(_, "" + g) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && (f.hasOwnProperty(_) ? (g != null && _ === "onScroll" && _e("scroll", e), s || m === g || (s = [])) : (s = s || []).push(_, g));
      }
      n && (s = s || []).push("style", n);
      var _ = s;
      (t.updateQueue = _) && (t.flags |= 4);
    }
  }, fc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Yr(e, t) {
    if (!Oe) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ge(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Tp(e, t, n) {
    var r = t.pendingProps;
    switch (_i(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ge(t), null;
      case 1:
        return lt(t.type) && Io(), Ge(t), null;
      case 3:
        return r = t.stateNode, ir(), Re(ot), Re(Je), ji(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Vo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Tt !== null && (ds(Tt), Tt = null))), ts(e, t), Ge(t), null;
      case 5:
        zi(t);
        var l = Nn(Qr.current);
        if (n = t.type, e !== null && t.stateNode != null) cc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(u(166));
            return Ge(t), null;
          }
          if (e = Nn(jt.current), Vo(t)) {
            r = t.stateNode, n = t.type;
            var s = t.memoizedProps;
            switch (r[Ft] = t, r[Br] = s, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                _e("cancel", r), _e("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Ur.length; l++) _e(Ur[l], r);
                break;
              case "source":
                _e("error", r);
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  r
                ), _e("load", r);
                break;
              case "details":
                _e("toggle", r);
                break;
              case "input":
                En(r, s), _e("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, _e("invalid", r);
                break;
              case "textarea":
                yt(r, s), _e("invalid", r);
            }
            Fl(n, s), l = null;
            for (var c in s) if (s.hasOwnProperty(c)) {
              var m = s[c];
              c === "children" ? typeof m == "string" ? r.textContent !== m && (s.suppressHydrationWarning !== !0 && Fo(r.textContent, m, e), l = ["children", m]) : typeof m == "number" && r.textContent !== "" + m && (s.suppressHydrationWarning !== !0 && Fo(
                r.textContent,
                m,
                e
              ), l = ["children", "" + m]) : f.hasOwnProperty(c) && m != null && c === "onScroll" && _e("scroll", r);
            }
            switch (n) {
              case "input":
                We(r), rt(r, s, !0);
                break;
              case "textarea":
                We(r), je(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = jo);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            c = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ht(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = c.createElement(n, { is: r.is }) : (e = c.createElement(n), n === "select" && (c = e, r.multiple ? c.multiple = !0 : r.size && (c.size = r.size))) : e = c.createElementNS(e, n), e[Ft] = t, e[Br] = r, ac(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (c = jl(n, r), n) {
                case "dialog":
                  _e("cancel", e), _e("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _e("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Ur.length; l++) _e(Ur[l], e);
                  l = r;
                  break;
                case "source":
                  _e("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  _e(
                    "error",
                    e
                  ), _e("load", e), l = r;
                  break;
                case "details":
                  _e("toggle", e), l = r;
                  break;
                case "input":
                  En(e, r), l = Zt(e, r), _e("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = U({}, r, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  yt(e, r), l = kn(e, r), _e("invalid", e);
                  break;
                default:
                  l = r;
              }
              Fl(n, l), m = l;
              for (s in m) if (m.hasOwnProperty(s)) {
                var g = m[s];
                s === "style" ? eu(e, g) : s === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && ho(e, g)) : s === "children" ? typeof g == "string" ? (n !== "textarea" || g !== "") && Ot(e, g) : typeof g == "number" && Ot(e, "" + g) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (f.hasOwnProperty(s) ? g != null && s === "onScroll" && _e("scroll", e) : g != null && A(e, s, g, c));
              }
              switch (n) {
                case "input":
                  We(e), rt(e, r, !1);
                  break;
                case "textarea":
                  We(e), je(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ce(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? Bt(e, !!r.multiple, s, !1) : r.defaultValue != null && Bt(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = jo);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ge(t), null;
      case 6:
        if (e && t.stateNode != null) fc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(u(166));
          if (n = Nn(Qr.current), Nn(jt.current), Vo(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Ft] = t, (s = r.nodeValue !== n) && (e = pt, e !== null)) switch (e.tag) {
              case 3:
                Fo(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Fo(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ft] = t, t.stateNode = r;
        }
        return Ge(t), null;
      case 13:
        if (Re(Pe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && ht !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ha(), nr(), t.flags |= 98560, s = !1;
          else if (s = Vo(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(u(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(u(317));
              s[Ft] = t;
            } else nr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ge(t), s = !1;
          } else Tt !== null && (ds(Tt), Tt = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Pe.current & 1) !== 0 ? Ie === 0 && (Ie = 3) : ms())), t.updateQueue !== null && (t.flags |= 4), Ge(t), null);
      case 4:
        return ir(), ts(e, t), e === null && Ir(t.stateNode.containerInfo), Ge(t), null;
      case 10:
        return Ti(t.type._context), Ge(t), null;
      case 17:
        return lt(t.type) && Io(), Ge(t), null;
      case 19:
        if (Re(Pe), s = t.memoizedState, s === null) return Ge(t), null;
        if (r = (t.flags & 128) !== 0, c = s.rendering, c === null) if (r) Yr(s, !1);
        else {
          if (Ie !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (c = Jo(e), c !== null) {
              for (t.flags |= 128, Yr(s, !1), r = c.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, c = s.alternate, c === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = c.childLanes, s.lanes = c.lanes, s.child = c.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = c.memoizedProps, s.memoizedState = c.memoizedState, s.updateQueue = c.updateQueue, s.type = c.type, e = c.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ee(Pe, Pe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && Le() > cr && (t.flags |= 128, r = !0, Yr(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Jo(c), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Yr(s, !0), s.tail === null && s.tailMode === "hidden" && !c.alternate && !Oe) return Ge(t), null;
          } else 2 * Le() - s.renderingStartTime > cr && n !== 1073741824 && (t.flags |= 128, r = !0, Yr(s, !1), t.lanes = 4194304);
          s.isBackwards ? (c.sibling = t.child, t.child = c) : (n = s.last, n !== null ? n.sibling = c : t.child = c, s.last = c);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = Le(), t.sibling = null, n = Pe.current, Ee(Pe, r ? n & 1 | 2 : n & 1), t) : (Ge(t), null);
      case 22:
      case 23:
        return hs(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (mt & 1073741824) !== 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function Np(e, t) {
    switch (_i(t), t.tag) {
      case 1:
        return lt(t.type) && Io(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ir(), Re(ot), Re(Je), ji(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return zi(t), null;
      case 13:
        if (Re(Pe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(u(340));
          nr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Re(Pe), null;
      case 4:
        return ir(), null;
      case 10:
        return Ti(t.type._context), null;
      case 22:
      case 23:
        return hs(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ol = !1, Ze = !1, Lp = typeof WeakSet == "function" ? WeakSet : Set, B = null;
  function ur(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ne(e, t, r);
    }
    else n.current = null;
  }
  function ns(e, t, n) {
    try {
      n();
    } catch (r) {
      Ne(e, t, r);
    }
  }
  var dc = !1;
  function Ap(e, t) {
    if (hi = Ro, e = Wu(), ii(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, s = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var c = 0, m = -1, g = -1, _ = 0, N = 0, L = e, T = null;
          t: for (; ; ) {
            for (var I; L !== n || l !== 0 && L.nodeType !== 3 || (m = c + l), L !== s || r !== 0 && L.nodeType !== 3 || (g = c + r), L.nodeType === 3 && (c += L.nodeValue.length), (I = L.firstChild) !== null; )
              T = L, L = I;
            for (; ; ) {
              if (L === e) break t;
              if (T === n && ++_ === l && (m = c), T === s && ++N === r && (g = c), (I = L.nextSibling) !== null) break;
              L = T, T = L.parentNode;
            }
            L = I;
          }
          n = m === -1 || g === -1 ? null : { start: m, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (mi = { focusedElem: e, selectionRange: n }, Ro = !1, B = t; B !== null; ) if (t = B, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, B = e;
    else for (; B !== null; ) {
      t = B;
      try {
        var H = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (H !== null) {
              var V = H.memoizedProps, Ae = H.memoizedState, E = t.stateNode, v = E.getSnapshotBeforeUpdate(t.elementType === t.type ? V : Nt(t.type, V), Ae);
              E.__reactInternalSnapshotBeforeUpdate = v;
            }
            break;
          case 3:
            var k = t.stateNode.containerInfo;
            k.nodeType === 1 ? k.textContent = "" : k.nodeType === 9 && k.documentElement && k.removeChild(k.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(u(163));
        }
      } catch (D) {
        Ne(t, t.return, D);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, B = e;
        break;
      }
      B = t.return;
    }
    return H = dc, dc = !1, H;
  }
  function Gr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var s = l.destroy;
          l.destroy = void 0, s !== void 0 && ns(t, n, s);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function ll(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function rs(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function pc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ft], delete t[Br], delete t[wi], delete t[hp], delete t[mp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function hc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function mc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || hc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function os(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = jo));
    else if (r !== 4 && (e = e.child, e !== null)) for (os(e, t, n), e = e.sibling; e !== null; ) os(e, t, n), e = e.sibling;
  }
  function ls(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ls(e, t, n), e = e.sibling; e !== null; ) ls(e, t, n), e = e.sibling;
  }
  var Qe = null, Lt = !1;
  function dn(e, t, n) {
    for (n = n.child; n !== null; ) yc(e, t, n), n = n.sibling;
  }
  function yc(e, t, n) {
    if (zt && typeof zt.onCommitFiberUnmount == "function") try {
      zt.onCommitFiberUnmount(vo, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ze || ur(n, t);
      case 6:
        var r = Qe, l = Lt;
        Qe = null, dn(e, t, n), Qe = r, Lt = l, Qe !== null && (Lt ? (e = Qe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Qe.removeChild(n.stateNode));
        break;
      case 18:
        Qe !== null && (Lt ? (e = Qe, n = n.stateNode, e.nodeType === 8 ? vi(e.parentNode, n) : e.nodeType === 1 && vi(e, n), Tr(e)) : vi(Qe, n.stateNode));
        break;
      case 4:
        r = Qe, l = Lt, Qe = n.stateNode.containerInfo, Lt = !0, dn(e, t, n), Qe = r, Lt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var s = l, c = s.destroy;
            s = s.tag, c !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && ns(n, t, c), l = l.next;
          } while (l !== r);
        }
        dn(e, t, n);
        break;
      case 1:
        if (!Ze && (ur(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (m) {
          Ne(n, t, m);
        }
        dn(e, t, n);
        break;
      case 21:
        dn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ze = (r = Ze) || n.memoizedState !== null, dn(e, t, n), Ze = r) : dn(e, t, n);
        break;
      default:
        dn(e, t, n);
    }
  }
  function gc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Lp()), t.forEach(function(r) {
        var l = Hp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function At(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var s = e, c = t, m = c;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              Qe = m.stateNode, Lt = !1;
              break e;
            case 3:
              Qe = m.stateNode.containerInfo, Lt = !0;
              break e;
            case 4:
              Qe = m.stateNode.containerInfo, Lt = !0;
              break e;
          }
          m = m.return;
        }
        if (Qe === null) throw Error(u(160));
        yc(s, c, l), Qe = null, Lt = !1;
        var g = l.alternate;
        g !== null && (g.return = null), l.return = null;
      } catch (_) {
        Ne(l, t, _);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) vc(t, e), t = t.sibling;
  }
  function vc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (At(t, e), It(e), r & 4) {
          try {
            Gr(3, e, e.return), ll(3, e);
          } catch (V) {
            Ne(e, e.return, V);
          }
          try {
            Gr(5, e, e.return);
          } catch (V) {
            Ne(e, e.return, V);
          }
        }
        break;
      case 1:
        At(t, e), It(e), r & 512 && n !== null && ur(n, n.return);
        break;
      case 5:
        if (At(t, e), It(e), r & 512 && n !== null && ur(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Ot(l, "");
          } catch (V) {
            Ne(e, e.return, V);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var s = e.memoizedProps, c = n !== null ? n.memoizedProps : s, m = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            m === "input" && s.type === "radio" && s.name != null && gr(l, s), jl(m, c);
            var _ = jl(m, s);
            for (c = 0; c < g.length; c += 2) {
              var N = g[c], L = g[c + 1];
              N === "style" ? eu(l, L) : N === "dangerouslySetInnerHTML" ? ho(l, L) : N === "children" ? Ot(l, L) : A(l, N, L, _);
            }
            switch (m) {
              case "input":
                vr(l, s);
                break;
              case "textarea":
                re(l, s);
                break;
              case "select":
                var T = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!s.multiple;
                var I = s.value;
                I != null ? Bt(l, !!s.multiple, I, !1) : T !== !!s.multiple && (s.defaultValue != null ? Bt(
                  l,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : Bt(l, !!s.multiple, s.multiple ? [] : "", !1));
            }
            l[Br] = s;
          } catch (V) {
            Ne(e, e.return, V);
          }
        }
        break;
      case 6:
        if (At(t, e), It(e), r & 4) {
          if (e.stateNode === null) throw Error(u(162));
          l = e.stateNode, s = e.memoizedProps;
          try {
            l.nodeValue = s;
          } catch (V) {
            Ne(e, e.return, V);
          }
        }
        break;
      case 3:
        if (At(t, e), It(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Tr(t.containerInfo);
        } catch (V) {
          Ne(e, e.return, V);
        }
        break;
      case 4:
        At(t, e), It(e);
        break;
      case 13:
        At(t, e), It(e), l = e.child, l.flags & 8192 && (s = l.memoizedState !== null, l.stateNode.isHidden = s, !s || l.alternate !== null && l.alternate.memoizedState !== null || (us = Le())), r & 4 && gc(e);
        break;
      case 22:
        if (N = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (_ = Ze) || N, At(t, e), Ze = _) : At(t, e), It(e), r & 8192) {
          if (_ = e.memoizedState !== null, (e.stateNode.isHidden = _) && !N && (e.mode & 1) !== 0) for (B = e, N = e.child; N !== null; ) {
            for (L = B = N; B !== null; ) {
              switch (T = B, I = T.child, T.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gr(4, T, T.return);
                  break;
                case 1:
                  ur(T, T.return);
                  var H = T.stateNode;
                  if (typeof H.componentWillUnmount == "function") {
                    r = T, n = T.return;
                    try {
                      t = r, H.props = t.memoizedProps, H.state = t.memoizedState, H.componentWillUnmount();
                    } catch (V) {
                      Ne(r, n, V);
                    }
                  }
                  break;
                case 5:
                  ur(T, T.return);
                  break;
                case 22:
                  if (T.memoizedState !== null) {
                    Ec(L);
                    continue;
                  }
              }
              I !== null ? (I.return = T, B = I) : Ec(L);
            }
            N = N.sibling;
          }
          e: for (N = null, L = e; ; ) {
            if (L.tag === 5) {
              if (N === null) {
                N = L;
                try {
                  l = L.stateNode, _ ? (s = l.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (m = L.stateNode, g = L.memoizedProps.style, c = g != null && g.hasOwnProperty("display") ? g.display : null, m.style.display = bs("display", c));
                } catch (V) {
                  Ne(e, e.return, V);
                }
              }
            } else if (L.tag === 6) {
              if (N === null) try {
                L.stateNode.nodeValue = _ ? "" : L.memoizedProps;
              } catch (V) {
                Ne(e, e.return, V);
              }
            } else if ((L.tag !== 22 && L.tag !== 23 || L.memoizedState === null || L === e) && L.child !== null) {
              L.child.return = L, L = L.child;
              continue;
            }
            if (L === e) break e;
            for (; L.sibling === null; ) {
              if (L.return === null || L.return === e) break e;
              N === L && (N = null), L = L.return;
            }
            N === L && (N = null), L.sibling.return = L.return, L = L.sibling;
          }
        }
        break;
      case 19:
        At(t, e), It(e), r & 4 && gc(e);
        break;
      case 21:
        break;
      default:
        At(
          t,
          e
        ), It(e);
    }
  }
  function It(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (hc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(u(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Ot(l, ""), r.flags &= -33);
            var s = mc(e);
            ls(e, s, l);
            break;
          case 3:
          case 4:
            var c = r.stateNode.containerInfo, m = mc(e);
            os(e, m, c);
            break;
          default:
            throw Error(u(161));
        }
      } catch (g) {
        Ne(e, e.return, g);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Dp(e, t, n) {
    B = e, wc(e);
  }
  function wc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; B !== null; ) {
      var l = B, s = l.child;
      if (l.tag === 22 && r) {
        var c = l.memoizedState !== null || ol;
        if (!c) {
          var m = l.alternate, g = m !== null && m.memoizedState !== null || Ze;
          m = ol;
          var _ = Ze;
          if (ol = c, (Ze = g) && !_) for (B = l; B !== null; ) c = B, g = c.child, c.tag === 22 && c.memoizedState !== null ? kc(l) : g !== null ? (g.return = c, B = g) : kc(l);
          for (; s !== null; ) B = s, wc(s), s = s.sibling;
          B = l, ol = m, Ze = _;
        }
        Sc(e);
      } else (l.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = l, B = s) : Sc(e);
    }
  }
  function Sc(e) {
    for (; B !== null; ) {
      var t = B;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || ll(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ze) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Nt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && Ea(t, s, r);
              break;
            case 3:
              var c = t.updateQueue;
              if (c !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Ea(t, c, n);
              }
              break;
            case 5:
              var m = t.stateNode;
              if (n === null && t.flags & 4) {
                n = m;
                var g = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    g.autoFocus && n.focus();
                    break;
                  case "img":
                    g.src && (n.src = g.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var _ = t.alternate;
                if (_ !== null) {
                  var N = _.memoizedState;
                  if (N !== null) {
                    var L = N.dehydrated;
                    L !== null && Tr(L);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(u(163));
          }
          Ze || t.flags & 512 && rs(t);
        } catch (T) {
          Ne(t, t.return, T);
        }
      }
      if (t === e) {
        B = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, B = n;
        break;
      }
      B = t.return;
    }
  }
  function Ec(e) {
    for (; B !== null; ) {
      var t = B;
      if (t === e) {
        B = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, B = n;
        break;
      }
      B = t.return;
    }
  }
  function kc(e) {
    for (; B !== null; ) {
      var t = B;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ll(4, t);
            } catch (g) {
              Ne(t, n, g);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (g) {
                Ne(t, l, g);
              }
            }
            var s = t.return;
            try {
              rs(t);
            } catch (g) {
              Ne(t, s, g);
            }
            break;
          case 5:
            var c = t.return;
            try {
              rs(t);
            } catch (g) {
              Ne(t, c, g);
            }
        }
      } catch (g) {
        Ne(t, t.return, g);
      }
      if (t === e) {
        B = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, B = m;
        break;
      }
      B = t.return;
    }
  }
  var zp = Math.ceil, il = x.ReactCurrentDispatcher, is = x.ReactCurrentOwner, Et = x.ReactCurrentBatchConfig, fe = 0, He = null, ze = null, qe = 0, mt = 0, ar = sn(0), Ie = 0, Zr = null, An = 0, sl = 0, ss = 0, br = null, st = null, us = 0, cr = 1 / 0, Jt = null, ul = !1, as = null, pn = null, al = !1, hn = null, cl = 0, eo = 0, cs = null, fl = -1, dl = 0;
  function tt() {
    return (fe & 6) !== 0 ? Le() : fl !== -1 ? fl : fl = Le();
  }
  function mn(e) {
    return (e.mode & 1) === 0 ? 1 : (fe & 2) !== 0 && qe !== 0 ? qe & -qe : gp.transition !== null ? (dl === 0 && (dl = mu()), dl) : (e = me, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ru(e.type)), e);
  }
  function Dt(e, t, n, r) {
    if (50 < eo) throw eo = 0, cs = null, Error(u(185));
    Rr(e, n, r), ((fe & 2) === 0 || e !== He) && (e === He && ((fe & 2) === 0 && (sl |= n), Ie === 4 && yn(e, qe)), ut(e, r), n === 1 && fe === 0 && (t.mode & 1) === 0 && (cr = Le() + 500, Bo && an()));
  }
  function ut(e, t) {
    var n = e.callbackNode;
    gd(e, t);
    var r = Eo(e, e === He ? qe : 0);
    if (r === 0) n !== null && du(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && du(n), t === 1) e.tag === 0 ? yp(Rc.bind(null, e)) : aa(Rc.bind(null, e)), dp(function() {
        (fe & 6) === 0 && an();
      }), n = null;
      else {
        switch (yu(r)) {
          case 1:
            n = Vl;
            break;
          case 4:
            n = pu;
            break;
          case 16:
            n = go;
            break;
          case 536870912:
            n = hu;
            break;
          default:
            n = go;
        }
        n = Ac(n, _c.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function _c(e, t) {
    if (fl = -1, dl = 0, (fe & 6) !== 0) throw Error(u(327));
    var n = e.callbackNode;
    if (fr() && e.callbackNode !== n) return null;
    var r = Eo(e, e === He ? qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = pl(e, r);
    else {
      t = r;
      var l = fe;
      fe |= 2;
      var s = Oc();
      (He !== e || qe !== t) && (Jt = null, cr = Le() + 500, zn(e, t));
      do
        try {
          Up();
          break;
        } catch (m) {
          xc(e, m);
        }
      while (!0);
      Pi(), il.current = s, fe = l, ze !== null ? t = 0 : (He = null, qe = 0, t = Ie);
    }
    if (t !== 0) {
      if (t === 2 && (l = Wl(e), l !== 0 && (r = l, t = fs(e, l))), t === 1) throw n = Zr, zn(e, 0), yn(e, r), ut(e, Le()), n;
      if (t === 6) yn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Fp(l) && (t = pl(e, r), t === 2 && (s = Wl(e), s !== 0 && (r = s, t = fs(e, s))), t === 1)) throw n = Zr, zn(e, 0), yn(e, r), ut(e, Le()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            Fn(e, st, Jt);
            break;
          case 3:
            if (yn(e, r), (r & 130023424) === r && (t = us + 500 - Le(), 10 < t)) {
              if (Eo(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                tt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = gi(Fn.bind(null, e, st, Jt), t);
              break;
            }
            Fn(e, st, Jt);
            break;
          case 4:
            if (yn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var c = 31 - Ct(r);
              s = 1 << c, c = t[c], c > l && (l = c), r &= ~s;
            }
            if (r = l, r = Le() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * zp(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = gi(Fn.bind(null, e, st, Jt), r);
              break;
            }
            Fn(e, st, Jt);
            break;
          case 5:
            Fn(e, st, Jt);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return ut(e, Le()), e.callbackNode === n ? _c.bind(null, e) : null;
  }
  function fs(e, t) {
    var n = br;
    return e.current.memoizedState.isDehydrated && (zn(e, t).flags |= 256), e = pl(e, t), e !== 2 && (t = st, st = n, t !== null && ds(t)), e;
  }
  function ds(e) {
    st === null ? st = e : st.push.apply(st, e);
  }
  function Fp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], s = l.getSnapshot;
          l = l.value;
          try {
            if (!Pt(s(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function yn(e, t) {
    for (t &= ~ss, t &= ~sl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ct(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Rc(e) {
    if ((fe & 6) !== 0) throw Error(u(327));
    fr();
    var t = Eo(e, 0);
    if ((t & 1) === 0) return ut(e, Le()), null;
    var n = pl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Wl(e);
      r !== 0 && (t = r, n = fs(e, r));
    }
    if (n === 1) throw n = Zr, zn(e, 0), yn(e, t), ut(e, Le()), n;
    if (n === 6) throw Error(u(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Fn(e, st, Jt), ut(e, Le()), null;
  }
  function ps(e, t) {
    var n = fe;
    fe |= 1;
    try {
      return e(t);
    } finally {
      fe = n, fe === 0 && (cr = Le() + 500, Bo && an());
    }
  }
  function Dn(e) {
    hn !== null && hn.tag === 0 && (fe & 6) === 0 && fr();
    var t = fe;
    fe |= 1;
    var n = Et.transition, r = me;
    try {
      if (Et.transition = null, me = 1, e) return e();
    } finally {
      me = r, Et.transition = n, fe = t, (fe & 6) === 0 && an();
    }
  }
  function hs() {
    mt = ar.current, Re(ar);
  }
  function zn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, fp(n)), ze !== null) for (n = ze.return; n !== null; ) {
      var r = n;
      switch (_i(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Io();
          break;
        case 3:
          ir(), Re(ot), Re(Je), ji();
          break;
        case 5:
          zi(r);
          break;
        case 4:
          ir();
          break;
        case 13:
          Re(Pe);
          break;
        case 19:
          Re(Pe);
          break;
        case 10:
          Ti(r.type._context);
          break;
        case 22:
        case 23:
          hs();
      }
      n = n.return;
    }
    if (He = e, ze = e = gn(e.current, null), qe = mt = t, Ie = 0, Zr = null, ss = sl = An = 0, st = br = null, Tn !== null) {
      for (t = 0; t < Tn.length; t++) if (n = Tn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, s = n.pending;
        if (s !== null) {
          var c = s.next;
          s.next = l, r.next = c;
        }
        n.pending = r;
      }
      Tn = null;
    }
    return e;
  }
  function xc(e, t) {
    do {
      var n = ze;
      try {
        if (Pi(), Yo.current = el, Go) {
          for (var r = Te.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Go = !1;
        }
        if (Ln = 0, Be = Ue = Te = null, qr = !1, Kr = 0, is.current = null, n === null || n.return === null) {
          Ie = 1, Zr = t, ze = null;
          break;
        }
        e: {
          var s = e, c = n.return, m = n, g = t;
          if (t = qe, m.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var _ = g, N = m, L = N.tag;
            if ((N.mode & 1) === 0 && (L === 0 || L === 11 || L === 15)) {
              var T = N.alternate;
              T ? (N.updateQueue = T.updateQueue, N.memoizedState = T.memoizedState, N.lanes = T.lanes) : (N.updateQueue = null, N.memoizedState = null);
            }
            var I = Ya(c);
            if (I !== null) {
              I.flags &= -257, Ga(I, c, m, s, t), I.mode & 1 && Ja(s, _, t), t = I, g = _;
              var H = t.updateQueue;
              if (H === null) {
                var V = /* @__PURE__ */ new Set();
                V.add(g), t.updateQueue = V;
              } else H.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ja(s, _, t), ms();
                break e;
              }
              g = Error(u(426));
            }
          } else if (Oe && m.mode & 1) {
            var Ae = Ya(c);
            if (Ae !== null) {
              (Ae.flags & 65536) === 0 && (Ae.flags |= 256), Ga(Ae, c, m, s, t), Oi(sr(g, m));
              break e;
            }
          }
          s = g = sr(g, m), Ie !== 4 && (Ie = 2), br === null ? br = [s] : br.push(s), s = c;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var E = Ka(s, g, t);
                Sa(s, E);
                break e;
              case 1:
                m = g;
                var v = s.type, k = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || k !== null && typeof k.componentDidCatch == "function" && (pn === null || !pn.has(k)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var D = Xa(s, m, t);
                  Sa(s, D);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        Pc(n);
      } catch (Q) {
        t = Q, ze === n && n !== null && (ze = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Oc() {
    var e = il.current;
    return il.current = el, e === null ? el : e;
  }
  function ms() {
    (Ie === 0 || Ie === 3 || Ie === 2) && (Ie = 4), He === null || (An & 268435455) === 0 && (sl & 268435455) === 0 || yn(He, qe);
  }
  function pl(e, t) {
    var n = fe;
    fe |= 2;
    var r = Oc();
    (He !== e || qe !== t) && (Jt = null, zn(e, t));
    do
      try {
        jp();
        break;
      } catch (l) {
        xc(e, l);
      }
    while (!0);
    if (Pi(), fe = n, il.current = r, ze !== null) throw Error(u(261));
    return He = null, qe = 0, Ie;
  }
  function jp() {
    for (; ze !== null; ) Cc(ze);
  }
  function Up() {
    for (; ze !== null && !ud(); ) Cc(ze);
  }
  function Cc(e) {
    var t = Lc(e.alternate, e, mt);
    e.memoizedProps = e.pendingProps, t === null ? Pc(e) : ze = t, is.current = null;
  }
  function Pc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Tp(n, t, mt), n !== null) {
          ze = n;
          return;
        }
      } else {
        if (n = Np(n, t), n !== null) {
          n.flags &= 32767, ze = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ie = 6, ze = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        ze = t;
        return;
      }
      ze = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function Fn(e, t, n) {
    var r = me, l = Et.transition;
    try {
      Et.transition = null, me = 1, Ip(e, t, n, r);
    } finally {
      Et.transition = l, me = r;
    }
    return null;
  }
  function Ip(e, t, n, r) {
    do
      fr();
    while (hn !== null);
    if ((fe & 6) !== 0) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(u(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (vd(e, s), e === He && (ze = He = null, qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || al || (al = !0, Ac(go, function() {
      return fr(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = Et.transition, Et.transition = null;
      var c = me;
      me = 1;
      var m = fe;
      fe |= 4, is.current = null, Ap(e, n), vc(n, e), op(mi), Ro = !!hi, mi = hi = null, e.current = n, Dp(n), ad(), fe = m, me = c, Et.transition = s;
    } else e.current = n;
    if (al && (al = !1, hn = e, cl = l), s = e.pendingLanes, s === 0 && (pn = null), dd(n.stateNode), ut(e, Le()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ul) throw ul = !1, e = as, as = null, e;
    return (cl & 1) !== 0 && e.tag !== 0 && fr(), s = e.pendingLanes, (s & 1) !== 0 ? e === cs ? eo++ : (eo = 0, cs = e) : eo = 0, an(), null;
  }
  function fr() {
    if (hn !== null) {
      var e = yu(cl), t = Et.transition, n = me;
      try {
        if (Et.transition = null, me = 16 > e ? 16 : e, hn === null) var r = !1;
        else {
          if (e = hn, hn = null, cl = 0, (fe & 6) !== 0) throw Error(u(331));
          var l = fe;
          for (fe |= 4, B = e.current; B !== null; ) {
            var s = B, c = s.child;
            if ((B.flags & 16) !== 0) {
              var m = s.deletions;
              if (m !== null) {
                for (var g = 0; g < m.length; g++) {
                  var _ = m[g];
                  for (B = _; B !== null; ) {
                    var N = B;
                    switch (N.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gr(8, N, s);
                    }
                    var L = N.child;
                    if (L !== null) L.return = N, B = L;
                    else for (; B !== null; ) {
                      N = B;
                      var T = N.sibling, I = N.return;
                      if (pc(N), N === _) {
                        B = null;
                        break;
                      }
                      if (T !== null) {
                        T.return = I, B = T;
                        break;
                      }
                      B = I;
                    }
                  }
                }
                var H = s.alternate;
                if (H !== null) {
                  var V = H.child;
                  if (V !== null) {
                    H.child = null;
                    do {
                      var Ae = V.sibling;
                      V.sibling = null, V = Ae;
                    } while (V !== null);
                  }
                }
                B = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && c !== null) c.return = s, B = c;
            else e: for (; B !== null; ) {
              if (s = B, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Gr(9, s, s.return);
              }
              var E = s.sibling;
              if (E !== null) {
                E.return = s.return, B = E;
                break e;
              }
              B = s.return;
            }
          }
          var v = e.current;
          for (B = v; B !== null; ) {
            c = B;
            var k = c.child;
            if ((c.subtreeFlags & 2064) !== 0 && k !== null) k.return = c, B = k;
            else e: for (c = v; B !== null; ) {
              if (m = B, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ll(9, m);
                }
              } catch (Q) {
                Ne(m, m.return, Q);
              }
              if (m === c) {
                B = null;
                break e;
              }
              var D = m.sibling;
              if (D !== null) {
                D.return = m.return, B = D;
                break e;
              }
              B = m.return;
            }
          }
          if (fe = l, an(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
            zt.onPostCommitFiberRoot(vo, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        me = n, Et.transition = t;
      }
    }
    return !1;
  }
  function Tc(e, t, n) {
    t = sr(n, t), t = Ka(e, t, 1), e = fn(e, t, 1), t = tt(), e !== null && (Rr(e, 1, t), ut(e, t));
  }
  function Ne(e, t, n) {
    if (e.tag === 3) Tc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Tc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (pn === null || !pn.has(r))) {
          e = sr(n, e), e = Xa(t, e, 1), t = fn(t, e, 1), e = tt(), t !== null && (Rr(t, 1, e), ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Mp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = tt(), e.pingedLanes |= e.suspendedLanes & n, He === e && (qe & n) === n && (Ie === 4 || Ie === 3 && (qe & 130023424) === qe && 500 > Le() - us ? zn(e, 0) : ss |= n), ut(e, t);
  }
  function Nc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = So, So <<= 1, (So & 130023424) === 0 && (So = 4194304)));
    var n = tt();
    e = qt(e, t), e !== null && (Rr(e, t, n), ut(e, n));
  }
  function Bp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Nc(e, n);
  }
  function Hp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(u(314));
    }
    r !== null && r.delete(t), Nc(e, n);
  }
  var Lc;
  Lc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || ot.current) it = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return it = !1, Pp(e, t, n);
      it = (e.flags & 131072) !== 0;
    }
    else it = !1, Oe && (t.flags & 1048576) !== 0 && ca(t, $o, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        rl(e, t), e = t.pendingProps;
        var l = bn(t, Je.current);
        lr(t, n), l = Mi(null, t, r, e, l, n);
        var s = Bi();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, lt(r) ? (s = !0, Mo(t)) : s = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ai(t), l.updater = tl, t.stateNode = l, l._reactInternals = t, qi(t, r, e, n), t = Yi(null, t, r, !0, s, n)) : (t.tag = 0, Oe && s && ki(t), et(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (rl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Vp(r), e = Nt(r, e), l) {
            case 0:
              t = Ji(null, t, r, e, n);
              break e;
            case 1:
              t = rc(null, t, r, e, n);
              break e;
            case 11:
              t = Za(null, t, r, e, n);
              break e;
            case 14:
              t = ba(null, t, r, Nt(r.type, e), n);
              break e;
          }
          throw Error(u(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Nt(r, l), Ji(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Nt(r, l), rc(e, t, r, l, n);
      case 3:
        e: {
          if (oc(t), e === null) throw Error(u(387));
          r = t.pendingProps, s = t.memoizedState, l = s.element, wa(e, t), Xo(t, r, null, n);
          var c = t.memoizedState;
          if (r = c.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: c.cache, pendingSuspenseBoundaries: c.pendingSuspenseBoundaries, transitions: c.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            l = sr(Error(u(423)), t), t = lc(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = sr(Error(u(424)), t), t = lc(e, t, r, n, l);
            break e;
          } else for (ht = ln(t.stateNode.containerInfo.firstChild), pt = t, Oe = !0, Tt = null, n = ga(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (nr(), r === l) {
              t = Xt(e, t, n);
              break e;
            }
            et(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ka(t), e === null && xi(t), r = t.type, l = t.pendingProps, s = e !== null ? e.memoizedProps : null, c = l.children, yi(r, l) ? c = null : s !== null && yi(r, s) && (t.flags |= 32), nc(e, t), et(e, t, c, n), t.child;
      case 6:
        return e === null && xi(t), null;
      case 13:
        return ic(e, t, n);
      case 4:
        return Di(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = rr(t, null, r, n) : et(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Nt(r, l), Za(e, t, r, l, n);
      case 7:
        return et(e, t, t.pendingProps, n), t.child;
      case 8:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return et(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, s = t.memoizedProps, c = l.value, Ee(Qo, r._currentValue), r._currentValue = c, s !== null) if (Pt(s.value, c)) {
            if (s.children === l.children && !ot.current) {
              t = Xt(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var m = s.dependencies;
            if (m !== null) {
              c = s.child;
              for (var g = m.firstContext; g !== null; ) {
                if (g.context === r) {
                  if (s.tag === 1) {
                    g = Kt(-1, n & -n), g.tag = 2;
                    var _ = s.updateQueue;
                    if (_ !== null) {
                      _ = _.shared;
                      var N = _.pending;
                      N === null ? g.next = g : (g.next = N.next, N.next = g), _.pending = g;
                    }
                  }
                  s.lanes |= n, g = s.alternate, g !== null && (g.lanes |= n), Ni(
                    s.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                g = g.next;
              }
            } else if (s.tag === 10) c = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (c = s.return, c === null) throw Error(u(341));
              c.lanes |= n, m = c.alternate, m !== null && (m.lanes |= n), Ni(c, n, t), c = s.sibling;
            } else c = s.child;
            if (c !== null) c.return = s;
            else for (c = s; c !== null; ) {
              if (c === t) {
                c = null;
                break;
              }
              if (s = c.sibling, s !== null) {
                s.return = c.return, c = s;
                break;
              }
              c = c.return;
            }
            s = c;
          }
          et(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, lr(t, n), l = wt(l), r = r(l), t.flags |= 1, et(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Nt(r, t.pendingProps), l = Nt(r.type, l), ba(e, t, r, l, n);
      case 15:
        return ec(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Nt(r, l), rl(e, t), t.tag = 1, lt(r) ? (e = !0, Mo(t)) : e = !1, lr(t, n), Qa(t, r, l), qi(t, r, l, n), Yi(null, t, r, !0, e, n);
      case 19:
        return uc(e, t, n);
      case 22:
        return tc(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function Ac(e, t) {
    return fu(e, t);
  }
  function $p(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function kt(e, t, n, r) {
    return new $p(e, t, n, r);
  }
  function ys(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Vp(e) {
    if (typeof e == "function") return ys(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ge) return 11;
      if (e === nt) return 14;
    }
    return 2;
  }
  function gn(e, t) {
    var n = e.alternate;
    return n === null ? (n = kt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function hl(e, t, n, r, l, s) {
    var c = 2;
    if (r = e, typeof e == "function") ys(e) && (c = 1);
    else if (typeof e == "string") c = 5;
    else e: switch (e) {
      case ae:
        return jn(n.children, l, s, t);
      case te:
        c = 8, l |= 8;
        break;
      case he:
        return e = kt(12, n, t, l | 2), e.elementType = he, e.lanes = s, e;
      case Se:
        return e = kt(13, n, t, l), e.elementType = Se, e.lanes = s, e;
      case Ke:
        return e = kt(19, n, t, l), e.elementType = Ke, e.lanes = s, e;
      case ve:
        return ml(n, l, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Ce:
            c = 10;
            break e;
          case ye:
            c = 9;
            break e;
          case ge:
            c = 11;
            break e;
          case nt:
            c = 14;
            break e;
          case ke:
            c = 16, r = null;
            break e;
        }
        throw Error(u(130, e == null ? e : typeof e, ""));
    }
    return t = kt(c, n, t, l), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function jn(e, t, n, r) {
    return e = kt(7, e, r, t), e.lanes = n, e;
  }
  function ml(e, t, n, r) {
    return e = kt(22, e, r, t), e.elementType = ve, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function gs(e, t, n) {
    return e = kt(6, e, null, t), e.lanes = n, e;
  }
  function vs(e, t, n) {
    return t = kt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Wp(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ql(0), this.expirationTimes = Ql(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ql(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ws(e, t, n, r, l, s, c, m, g) {
    return e = new Wp(e, t, n, m, g), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = kt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ai(s), e;
  }
  function Qp(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Dc(e) {
    if (!e) return un;
    e = e._reactInternals;
    e: {
      if (Rn(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (lt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(u(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (lt(n)) return sa(e, n, t);
    }
    return t;
  }
  function zc(e, t, n, r, l, s, c, m, g) {
    return e = ws(n, r, !0, e, l, s, c, m, g), e.context = Dc(null), n = e.current, r = tt(), l = mn(n), s = Kt(r, l), s.callback = t ?? null, fn(n, s, l), e.current.lanes = l, Rr(e, l, r), ut(e, r), e;
  }
  function yl(e, t, n, r) {
    var l = t.current, s = tt(), c = mn(l);
    return n = Dc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Kt(s, c), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = fn(l, t, c), e !== null && (Dt(e, l, c, s), Ko(e, l, c)), c;
  }
  function gl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Fc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ss(e, t) {
    Fc(e, t), (e = e.alternate) && Fc(e, t);
  }
  function qp() {
    return null;
  }
  var jc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Es(e) {
    this._internalRoot = e;
  }
  vl.prototype.render = Es.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    yl(e, t, null, null);
  }, vl.prototype.unmount = Es.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Dn(function() {
        yl(null, e, null, null);
      }), t[$t] = null;
    }
  };
  function vl(e) {
    this._internalRoot = e;
  }
  vl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = wu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < nn.length && t !== 0 && t < nn[n].priority; n++) ;
      nn.splice(n, 0, e), n === 0 && ku(e);
    }
  };
  function ks(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function wl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Uc() {
  }
  function Kp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var _ = gl(c);
          s.call(_);
        };
      }
      var c = zc(t, r, e, 0, null, !1, !1, "", Uc);
      return e._reactRootContainer = c, e[$t] = c.current, Ir(e.nodeType === 8 ? e.parentNode : e), Dn(), c;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var m = r;
      r = function() {
        var _ = gl(g);
        m.call(_);
      };
    }
    var g = ws(e, 0, !1, null, null, !1, !1, "", Uc);
    return e._reactRootContainer = g, e[$t] = g.current, Ir(e.nodeType === 8 ? e.parentNode : e), Dn(function() {
      yl(t, g, n, r);
    }), g;
  }
  function Sl(e, t, n, r, l) {
    var s = n._reactRootContainer;
    if (s) {
      var c = s;
      if (typeof l == "function") {
        var m = l;
        l = function() {
          var g = gl(c);
          m.call(g);
        };
      }
      yl(t, c, e, l);
    } else c = Kp(n, t, e, l, r);
    return gl(c);
  }
  gu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = _r(t.pendingLanes);
          n !== 0 && (ql(t, n | 1), ut(t, Le()), (fe & 6) === 0 && (cr = Le() + 500, an()));
        }
        break;
      case 13:
        Dn(function() {
          var r = qt(e, 1);
          if (r !== null) {
            var l = tt();
            Dt(r, e, 1, l);
          }
        }), Ss(e, 1);
    }
  }, Kl = function(e) {
    if (e.tag === 13) {
      var t = qt(e, 134217728);
      if (t !== null) {
        var n = tt();
        Dt(t, e, 134217728, n);
      }
      Ss(e, 134217728);
    }
  }, vu = function(e) {
    if (e.tag === 13) {
      var t = mn(e), n = qt(e, t);
      if (n !== null) {
        var r = tt();
        Dt(n, e, t, r);
      }
      Ss(e, t);
    }
  }, wu = function() {
    return me;
  }, Su = function(e, t) {
    var n = me;
    try {
      return me = e, t();
    } finally {
      me = n;
    }
  }, Ml = function(e, t, n) {
    switch (t) {
      case "input":
        if (vr(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Uo(r);
              if (!l) throw Error(u(90));
              Xe(r), vr(r, l);
            }
          }
        }
        break;
      case "textarea":
        re(e, n);
        break;
      case "select":
        t = n.value, t != null && Bt(e, !!n.multiple, t, !1);
    }
  }, ou = ps, lu = Dn;
  var Xp = { usingClientEntryPoint: !1, Events: [Hr, Gn, Uo, nu, ru, ps] }, to = { findFiberByHostInstance: xn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Jp = { bundleType: to.bundleType, version: to.version, rendererPackageName: to.rendererPackageName, rendererConfig: to.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: x.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = au(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: to.findFiberByHostInstance || qp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var El = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!El.isDisabled && El.supportsFiber) try {
      vo = El.inject(Jp), zt = El;
    } catch {
    }
  }
  return at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xp, at.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ks(t)) throw Error(u(200));
    return Qp(e, t, null, n);
  }, at.createRoot = function(e, t) {
    if (!ks(e)) throw Error(u(299));
    var n = !1, r = "", l = jc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ws(e, 1, !1, null, null, n, !1, r, l), e[$t] = t.current, Ir(e.nodeType === 8 ? e.parentNode : e), new Es(t);
  }, at.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = au(t), e = e === null ? null : e.stateNode, e;
  }, at.flushSync = function(e) {
    return Dn(e);
  }, at.hydrate = function(e, t, n) {
    if (!wl(t)) throw Error(u(200));
    return Sl(null, e, t, !0, n);
  }, at.hydrateRoot = function(e, t, n) {
    if (!ks(e)) throw Error(u(405));
    var r = n != null && n.hydratedSources || null, l = !1, s = "", c = jc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), t = zc(t, null, e, 1, n ?? null, l, !1, s, c), e[$t] = t.current, Ir(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new vl(t);
  }, at.render = function(e, t, n) {
    if (!wl(t)) throw Error(u(200));
    return Sl(null, e, t, !1, n);
  }, at.unmountComponentAtNode = function(e) {
    if (!wl(e)) throw Error(u(40));
    return e._reactRootContainer ? (Dn(function() {
      Sl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[$t] = null;
      });
    }), !0) : !1;
  }, at.unstable_batchedUpdates = ps, at.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!wl(n)) throw Error(u(200));
    if (e == null || e._reactInternals === void 0) throw Error(u(38));
    return Sl(e, t, n, !1, r);
  }, at.version = "18.3.1-next-f1338f8080-20240426", at;
}
var Qc;
function rh() {
  if (Qc) return xs.exports;
  Qc = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (i) {
        console.error(i);
      }
  }
  return o(), xs.exports = nh(), xs.exports;
}
var qc;
function oh() {
  if (qc) return kl;
  qc = 1;
  var o = rh();
  return kl.createRoot = o.createRoot, kl.hydrateRoot = o.hydrateRoot, kl;
}
var lh = oh(), Ps = Qs();
function Ef(o, i) {
  return function() {
    return o.apply(i, arguments);
  };
}
const { toString: ih } = Object.prototype, { getPrototypeOf: Yt } = Object, { iterator: co, toStringTag: kf } = Symbol, Gt = (({ hasOwnProperty: o }) => (i, u) => o.call(i, u))(Object.prototype), _f = (o) => typeof o == "string" && (o === "__proto__" || o === "constructor" || o === "prototype"), Ll = (o, i, u) => o === Object.prototype || !u && i === null, sh = (o) => {
  if (!Object.isExtensible(o))
    return !1;
  const i = Object.getOwnPropertyNames(o);
  return Object.getOwnPropertySymbols && i.push(...Object.getOwnPropertySymbols(o)), i.every((u) => {
    if (_f(u))
      return !1;
    const a = Object.getOwnPropertyDescriptor(o, u);
    return !!a && a.configurable && a.writable === !0;
  });
}, qs = (o, i) => {
  let u = o;
  const a = [];
  for (; u != null; ) {
    if (a.indexOf(u) !== -1)
      return !1;
    a.push(u);
    const f = Yt(u);
    if (Ll(u, f, u === o))
      return !1;
    if (Gt(u, i))
      return !0;
    u = f;
  }
  return !1;
}, uh = (o, i) => o != null && qs(o, i) ? o[i] : void 0, ah = (o) => {
  if (o == null || typeof o != "object" && typeof o != "function")
    return o;
  const i = Yt(o);
  if (i === null && sh(o))
    return o;
  const u = /* @__PURE__ */ Object.create(null), a = /* @__PURE__ */ Object.create(null), f = [];
  let d = o;
  for (; d != null && f.indexOf(d) === -1; ) {
    f.push(d);
    const p = d === o ? i : Yt(d);
    if (Ll(d, p, d === o))
      break;
    const y = Object.getOwnPropertyNames(d);
    Object.getOwnPropertySymbols && y.push(...Object.getOwnPropertySymbols(d));
    for (const w of y)
      _f(w) || Gt(a, w) || (u[w] = o[w], a[w] = !0);
    d = p;
  }
  return u;
}, Ks = /* @__PURE__ */ ((o) => (i) => {
  const u = ih.call(i);
  return o[u] || (o[u] = u.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Rt = (o) => (o = o.toLowerCase(), (i) => Ks(i) === o), Al = (o) => (i) => typeof i === o, { isArray: Mn } = Array, Bn = Al("undefined");
function hr(o) {
  return o !== null && !Bn(o) && o.constructor !== null && !Bn(o.constructor) && ct(o.constructor.isBuffer) && o.constructor.isBuffer(o);
}
const Rf = Rt("ArrayBuffer");
function ch(o) {
  let i;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? i = ArrayBuffer.isView(o) : i = o && o.buffer && Rf(o.buffer), i;
}
const fh = Al("string"), ct = Al("function"), dh = Al("number"), mr = (o) => o !== null && typeof o == "object", ph = (o) => o === !0 || o === !1, Rl = (o) => {
  if (!mr(o))
    return !1;
  const i = Yt(o);
  return (i === null || i === Object.prototype || Yt(i) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (Ll(o, i, !0) || !Gt(o, kf) && !Gt(o, co));
}, hh = (o) => {
  if (!mr(o) || hr(o))
    return !1;
  try {
    return Object.keys(o).length === 0 && Object.getPrototypeOf(o) === Object.prototype;
  } catch {
    return !1;
  }
}, mh = Rt("Date"), yh = Rt("File"), gh = (o) => !!(o && typeof o.uri < "u"), vh = (o) => o && typeof o.getParts < "u", wh = Rt("Blob"), Sh = Rt("FileList"), Eh = Rt("Set"), kh = (o) => mr(o) && ct(o.pipe);
function _h() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Kc = _h(), Xc = typeof Kc.FormData < "u" ? Kc.FormData : void 0, Rh = (o) => {
  if (!o) return !1;
  if (Xc && o instanceof Xc) return !0;
  const i = Yt(o);
  if (!i || i === Object.prototype || !ct(o.append)) return !1;
  const u = Ks(o);
  return u === "formdata" || // detect form-data instance
  u === "object" && ct(o.toString) && o.toString() === "[object FormData]";
}, xh = Rt("URLSearchParams"), [Oh, Ch, Ph, Th] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Rt), Nh = (o) => o.trim ? o.trim() : o.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function fo(o, i, { allOwnKeys: u = !1 } = {}) {
  if (o === null || typeof o > "u")
    return;
  let a, f;
  if (typeof o != "object" && (o = [o]), Mn(o))
    for (a = 0, f = o.length; a < f; a++)
      i.call(null, o[a], a, o);
  else {
    if (hr(o))
      return;
    const d = u ? Object.getOwnPropertyNames(o) : Object.keys(o), p = d.length;
    let y;
    for (a = 0; a < p; a++)
      y = d[a], i.call(null, o[y], y, o);
  }
}
function Lh(o, i) {
  if (hr(o))
    return null;
  i = i.toLowerCase();
  const u = Object.keys(o);
  let a = u.length, f;
  for (; a-- > 0; )
    if (f = u[a], i === f.toLowerCase())
      return f;
  return null;
}
const Un = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, xf = (o) => !Bn(o) && o !== Un;
function Ms(...o) {
  const { caseless: i, skipUndefined: u } = xf(this) && this || {}, a = {}, f = i ? /* @__PURE__ */ Object.create(null) : null, d = (p, y) => {
    if (y === "__proto__" || y === "constructor" || y === "prototype")
      return;
    let w = y;
    if (f && typeof y == "string") {
      const O = y.toLowerCase(), C = f[O];
      C !== void 0 && Gt(a, C) ? w = C : f[O] = y;
    }
    const R = Gt(a, w) ? a[w] : void 0;
    Rl(R) && Rl(p) ? a[w] = Ms(R, p) : Rl(p) ? a[w] = Ms({}, p) : Mn(p) ? a[w] = p.slice() : (!u || !Bn(p)) && (a[w] = p);
  };
  for (let p = 0, y = o.length; p < y; p++) {
    const w = o[p];
    if (!w || hr(w) || (fo(w, d), typeof w != "object" || Mn(w) || !Object.getOwnPropertySymbols))
      continue;
    const R = Object.getOwnPropertySymbols(w);
    for (let O = 0; O < R.length; O++) {
      const C = R[O];
      Vh.call(w, C) && d(w[C], C);
    }
  }
  return a;
}
const Ah = (o, i, u, { allOwnKeys: a } = {}) => (fo(
  i,
  (f, d) => {
    u && ct(f) ? Object.defineProperty(o, d, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: Ef(f, u),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(o, d, {
      __proto__: null,
      value: f,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: a }
), o), Dh = (o) => (o.charCodeAt(0) === 65279 && (o = o.slice(1)), o), zh = (o, i, u, a) => {
  o.prototype = Object.create(i.prototype, a), Object.defineProperty(o.prototype, "constructor", {
    __proto__: null,
    value: o,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(o, "super", {
    __proto__: null,
    value: i.prototype
  }), u && Object.assign(o.prototype, u);
}, Fh = (o, i, u, a) => {
  let f, d, p;
  const y = {};
  if (i = i || {}, o == null) return i;
  do {
    for (f = Object.getOwnPropertyNames(o), d = f.length; d-- > 0; )
      p = f[d], (!a || a(p, o, i)) && !y[p] && (i[p] = o[p], y[p] = !0);
    o = u !== !1 && Yt(o);
  } while (o && (!u || u(o, i)) && o !== Object.prototype);
  return i;
}, jh = (o, i, u) => {
  o = String(o), (u === void 0 || u > o.length) && (u = o.length), u -= i.length;
  const a = o.indexOf(i, u);
  return a !== -1 && a === u;
}, Uh = (o) => {
  if (!o) return null;
  if (Mn(o)) return o;
  let i = o.length;
  if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
  const u = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  let f = o;
  for (; f != null && u.size < i; ) {
    if (a.has(f)) return null;
    a.add(f);
    const p = Yt(f);
    if (Ll(f, p, f === o)) break;
    Object.getOwnPropertyNames(f).forEach((y) => {
      const w = +y;
      Number.isInteger(w) && w >= 0 && w < i && String(w) === y && Gt(f, y) && u.add(w);
    }), f = p;
  }
  if (u.size !== i) return null;
  const d = new Array(i);
  for (; i-- > 0; )
    d[i] = o[i];
  return d;
}, Ih = /* @__PURE__ */ ((o) => (i) => o && i instanceof o)(typeof Uint8Array < "u" && Yt(Uint8Array)), Mh = (o, i) => {
  const a = (o && o[co]).call(o);
  let f;
  for (; (f = a.next()) && !f.done; ) {
    const d = f.value;
    i.call(o, d[0], d[1]);
  }
}, Bh = (o, i) => {
  let u;
  const a = [];
  for (; (u = o.exec(i)) !== null; )
    a.push(u);
  return a;
}, Hh = Rt("HTMLFormElement"), $h = (o) => o.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(u, a, f) {
  return a.toUpperCase() + f;
}), { propertyIsEnumerable: Vh } = Object.prototype, Wh = Rt("RegExp"), Of = (o, i) => {
  const u = Object.getOwnPropertyDescriptors(o), a = {};
  fo(u, (f, d) => {
    let p;
    (p = i(f, d, o)) !== !1 && (a[d] = p || f);
  }), Object.defineProperties(o, a);
}, Qh = (o) => {
  Of(o, (i, u) => {
    if (ct(o) && ["arguments", "caller", "callee"].includes(u))
      return !1;
    const a = o[u];
    if (ct(a)) {
      if (i.enumerable = !1, "writable" in i) {
        i.writable = !1;
        return;
      }
      i.set || (i.set = () => {
        throw Error("Can not rewrite read-only method '" + u + "'");
      });
    }
  });
}, qh = (o, i) => {
  const u = {}, a = (f) => {
    f.forEach((d) => {
      u[d] = !0;
    });
  };
  return Mn(o) ? a(o) : a(String(o).split(i)), u;
}, Kh = () => {
}, Xh = (o, i) => o != null && Number.isFinite(o = +o) ? o : i;
function Jh(o) {
  return !!(o && ct(o.append) && o[kf] === "FormData" && o[co]);
}
const Yh = (o) => {
  const i = /* @__PURE__ */ new WeakSet(), u = (a) => {
    if (mr(a)) {
      if (i.has(a))
        return;
      if (hr(a))
        return a;
      if (!("toJSON" in a)) {
        i.add(a);
        let f;
        if (Eh(a)) {
          f = [];
          for (const d of a) {
            const p = u(d);
            !Bn(p) && f.push(p);
          }
        } else
          f = Mn(a) ? [] : {}, fo(a, (d, p) => {
            const y = u(d);
            !Bn(y) && (f[p] = y);
          });
        return i.delete(a), f;
      }
    }
    return a;
  };
  return u(o);
}, Gh = Rt("AsyncFunction"), Zh = (o) => o && (mr(o) || ct(o)) && ct(o.then) && ct(o.catch), Cf = ((o, i) => o ? setImmediate : i ? ((u, a) => (Un.addEventListener(
  "message",
  ({ source: f, data: d }) => {
    f === Un && d === u && a.length && a.shift()();
  },
  !1
), (f) => {
  a.push(f), Un.postMessage(u, "*");
}))(`axios@${Math.random()}`, []) : (u) => setTimeout(u))(typeof setImmediate == "function", ct(Un.postMessage)), bh = typeof queueMicrotask < "u" ? queueMicrotask.bind(Un) : typeof process < "u" && process.nextTick || Cf, Pf = (o) => o != null && ct(o[co]), em = (o) => o != null && qs(o, co) && Pf(o), h = {
  isArray: Mn,
  isArrayBuffer: Rf,
  isBuffer: hr,
  isFormData: Rh,
  isArrayBufferView: ch,
  isString: fh,
  isNumber: dh,
  isBoolean: ph,
  isObject: mr,
  isPlainObject: Rl,
  isEmptyObject: hh,
  isReadableStream: Oh,
  isRequest: Ch,
  isResponse: Ph,
  isHeaders: Th,
  isUndefined: Bn,
  isDate: mh,
  isFile: yh,
  isReactNativeBlob: gh,
  isReactNative: vh,
  isBlob: wh,
  isRegExp: Wh,
  isFunction: ct,
  isStream: kh,
  isURLSearchParams: xh,
  isTypedArray: Ih,
  isFileList: Sh,
  forEach: fo,
  merge: Ms,
  extend: Ah,
  trim: Nh,
  stripBOM: Dh,
  inherits: zh,
  toFlatObject: Fh,
  kindOf: Ks,
  kindOfTest: Rt,
  endsWith: jh,
  toArray: Uh,
  forEachEntry: Mh,
  matchAll: Bh,
  isHTMLForm: Hh,
  hasOwnProperty: Gt,
  hasOwnProp: Gt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: qs,
  getSafeProp: uh,
  toSafeFlatObject: ah,
  reduceDescriptors: Of,
  freezeMethods: Qh,
  toObjectSet: qh,
  toCamelCase: $h,
  noop: Kh,
  toFiniteNumber: Xh,
  findKey: Lh,
  global: Un,
  isContextDefined: xf,
  isSpecCompliantForm: Jh,
  toJSONObject: Yh,
  isAsyncFn: Gh,
  isThenable: Zh,
  setImmediate: Cf,
  asap: bh,
  isIterable: Pf,
  isSafeIterable: em
}, tm = h.toObjectSet([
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
]), nm = (o) => {
  const i = /* @__PURE__ */ Object.create(null);
  let u, a, f;
  return o && o.split(`
`).forEach(function(p) {
    f = p.indexOf(":"), u = p.substring(0, f).trim().toLowerCase(), a = p.substring(f + 1).trim();
    const y = h.hasOwnProp(i, u);
    !u || y && h.hasOwnProp(tm, u) || (u === "set-cookie" ? y ? i[u].push(a) : i[u] = [a] : i[u] = y ? i[u] + ", " + a : a);
  }), i;
};
function rm(o) {
  let i = 0, u = o.length;
  for (; i < u; ) {
    const a = o.charCodeAt(i);
    if (a !== 9 && a !== 32)
      break;
    i += 1;
  }
  for (; u > i; ) {
    const a = o.charCodeAt(u - 1);
    if (a !== 9 && a !== 32)
      break;
    u -= 1;
  }
  return i === 0 && u === o.length ? o : o.slice(i, u);
}
const om = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), lm = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Xs(o, i) {
  return h.isArray(o) ? o.map((u) => Xs(u, i)) : rm(String(o).replace(i, ""));
}
const im = (o) => Xs(o, om), sm = (o) => Xs(o, lm);
function Tf(o) {
  const i = /* @__PURE__ */ Object.create(null);
  return h.forEach(o.toJSON(), (u, a) => {
    i[a] = sm(u);
  }), i;
}
const Jc = Symbol("internals");
function ro(o) {
  return o && String(o).trim().toLowerCase();
}
function xl(o) {
  return o === !1 || o == null ? o : h.isArray(o) ? o.map(xl) : im(String(o));
}
function um(o) {
  const i = /* @__PURE__ */ Object.create(null), u = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let a;
  for (; a = u.exec(o); )
    i[a[1]] = a[2];
  return i;
}
const am = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Ts(o) {
  let i = 0, u = o.length;
  for (; i < u; ) {
    const a = o.charCodeAt(i);
    if (a !== 9 && a !== 32)
      break;
    i += 1;
  }
  for (; u > i; ) {
    const a = o.charCodeAt(u - 1);
    if (a !== 9 && a !== 32)
      break;
    u -= 1;
  }
  return i === 0 && u === o.length ? o : o.slice(i, u);
}
function cm(o) {
  const i = o.length - 1;
  if (i < 1 || o.charCodeAt(0) !== 34 || o.charCodeAt(i) !== 34)
    return o;
  let u = "";
  for (let a = 1; a < i; a++) {
    const f = o.charCodeAt(a);
    if (f === 34 || f === 92 && (a += 1, a >= i))
      return o;
    u += o[a];
  }
  return u;
}
function fm(o) {
  const i = /* @__PURE__ */ Object.create(null), u = String(o);
  let a = 0, f = !1, d = !1;
  function p(y) {
    const w = Ts(u.slice(a, y)), R = w.indexOf("=");
    if (R < 1)
      return;
    const O = Ts(w.slice(0, R));
    if (!am.test(O))
      return;
    const C = O.toLowerCase();
    if (C === "__proto__" || C === "constructor" || C === "prototype")
      return;
    const F = Ts(w.slice(R + 1));
    i[C] = cm(F);
  }
  for (let y = 0; y < u.length; y++) {
    const w = u.charCodeAt(y);
    f ? d ? d = !1 : w === 92 ? d = !0 : w === 34 && (f = !1) : w === 34 ? f = !0 : (w === 44 || w === 59) && (p(y), a = y + 1);
  }
  return p(u.length), i;
}
const dm = (o) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(o.trim()), pm = "__Proto__", Yc = (o) => o === "__proto__" ? pm : o;
function Ns(o, i, u, a, f) {
  if (h.isFunction(a))
    return a.call(o, i, u);
  if (f && (i = u), !!h.isString(i)) {
    if (h.isString(a))
      return i.indexOf(a) !== -1;
    if (h.isRegExp(a))
      return a.test(i);
  }
}
function hm(o) {
  return o.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (i, u, a) => u.toUpperCase() + a);
}
function mm(o, i) {
  const u = h.toCamelCase(" " + i);
  ["get", "set", "has"].forEach((a) => {
    Object.defineProperty(o, a + u, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(f, d, p) {
        return this[a].call(this, i, f, d, p);
      },
      configurable: !0
    });
  });
}
let Me = class {
  constructor(i) {
    i && this.set(i);
  }
  set(i, u, a) {
    const f = this;
    function d(y, w, R) {
      const O = ro(w);
      if (!O)
        return;
      const C = h.findKey(f, O);
      (!C || f[C] === void 0 || R === !0 || R === void 0 && f[C] !== !1) && (f[Yc(C || w)] = xl(y));
    }
    const p = (y, w) => h.forEach(y, (R, O) => d(R, O, w));
    if (h.isPlainObject(i) || i instanceof this.constructor)
      p(i, u);
    else if (h.isString(i) && (i = i.trim()) && !dm(i))
      p(nm(i), u);
    else if (h.isObject(i) && h.isSafeIterable(i)) {
      let y = /* @__PURE__ */ Object.create(null), w, R;
      for (const O of i) {
        if (!h.isArray(O))
          throw new TypeError("Object iterator must return a key-value pair");
        R = O[0], h.hasOwnProp(y, R) ? (w = y[R], y[R] = h.isArray(w) ? [...w, O[1]] : [w, O[1]]) : y[R] = O[1];
      }
      p(y, u);
    } else
      i != null && d(u, i, a);
    return this;
  }
  get(i, u) {
    if (i = ro(i), i) {
      const a = h.findKey(this, i);
      if (a) {
        const f = this[a];
        if (!u)
          return f;
        if (u === !0)
          return um(f);
        if (h.isFunction(u))
          return u.call(this, f, a);
        if (h.isRegExp(u))
          return u.exec(f);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(i, u) {
    if (i = ro(i), i) {
      const a = h.findKey(this, i);
      return !!(a && this[a] !== void 0 && (!u || Ns(this, this[a], a, u)));
    }
    return !1;
  }
  delete(i, u) {
    const a = this;
    let f = !1;
    function d(p) {
      if (p = ro(p), p) {
        const y = h.findKey(a, p);
        y && (!u || Ns(a, a[y], y, u)) && (delete a[y], f = !0);
      }
    }
    return h.isArray(i) ? i.forEach(d) : d(i), f;
  }
  clear(i) {
    const u = Object.keys(this);
    let a = u.length, f = !1;
    for (; a--; ) {
      const d = u[a];
      (!i || Ns(this, this[d], d, i, !0)) && (delete this[d], f = !0);
    }
    return f;
  }
  normalize(i) {
    const u = this, a = /* @__PURE__ */ Object.create(null);
    return h.forEach(this, (f, d) => {
      const p = h.findKey(a, d);
      if (p) {
        u[p] = xl(f), delete u[d];
        return;
      }
      const y = Yc(i ? hm(d) : String(d).trim());
      y !== d && delete u[d], u[y] = xl(f), a[y] = !0;
    }), this;
  }
  concat(...i) {
    return this.constructor.concat(this, ...i);
  }
  toJSON(i) {
    const u = /* @__PURE__ */ Object.create(null);
    return h.forEach(this, (a, f) => {
      a != null && a !== !1 && (u[f] = i && h.isArray(a) ? a.join(", ") : a);
    }), u;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([i, u]) => i + ": " + u).join(`
`);
  }
  getSetCookie() {
    const i = this.get("set-cookie");
    return h.isArray(i) ? i : i == null || i === !1 ? [] : [i];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(i) {
    return i instanceof this ? i : new this(i);
  }
  static parseParameters(i) {
    return fm(i);
  }
  static concat(i, ...u) {
    const a = new this(i);
    return u.forEach((f) => a.set(f)), a;
  }
  static accessor(i) {
    const a = (this[Jc] = this[Jc] = {
      accessors: {}
    }).accessors, f = this.prototype;
    function d(p) {
      const y = ro(p);
      a[y] || (mm(f, p), a[y] = !0);
    }
    return h.isArray(i) ? i.forEach(d) : d(i), this;
  }
};
Me.accessor([
  "Content-Type",
  "Content-Length",
  "Content-Encoding",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
h.reduceDescriptors(Me.prototype, ({ value: o }, i) => {
  let u = i[0].toUpperCase() + i.slice(1);
  return {
    get: () => o,
    set(a) {
      this[u] = a;
    }
  };
});
h.freezeMethods(Me);
const Tl = "[REDACTED ****]";
function ym(o) {
  if (h.hasOwnProp(o, "toJSON"))
    return !0;
  let i = Object.getPrototypeOf(o);
  for (; i && i !== Object.prototype; ) {
    if (h.hasOwnProp(i, "toJSON"))
      return !0;
    i = Object.getPrototypeOf(i);
  }
  return !1;
}
function gm(o, i) {
  const u = new Set(i.map((d) => String(d).toLowerCase())), a = [], f = (d) => {
    if (d === null || typeof d != "object" || h.isBuffer(d)) return d;
    if (a.indexOf(d) !== -1) return;
    d instanceof Me && (d = d.toJSON()), a.push(d);
    let p;
    if (h.isArray(d))
      p = [], d.forEach((y, w) => {
        const R = f(y);
        h.isUndefined(R) || (p[w] = R);
      });
    else {
      if (!h.isPlainObject(d) && ym(d))
        return a.pop(), d;
      p = /* @__PURE__ */ Object.create(null);
      for (const [y, w] of Object.entries(d)) {
        const R = u.has(y.toLowerCase()) ? Tl : f(w);
        h.isUndefined(R) || (p[y] = R);
      }
    }
    return a.pop(), p;
  };
  return f(o);
}
function Gc(o) {
  try {
    return String(o);
  } catch {
    return "";
  }
}
function vm(o) {
  return o.errors.map((u) => {
    try {
      return u && u.message ? Gc(u.message) : Gc(u);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || o.name || "AggregateError";
}
const wm = `
Caused by: `, Bs = Symbol("causeStack");
function Sm(o, i) {
  const u = h.hasOwnProp(o, Bs) && o[Bs];
  return u && i.endsWith(u) ? i.length - u.length : -1;
}
function Em(o, i) {
  try {
    const u = i && i.stack;
    if (typeof u != "string" || !u)
      return;
    const a = o.stack;
    if (typeof a != "string" || !a)
      return;
    const f = wm + u;
    o.stack = a + f, Object.defineProperty(o, Bs, { __proto__: null, value: f });
  } catch {
  }
}
let z = class Nf extends Error {
  static from(i, u, a, f, d, p) {
    let y = i.message;
    !y && h.isArray(i.errors) && i.errors.length && (y = vm(i));
    const w = new Nf(y, u || i.code, a, f, d);
    return Object.defineProperty(w, "cause", {
      __proto__: null,
      value: i,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), w.name = i.name, Em(w, i), i.status != null && w.status == null && (w.status = i.status), p && Object.assign(w, p), w;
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
  constructor(i, u, a, f, d) {
    super(i), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: i,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, u && (this.code = u), a && (this.config = a), f && (this.request = f), d && (this.response = d, this.status = d.status);
  }
  toJSON() {
    const i = this.config, u = i && h.hasOwnProp(i, "redact") ? i.redact : void 0, a = h.isArray(u) && u.length > 0 ? gm(i, u) : h.toJSONObject(i);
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
      config: a,
      code: this.code,
      status: this.status
    };
  }
};
z.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
z.ERR_BAD_OPTION = "ERR_BAD_OPTION";
z.ECONNABORTED = "ECONNABORTED";
z.ETIMEDOUT = "ETIMEDOUT";
z.ECONNREFUSED = "ECONNREFUSED";
z.ERR_NETWORK = "ERR_NETWORK";
z.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
z.ERR_DEPRECATED = "ERR_DEPRECATED";
z.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
z.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
z.ERR_CANCELED = "ERR_CANCELED";
z.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
z.ERR_INVALID_URL = "ERR_INVALID_URL";
z.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const km = null, Lf = 100;
function Hs(o) {
  return h.isPlainObject(o) || h.isArray(o);
}
function Af(o) {
  return h.endsWith(o, "[]") ? o.slice(0, -2) : o;
}
function Ls(o, i, u) {
  return o ? o.concat(i).map(function(f, d) {
    return f = Af(f), !u && d ? "[" + f + "]" : f;
  }).join(u ? "." : "") : i;
}
function _m(o) {
  return h.isArray(o) && !o.some(Hs);
}
const Rm = h.toFlatObject(h, {}, null, function(i) {
  return /^is[A-Z]/.test(i);
});
function Dl(o, i, u) {
  if (!h.isObject(o))
    throw new TypeError("target must be an object");
  i = i || new FormData();
  const a = (W, A) => {
    const x = h.getSafeProp(u, W);
    return h.isUndefined(x) ? A : x;
  }, f = a("metaTokens", !0), d = a("visitor") || X, p = a("dots", !1), y = a("indexes", !1), w = a("Blob") || typeof Blob < "u" && Blob, R = a("maxDepth", Lf), O = w && h.isSpecCompliantForm(i), C = [];
  if (!h.isFunction(d))
    throw new TypeError("visitor must be a function");
  function F(W) {
    if (W === null) return "";
    if (h.isDate(W))
      return W.toISOString();
    if (h.isBoolean(W))
      return W.toString();
    if (!O && h.isBlob(W))
      throw new z("Blob is not supported. Use a Buffer instead.");
    if (h.isArrayBuffer(W) || h.isTypedArray(W)) {
      if (O && typeof w == "function")
        return new w([W]);
      throw new z(
        "Blob is not supported. Use a Buffer instead.",
        z.ERR_NOT_SUPPORT
      );
    }
    return W;
  }
  function M(W) {
    if (W > R)
      throw new z(
        "Object is too deeply nested (" + W + " levels). Max depth: " + R,
        z.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function ee(W, A) {
    if (R === 1 / 0)
      return JSON.stringify(W);
    const x = [];
    return JSON.stringify(W, function(Z, ae) {
      if (!h.isObject(ae))
        return ae;
      for (; x.length && x[x.length - 1] !== this; )
        x.pop();
      return x.push(ae), M(A + x.length - 1), ae;
    });
  }
  function X(W, A, x) {
    let ie = W;
    if (h.isReactNative(i) && h.isReactNativeBlob(W))
      return i.append(Ls(x, A, p), F(W)), !1;
    if (W && !x && typeof W == "object") {
      if (h.endsWith(A, "{}"))
        A = f ? A : A.slice(0, -2), W = ee(W, 1);
      else if (h.isArray(W) && _m(W) || (h.isFileList(W) || h.endsWith(A, "[]")) && (ie = h.toArray(W)))
        return A = Af(A), ie.forEach(function(ae, te) {
          !(h.isUndefined(ae) || ae === null) && i.append(
            // eslint-disable-next-line no-nested-ternary
            y === !0 ? Ls([A], te, p) : y === null ? A : A + "[]",
            F(ae)
          );
        }), !1;
    }
    return Hs(W) ? !0 : (i.append(Ls(x, A, p), F(W)), !1);
  }
  const $ = Object.assign(Rm, {
    defaultVisitor: X,
    convertValue: F,
    isVisitable: Hs
  });
  function ue(W, A, x = 0) {
    if (!h.isUndefined(W)) {
      if (M(x), C.indexOf(W) !== -1)
        throw new Error("Circular reference detected in " + A.join("."));
      C.push(W), h.forEach(W, function(Z, ae) {
        (!(h.isUndefined(Z) || Z === null) && d.call(i, Z, h.isString(ae) ? ae.trim() : ae, A, $)) === !0 && ue(Z, A ? A.concat(ae) : [ae], x + 1);
      }), C.pop();
    }
  }
  if (!h.isObject(o))
    throw new TypeError("data must be an object");
  return ue(o), i;
}
function Zc(o) {
  const i = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(o).replace(/[!'()~]|%20/g, function(a) {
    return i[a];
  });
}
function Js(o, i) {
  this._pairs = [], o && Dl(o, this, i);
}
const Df = Js.prototype;
Df.append = function(i, u) {
  this._pairs.push([i, u]);
};
Df.toString = function(i) {
  const u = i ? (a) => i.call(this, a, Zc) : Zc;
  return this._pairs.map(function(f) {
    return u(f[0]) + "=" + u(f[1]);
  }, "").join("&");
};
function xm(o) {
  return encodeURIComponent(o).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function zf(o, i, u) {
  if (!i)
    return o;
  o = o || "";
  const a = h.isFunction(u) ? {
    serialize: u
  } : u, f = h.getSafeProp(a, "encode") || xm, d = h.getSafeProp(a, "serialize");
  let p;
  if (d ? p = d(i, a) : p = h.isURLSearchParams(i) ? i.toString() : new Js(i, a).toString(f), p) {
    const y = o.indexOf("#");
    y !== -1 && (o = o.slice(0, y)), o += (o.indexOf("?") === -1 ? "?" : "&") + p;
  }
  return o;
}
const oo = Symbol("internals");
function Ff(o) {
  return o ? o.length : 0;
}
function bc(o) {
  if (o)
    for (; o.length && o[o.length - 1] === null; )
      o.pop();
}
function Om(o) {
  return typeof o == "string" && o !== "" && String(Number(o)) === o ? Number(o) : o;
}
function lo(o, i) {
  const u = o.handlers, a = Ff(u);
  u !== i.handlersRef ? (i.handlersRef = u, i.handlerEntries.clear()) : a !== i.handlersLength && (a ? i.handlerEntries.forEach(function(d, p) {
    u[d.index] !== d.handler && i.handlerEntries.delete(p);
  }) : i.handlerEntries.clear()), i.handlersLength = a;
}
class ef {
  constructor() {
    this.handlers = [], this[oo] = {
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
  use(i, u, a) {
    const f = {
      fulfilled: i,
      rejected: u,
      // Options from a class or template object are read as usual; a value
      // only inherited from Object.prototype is ignored.
      synchronous: a && h.hasOwnInPrototypeChain(a, "synchronous") ? a.synchronous : !1,
      runWhen: a && h.hasOwnInPrototypeChain(a, "runWhen") ? a.runWhen : null
    }, d = this[oo];
    this.handlers == null && (this.handlers = []), lo(this, d);
    const p = d.nextId++;
    return this.handlers.push(f), d.handlerEntries.set(p, {
      handler: f,
      index: this.handlers.length - 1
    }), d.handlersLength = this.handlers.length, p;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(i) {
    const u = this[oo];
    lo(this, u);
    const a = Om(i), f = u.handlerEntries.get(a);
    if (f) {
      if (u.handlerEntries.delete(a), this.handlers[f.index] !== f.handler)
        return;
      this.handlers[f.index] = null, u.iterationDepth || (bc(this.handlers), u.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], lo(this, this[oo]));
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
  forEach(i) {
    const u = this[oo];
    lo(this, u), u.iterationDepth++;
    try {
      h.forEach(this.handlers, function(f) {
        f !== null && i(f);
      });
    } finally {
      --u.iterationDepth || (lo(this, u), bc(this.handlers), u.handlersLength = Ff(this.handlers));
    }
  }
}
const Ys = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, Cm = typeof URLSearchParams < "u" ? URLSearchParams : Js, Pm = typeof FormData < "u" ? FormData : null, Tm = typeof Blob < "u" ? Blob : null, Nm = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Cm,
    FormData: Pm,
    Blob: Tm
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Gs = typeof window < "u" && typeof document < "u", $s = typeof navigator == "object" && navigator || void 0, Lm = Gs && (!$s || ["ReactNative", "NativeScript", "NS"].indexOf($s.product) < 0), Am = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Dm = Gs && window.location.href || "http://localhost", zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Gs,
  hasStandardBrowserEnv: Lm,
  hasStandardBrowserWebWorkerEnv: Am,
  navigator: $s,
  origin: Dm
}, Symbol.toStringTag, { value: "Module" })), Fe = {
  ...zm,
  ...Nm
};
function Fm(o, i) {
  return Dl(o, new Fe.classes.URLSearchParams(), {
    visitor: function(u, a, f, d) {
      return Fe.isNode && h.isBuffer(u) ? (this.append(a, u.toString("base64")), !1) : d.defaultVisitor.apply(this, arguments);
    },
    ...i
  });
}
const tf = Lf;
function jf(o) {
  if (o > tf)
    throw new z(
      "FormData field is too deeply nested (" + o + " levels). Max depth: " + tf,
      z.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function jm(o) {
  const i = [], u = /[^.[\]]+|\[([^.[\]]*)]/g;
  let a;
  for (; (a = u.exec(o)) !== null; )
    jf(i.length), i.push(a[0] === "[]" ? "" : a[1] || a[0]);
  return i;
}
function Uf(o) {
  const i = {}, u = Object.keys(o);
  let a;
  const f = u.length;
  let d;
  for (a = 0; a < f; a++)
    d = u[a], i[d] = o[d];
  return i;
}
function If(o) {
  if (!h.isArray(o)) return o;
  const i = Object.keys(o);
  return i.length !== o.length || i.some((u, a) => u !== String(a)) ? Uf(o) : o;
}
function Um(o) {
  const i = [o];
  for (; i.length; ) {
    const u = i.pop();
    Object.keys(u).forEach((a) => {
      const f = u[a] = If(u[a]);
      (h.isArray(f) || h.isPlainObject(f)) && i.push(f);
    });
  }
  return o;
}
function Mf(o) {
  function i(u, a, f, d) {
    jf(d);
    let p = u[d++];
    if (p === "__proto__") return !0;
    const y = Number.isFinite(+p), w = d >= u.length;
    return p = !p && h.isArray(f) ? f.length : p, w ? (h.hasOwnProp(f, p) ? (f[p] = If(f[p]), f[p] = h.isArray(f[p]) ? f[p].concat(a) : [f[p], a]) : f[p] = a, !y) : ((!h.hasOwnProp(f, p) || !h.isObject(f[p])) && (f[p] = []), i(u, a, f[p], d) && h.isArray(f[p]) && (f[p] = Uf(f[p])), !y);
  }
  if (h.isFormData(o) && h.isFunction(o.entries)) {
    const u = {};
    return h.forEachEntry(o, (a, f) => {
      i(jm(a), f, u, 0);
    }), Um(u);
  }
  return null;
}
const Bf = Object.freeze([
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
]), dr = (o, i) => o != null && h.hasOwnProp(o, i) ? o[i] : void 0;
function Im(o, i, u) {
  if (h.isString(o))
    try {
      return (i || JSON.parse)(o), h.trim(o);
    } catch (a) {
      if (a.name !== "SyntaxError")
        throw a;
    }
  return (u || JSON.stringify)(o);
}
const yr = {
  transitional: Ys,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(i, u) {
      const a = u.getContentType() || "", f = a.indexOf("application/json") > -1, d = h.isObject(i);
      if (d && h.isHTMLForm(i) && (i = new FormData(i)), h.isFormData(i))
        return f ? JSON.stringify(Mf(i)) : i;
      if (h.isArrayBuffer(i) || h.isBuffer(i) || h.isStream(i) || h.isFile(i) || h.isBlob(i) || h.isReadableStream(i))
        return i;
      if (h.isArrayBufferView(i))
        return i.buffer;
      if (h.isURLSearchParams(i))
        return u.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), i.toString();
      let y;
      if (d) {
        const w = dr(this, "formSerializer");
        if (a.indexOf("application/x-www-form-urlencoded") > -1)
          return Fm(i, w).toString();
        if ((y = h.isFileList(i)) || a.indexOf("multipart/form-data") > -1) {
          const R = dr(this, "env"), O = R && R.FormData;
          return Dl(
            y ? { "files[]": i } : i,
            O && new O(),
            w
          );
        }
      }
      return d || f ? (u.setContentType("application/json", !1), Im(i)) : i;
    }
  ],
  transformResponse: [
    function(i) {
      const u = dr(this, "transitional") || yr.transitional, a = u && u.forcedJSONParsing, f = dr(this, "responseType"), d = f === "json";
      if (h.isResponse(i) || h.isReadableStream(i))
        return i;
      if (i && h.isString(i) && (a && !f || d)) {
        const y = !(u && u.silentJSONParsing) && d;
        try {
          return JSON.parse(i, dr(this, "parseReviver"));
        } catch (w) {
          if (y)
            throw w.name === "SyntaxError" ? z.from(w, z.ERR_BAD_RESPONSE, this, null, dr(this, "response")) : w;
        }
      }
      return i;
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
    FormData: Fe.classes.FormData,
    Blob: Fe.classes.Blob
  },
  validateStatus: function(i) {
    return i >= 200 && i < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
h.forEach(Bf, (o) => {
  yr.headers[o] = {};
});
function As(o, i) {
  const u = this || yr, a = i || u, f = Me.from(a.headers);
  let d = a.data;
  return h.forEach(o, function(y) {
    d = y.call(u, d, f.normalize(), i ? i.status : void 0);
  }), f.normalize(), d;
}
function Hf(o) {
  return !!(o && o.__CANCEL__);
}
let po = class extends z {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(i, u, a) {
    super(i ?? "canceled", z.ERR_CANCELED, u, a), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function $f(o, i, u) {
  const a = u.config.validateStatus;
  !u.status || !a || a(u.status) ? o(u) : i(new z(
    "Request failed with status code " + u.status,
    u.status >= 400 && u.status < 500 ? z.ERR_BAD_REQUEST : z.ERR_BAD_RESPONSE,
    u.config,
    u.request,
    u
  ));
}
const Mm = /[\t\n\r]/g;
function Vf(o) {
  if (typeof o != "string")
    return o;
  let i = 0;
  for (; i < o.length && o.charCodeAt(i) <= 32; )
    i++;
  return o.slice(i).replace(Mm, "");
}
function Ds(o) {
  const i = /^([-+\w]{1,25}):(?:\/\/)?/.exec(o);
  return i && i[1].toLowerCase() || "";
}
const nf = (o) => {
  try {
    return decodeURIComponent(o);
  } catch {
    return o;
  }
}, Wf = Fe.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(o, i, u, a, f, d, p) {
      if (typeof document > "u") return;
      const y = [`${o}=${encodeURIComponent(i)}`];
      h.isNumber(u) && y.push(`expires=${new Date(u).toUTCString()}`), h.isString(a) && y.push(`path=${a}`), h.isString(f) && y.push(`domain=${f}`), d === !0 && y.push("secure"), h.isString(p) && y.push(`SameSite=${p}`), document.cookie = y.join("; ");
    },
    read(o) {
      if (typeof document > "u") return null;
      const i = document.cookie;
      if (!i) return null;
      const u = i.split(";");
      for (let a = 0; a < u.length; a++) {
        const f = u[a].replace(/^\s+/, ""), d = f.indexOf("=");
        if (d !== -1 && f.slice(0, d) === o)
          return nf(f.slice(d + 1));
      }
      return null;
    },
    async readAsync(o) {
      try {
        const i = typeof window < "u" && window.cookieStore;
        if (i && h.isFunction(i.get)) {
          const u = await i.get(o);
          return u ? nf(u.value) : null;
        }
      } catch {
      }
      return this.read(o);
    },
    remove(o) {
      this.write(o, "", Date.now() - 864e5, "/");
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
function Bm(o, i) {
  o = o || 10;
  const u = new Array(o), a = new Array(o);
  let f = 0, d = 0, p;
  return i = i !== void 0 ? i : 1e3, function(w) {
    const R = Date.now(), O = a[d];
    p || (p = R), u[f] = w, a[f] = R;
    let C = d, F = 0;
    for (; C !== f; )
      F += u[C++], C = C % o;
    if (f = (f + 1) % o, f === d && (d = (d + 1) % o), R - p < i)
      return;
    const M = O && R - O;
    return M ? Math.round(F * 1e3 / M) : void 0;
  };
}
function Hm(o, i) {
  let u = 0, a = 1e3 / i, f, d;
  const p = (O, C = Date.now()) => {
    u = C, f = null, d && (clearTimeout(d), d = null), o(...O);
  };
  return [(...O) => {
    const C = Date.now(), F = C - u;
    F >= a ? p(O, C) : (f = O, d || (d = setTimeout(() => {
      d = null, p(f);
    }, a - F)));
  }, () => f && p(f), (...O) => p(O)];
}
const Nl = (o, i, u = 3) => {
  let a = 0;
  const f = Bm(50, 250);
  return Hm((d) => {
    if (!d || !h.isNumber(d.loaded))
      return;
    const p = d.loaded, y = d.lengthComputable ? d.total : void 0, w = Math.max(0, y != null ? Math.min(p, y) : p), R = Math.max(0, w - a), O = f(R);
    a = Math.max(a, w);
    const C = {
      loaded: w,
      total: y,
      progress: y ? w / y : void 0,
      bytes: R,
      rate: O || void 0,
      estimated: O && y ? (y - w) / O : void 0,
      event: d,
      lengthComputable: y != null,
      [i ? "download" : "upload"]: !0
    };
    o(C);
  }, u);
}, rf = (o, i) => {
  const u = o != null;
  return [
    (a) => i[0]({
      lengthComputable: u,
      total: o,
      loaded: a
    }),
    i[1]
  ];
}, of = (o, i = h.asap) => (...u) => i(() => o(...u)), $m = Fe.hasStandardBrowserEnv ? /* @__PURE__ */ ((o) => (i) => (i = new URL(i, document.baseURI || Fe.origin), o.protocol === i.protocol && o.host === i.host && o.port === i.port))(new URL(Fe.origin)) : () => !0;
function Vm(o) {
  return typeof o != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(o);
}
function Wm(o, i) {
  if (!i)
    return o;
  let u = o.length;
  for (; u > 0 && o.charCodeAt(u - 1) === 47; )
    u--;
  return u === 0 ? "/" + i.replace(/^[/\\\t\n\r]+/, "") : o.slice(0, u) + "/" + i.replace(/^\/+/, "");
}
const Qm = /^https?:(?!\/\/)/i;
function qm(o) {
  return o && o.replace(/(^|&)([^=&]*=)?[^&]+/g, (i, u, a = "") => `${u}${a}${Tl}`);
}
function Km(o) {
  const i = o.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Tl}@`), u = i.indexOf("#"), f = (u === -1 ? i : i.slice(0, u)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Tl}`
  );
  return u === -1 ? f : `${f}#${qm(i.slice(u + 1))}`;
}
function lf(o, i) {
  if (typeof o == "string") {
    const u = Vf(o);
    if (Qm.test(u))
      throw new z(
        `Invalid URL ${JSON.stringify(Km(u))}: missing "//" after protocol`,
        z.ERR_INVALID_URL,
        i
      );
  }
}
function Qf(o, i, u, a) {
  lf(i, a);
  let f = !Vm(i);
  return o && (f || u === !1) ? (lf(o, a), Wm(o, i)) : i;
}
function Xm(o) {
  const i = [{ value: o }], u = /* @__PURE__ */ new WeakSet(), a = /* @__PURE__ */ new WeakSet();
  for (; i.length; ) {
    const { value: f, done: d } = i.pop();
    if (!h.isPlainObject(f) && !h.isArray(f)) continue;
    if (d) {
      u.delete(f);
      continue;
    }
    if (u.has(f))
      throw new z(
        "Circular reference detected in params",
        z.ERR_BAD_OPTION_VALUE
      );
    if (a.has(f)) continue;
    a.add(f), u.add(f), i.push({ value: f, done: !0 });
    const p = Object.keys(f);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(f).forEach((y) => {
      const w = Object.getOwnPropertyDescriptor(f, y);
      w && w.enumerable && p.push(y);
    }), p.forEach((y) => {
      if (y === "__proto__" || y === "constructor" || y === "prototype") {
        const w = Object.getOwnPropertyDescriptor(f, y);
        w && h.hasOwnProp(w, "value") && i.push({ value: w.value });
      } else
        i.push({ value: f[y] });
    });
  }
}
const sf = (o) => o instanceof Me ? { ...o } : o, Vs = (o) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(o).concat(
  Object.getOwnPropertySymbols(o).filter((i) => {
    const u = Object.getOwnPropertyDescriptor(o, i);
    return u && u.enumerable;
  })
) : Object.keys(o);
function Jm(o, i) {
  const u = [], a = /* @__PURE__ */ new WeakMap(), f = {};
  function d(y, w) {
    if (!h.isPlainObject(w))
      return h.isArray(w) ? w.slice() : w;
    const R = h.isPlainObject(y) ? y : f;
    let O = a.get(w);
    if (O || (O = /* @__PURE__ */ new WeakMap(), a.set(w, O)), O.has(R)) return O.get(R);
    const C = {};
    return O.set(R, C), u.push({ base: R, source: w, result: C }), C;
  }
  const p = h.isUndefined(i) ? d(void 0, o) : d(o, i);
  for (; u.length; ) {
    const { base: y, source: w, result: R } = u.pop(), O = new Set(Vs(y)), C = new Set(Vs(w));
    (/* @__PURE__ */ new Set([...O, ...C])).forEach((M) => {
      if (M === "__proto__" || M === "constructor" || M === "prototype") return;
      const ee = C.has(M), X = ee ? w[M] : void 0, $ = (!ee || h.isPlainObject(X)) && O.has(M) ? y[M] : void 0;
      R[M] = ee ? d($, X) : d(void 0, $);
    });
  }
  return Xm(p), p;
}
function Sn(o, i, u, a) {
  return h.isPlainObject(o) && h.isPlainObject(i) ? h.merge.call({ caseless: a }, o, i) : h.isPlainObject(i) ? h.merge({}, i) : h.isArray(i) ? i.slice() : i;
}
function qf(o, i, u, a) {
  if (h.isUndefined(i)) {
    if (!h.isUndefined(o))
      return Sn(void 0, o, u, a);
  } else return Sn(o, i, u, a);
}
function zs(o, i) {
  if (!h.isUndefined(i))
    return Sn(void 0, i);
}
function xe(o, i) {
  if (h.isUndefined(i)) {
    if (!h.isUndefined(o))
      return Sn(void 0, o);
  } else return Sn(void 0, i);
}
function Ym(o, i, u) {
  const a = h.hasOwnProp(i, "transitional") ? i.transitional : void 0;
  if (!h.isUndefined(a))
    if (h.isPlainObject(a)) {
      if (h.hasOwnProp(a, u))
        return a[u];
    } else
      return;
  const f = h.hasOwnProp(o, "transitional") ? o.transitional : void 0;
  if (h.isPlainObject(f) && h.hasOwnProp(f, u))
    return f[u];
}
function Ws(o, i, u, a, f) {
  if (h.hasOwnProp(f, u))
    return Sn(o, i);
  if (h.hasOwnProp(a, u))
    return Sn(void 0, o);
}
function Gm(o, i, u) {
  return qf(sf(o), sf(i), u, !0);
}
const Zm = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), uf = {
  url: zs,
  method: zs,
  data: zs,
  baseURL: xe,
  transformRequest: xe,
  transformResponse: xe,
  params: Jm,
  paramsSerializer: xe,
  timeout: xe,
  timeoutErrorMessage: xe,
  withCredentials: xe,
  withXSRFToken: xe,
  adapter: xe,
  responseType: xe,
  xsrfCookieName: xe,
  xsrfHeaderName: xe,
  onUploadProgress: xe,
  onDownloadProgress: xe,
  decompress: xe,
  maxContentLength: xe,
  maxBodyLength: xe,
  beforeRedirect: xe,
  transport: xe,
  httpAgent: xe,
  httpsAgent: xe,
  cancelToken: xe,
  socketPath: xe,
  allowedSocketPaths: xe,
  responseEncoding: xe,
  validateStatus: Ws,
  headers: Gm
};
function Hn(o, i) {
  o = o || {}, i = i || {};
  const u = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(u, "hasOwnProperty", Zm);
  const a = Vs({ ...o, ...i });
  for (let f = 0, d = a.length; f < d; f++) {
    const p = a[f];
    if (p === "__proto__" || p === "constructor" || p === "prototype") continue;
    const y = h.hasOwnProp(uf, p) ? uf[p] : qf, w = h.hasOwnProp(o, p) ? o[p] : void 0, R = h.hasOwnProp(i, p) ? i[p] : void 0, O = y === Ws ? y(w, R, p, o, i) : y(w, R, p);
    h.isUndefined(O) && y !== Ws || (u[p] = O);
  }
  return h.hasOwnProp(i, "validateStatus") && h.isUndefined(i.validateStatus) && Ym(o, i, "validateStatusUndefinedResolves") === !1 && (h.hasOwnProp(o, "validateStatus") ? u.validateStatus = Sn(void 0, o.validateStatus) : delete u.validateStatus), u;
}
const bm = ["content-type", "content-length"];
function ey(o, i, u) {
  if (u !== "content-only") {
    o.set(i);
    return;
  }
  Object.entries(i || {}).forEach(([a, f]) => {
    bm.includes(a.toLowerCase()) && o.set(a, f);
  });
}
const af = (o) => encodeURIComponent(o).replace(
  /%([0-9A-F]{2})/gi,
  (i, u) => String.fromCharCode(parseInt(u, 16))
), ty = (o) => Wf.read(o);
function Kf(o, i = ty) {
  const u = Hn({}, o), a = (M) => h.hasOwnProp(u, M) ? u[M] : void 0, f = a("data");
  let d = a("withXSRFToken");
  const p = a("xsrfHeaderName"), y = a("xsrfCookieName");
  let w = a("headers");
  const R = a("auth"), O = a("baseURL"), C = a("allowAbsoluteUrls"), F = a("url");
  if (u.headers = w = Me.from(w), u.url = zf(
    Qf(O, F, C, u),
    a("params"),
    a("paramsSerializer")
  ), R) {
    const M = h.getSafeProp(R, "username") || "", ee = h.getSafeProp(R, "password") || "", X = a("transitional"), $ = X && h.hasOwnProp(X, "encodeBasicAuthUsername") && X.encodeBasicAuthUsername === !0;
    try {
      w.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          ($ ? af(M) : M) + ":" + (ee ? af(ee) : "")
        )
      );
    } catch (ue) {
      throw z.from(ue, z.ERR_BAD_OPTION_VALUE, o);
    }
  }
  if (h.isFormData(f)) {
    const M = h.getSafeProp(f, "getHeaders");
    Fe.hasStandardBrowserEnv || Fe.hasStandardBrowserWebWorkerEnv || h.isReactNative(f) ? w.setContentType(void 0) : h.isFunction(M) && ey(w, M.call(f), a("formDataHeaderPolicy"));
  }
  if (Fe.hasStandardBrowserEnv && (h.isFunction(d) && (d = d(u)), d === !0 || d == null && $m(u.url))) {
    const ee = p && y && i(y);
    ee && w.set(p, ee);
  }
  return u;
}
const ny = typeof XMLHttpRequest < "u", ry = ny && function(o) {
  return new Promise(function(u, a) {
    let f;
    try {
      const te = Fe.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      f = te && h.isFunction(te.get);
    } catch {
    }
    let d;
    const p = Kf(
      o,
      f ? (te) => (d = te, null) : void 0
    );
    let y = p.data;
    const w = Me.from(p.headers).normalize();
    let { responseType: R, onUploadProgress: O, onDownloadProgress: C } = p, F, M, ee, X, $, ue, W;
    function A() {
      clearTimeout(M);
      try {
        $ && $();
      } catch (te) {
        setTimeout(() => {
          throw te;
        });
      }
      try {
        ue && ue();
      } catch (te) {
        setTimeout(() => {
          throw te;
        });
      }
      x && (X && x.removeEventListener("progress", X), x.upload && (ee && x.upload.removeEventListener("progress", ee), $ && x.upload.removeEventListener("loadend", $))), p.cancelToken && p.cancelToken.unsubscribe(F), p.signal && p.signal.removeEventListener("abort", F);
    }
    let x = new XMLHttpRequest();
    x.open(p.method.toUpperCase(), p.url, !0), x.timeout = p.timeout;
    function ie(te) {
      if (!x)
        return;
      if (x.status === 0 && (Ds(Vf(p.url)) || Ds(Fe.origin)) !== "file" && !(x.responseURL && x.responseURL.startsWith("file:"))) {
        a(new z("Request aborted", z.ECONNABORTED, o, x)), A(), x = null;
        return;
      }
      try {
        te ? W && W(te) : ue && ue();
      } catch (ge) {
        setTimeout(() => {
          throw ge;
        });
      }
      if (!x)
        return;
      const he = Me.from(
        "getAllResponseHeaders" in x && x.getAllResponseHeaders()
      ), ye = {
        data: !R || R === "text" || R === "json" ? x.responseText : x.response,
        status: x.status,
        statusText: x.statusText,
        headers: he,
        config: o,
        request: x
      };
      $f(
        function(Se) {
          u(Se), A();
        },
        function(Se) {
          a(Se), A();
        },
        ye
      ), x = null;
    }
    if ("onloadend" in x ? x.onloadend = ie : x.onreadystatechange = function() {
      !x || x.readyState !== 4 || x.status === 0 && !(x.responseURL && x.responseURL.startsWith("file:")) || setTimeout(ie);
    }, x.onabort = function() {
      x && (a(new z("Request aborted", z.ECONNABORTED, o, x)), A(), x = null);
    }, x.onerror = function(he) {
      const Ce = he && he.message ? he.message : "Network Error", ye = new z(Ce, z.ERR_NETWORK, o, x);
      ye.event = he || null, a(ye), A(), x = null;
    }, x.ontimeout = function() {
      if (!x) return;
      let he = p.timeout ? "timeout of " + p.timeout + "ms exceeded" : "timeout exceeded";
      const Ce = p.transitional || Ys;
      p.timeoutErrorMessage && (he = p.timeoutErrorMessage), a(
        new z(
          he,
          Ce.clarifyTimeoutError ? z.ETIMEDOUT : z.ECONNABORTED,
          o,
          x
        )
      ), A(), x = null;
    }, y === void 0 && w.setContentType(null), h.isUndefined(p.withCredentials) || (x.withCredentials = !!p.withCredentials), R && R !== "json" && (x.responseType = p.responseType), C && ([X, ue, W] = Nl(
      C,
      !0
    ), x.addEventListener("progress", X)), O && x.upload && ([ee, $] = Nl(O), x.upload.addEventListener("progress", ee), x.upload.addEventListener("loadend", $)), p.cancelToken || p.signal) {
      if (F = (te) => {
        if (!x)
          return;
        a(!te || te.type ? new po(null, o, x) : te);
        const he = x;
        A(), x = null, he.abort();
      }, p.cancelToken && p.cancelToken.subscribe(F), !x) return;
      p.signal && (p.signal.aborted ? F() : p.signal.addEventListener("abort", F));
    }
    if (!x) return;
    const Z = Ds(p.url);
    if (Z && !Fe.protocols.includes(Z)) {
      a(
        new z(
          "Unsupported protocol " + Z + ":",
          z.ERR_BAD_REQUEST,
          o
        )
      ), A();
      return;
    }
    const ae = () => {
      x && ("setRequestHeader" in x && h.forEach(
        Tf(w),
        function(he, Ce) {
          x.setRequestHeader(Ce, he);
        }
      ), x.send(y || null));
    };
    if (d) {
      const te = typeof performance < "u" && h.isFunction(performance.now) ? () => performance.now() : Date.now, he = x.timeout > 0 ? te() + Number(x.timeout) : void 0, Ce = () => {
        if (!x) return;
        const ye = x;
        ye.ontimeout(), ye.abort();
      };
      if (he !== void 0) {
        const ye = () => {
          const ge = he - te();
          ge > 0 ? M = setTimeout(ye, Math.min(ge, 2147483647)) : Ce();
        };
        ye();
      }
      Wf.readAsync(d).then((ye) => {
        if (x) {
          if (he !== void 0 && te() >= he) {
            Ce();
            return;
          }
          if (ye) {
            const ge = h.hasOwnProp(p, "xsrfHeaderName") && p.xsrfHeaderName;
            w.set(ge, ye);
          }
          ae();
        }
      }).catch((ye) => {
        x && (a(z.from(ye, null, o, x)), A(), x = null);
      });
    } else
      ae();
  });
}, oy = (o, i) => {
  if (o = o ? o.filter(Boolean) : [], !i && !o.length)
    return;
  const u = new AbortController();
  let a = !1;
  const f = function(w) {
    if (!a) {
      a = !0, p();
      const R = w instanceof Error ? w : this.reason;
      u.abort(
        R instanceof z ? R : new po(R instanceof Error ? R.message : R)
      );
    }
  };
  let d = i && setTimeout(() => {
    d = null, f(new z(`timeout of ${i}ms exceeded`, z.ETIMEDOUT));
  }, i);
  const p = () => {
    o && (d && clearTimeout(d), d = null, o.forEach((w) => {
      const R = h.getSafeProp(w, "unsubscribe");
      h.isFunction(R) ? R.call(w, f) : w.removeEventListener("abort", f);
    }), o = null);
  };
  o.forEach((w) => {
    if (!a) {
      if (w.aborted) {
        f.call(w);
        return;
      }
      w.addEventListener("abort", f, { once: !0 });
    }
  });
  const { signal: y } = u;
  return y.unsubscribe = () => h.asap(p), y;
}, ly = function* (o, i) {
  let u = o.byteLength;
  if (u < i) {
    yield o;
    return;
  }
  let a = 0, f;
  for (; a < u; )
    f = a + i, yield o.slice(a, f), a = f;
}, iy = async function* (o, i) {
  for await (const u of sy(o))
    yield* ly(u, i);
}, sy = async function* (o) {
  if (o[Symbol.asyncIterator]) {
    yield* o;
    return;
  }
  const i = o.getReader();
  try {
    for (; ; ) {
      const { done: u, value: a } = await i.read();
      if (u)
        break;
      yield a;
    }
  } finally {
    await i.cancel();
  }
}, cf = (o, i, u, a) => {
  const f = iy(o, i);
  let d = 0, p, y = (w) => {
    p || (p = !0, a && a(w));
  };
  return new ReadableStream(
    {
      async pull(w) {
        try {
          const { done: R, value: O } = await f.next();
          if (R) {
            y(), w.close();
            return;
          }
          let C = O.byteLength;
          if (u) {
            let F = d += C;
            u(F);
          }
          w.enqueue(new Uint8Array(O));
        } catch (R) {
          throw f.return().catch(() => {
          }), y(R), R;
        }
      },
      cancel(w) {
        return y(w), f.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, wn = `\r
`, ff = (o) => String(o).replace(/\r\n|\r|\n/g, wn), df = (o) => String(o).replace(
  /[\r\n"]/g,
  (i) => i === "\r" ? "%0D" : i === `
` ? "%0A" : "%22"
), io = (o, i) => {
  let u = 0;
  for (let a = 0; a < o.length; a++) {
    const f = o.charCodeAt(a);
    i && (f === 13 || f === 10) ? (f === 13 && o.charCodeAt(a + 1) === 10 && a++, u += 2) : f < 128 ? u++ : f < 2048 ? u += 2 : f >= 55296 && f <= 56319 && o.charCodeAt(a + 1) >= 56320 && o.charCodeAt(a + 1) <= 57343 ? (u += 4, a++) : u += 3;
  }
  return u;
};
class Ol extends TypeError {
  constructor(i, u) {
    super(i), this.name = "FormDataError", this.reason = u;
  }
}
function uy(o, i, u, a, f) {
  if (!h.isFunction(i))
    throw new Ol("Blob is not supported", "blob");
  if (!h.isString(f) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(f) || / $/.test(f))
    throw new Ol("Invalid multipart boundary", "boundary");
  const d = "--" + f + "--" + wn;
  let p = d.length;
  const y = [], w = (O) => {
    if (p + O > u) throw a();
  };
  w(0);
  for (const [O, C] of o) {
    const F = h.isString(C), M = F ? io(C, !0) : C.size;
    if (!Number.isFinite(M) || M < 0)
      throw new Ol("Unsupported FormData part size", "part");
    w(
      M + io(O, !0) + (!F && C.name ? io(C.name, !1) : 0) + (!F && C.type ? io(C.type, !1) : 0)
    );
    let ee = "--" + f + wn + 'Content-Disposition: form-data; name="' + df(ff(O)) + '"';
    F || (ee += '; filename="' + df(h.isString(C.name) ? C.name : "blob") + '"' + wn + "Content-Type: " + String(C.type || "application/octet-stream").replace(/[\r\n]/g, "")), ee += wn + wn;
    const X = io(ee, !1) + M + wn.length;
    w(X), p += X, y.push({ header: ee, value: C, isString: F });
  }
  const R = [];
  for (const O of y)
    R.push(O.header, O.isString ? ff(O.value) : O.value, wn);
  return R.push(d), new i(R, { type: "multipart/form-data; boundary=" + f });
}
function ay(o, i, u, a, f) {
  if (!h.isFunction(i))
    throw new z("Blob is not supported", z.ERR_NOT_SUPPORT);
  if (f === void 0)
    if (h.isFunction(Fe.generateString))
      f = "axios-" + Fe.generateString(36, "0123456789abcdef");
    else {
      const d = h.global.crypto;
      if (!d || !h.isFunction(d.getRandomValues))
        throw new z("Random byte generation is not supported", z.ERR_NOT_SUPPORT);
      const p = new Uint8Array(18);
      d.getRandomValues(p), f = "axios-" + Array.from(p, (y) => ("0" + y.toString(16)).slice(-2)).join("");
    }
  try {
    return uy(o, i, u, a, f);
  } catch (d) {
    if (d instanceof Ol) {
      const p = d.reason === "boundary" ? z.ERR_BAD_OPTION_VALUE : z.ERR_BAD_REQUEST;
      throw new z(d.message, p);
    }
    throw d;
  }
}
const pf = (o) => o >= 48 && o <= 57 || o >= 65 && o <= 70 || o >= 97 && o <= 102, Xf = (o, i, u) => i + 2 < u && pf(o.charCodeAt(i + 1)) && pf(o.charCodeAt(i + 2)), hf = (o) => o <= 57 ? o - 48 : (o & 223) - 55, cy = (o) => o >= 65 && o <= 90 || // A-Z
o >= 97 && o <= 122 || // a-z
o >= 48 && o <= 57 || // 0-9
o === 43 || // +
o === 47 || // /
o === 45 || // - (base64url)
o === 95, fy = (o) => o === 9 || o === 10 || o === 12 || o === 13 || o === 32, dy = (o) => {
  const i = Math.floor(o / 4), u = o % 4;
  return i * 3 + (u === 2 ? 1 : u === 3 ? 2 : 0);
}, py = (o) => {
  const i = o.length;
  let u = 0;
  return i > 0 && o.charCodeAt(i - 1) === 61 && (u++, i > 1 && o.charCodeAt(i - 2) === 61 && u++), Math.floor((i - u) * 3 / 4);
}, hy = (o) => {
  const i = o.length;
  let u = 0, a = 0, f = !1;
  for (let d = 0; d < i; d++) {
    let p = o.charCodeAt(d);
    if (p === 37 && Xf(o, d, i) && (p = hf(o.charCodeAt(d + 1)) * 16 + hf(o.charCodeAt(d + 2)), d += 2), !fy(p)) {
      if (p === 61) {
        a++;
        continue;
      }
      if (!cy(p) || a > 0) {
        f = !0;
        continue;
      }
      u++;
    }
  }
  return f || a > 2 || a > 0 && (u + a) % 4 !== 0 || u % 4 === 1 ? py(o) : dy(u);
}, my = (o, i, u) => {
  if (!o || typeof o != "string" || !/^data:/i.test(o)) return 0;
  const a = o.indexOf(",");
  if (a < 0) return 0;
  const f = o.slice(5, a), d = o.slice(a + 1);
  if (u.test(f))
    return i(d);
  let y = 0;
  for (let w = 0, R = d.length; w < R; w++) {
    const O = d.charCodeAt(w);
    if (O === 37 && Xf(d, w, R))
      y += 1, w += 2;
    else if (O < 128)
      y += 1;
    else if (O < 2048)
      y += 2;
    else if (O >= 55296 && O <= 56319 && w + 1 < R) {
      const C = d.charCodeAt(w + 1);
      C >= 56320 && C <= 57343 ? (y += 4, w++) : y += 3;
    } else
      y += 3;
  }
  return y;
};
function yy(o) {
  const i = typeof o == "string" ? o.indexOf("#") : -1;
  return my(
    i === -1 ? o : o.slice(0, i),
    hy,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const Zs = "1.22.0", mf = 64 * 1024, yf = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: pr } = h, gy = (o) => encodeURIComponent(o).replace(
  /%([0-9A-F]{2})/gi,
  (i, u) => String.fromCharCode(parseInt(u, 16))
), gf = (o) => {
  if (!h.isString(o))
    return o;
  try {
    return decodeURIComponent(o);
  } catch {
    return o;
  }
}, _l = (o, ...i) => {
  try {
    return !!o(...i);
  } catch {
    return !1;
  }
}, Jf = (o) => {
  try {
    if (o !== null && (typeof o == "object" || typeof o == "function")) {
      const i = o.then;
      pr(i) && i.call(o, void 0, h.noop);
    }
  } catch {
  }
}, vy = (o) => {
  if (o != null)
    try {
      const i = o.cancel;
      pr(i) && Jf(i.call(o));
    } catch {
    }
}, wy = (o) => {
  const i = o.indexOf("://");
  let u = o;
  return i !== -1 && (u = u.slice(i + 3)), u.includes("@") || u.includes(":");
}, Sy = (o) => {
  const i = h.global !== void 0 && h.global !== null ? h.global : globalThis, { ReadableStream: u, TextEncoder: a } = i;
  o = h.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: i.Request,
      Response: i.Response,
      Blob: i.Blob
    },
    o
  );
  const f = h.hasOwnProp(o, "fetch") ? o.fetch : void 0, { Request: d, Response: p, Blob: y } = o, w = f ? pr(f) : typeof fetch == "function", R = pr(d), O = pr(p);
  if (!w)
    return !1;
  const C = w && pr(u), F = w && (typeof a == "function" ? /* @__PURE__ */ ((A) => (x) => A.encode(x))(new a()) : async (A) => new Uint8Array(await new d(A).arrayBuffer())), M = R && C && _l(() => {
    let A = !1;
    const x = new d(Fe.origin, {
      body: new u(),
      method: "POST",
      get duplex() {
        return A = !0, "half";
      }
    }), ie = x.headers.has("Content-Type");
    return x.body != null && Jf(x.body.cancel()), A && !ie;
  }), ee = O && C && _l(() => {
    const A = new p("").body;
    try {
      return h.isReadableStream(A);
    } finally {
      vy(A);
    }
  }), X = Object.assign(/* @__PURE__ */ Object.create(null), yf);
  R && !_l(() => new d(Fe.origin, X)) && (delete X.cache, _l(() => new d(Fe.origin, X)) || (X.cache = yf.cache));
  const $ = {
    stream: ee && ((A) => A.body)
  };
  w && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((A) => {
    !$[A] && ($[A] = (x, ie) => {
      let Z = x && x[A];
      if (Z)
        return Z.call(x);
      throw new z(
        `Response type '${A}' is not supported`,
        z.ERR_NOT_SUPPORT,
        ie
      );
    });
  });
  const ue = async (A) => {
    if (A == null)
      return 0;
    if (h.isBlob(A))
      return A.size;
    if (h.isArrayBufferView(A) || h.isArrayBuffer(A))
      return A.byteLength;
    if (h.isURLSearchParams(A) && (A = A + ""), h.isString(A))
      return (await F(A)).byteLength;
  }, W = async (A, x) => {
    const ie = h.toFiniteNumber(A.getContentLength());
    return ie ?? ue(x);
  };
  return async (A) => {
    let {
      url: x,
      method: ie,
      data: Z,
      signal: ae,
      cancelToken: te,
      timeout: he,
      onDownloadProgress: Ce,
      onUploadProgress: ye,
      responseType: ge,
      headers: Se,
      withCredentials: Ke = "same-origin",
      fetchOptions: nt,
      maxContentLength: ke,
      maxBodyLength: ve,
      maxRedirects: j
    } = Kf(A);
    const q = h.isNumber(ke) && ke > -1, U = h.isNumber(ve) && ve > -1, S = (ne) => h.hasOwnProp(A, ne) ? A[ne] : void 0;
    let P = f || fetch;
    ge = ge ? (ge + "").toLowerCase() : "text";
    let G = oy(
      [ae, te && te.toAbortSignal()],
      he
    ), K = null;
    const oe = G && G.unsubscribe && (() => {
      G.unsubscribe();
    });
    let le, de = null, ce = null;
    const we = () => new z(
      "Request body larger than maxBodyLength limit",
      z.ERR_BAD_REQUEST,
      A,
      K
    );
    try {
      let ne;
      const We = S("auth");
      if (We) {
        const re = h.getSafeProp(We, "username") || "", je = h.getSafeProp(We, "password") || "";
        ne = {
          username: re,
          password: je
        };
      }
      let Xe;
      if (wy(x)) {
        if (Xe = new URL(x, Fe.origin), !ne && (Xe.username || Xe.password)) {
          const re = gf(Xe.username), je = gf(Xe.password);
          ne = {
            username: re,
            password: je
          };
        }
        (Xe.username || Xe.password) && (Xe.username = "", Xe.password = "", x = Xe.href);
      }
      if (ne && (Se.delete("authorization"), Se.set(
        "Authorization",
        "Basic " + btoa(gy((ne.username || "") + ":" + (ne.password || "")))
      )), q && Xe && Xe.protocol === "data:" && yy(Xe.href) > ke)
        throw new z(
          "maxContentLength size of " + ke + " exceeded",
          z.ERR_BAD_RESPONSE,
          A,
          K
        );
      const Mt = h.isSpecCompliantForm(Z) && Me.from(S("headers")).getContentType();
      let Zt;
      if (h.isString(Mt) && /^multipart\/form-data(?:\s*;|$)/i.test(Mt.trim())) {
        const re = Me.parseParameters(Mt);
        h.hasOwnProp(re, "boundary") && (Zt = re.boundary);
      }
      if (h.isSpecCompliantForm(Z) && ie !== "get" && ie !== "head" && (U || ye && M || Zt !== void 0) && (Z = ay(
        Z,
        y,
        U ? ve : 1 / 0,
        we,
        Zt
      ), Se.setContentType(Zt === void 0 ? Z.type : Mt), le = Z.size), U && ie !== "get" && ie !== "head") {
        const re = await ue(Z);
        if (typeof re == "number" && isFinite(re) && (le = re, re > ve))
          throw we();
      }
      const En = U && (h.isReadableStream(Z) || h.isStream(Z)), gr = (re, je, Ht) => cf(
        re,
        mf,
        (xt) => {
          if (U && xt > ve)
            throw de = we();
          je && je(xt);
        },
        Ht
      );
      if (M && ie !== "get" && ie !== "head" && (ye || En)) {
        if (le = le ?? await W(Se, Z), le !== 0 || En) {
          let re = new d(x, {
            method: "POST",
            body: Z,
            duplex: "half"
          }), je;
          if (h.isFormData(Z) && (je = re.headers.get("content-type")) && Se.setContentType(je), re.body) {
            const [Ht, xt] = ye && rf(
              le,
              Nl(of(ye))
            ) || [];
            Z = gr(re.body, Ht, xt);
          }
        }
      } else if (En && !R && C && ie !== "get" && ie !== "head")
        Z = gr(Z);
      else if (En && R && !M && ie !== "get" && ie !== "head")
        throw new z(
          "Stream request bodies are not supported by the current fetch implementation",
          z.ERR_NOT_SUPPORT,
          A,
          K
        );
      h.isString(Ke) || (Ke = Ke ? "include" : "omit");
      const vr = R && "credentials" in d.prototype;
      if (h.isFormData(Z)) {
        const re = Se.getContentType();
        re && /^multipart\/form-data/i.test(re) && !/boundary=/i.test(re) && Se.delete("content-type");
      }
      Se.set("User-Agent", "axios/" + Zs, !1);
      const rt = nt == null ? nt : Object.assign(/* @__PURE__ */ Object.create(null), nt);
      rt && (delete rt.body, delete rt.headers, delete rt.method, delete rt.signal, delete rt.duplex, delete rt.credentials);
      const ft = Object.assign(/* @__PURE__ */ Object.create(null), rt, {
        signal: G,
        method: ie.toUpperCase(),
        headers: Tf(Se.normalize()),
        body: Z,
        duplex: "half",
        credentials: vr ? Ke : void 0
      });
      R && (h.forEach(X, (re, je) => {
        ft[je] === void 0 && (ft[je] = re);
      }), ft.signal === void 0 && (ft.signal = null), ft.body === void 0 && (ft.body = null)), j === 0 && (ft.redirect = "manual", rt && (rt.redirect = "manual")), K = R && new d(x, ft);
      let be = await (R ? P(K, rt) : P(x, ft));
      const Bt = Me.from(be.headers);
      if (q) {
        const re = h.toFiniteNumber(Bt.getContentLength());
        if (re != null && re > ke)
          throw new z(
            "maxContentLength size of " + ke + " exceeded",
            z.ERR_BAD_RESPONSE,
            A,
            K
          );
      }
      const kn = ee && (ge === "stream" || ge === "response");
      if (ee && be.body && (Ce || q || kn && oe)) {
        const re = {};
        ["status", "statusText", "headers"].forEach((Ot) => {
          re[Ot] = be[Ot];
        });
        const je = h.toFiniteNumber(Bt.getContentLength()), [Ht, xt] = Ce && rf(
          je,
          Nl(of(Ce), !0)
        ) || [];
        let _n = 0;
        const ho = (Ot) => {
          if (q && (_n = Ot, _n > ke))
            throw ce = new z(
              "maxContentLength size of " + ke + " exceeded",
              z.ERR_BAD_RESPONSE,
              A,
              K
            );
          Ht && Ht(Ot);
        };
        be = new p(
          cf(be.body, mf, ho, () => {
            xt && xt(), oe && oe();
          }),
          re
        );
      }
      ge = ge || "text";
      let yt = await $[h.findKey($, ge) || "text"](
        be,
        A
      );
      if (q && !ee && !kn) {
        let re;
        if (yt != null && (typeof yt.byteLength == "number" ? re = yt.byteLength : typeof yt.size == "number" ? re = yt.size : typeof yt == "string" && (re = typeof a == "function" ? new a().encode(yt).byteLength : yt.length)), typeof re == "number" && re > ke)
          throw new z(
            "maxContentLength size of " + ke + " exceeded",
            z.ERR_BAD_RESPONSE,
            A,
            K
          );
      }
      return !kn && oe && oe(), await new Promise((re, je) => {
        $f(re, je, {
          data: yt,
          headers: Me.from(be.headers),
          status: be.status,
          statusText: be.statusText,
          config: A,
          request: K
        });
      });
    } catch (ne) {
      if (oe && oe(), G && G.aborted && G.reason instanceof z) {
        const We = G.reason;
        throw We.config = A, K && (We.request = K), ne !== We && Object.defineProperty(We, "cause", {
          __proto__: null,
          value: ne,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), We;
      }
      if (de)
        throw K && !de.request && (de.request = K), de;
      if (ce)
        throw ce;
      if (ne instanceof z)
        throw K && !ne.request && (ne.request = K), ne;
      if (ne && ne.name === "TypeError" && /Load failed|fetch/i.test(ne.message)) {
        const We = new z(
          "Network Error",
          z.ERR_NETWORK,
          A,
          K,
          ne && ne.response
        );
        throw Object.defineProperty(We, "cause", {
          __proto__: null,
          value: ne.cause || ne,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), We;
      }
      throw z.from(ne, ne && ne.code, A, K, ne && ne.response);
    }
  };
}, Ey = /* @__PURE__ */ new Map(), Yf = /* @__PURE__ */ new WeakSet(), ky = (o) => {
  const i = Sy(o);
  return i && Yf.add(i), i;
}, _y = (o) => Yf.has(o), Gf = (o) => {
  const i = /* @__PURE__ */ Object.create(null), u = o && h.hasOwnProp(o, "env") && o.env;
  ["fetch", "Request", "Response", "Blob"].forEach((M) => {
    u && h.hasOwnProp(u, M) && (i[M] = u[M]);
  });
  const { fetch: a, Request: f, Response: d, Blob: p } = i, y = [f, d, a, p];
  let w = y.length, R = w, O, C, F = Ey;
  for (; R--; )
    O = y[R], C = F.get(O), C === void 0 && F.set(O, C = R ? /* @__PURE__ */ new Map() : ky(i)), F = C;
  return C;
};
Gf();
const uo = {
  http: km,
  xhr: ry,
  fetch: {
    get: Gf
  }
};
h.forEach(uo, (o, i) => {
  if (o) {
    try {
      Object.defineProperty(o, "name", { __proto__: null, value: i });
    } catch {
    }
    Object.defineProperty(o, "adapterName", { __proto__: null, value: i });
  }
});
const vf = (o) => `- ${o}`, Ry = (o) => h.isFunction(o) || o === null || o === !1;
function xy(o, i) {
  o = h.isArray(o) ? o : [o];
  const { length: u } = o;
  let a, f;
  const d = {};
  for (let p = 0; p < u; p++) {
    a = o[p];
    let y;
    if (f = a, !Ry(a) && (f = uo[(y = String(a)).toLowerCase()], f === void 0))
      throw new z(`Unknown adapter '${y}'`);
    if (f && (h.isFunction(f) || (f = f.get(i))))
      break;
    d[y || "#" + p] = f;
  }
  if (!f) {
    const p = Object.entries(d).map(
      ([w, R]) => `adapter ${w} ` + (R === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let y = u ? p.length > 1 ? `since :
` + p.map(vf).join(`
`) : " " + vf(p[0]) : "as no adapter specified";
    throw new z(
      "There is no suitable adapter to dispatch the request " + y,
      z.ERR_NOT_SUPPORT
    );
  }
  return f;
}
function Oy(o) {
  return !!o && (o === uo.xhr || o === uo.http || _y(o));
}
const ao = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: xy,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: Oy,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: uo
};
function Zf(o, i) {
  const u = h.getSafeProp(o, "url");
  if (u != null || h.getSafeProp(o, "baseURL"))
    return;
  const a = i(), f = ao.adapters.http;
  if (!(f && a === f && h.getSafeProp(o, "socketPath")) && ao.isBuiltinAdapter(a))
    throw new z(
      `Invalid URL: url cannot be ${u === null ? "null" : "undefined"} when baseURL is not set`,
      z.ERR_INVALID_URL,
      o
    );
}
function Fs(o) {
  if (o.cancelToken && o.cancelToken.throwIfRequested(), o.signal && o.signal.aborted)
    throw new po(null, o);
}
function Cy() {
  return typeof performance < "u" && h.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function wf(o, i) {
  return Math.max(0, Math.round(o() - i));
}
function js(o) {
  const i = h.toSafeFlatObject(o);
  Fs(i), i.headers = Me.from(h.getSafeProp(i, "headers")), i.data = As.call(i, i.transformRequest), ["post", "put", "patch"].indexOf(i.method) !== -1 && i.headers.setContentType("application/x-www-form-urlencoded", !1);
  const u = ao.getAdapter(i.adapter || yr.adapter, i);
  Zf(i, () => u);
  const a = Cy(), f = a();
  return u(i).then(
    function(p) {
      Fs(i), p.duration = wf(a, f), i.response = p;
      try {
        p.data = As.call(i, i.transformResponse, p);
      } finally {
        delete i.response;
      }
      return p.headers = Me.from(p.headers), p;
    },
    function(p) {
      if (!Hf(p) && (Fs(i), p && p.response)) {
        p.response.duration = wf(a, f), i.response = p.response;
        try {
          p.response.data = As.call(
            i,
            i.transformResponse,
            p.response
          );
        } finally {
          delete i.response;
        }
        p.response.headers = Me.from(p.response.headers);
      }
      return Promise.reject(p);
    }
  );
}
const zl = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((o, i) => {
  zl[o] = function(a) {
    return typeof a === o || "a" + (i < 1 ? "n " : " ") + o;
  };
});
const Sf = {};
zl.transitional = function(i, u, a) {
  function f(d, p) {
    return "[Axios v" + Zs + "] Transitional option '" + d + "'" + p + (a ? ". " + a : "");
  }
  return (d, p, y) => {
    if (i === !1)
      throw new z(
        f(p, " has been removed" + (u ? " in " + u : "")),
        z.ERR_DEPRECATED
      );
    return u && !Sf[p] && (Sf[p] = !0, console.warn(
      f(
        p,
        " has been deprecated since v" + u + " and will be removed in the near future"
      )
    )), i ? i(d, p, y) : !0;
  };
};
zl.spelling = function(i) {
  return (u, a) => (console.warn(`${a} is likely a misspelling of ${i}`), !0);
};
function Py(o, i, u) {
  if (typeof o != "object" || o === null)
    throw new z("options must be an object", z.ERR_BAD_OPTION_VALUE);
  const a = Object.keys(o);
  let f = a.length;
  for (; f-- > 0; ) {
    const d = a[f], p = Object.prototype.hasOwnProperty.call(i, d) ? i[d] : void 0;
    if (p) {
      const y = o[d], w = y === void 0 || p(y, d, o);
      if (w !== !0)
        throw new z(
          "option " + d + " must be " + w,
          z.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (u !== !0)
      throw new z("Unknown option " + d, z.ERR_BAD_OPTION);
  }
}
const Cl = {
  assertOptions: Py,
  validators: zl
}, Ve = Cl.validators, Us = (o) => {
  if (o == null || h.isPlainObject(o) || o instanceof Me)
    return !0;
  try {
    return h.isObject(o) && h.getSafeProp(o, Symbol.toStringTag) === "AxiosHeaders" && [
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
    ].every((i) => h.isFunction(h.getSafeProp(o, i)));
  } catch {
    return !1;
  }
};
let In = class {
  constructor(i) {
    this.defaults = i || {}, this.interceptors = {
      request: new ef(),
      response: new ef()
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
  async request(i, u) {
    try {
      return await this._request(i, u);
    } catch (a) {
      if (a instanceof Error)
        try {
          let f = {};
          Error.captureStackTrace ? Error.captureStackTrace(f) : f = new Error();
          const d = f.stack;
          let p = "";
          if (typeof d == "string") {
            const y = d.indexOf(`
`);
            p = y === -1 ? "" : d.slice(y + 1);
          }
          if (!a.stack)
            a.stack = p;
          else if (p) {
            const y = p.indexOf(`
`), w = y === -1 ? -1 : p.indexOf(`
`, y + 1), R = w === -1 ? p : p.slice(w + 1), O = String(a.stack), C = Sm(a, O), F = C === -1 ? O : O.slice(0, C), M = C === -1 ? "" : O.slice(C);
            F.endsWith(R) || (a.stack = F + `
` + p + M);
          }
        } catch {
        }
      throw a;
    }
  }
  _request(i, u) {
    typeof i == "string" ? (u = u || {}, u.url = i) : u = i || {}, u = Hn(this.defaults, u);
    const { transitional: a, paramsSerializer: f, headers: d } = u;
    a !== void 0 && Cl.assertOptions(
      a,
      {
        silentJSONParsing: Ve.transitional(Ve.boolean),
        forcedJSONParsing: Ve.transitional(Ve.boolean),
        clarifyTimeoutError: Ve.transitional(Ve.boolean),
        legacyInterceptorReqResOrdering: Ve.transitional(Ve.boolean),
        advertiseZstdAcceptEncoding: Ve.transitional(Ve.boolean),
        validateStatusUndefinedResolves: Ve.transitional(Ve.boolean),
        encodeBasicAuthUsername: Ve.transitional(Ve.boolean)
      },
      !1
    ), f != null && (h.isFunction(f) ? u.paramsSerializer = {
      serialize: f
    } : Cl.assertOptions(
      f,
      {
        encode: Ve.function,
        serialize: Ve.function
      },
      !0
    )), u.allowAbsoluteUrls !== void 0 || (h.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? u.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : u.allowAbsoluteUrls = !0), Cl.assertOptions(
      u,
      {
        baseUrl: Ve.spelling("baseURL"),
        withXsrfToken: Ve.spelling("withXSRFToken")
      },
      !0
    ), u.method = (h.getSafeProp(u, "method") || h.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const p = h.getSafeProp(d, "common"), y = h.getSafeProp(d, u.method), w = d && h.merge(
      Us(p) ? p : void 0,
      Us(y) ? y : void 0
    );
    d && h.forEach(Bf.concat("common"), ($) => {
      Us(h.getSafeProp(d, $)) && delete d[$];
    }), u.headers = Me.concat(w, d);
    const R = [];
    let O = !0;
    this.interceptors.request.forEach(function(ue) {
      if (typeof ue.runWhen == "function" && ue.runWhen(u) === !1)
        return;
      O = O && ue.synchronous;
      const W = u.transitional || Ys;
      W && W.legacyInterceptorReqResOrdering ? R.unshift(ue.fulfilled, ue.rejected) : R.push(ue.fulfilled, ue.rejected);
    });
    const C = [];
    this.interceptors.response.forEach(function(ue) {
      C.push(ue.fulfilled, ue.rejected);
    });
    let F, M = 0, ee;
    if (!O) {
      const $ = [js.bind(this), void 0];
      for ($.unshift(...R), $.push(...C), ee = $.length, F = Promise.resolve(u); M < ee; )
        F = F.then($[M++], $[M++]);
      return F;
    }
    ee = R.length;
    let X = u;
    for (; M < ee; ) {
      const $ = R[M++], ue = R[M++];
      try {
        X = $ ? $(X) : X;
      } catch (W) {
        if (!ue) {
          F = Promise.reject(W);
          break;
        }
        try {
          const A = ue.call(this, W);
          h.isThenable(A) && (F = Promise.resolve(A).then(
            () => js.call(this, X)
          ));
        } catch (A) {
          F = Promise.reject(A);
        }
        break;
      }
    }
    if (!F)
      try {
        F = js.call(this, X);
      } catch ($) {
        F = Promise.reject($);
      }
    for (M = 0, ee = C.length; M < ee; )
      F = F.then(C[M++], C[M++]);
    return F;
  }
  getUri(i) {
    i = Hn(this.defaults, i), Zf(
      i,
      () => ao.getAdapter(i.adapter || yr.adapter, i)
    );
    const u = Qf(i.baseURL, i.url, i.allowAbsoluteUrls, i);
    return zf(u, i.params, i.paramsSerializer);
  }
};
h.forEach(["delete", "get", "head", "options"], function(i) {
  In.prototype[i] = async function(u, a) {
    return this.request(
      Hn(a || {}, {
        method: i,
        url: u,
        data: a && h.hasOwnProp(a, "data") ? a.data : void 0
      })
    );
  };
});
h.forEach(["post", "put", "patch", "query"], function(i) {
  function u(a) {
    return async function(d, p, y) {
      return this.request(
        Hn(y || {}, {
          method: i,
          headers: a ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: d,
          data: p
        })
      );
    };
  }
  In.prototype[i] = u(), i !== "query" && (In.prototype[i + "Form"] = u(!0));
});
let Ty = class bf {
  constructor(i) {
    if (typeof i != "function")
      throw new TypeError("executor must be a function.");
    let u;
    this.promise = new Promise(function(d) {
      u = d;
    });
    const a = this;
    this.promise.then((f) => {
      if (!a._listeners) return;
      let d = a._listeners.length;
      for (; d-- > 0; )
        a._listeners[d](f);
      a._listeners = null;
    }), this.promise.then = (f) => {
      let d;
      const p = new Promise((y) => {
        a.subscribe(y), d = y;
      }).then(f);
      return p.cancel = function() {
        a.unsubscribe(d);
      }, p;
    }, i(function(d, p, y) {
      a.reason || (a.reason = new po(d, p, y), u(a.reason));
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
  subscribe(i) {
    if (this.reason) {
      i(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(i) : this._listeners = [i];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(i) {
    if (!this._listeners)
      return;
    const u = this._listeners.indexOf(i);
    u !== -1 && this._listeners.splice(u, 1);
  }
  toAbortSignal() {
    const i = new AbortController(), u = (a) => {
      i.abort(a);
    };
    return this.subscribe(u), i.signal.unsubscribe = () => this.unsubscribe(u), i.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let i;
    return {
      token: new bf(function(f) {
        i = f;
      }),
      cancel: i
    };
  }
};
function Ny(o) {
  return function(u) {
    return o.apply(null, u);
  };
}
function Ly(o) {
  return h.isObject(o) && o.isAxiosError === !0;
}
const Pl = {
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
Object.entries(Pl).forEach(([o, i]) => {
  Pl[i] === void 0 && (Pl[i] = o);
});
function ed(o) {
  const i = new In(o), u = Ef(In.prototype.request, i);
  return h.extend(u, In.prototype, i, { allOwnKeys: !0 }), h.extend(u, i, null, { allOwnKeys: !0 }), u.create = function(f) {
    return ed(Hn(o, f));
  }, u;
}
const De = ed(yr);
De.Axios = In;
De.CanceledError = po;
De.CancelToken = Ty;
De.isCancel = Hf;
De.VERSION = Zs;
De.toFormData = Dl;
De.AxiosError = z;
De.Cancel = De.CanceledError;
De.all = function(i) {
  return Promise.all(i);
};
De.spread = Ny;
De.isAxiosError = Ly;
De.mergeConfig = Hn;
De.AxiosHeaders = Me;
De.formToJSON = (o) => Mf(h.isHTMLForm(o) ? new FormData(o) : o);
De.getAdapter = ao.getAdapter;
De.HttpStatusCode = Pl;
De.default = De;
const {
  Axios: Uy,
  AxiosError: Iy,
  CanceledError: My,
  isCancel: By,
  CancelToken: Hy,
  VERSION: $y,
  all: Vy,
  Cancel: Wy,
  isAxiosError: Qy,
  spread: qy,
  toFormData: Ky,
  AxiosHeaders: Xy,
  HttpStatusCode: Jy,
  formToJSON: Yy,
  getAdapter: Gy,
  mergeConfig: Zy,
  create: by
} = De;
function Ay() {
  const [o, i] = Ps.useState([]), [u, a] = Ps.useState(!1), [f, d] = Ps.useState(""), p = async () => {
    a(!0), d("");
    try {
      const y = await De.get("https://jsonplaceholder.typicode.com/posts");
      i(y.data);
    } catch (y) {
      console.error("Произошла ошибка:", y), d("Не удалось загрузить данные. Проверьте интернет и попробуйте снова.");
    } finally {
      a(!1);
    }
  };
  return /* @__PURE__ */ _t.jsxs("main", { className: "container", children: [
    /* @__PURE__ */ _t.jsxs("header", { className: "page-header", children: [
      /* @__PURE__ */ _t.jsx("h1", { children: "Каталог постов" }),
      /* @__PURE__ */ _t.jsx("p", { children: "Нажми на кнопку, чтобы загрузить данные с сервера." })
    ] }),
    /* @__PURE__ */ _t.jsx("button", { onClick: p, disabled: u, children: u ? "Загрузка..." : "Загрузить посты" }),
    f && /* @__PURE__ */ _t.jsx("p", { className: "error", role: "alert", children: f }),
    /* @__PURE__ */ _t.jsx("ul", { className: "posts-container", children: o.map((y) => /* @__PURE__ */ _t.jsx("li", { children: /* @__PURE__ */ _t.jsxs("article", { className: "post-card", children: [
      /* @__PURE__ */ _t.jsx("h3", { children: y.title }),
      /* @__PURE__ */ _t.jsx("p", { children: y.body })
    ] }) }, y.id)) })
  ] });
}
const Is = "/mf-react.css";
function Dy() {
  if (!document.querySelector(`link[data-mf-css="${Is}"]`)) {
    const o = document.createElement("link");
    o.rel = "stylesheet", o.href = Is, o.dataset.mfCss = Is, document.head.appendChild(o);
  }
}
let so = null;
function eg() {
  return Promise.resolve();
}
function tg() {
  const o = document.getElementById("mf-host");
  try {
    Dy(), so = lh.createRoot(o), so.render(/* @__PURE__ */ _t.jsx(Ay, {}));
  } catch (i) {
    throw o.innerHTML = '<p class="mf-error">Ошибка mount React: ' + i.message + "</p>", i;
  }
  return Promise.resolve();
}
function ng() {
  return so && (so.unmount(), so = null), Promise.resolve();
}
export {
  eg as bootstrap,
  tg as mount,
  ng as unmount
};
